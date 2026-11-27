# serveur/tester-nginx.sh <installer.sh> <conf de référence> : joue la détection du certificat et l'étape « 7/7 Serveur web »
# de l'installeur dans un faux /etc (aucune vraie machine touchée), dans 3 cas, et compare au fichier de référence d'Infra.
set -u
INST=$1; REF=$2
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
# Le morceau à tester : de « IP= » à la fin du bloc de détection, puis l'étape 7/7, chemins /etc redirigés vers $F/etc.
{ sed -n '/^IP="\$(hostname/,/^ADRESSE="\${ADRESSE%\/}"/p' "$INST"; sed -n '/^dire "7\/7 Serveur web"/,/^if command -v ufw/p' "$INST" | sed '$d'; } \
  | sed 's#/etc/nginx#$F/etc/nginx#g; s#/etc/ssl#$F/etc/ssl#g; s#/proc/net/if_inet6#$F/v6#g' > "$T/morceau.sh"

monter() {  # $1 = cas : ancien (fichier « overlays » déjà là), neuf, refus (nginx -t échoue)
  F="$T/$1"; mkdir -p "$F/etc/nginx/snippets" "$F/etc/nginx/sites-available" "$F/etc/nginx/sites-enabled" "$F/etc/ssl/private"
  echo "include /etc/nginx/sites-enabled/*;" > "$F/etc/nginx/nginx.conf"; touch "$F/v6"
  openssl req -x509 -newkey rsa:2048 -nodes -days 2 -subj "//CN=bastien-lambour.fr" \
    -addext "subjectAltName=DNS:bastien-lambour.fr,DNS:overlays.bastien-lambour.fr" \
    -keyout "$F/etc/ssl/private/k.pem" -out "$F/etc/ssl/private/c.pem" 2>/dev/null
  printf '#   ssl_certificate     /ancien/commente.pem;\nssl_certificate     %s;\nssl_certificate_key %s;\n' "$F/etc/ssl/private/c.pem" "$F/etc/ssl/private/k.pem" > "$F/etc/nginx/snippets/ssl-bastien-lambour.fr.conf"
  echo "location / { return 301 https://\$host\$request_uri; }" > "$F/etc/nginx/snippets/http-vers-https.conf"
  if [ "$1" != neuf ]; then echo "# ancien" > "$F/etc/nginx/sites-available/overlays"; echo "lien->$F/etc/nginx/sites-available/overlays" > "$F/etc/nginx/sites-enabled/overlays"; fi
}
jouer() {  # $1 = cas ; NGINX_OK=0 pour un refus
  ( F="$T/$1"; DOMAINE=overlays.bastien-lambour.fr; CERTIFICAT=/nulle/part; CLE=/nulle/part; SORTIE=/var/www/overlays/site; PORT=9321
    dire() { :; }; ok() { echo "  ok: $*"; }; stop() { echo "  STOP: $*"; exit 1; }
    nginx() { [ "${NGINX_OK:-1}" = 1 ]; }; ln() { echo "lien->$2" > "$3"; }; systemctl() { :; }; apt-get() { :; }; caddy() { return 1; }
    hostname() { echo 127.0.0.1; }
    export F; . "$T/morceau.sh" )
}
R=0
for cas in ancien neuf; do
  monter $cas; echo "== cas $cas"; jouer $cas
  N="$T/$cas/etc/nginx/sites-available/overlays.bastien-lambour.fr"
  if diff <(sed "s#$T/$cas##g" "$N") "$REF" >/dev/null; then echo "  conf identique à la référence d'Infra"; else echo "  ÉCART avec la référence :"; diff <(sed "s#$T/$cas##g" "$N") "$REF"; R=1; fi
  grep -qx "lien->$T/$cas/etc/nginx/sites-available/overlays.bastien-lambour.fr" "$T/$cas/etc/nginx/sites-enabled/overlays.bastien-lambour.fr" && echo "  lien activé" || { echo "  LIEN MANQUANT"; R=1; }
  [ -e "$T/$cas/etc/nginx/sites-available/overlays" ] || [ -e "$T/$cas/etc/nginx/sites-enabled/overlays" ] && { echo "  ANCIEN FICHIER ENCORE LÀ"; R=1; } || echo "  pas d'ancien fichier « overlays »"
done
monter refus; echo "== cas refus (nginx -t échoue)"; NGINX_OK=0 jouer refus
[ -f "$T/refus/etc/nginx/sites-available/overlays" ] && grep -q "^lien->.*/sites-available/overlays$" "$T/refus/etc/nginx/sites-enabled/overlays" && [ ! -e "$T/refus/etc/nginx/sites-available/overlays.bastien-lambour.fr" ] \
  && echo "  ancien fichier remis, nouveau retiré" || { echo "  MAUVAIS ÉTAT APRÈS REFUS"; ls -la "$T/refus/etc/nginx/sites-available" "$T/refus/etc/nginx/sites-enabled"; R=1; }
[ $R = 0 ] && echo "RÉSULTAT : TOUT BON" || echo "RÉSULTAT : ÉCHEC"

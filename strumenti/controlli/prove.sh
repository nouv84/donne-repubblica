# Tutte le prove del sito, in parallelo. Non modifica il progetto.
# Prima: node costruisci.mjs. Poi: bash strumenti/controlli/prove.sh
# Va bene se l'ultima riga è "errori []" e ogni prova finisce con 0.
QUI="$(cd "$(dirname "$0")" && pwd)"; PROGETTO="$(cd "$QUI/../.." && pwd)"; LAVORO="${LAVORO:-/tmp/prove-sito}"
mkdir -p "$LAVORO"
for f in "$QUI"/*.cjs "$QUI"/*.py; do sed "s#@PROGETTO@#$PROGETTO#g; s#@LAVORO@#$LAVORO#g" "$f" > "$LAVORO/$(basename "$f")"; done
cd "$LAVORO"
gruppo() {
  for p in "$@"; do
    timeout 110 node "$p.cjs" > "o_$p.txt" 2>&1
    echo "$p $?"
  done
}

gruppo gu &
gruppo w &
gruppo lungo anc &
gruppo prev &
gruppo pv el &
gruppo cerca &
gruppo home scuro luo &
gruppo lg ant2 &
gruppo inv2 lt &
gruppo occ17 perco &
(timeout 100 python3 seo.py > o_seo.txt 2>&1; echo "seo $?") &
(python3 date.py 2>/dev/null | grep -E 'INVERT|FONT|EVENTO|VIVA') &
wait
# Tutte le pagine una per una, in due parti
rm -f pagine-*.json
for i in 0 1; do (PARTE=$i/2 timeout 110 node t3a.cjs > o_t3a$i.txt 2>&1; echo "t3a$i $?") & done
wait
python3 t3c.py > o_t3c.txt 2>&1; echo "t3c $?"
gruppo temi &
gruppo t3b &
wait
tail -q -n 1 o_t3a0.txt o_t3a1.txt o_t3c.txt o_t3b.txt o_cerca.txt | sort -u

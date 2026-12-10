#!/usr/bin/env bash
# Şirket Okulu bölüm klasörü kurar: bash .claude/skills/sirket-okulu/araclar/bolum-kur.sh <id> <sinif_kod> [ders_no]
#   <id> = <sinif>-<NN>-<kisa-ad>; sinif_kod: satis|pazarlama|finans|yonetim|ai
# Yaratır: docs/isler/18-kreatif-kurgu/okul/<id>/{fis.md, hf/index.html + varlık bağları, cikti/}. Var olan dosyanın üstüne yazmaz.
# Ortak varlıkların kaynağı TEK yer: aşağıdaki VARLIK ve ORTAK; taşınırsa yalnız burası değişir.
set -euo pipefail
[ $# -ge 2 ] || { sed -n 2,5p "$0"; exit 2; }
ID=$1 KOD=$2 DERS=${3:-1}
[[ $ID =~ ^[a-z]+-[0-9]{2}-[a-z0-9-]+$ ]] || { echo "Bölüm id biçimi <sinif>-<NN>-<kisa-ad> olmalı: $ID"; exit 2; }
[[ $DERS =~ ^[0-9]+$ ]] || { echo "Ders numarası sayı olmalı: $DERS"; exit 2; }
case $KOD in satis) SINIF="Satış";; pazarlama) SINIF="Pazarlama";; finans) SINIF="Finans";; yonetim) SINIF="Yönetim";; ai) SINIF="AI Atölyesi";;
  *) echo "Bilinmeyen sınıf kodu: $KOD (satis|pazarlama|finans|yonetim|ai)"; exit 2;; esac
KOK=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
SKILL=$KOK/.claude/skills/sirket-okulu
VARLIK=$KOK/docs/tasarim/2026-12-10-kontur-hareket/hf      # kontur.js, gurultu-*.jpg, gren-karo.png, ortak/ (font)
ORTAK=$KOK/docs/isler/18-kreatif-kurgu/okul/ortak           # kontur.css, kare-yardimci.js, ident.js
B=$KOK/docs/isler/18-kreatif-kurgu/okul/$ID
[ -e "$B" ] && { echo "Bölüm klasörü zaten var: $B"; exit 1; }
mkdir -p "$B/hf" "$B/cikti"
for f in kontur.js gurultu-0.jpg gurultu-1.jpg gurultu-2.jpg gren-karo.png; do ln -s "$(realpath --relative-to="$B/hf" "$VARLIK/$f")" "$B/hf/$f"; done
ln -s "$(realpath --relative-to="$B/hf" "$(readlink -f "$VARLIK/ortak")")" "$B/hf/ortak"
for f in kontur.css kare-yardimci.js ident.js; do ln -s "$(realpath --relative-to="$B/hf" "$ORTAK/$f")" "$B/hf/$f"; done
printf '.hyperframes/\n' > "$B/hf/.gitignore"
printf 'ham*.mp4\nserit/\nwork-*\n.ham.hf-transaction-*\n' > "$B/cikti/.gitignore"
sed -e "s/__SINIF_KOD__/$KOD/; s/__SINIF__/$SINIF/g; s/__DERS__/$DERS/g" "$SKILL/referans/iskelet.html" > "$B/hf/index.html"
sed -e "s/^id: .*/id: $ID/; s/^sinif: .*/sinif: $SINIF/; s/^sinif_kod: .*/sinif_kod: $KOD/; s/^ders: .*/ders: $DERS/" \
    -e "s/<Sınıf> Sınıfı · Ders <N>/$SINIF Sınıfı · Ders $DERS/" "$SKILL/referans/fis-sablonu.md" > "$B/fis.md"
for f in "$B"/hf/*; do [ -e "$f" ] || { echo "Kırık bağ: $f"; exit 1; }; done
echo "kuruldu: $B (fis.md, hf/index.html; doldurulacak yer tutucular: __SURE__ __SAHNE_DIVLERI__ __SAHNELER__ __IDENT_BAS__)"

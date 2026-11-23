#!/usr/bin/env bash
# Yeni ElevenLabs anahtarını ekrana basmadan sosyal-panel/.env.local'a yazar, sonra hesabın durumunu ve ses adlarını gösterir.
#   bash tools/anahtar-yenile.sh
set -euo pipefail
D=/home/dev/projeler/sosyal-panel/.env.local
read -rsp "Yeni ElevenLabs anahtarı (görünmez): " K; echo
[ -n "$K" ] || { echo "Boş girildi, değişiklik yok."; exit 1; }
cp "$D" "$D.yedek-$(date +%Y%m%d%H%M)"
if grep -q '^ELEVENLABS_API_KEY_AISCALE=' "$D"; then
  sed -i "s|^ELEVENLABS_API_KEY_AISCALE=.*|ELEVENLABS_API_KEY_AISCALE=$K|" "$D"
else
  printf '\nELEVENLABS_API_KEY_AISCALE=%s\n' "$K" >> "$D"
fi
curl -s -H "xi-api-key: $K" https://api.elevenlabs.io/v1/user/subscription | python3 -c 'import json,sys; d=json.load(sys.stdin); print("hesap:", d.get("tier"), d.get("status"), d.get("character_count"), "/", d.get("character_limit"))'
curl -s -H "xi-api-key: $K" https://api.elevenlabs.io/v1/voices | python3 -c 'import json,sys; [print("ses:", v["voice_id"], v["name"], v.get("category")) for v in json.load(sys.stdin).get("voices",[]) if v.get("category")!="premade"]'
unset K; echo "Tamam, anahtar yazıldı."

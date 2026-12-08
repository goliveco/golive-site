#!/usr/bin/env bash
# Tell Bing, Yandex and other IndexNow engines that golive.co.ke pages changed.
# Usage: scripts/indexnow.sh            (all URLs in the live sitemap)
#        scripts/indexnow.sh URL [URL]  (just these)
KEY=98b0e3aa73874a37866c0b2ca1779ea8
if [ $# -gt 0 ]; then URLS=("$@"); else mapfile -t URLS < <(curl -s https://golive.co.ke/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//'); fi
JSON=$(printf '"%s",' "${URLS[@]}"); JSON="[${JSON%,}]"
curl -s -o /dev/null -w "IndexNow: %{http_code}\n" -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"golive.co.ke\",\"key\":\"$KEY\",\"keyLocation\":\"https://golive.co.ke/$KEY.txt\",\"urlList\":$JSON}" https://api.indexnow.org/indexnow

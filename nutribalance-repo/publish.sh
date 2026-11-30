#!/usr/bin/env bash
# Reemplaza el contenido del repo fertau/nutribalance por esta carpeta.
# Uso: bash publish.sh   (desde dentro de esta carpeta)
set -euo pipefail
cd "$(dirname "$0")"
rm -rf .git
git init -q -b main
git add -A
git commit -q -m "Nutribalance 0.32: perfil por usuario, feedback y documentación" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" -m "Claude-Session: https://claude.ai/code/session_014pY5ezGEzgjdLcU4LQAa4E"
git remote add origin https://github.com/fertau/nutribalance.git
git push -f origin main
echo "Listo: https://github.com/fertau/nutribalance"

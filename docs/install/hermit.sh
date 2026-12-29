#!/usr/bin/env bash
# Instalador de una línea de hermit:
#   curl -fsSL https://install.craozy.dev/hermit | sudo bash
# Para probarlo sin tocar los discos ni usar root:
#   curl -fsSL https://install.craozy.dev/hermit | bash -s -- --dry-run
#
# Baja get.sh del repo de hermit, que trae el resto y lee el teclado por su cuenta.
set -euo pipefail

main() {
  local guion
  guion=$(curl -fsSL https://raw.githubusercontent.com/craozy/hermit/main/get.sh) || {
    echo "Error: no se pudo descargar hermit." >&2
    exit 1
  }
  exec bash -c "$guion" hermit "$@"
}

main "$@"

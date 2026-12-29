#!/usr/bin/env bash
# Instalador de una línea de mosaiku:
#   curl -fsSL https://install.craozy.dev/mosaiku | bash
# Para pasarle opciones:
#   curl -fsSL https://install.craozy.dev/mosaiku | bash -s -- --dry-run
#
# Baja el repo de mosaiku y abre su instalador. La carpeta queda guardada: por ella
# trae las versiones nuevas "mosaiku upgrade".
set -euo pipefail

REPO="https://github.com/craozy/mosaiku.git"
DIR="${XDG_DATA_HOME:-$HOME/.local/share}/mosaiku-src"

corta() {
  echo "Error: $*" >&2
  exit 1
}

# Todo va en una función y se llama al final: si la descarga se corta, no corre nada a medias.
main() {
  [[ $EUID -ne 0 ]] || corta "corré esto con tu usuario, no como root."
  command -v pacman >/dev/null || corta "hace falta un sistema con pacman, como Arch o CachyOS."

  # Este script llega por un pipe, así que su entrada no es el teclado. Con /dev/tty
  # el instalador puede leer lo que escribís.
  local entrada=/dev/stdin
  if (: </dev/tty) 2>/dev/null; then entrada=/dev/tty; fi

  if ! command -v git >/dev/null; then
    echo "Falta git, lo instalo con pacman."
    sudo pacman -S --needed git <"$entrada"
  fi

  if [[ -e $DIR ]]; then
    [[ $(git -C "$DIR" remote get-url origin 2>/dev/null) == "$REPO" ]] ||
      corta "$DIR ya existe y no es de este instalador. Movelo o borralo y probá de nuevo."
    echo "Actualizando mosaiku…"
    git -C "$DIR" pull -q --ff-only ||
      corta "no se pudo actualizar $DIR. Si cambiaste algo ahí, guardalo y probá de nuevo."
  else
    echo "Descargando mosaiku en $DIR…"
    mkdir -p "$(dirname "$DIR")"
    git clone -q "$REPO" "$DIR"
  fi

  echo "Iniciando el instalador…"
  cd "$DIR"
  exec ./install.sh "$@" <"$entrada"
}

main "$@"

#!/usr/bin/env bash
# Instalador de una línea de smooty:
#   curl -fsSL https://install.craozy.dev/smooty | bash
# Para pasarle opciones:
#   curl -fsSL https://install.craozy.dev/smooty | bash -s -- --dry-run
#
# Baja el repo de smooty y abre su instalador, que necesita el resto de los archivos.
set -euo pipefail

REPO="https://github.com/craozy/smooty"
DIR="${XDG_CACHE_HOME:-$HOME/.cache}/smooty-install"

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
    echo "Actualizando smooty…"
    git -C "$DIR" fetch -q --depth 1 origin HEAD
    git -C "$DIR" reset -q --hard FETCH_HEAD
  else
    echo "Descargando smooty…"
    git clone -q --depth 1 "$REPO" "$DIR"
  fi

  echo "Iniciando el instalador…"
  cd "$DIR"
  exec ./install.sh "$@" <"$entrada"
}

main "$@"

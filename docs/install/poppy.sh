#!/usr/bin/env bash
# Instalador de una línea de Poppy:
#   curl -fsSL https://craozy.dev/install/poppy.sh | bash
# Para pasarle opciones:
#   curl -fsSL https://craozy.dev/install/poppy.sh | bash -s -- --dry-run
#
# Baja el repo de Poppy y abre su instalador guiado. La carpeta queda guardada: Poppy
# funciona desde ahí. Volver a correrlo lo actualiza y conserva tus datos.
set -euo pipefail

REPO="https://github.com/craozy/poppy.git"
DIR="${XDG_DATA_HOME:-$HOME/.local/share}/poppy"

corta() {
  echo "Error: $*" >&2
  exit 1
}

# Todo va en una función y se llama al final: si la descarga se corta, no corre nada a medias.
main() {
  [[ $EUID -ne 0 ]] || corta "corré esto con tu usuario, no como root."

  # Este script llega por un pipe, así que su entrada no es el teclado. Con /dev/tty
  # el instalador puede leer lo que escribís.
  local entrada=/dev/stdin
  if (: </dev/tty) 2>/dev/null; then entrada=/dev/tty; fi

  if ! command -v git >/dev/null; then
    command -v pacman >/dev/null || corta "hace falta git. Instalalo y probá de nuevo."
    echo "Falta git, lo instalo con pacman."
    sudo pacman -S --needed git <"$entrada"
  fi

  if [[ -e $DIR ]]; then
    [[ $(git -C "$DIR" remote get-url origin 2>/dev/null) == "$REPO" ]] ||
      corta "$DIR ya existe y no es de este instalador. Movelo o borralo y probá de nuevo."
    echo "Actualizando Poppy…"
    git -C "$DIR" pull -q --ff-only --autostash ||
      corta "no se pudo actualizar $DIR. Si cambiaste algo ahí, guardalo y probá de nuevo."
    [[ -z $(git -C "$DIR" ls-files -u) ]] ||
      corta "la actualización choca con cambios tuyos en $DIR. Resolvelos y probá de nuevo."
  else
    echo "Descargando Poppy en $DIR…"
    mkdir -p "$(dirname "$DIR")"
    git clone -q "$REPO" "$DIR"
  fi

  echo "Iniciando el instalador…"
  cd "$DIR"
  exec ./install.sh "$@" <"$entrada"
}

main "$@"

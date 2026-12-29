#!/usr/bin/env bash
# Instalador de una línea de kitty-studio:
#   curl -fsSL https://install.craozy.dev/kitty-studio | bash
# Para pasarle opciones:
#   curl -fsSL https://install.craozy.dev/kitty-studio | bash -s -- --dry-run
#
#   --yes      instala también los efectos de fondo y Voice Sync, sin preguntar
#   --dry-run  muestra lo que haría, sin hacer nada
#
# Baja la última versión publicada, comprueba su SHA-256 y la suma al lanzador de apps.
# Volver a correrlo actualiza el programa y conserva tus grabaciones y guiones.
set -euo pipefail

REPO="https://github.com/craozy/kitty-studio"
DIR="${XDG_DATA_HOME:-$HOME/.local/share}/kitty-studio/app"
PAQUETES=(ffmpeg python gcc qt6-declarative qt6-multimedia qt6-multimedia-ffmpeg libjpeg-turbo libpulse)

corta() {
  echo "Error: $*" >&2
  exit 1
}

# Todo va en una función y se llama al final: si la descarga se corta, no corre nada a medias.
main() {
  local si=0 simula=0 o
  for o in "$@"; do
    case $o in
      --yes) si=1 ;;
      --dry-run) simula=1 ;;
      *) corta "no conozco la opción $o. Están --yes y --dry-run." ;;
    esac
  done

  [[ $EUID -ne 0 ]] || corta "corré esto con tu usuario, no como root."
  command -v pacman >/dev/null || corta "hace falta un sistema con pacman, como Arch o CachyOS."
  [[ $(uname -m) == x86_64 ]] && grep -qw avx2 /proc/cpuinfo ||
    corta "hace falta un procesador x86-64 con AVX2."

  # Este script llega por un pipe, así que su entrada no es el teclado: se lee de /dev/tty.
  local entrada=/dev/null
  if (: </dev/tty) 2>/dev/null; then entrada=/dev/tty; fi

  # /releases/latest redirige a /releases/tag/vX.Y.Z
  local url version nombre faltan
  url=$(curl -fsSLI -o /dev/null -w '%{url_effective}' "$REPO/releases/latest") ||
    corta "no se pudo consultar la última versión."
  version=${url##*/v}
  [[ $version =~ ^[0-9]+(\.[0-9]+)+$ ]] || corta "no se encontró la última versión en $url."
  nombre="kitty-studio-$version-linux-x86_64"
  faltan=$(pacman -T "${PAQUETES[@]}" || true)

  if ((simula)); then
    echo "Versión:   $version"
    echo "Paquetes:  ${faltan:-ya están todos}" | paste -sd' '
    echo "Carpeta:   $DIR"
    echo "Opcional:  efectos de fondo (28 MB) y Voice Sync (90 MB)"
    echo "No se cambió nada."
    return
  fi

  if [[ -n $faltan ]]; then
    echo "Faltan paquetes, los instalo con pacman."
    # shellcheck disable=SC2086
    sudo pacman -S --needed $faltan <"$entrada"
  fi

  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  echo "Descargando kitty-studio $version…"
  curl -fsSL -o "$tmp/$nombre.tar.gz" "$REPO/releases/download/v$version/$nombre.tar.gz"
  curl -fsSL -o "$tmp/SHA256SUMS" "$REPO/releases/download/v$version/SHA256SUMS"
  (cd "$tmp" && sha256sum -c --quiet --strict --ignore-missing SHA256SUMS) ||
    corta "la descarga no coincide con su SHA-256. No se instaló nada."
  tar -xzf "$tmp/$nombre.tar.gz" -C "$tmp"

  # Se copia encima: Recordings/ y kitty-studio-library/ no vienen en la descarga y quedan igual.
  mkdir -p "$DIR"
  cp -a --remove-destination "$tmp/$nombre/." "$DIR/"
  "$DIR/desktop/install.sh" >/dev/null

  opcional "los efectos de fondo (descarga 28 MB)" "$DIR/fx/setup.sh"
  opcional "Voice Sync, el prompter que sigue tu voz (descarga 90 MB)" "$DIR/voice/setup.sh"

  echo
  echo "Listo: kitty-studio $version está en el lanzador de apps."
  echo "El programa, las grabaciones y los guiones quedan en $DIR"
}

# opcional QUÉ GUION: pregunta y lo instala. Sin teclado y sin --yes, lo deja para después.
opcional() {
  local r=n
  if ((si)); then
    r=s
  elif [[ $entrada == /dev/tty ]]; then
    read -rp "¿Instalar $1? [S/n] " r <"$entrada" || r=n
    r=${r:-s}
  fi
  if [[ $r == [sSyY]* ]]; then
    "$2" || echo "No se pudo instalar. El programa anda igual; para reintentar: $2" >&2
  else
    echo "Para instalar después $1: $2"
  fi
}

main "$@"

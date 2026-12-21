#!/usr/bin/env bash
set -euo pipefail

# Download official Windows NTS x64 PHP builds into a dedicated Windows runtime tree
# 8.3 = VS16, 8.4/8.5 = VS17 (matches ionCube VC16 / VC17 loaders)

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="${1:-${PROJECT_DIR}/.build-runtime/windows/bin/php}"
CACHE_DIR="${TMPDIR:-/tmp}/shieldpress-php-win"
SELECT_SERIES="${2:-all}"

mkdir -p "${OUT_DIR}" "${CACHE_DIR}"

fetch_zip() {
  local version="$1"
  local filename="$2"
  local base="https://downloads.php.net/~windows/releases"
  local zip_path="${CACHE_DIR}/${filename}"
  if [[ ! -s "${zip_path}" ]]; then
    # Superseded point releases move to archives/
    if ! curl -fL "${base}/${filename}" -o "${zip_path}"; then
      rm -f "${zip_path}"
      curl -fL "${base}/archives/${filename}" -o "${zip_path}"
    fi
  fi
  local dest="${OUT_DIR}/${version}"
  local stage
  stage="$(mktemp -d "${OUT_DIR}/.php-${version}-XXXXXX")"
  python3 - "${zip_path}" "${stage}" <<'PYZIP'
import sys
import zipfile
with zipfile.ZipFile(sys.argv[1]) as archive:
    archive.extractall(sys.argv[2])
PYZIP
  node - "${PROJECT_DIR}" "${stage}" <<'JS'
const fs = require("fs");
const path = require("path");
const [project, phpDir] = process.argv.slice(2);
const { cleanWindowsPhpIni } = require(path.join(project, "app/src/main/php-ini"));
const template = fs.readFileSync(path.join(project, "assets/php/windows/php.ini"), "utf8");
fs.writeFileSync(path.join(phpDir, "php.ini"), cleanWindowsPhpIni(template, phpDir));
for (const executable of ["php.exe", "php-cgi.exe", "php8.dll"]) {
  if (!fs.existsSync(path.join(phpDir, executable))) {
    throw new Error(`Incomplete Windows NTS PHP archive: ${executable} missing`);
  }
}
JS
  rm -rf "${dest}"
  mv "${stage}" "${dest}"
}

if [[ "${SELECT_SERIES}" == "all" || "${SELECT_SERIES}" == "8.3" ]]; then fetch_zip "8.3" "php-8.3.33-nts-Win32-vs16-x64.zip"; fi
if [[ "${SELECT_SERIES}" == "all" || "${SELECT_SERIES}" == "8.4" ]]; then fetch_zip "8.4" "php-8.4.27-1-nts-Win32-vs17-x64.zip"; fi
if [[ "${SELECT_SERIES}" == "all" || "${SELECT_SERIES}" == "8.5" ]]; then fetch_zip "8.5" "php-8.5.9-nts-Win32-vs17-x64.zip"; fi
echo "Prepared Windows PHP runtimes in ${OUT_DIR}"

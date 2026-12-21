#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BUILD_ROOT="${PROJECT_DIR}/.build-runtime/windows"
mkdir -p "${BUILD_ROOT}/bin"
bash "${PROJECT_DIR}/scripts/prepare-vc-redist.sh"

# PHP is prepared from clean Windows NTS archives. The legacy source bin/php
# directory may contain Ubuntu executables, shared objects and old PHP DLLs.
PHP_STAGE="$(mktemp -d "${BUILD_ROOT}/php-XXXXXX")"
trap 'rm -rf "${PHP_STAGE}"' EXIT
bash "${PROJECT_DIR}/scripts/prepare-windows-php.sh" "${PHP_STAGE}" all

# Copy the bundled Windows services and portable PHP tools without PHP itself.
rsync -a --delete --delete-excluded \
  --exclude='*.so' --exclude='*.so.*' --exclude='/php/' \
  --include='/mariadb/***' --include='/nginx/***' --include='/mkcert/***' \
  --include='/redis/***' --include='/phpmyadmin/***' --include='/wp-cli/***' \
  --include='/composer.phar' --exclude='*' \
  "${PROJECT_DIR}/bin/" "${BUILD_ROOT}/bin/"
rm -rf "${BUILD_ROOT}/bin/php"
mv "${PHP_STAGE}" "${BUILD_ROOT}/bin/php"

cd "${PROJECT_DIR}"
if [[ "${1:-}" == "--dir" ]]; then
  npx --no-install electron-builder --win --dir --x64 --publish never
else
  npx --no-install electron-builder --win nsis --x64 --publish never
fi

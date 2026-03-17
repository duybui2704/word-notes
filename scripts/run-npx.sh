#!/bin/bash
# Wrapper để Gradle/Android Studio tìm được npx (khi dùng nvm/fnm).
# Nếu không dùng nvm, đảm bảo npx có trong PATH mặc định (vd: /usr/local/bin).
set -e
if [ -n "$NPX_PATH" ]; then
  exec "$NPX_PATH" "$@"
fi
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  export NVM_DIR="$HOME/.nvm"
  . "$NVM_DIR/nvm.sh"
fi
if [ -s "$HOME/.fnm/fnm.sh" ]; then
  eval "$("$HOME/.fnm/fnm" env --shell bash)"
fi
exec npx "$@"

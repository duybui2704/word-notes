#!/bin/bash
# Wrapper để Gradle/Android Studio tìm được node (khi dùng nvm/fnm).
set -e
if [ -n "$NODE_PATH" ]; then
  exec "$NODE_PATH" "$@"
fi
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  export NVM_DIR="$HOME/.nvm"
  . "$NVM_DIR/nvm.sh"
fi
if [ -s "$HOME/.fnm/fnm.sh" ]; then
  eval "$("$HOME/.fnm/fnm" env --shell bash)"
fi
exec node "$@"

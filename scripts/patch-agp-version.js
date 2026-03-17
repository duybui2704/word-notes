#!/usr/bin/env node
/**
 * Ghi đè AGP trong @react-native/gradle-plugin thành 8.10.1
 * để tương thích Android Studio (latest supported 8.10.1).
 * Chạy sau mỗi npm install (postinstall).
 */
const fs = require('fs');
const path = require('path');

const tomlPath = path.join(
  __dirname,
  '..',
  'node_modules',
  '@react-native',
  'gradle-plugin',
  'gradle',
  'libs.versions.toml'
);

if (!fs.existsSync(tomlPath)) {
  process.exit(0);
}

let content = fs.readFileSync(tomlPath, 'utf8');
if (content.includes('agp = "8.12.0"')) {
  content = content.replace(/agp = "8\.12\.0"/, 'agp = "8.10.1"');
  fs.writeFileSync(tomlPath, content);
  console.log('[patch-agp] Đã đổi AGP 8.12.0 → 8.10.1 trong @react-native/gradle-plugin');
}

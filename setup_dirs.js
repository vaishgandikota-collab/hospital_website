/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const dirs = [
  'src/components/ui',
  'src/components/common',
  'src/components/forms',
  'src/features',
  'src/hooks',
  'src/lib',
  'src/services',
  'src/store',
  'src/styles',
  'src/types',
  'src/utils',
  'public/assets'
];

dirs.forEach(dir => {
  const fullPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`Created: ${dir}`);
  }
});

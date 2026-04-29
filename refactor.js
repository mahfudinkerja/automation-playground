import fs from 'fs';
import path from 'path';

const appPath = path.join(process.cwd(), 'src/App.tsx');
let content = fs.readFileSync(appPath, 'utf-8');

// Replace standard imports with lazy imports
const importRegex = /^import\s+(\w+)\s+from\s+['"\.]\.\/pages\/(\w+)['"];?/gm;
const imports = [];
let match;
while ((match = importRegex.exec(content)) !== null) {
  imports.push({ name: match[1], path: match[2] });
}

content = content.replace(importRegex, '');

// Append lazy declarations
const lazyDeclarations = imports.map(i => `const ${i.name} = lazy(() => import('./pages/${i.path}'));`).join('\n');

// Add React and Suspense imports
if (!content.includes('import { Suspense, lazy }')) {
  content = `import { Suspense, lazy } from 'react';\n` + content;
}

// Ensure lazy declarations are placed after other imports but before function App()
content = content.replace('function App() {', `${lazyDeclarations}\n\nfunction App() {`);

fs.writeFileSync(appPath, content);
console.log('App.tsx has been refactored for code splitting.');

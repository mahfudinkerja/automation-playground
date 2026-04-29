import fs from 'fs';
import path from 'path';

const appConfig = fs.readFileSync(path.join(process.cwd(), 'src/App.tsx'), 'utf-8');

// parse lazy imports
const components = [];
const lazyRegex = /const (\w+) = lazy(?:.*)\('\.\/pages\/(.*)'\)\);/g;
let match;
while ((match = lazyRegex.exec(appConfig)) !== null) {
  if (match[1] !== 'Home' && match[1] !== 'MasterMenu') {
    components.push({ name: match[1], file: match[2] });
  }
}

const masterContent = `import React, { Suspense, lazy } from 'react';
import { useTestStatus } from '../contexts/TestStatusContext';

${components.map(c => `const ${c.name} = lazy(() => import('./${c.file}'));`).join('\n')}

const componentsList = [
${components.map(c => `  { name: '${c.name}', component: <${c.name} /> }`).join(',\n')}
];

export default function MasterMenu() {
  const { toggleStatus, statusMap } = useTestStatus();

  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-24">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-indigo-200 bg-indigo-50 leading-relaxed">
        <h2 className="text-3xl font-black mb-4 text-indigo-900" data-testid="master-title">Monolithic Master Test Page</h2>
        <p className="text-indigo-800 font-medium">
          Welcome to the Master Menu! All 50+ scenarios are rendered vertically below on this single page. 
          You can write a single, massive E2E script that scrolls down and systematically automates every scenario without ever navigating to a different URL.
        </p>
      </div>

      <div className="space-y-20">
        {componentsList.map((item, index) => {
           // We derive a generic path id based on the component name (e.g. LoginForm -> loginform)
           // But since check status relies on exact paths, we just provide the visual container here.
           return (
             <div key={item.name} className="relative border-2 border-slate-200 rounded-2xl p-8 bg-slate-50 overflow-hidden" data-testid={\`master-section-\${item.name.toLowerCase()}\`}>
               <div className="absolute top-0 right-0 bg-slate-800 text-white px-4 py-1 rounded-bl-xl text-xs font-bold tracking-widest uppercase">
                  Scenario {index + 1} : {item.name}
               </div>
               
               <Suspense fallback={<div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-4 py-1"><div className="h-4 bg-slate-300 rounded w-3/4"></div></div></div>}>
                 <div className="mt-4 pointer-events-auto">
                   {item.component}
                 </div>
               </Suspense>
             </div>
           );
        })}
      </div>
    </div>
  );
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src/pages/MasterMenu.tsx'), masterContent);
console.log('MasterMenu.tsx monolithic version created successfully!');

const fs = require('fs');
const path = require('path');

const walk = (dir, callback) => {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
};

const replacements = [
  [/bg-zinc-900/g, 'bg-white'],
  [/bg-black/g, 'bg-stone-50'],
  [/bg-zinc-800\/50/g, 'bg-stone-50'],
  [/bg-zinc-800/g, 'bg-stone-100'],
  [/bg-zinc-700/g, 'bg-stone-200'],
  
  [/text-white/g, 'text-stone-900'],
  [/text-zinc-500/g, 'text-stone-500'],
  [/text-zinc-400/g, 'text-stone-600'],
  [/text-zinc-300/g, 'text-stone-700'],
  
  [/border-white\/5/g, 'border-stone-100'],
  [/border-white\/10/g, 'border-stone-200'],
  [/border-zinc-700/g, 'border-stone-200'],
  [/border-zinc-600/g, 'border-stone-300'],
  
  [/text-orange-500/g, 'text-orange-600'],
  [/bg-orange-500\/10/g, 'bg-orange-50'],
  [/border-orange-500\/20/g, 'border-orange-200'],
  [/border-orange-500\/50/g, 'border-orange-300'],
  [/hover:bg-orange-500\/10/g, 'hover:bg-orange-50'],
  [/hover:border-orange-500\/50/g, 'hover:border-orange-300'],
  [/shadow-orange-900\/20/g, 'shadow-orange-600/30'],

  [/bg-green-500\/10/g, 'bg-green-100'],
  [/border-green-500\/20/g, 'border-green-200'],
  [/text-green-400/g, 'text-green-700'],
  [/text-green-500/g, 'text-green-600'],

  [/bg-red-500\/10/g, 'bg-red-100'],
  [/border-red-500\/20/g, 'border-red-200'],
  [/text-red-400/g, 'text-red-700'],
  [/text-red-500/g, 'text-red-600'],

  [/bg-blue-500\/10/g, 'bg-blue-100'],
  [/border-blue-500\/20/g, 'border-blue-200'],
  [/text-blue-400/g, 'text-blue-800'],
  [/text-blue-500/g, 'text-blue-600'],

  [/bg-purple-500\/10/g, 'bg-purple-100'],
  [/border-purple-500\/20/g, 'border-purple-200'],
  [/text-purple-400/g, 'text-purple-700'],
  [/text-purple-500/g, 'text-purple-600'],

  // some other dark mode fixes that I did manually
  [/bg-black\/80/g, 'bg-stone-900/60'],
];

walk('./src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    replacements.forEach(([regex, replacement]) => {
      content = content.replace(regex, replacement);
    });

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${filePath}`);
    }
  }
});

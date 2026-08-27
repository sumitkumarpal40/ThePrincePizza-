const fs = require('fs');
let code = fs.readFileSync('src/pages/Menu.tsx', 'utf8');

if (!code.includes('Heart')) {
  // this is wrong, Heart is used in code, but not imported
}
code = code.replace(
  `import { Search, SlidersHorizontal, Leaf, Drumstick } from 'lucide-react';`,
  `import { Search, SlidersHorizontal, Leaf, Drumstick, Heart } from 'lucide-react';`
);

if (!code.includes('import toast from')) {
  code = code.replace(
    `import { motion } from 'motion/react';`,
    `import { motion } from 'motion/react';\nimport toast from 'react-hot-toast';`
  );
}

fs.writeFileSync('src/pages/Menu.tsx', code);

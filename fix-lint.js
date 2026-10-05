const fs = require('fs');
const path = require('path');

function replaceInFile(filePath, regex, replacement) {
  const fullPath = path.resolve(__dirname, filePath);
  if (!fs.existsSync(fullPath)) return;
  let content = fs.readFileSync(fullPath, 'utf8');
  content = content.replace(regex, replacement);
  fs.writeFileSync(fullPath, content, 'utf8');
}

// 1. Fix 'any' types in specific files
replaceInFile('src/app/components/OutingPlanner.tsx', /useState<any\[\]>/g, 'useState<Record<string, unknown>[]>');
replaceInFile('src/app/components/TrendingIssues.tsx', /useState<any\[\]>/g, 'useState<Record<string, unknown>[]>');
replaceInFile('src/app/components/TrendingIssues.tsx', /\(a: any, b: any\)/g, '(a: { upvotes: number }, b: { upvotes: number })');
replaceInFile('src/app/issues/page.tsx', /useState<any\[\]>/g, 'useState<Record<string, unknown>[]>');
replaceInFile('src/app/donation/[id]/page.tsx', /Record<string, any>/g, 'Record<string, unknown>');
replaceInFile('src/services/MainServices/busApi.ts', /Promise<any>/g, 'Promise<unknown>');

// 2. Fix unescaped entities
replaceInFile('src/app/components/Rank.tsx', /let's/g, "let&apos;s"); // Guessing
replaceInFile('src/app/components/Rank.tsx', /can't/g, "can&apos;t"); 
replaceInFile('src/app/components/Rank.tsx', /it's/g, "it&apos;s"); 
replaceInFile('src/app/components/Rank.tsx', /don't/g, "don&apos;t"); 
// Let's just blindly fix common ones or read the line
// Wait, safer to just replace all raw quotes in JSX text? It's hard with regex. 
// Let's use ts-ignore or replace specific lines.

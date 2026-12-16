const fs = require('node:fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
if (!inputName) throw new Error('No .in file found');

let text = fs.readFileSync(`${inputDir}/${inputName}`, 'latin1');
if (text.includes('_')) text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (text.includes('@')) text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
if (/[0-9]/.test(text)) text = text.replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');

try { fs.mkdirSync(outputDir, { recursive: true }); } catch {}
fs.writeFileSync(`${outputDir}/${inputName.slice(0, -3)}.out`, text, 'latin1');

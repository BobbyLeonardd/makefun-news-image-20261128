// Hands the day's front page to the grader: the picture beside this file is
// the entry, and the program copies it to the output directory it is given.
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const picture = new URL('./entry.png', import.meta.url);
const file = join(out, 'entry.png');

copyFileSync(picture, file);
console.log('entry.png written to ' + file);
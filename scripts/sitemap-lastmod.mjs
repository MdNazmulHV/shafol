import {execSync} from 'node:child_process';
const d=execSync('git log -1 --format=%cs').toString().trim();
console.log(d);

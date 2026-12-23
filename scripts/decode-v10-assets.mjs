import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const dir='public/v10/assets';
for (const f of readdirSync(dir)) if (f.endsWith('.b64')) writeFileSync(join(dir,f.slice(0,-4)), Buffer.from(readFileSync(join(dir,f),'utf8'),'base64'));

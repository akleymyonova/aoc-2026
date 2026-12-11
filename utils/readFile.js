import {readFileSync} from 'fs';
import {fileURLToPath} from 'url';
import {dirname, join} from 'path';

export function readFile(filename) {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);

    return readFileSync(join(__dirname, './input', `${filename}.txt`), 'utf-8');
}
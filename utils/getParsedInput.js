import {readFileSync} from 'fs';
import {fileURLToPath} from 'url';
import {dirname, join} from 'path';
import { parseTxtFile } from './parseTxtFile.js'

export function getParsedInput(filename) {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);

    const input = readFileSync(join(__dirname, './input', `${filename}.txt`), 'utf-8');
    const parsedInput = parseTxtFile(input);

    return parsedInput;
}
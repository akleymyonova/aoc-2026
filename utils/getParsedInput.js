import { readFile } from './readFile.js';
import { parseTxtFile } from './parseTxtFile.js'

export function getParsedInput(filename) {
    const input = readFile(filename);
    const parsedInput = parseTxtFile(input);

    return parsedInput;
}
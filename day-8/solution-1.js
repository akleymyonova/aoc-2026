import { getParsedInput } from '../utils/getParsedInput.js';

const input = getParsedInput('day-8');

const seed = input[0].slice(6);
const passwordStart = +input[1].slice(16);
const passwordLength = +input[2].slice(17);

let line = seed;
let iterator = 1;

while(line.length < passwordStart + passwordLength) {
    const substr = line.slice(iterator - 1, 2 * iterator - 1);
    for (let i = substr.length - 1; i >= 0; i--) {
        line += substr[i]
    }
    iterator++;
}

const password = line.slice(passwordStart - 1, passwordStart + passwordLength - 1)

console.log(password)
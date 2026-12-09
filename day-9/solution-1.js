import { getParsedInput } from '../utils/getParsedInput.js';
import fs from 'node:fs/promises';

const gridLines = getParsedInput('day-9');

const grid = gridLines.map(line => line.split(''));

const MICROSECONDS = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13
}

const gridSize = grid.length;

grid[0][0] = 'F';
grid[0][gridSize - 1] = '7';
grid[gridSize - 1][0] = 'L';
grid[gridSize - 1][gridSize - 1] = 'J';

let filled = -1;
while(filled !== 0) {
    filled = fillEmpty();
}

console.log(grid)

const printingTime = calculatePrintingTime();

console.log(printingTime)

function fillEmpty() {
    let filled = 0;
    let item;

    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            item = grid[i][j];
            if (item !== '.') continue;

            const left = j - 1 >= 0 ? grid[i][j - 1] : null;
            const right = j + 1 < gridSize ? grid[i][j + 1] : null;
            const top = i - 1 >= 0 ? grid[i - 1][j] : null;
            const bottom = i + 1 < gridSize ? grid[i + 1][j] : null;

            // -
            if (['-', 'F', 'L'].includes(left) && ['-', '7', 'J'].includes(right)) {
                grid[i][j] = '-';
                filled++;
                continue;
            }

            if ((!top || ['-', 'L', 'J', '#'].includes(top)) && (!bottom || ['-', '7', 'F', '#'].includes(bottom))) {
                grid[i][j] = '-';
                filled++;
                continue;
            }

            // |
            if (['|', 'F', '7'].includes(top) && ['|', 'L', 'J'].includes(bottom)) {
                grid[i][j] = '|';
                filled++;
                continue;
            }

            if ((!left || ['7', 'J', '|', '#'].includes(left)) && (!right || ['F', 'L', '|', '#'].includes(right))) {
                grid[i][j] = '|';
                filled++;
                continue;
            }

            // 7
            if (left && bottom) {
                if ((!top || ['#', 'L', 'J', '-'].includes(top)) && (!right || ['#', 'F', 'L', '|'].includes(right))) {
                    if (!['F', '#', '-', '7'].includes(bottom) && !['|', '#', 'J', '7'].includes(left)) {
                        grid[i][j] = '7';
                        filled++;
                        continue;
                    }
                }
            }

            if (['L', 'F', '-'].includes(left) && ['|', 'J', 'L'].includes(bottom)) {
                grid[i][j] = '7';
                filled++;
                continue;
            }

            // F
            if (right && bottom) {
                if ((!top || ['#', 'J', 'L', '-'].includes(top)) && (!left || ['7', 'J', '#', '|'].includes(left))) {
                    if (!['F', '#', '7', '-'].includes(bottom) && !['F', 'L', '|', '#'].includes(right)) {
                        grid[i][j] = 'F';
                        filled++;
                        continue;
                    }
                }
            }

            if (['7', '-', 'J'].includes(right) && ['|', 'L', 'J'].includes(bottom)) {
                grid[i][j] = 'F';
                filled++;
                continue;
            }

            // J
            if (top && left) {
                if ((!right || ['#', 'F', 'L', '|'].includes(right)) && (!bottom || ['#', 'F', '7', '-'].includes(bottom))) {
                    if (!['L', 'J', '-', '#'].includes(top) && !['7', '|', '#', 'J'].includes(left)) {
                        grid[i][j] = 'J';
                        filled++;
                        continue;
                    }
                }
            }

            if (['L', '-', 'F'].includes(left) && ['|', '7', 'F'].includes(top)) {
                grid[i][j] = 'J';
                filled++;
                continue;
            }


            // L
            if (top && right) {
                if ((!left || ['#', '|', '7', 'J'].includes(left)) && (!bottom || ['#', '-', 'F', '7'].includes(bottom))) {
                    if (!['#', '-', 'L', 'J'].includes(top) && !['#', '|', 'F', 'L'].includes(right)) {
                        grid[i][j] = 'L';
                        filled++;
                        continue;
                    }
                }
            }

            if (['7', '-', 'J'].includes(right) && ['|', '7', 'F'].includes(top)) {
                grid[i][j] = 'L';
                filled++;
                continue;
            }
        }
    }

    return filled;
}

function calculatePrintingTime() {
    let printingTime = 0;
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (grid[i][j] === '.' || grid[i][j] === '#') continue;

            const positionFactor = 1 + i + j * 1000;
            if (!MICROSECONDS[grid[i][j]]) {
                console.log('ddsdd')
            }
            printingTime += positionFactor * MICROSECONDS[grid[i][j]]
        }
    }
    return printingTime;
}

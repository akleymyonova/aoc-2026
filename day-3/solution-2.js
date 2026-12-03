import { getParsedInput } from '../utils/getParsedInput.js'

const TREE = '#';

const forest = getParsedInput('day-3');

const trees = [];
let squares = 0;

for (let line of forest) {
    const treesInLine = findTreesInLine(line);
    trees.push(treesInLine);
}

const normalSquares = findNormalSquares();
squares += normalSquares;

const extraSquares = findExtraSquares();
squares += extraSquares;

function findExtraSquares() {
    let extraSquares = 0;
    for (let [treeLineInd, treeLine] of trees.entries()) {
        if (treeLine.length === 0) continue;

        for (let i = 0; i < treeLine.length; i++) {
            const baseItem = treeLine[i];

            for(let lineInd = treeLineInd + 1; lineInd < trees.length; lineInd++) {
                const currentNextLine = trees[lineInd];
                if (currentNextLine.length === 0) continue;

                const lineDistance = Math.abs(treeLineInd - lineInd);
                for (let item of currentNextLine) {
                    const distance = baseItem - item;
                    if (distance <= 0 || treeLineInd + distance >= trees.length || lineInd + distance >= trees.length) continue;
                    if (
                        trees[treeLineInd + distance].includes(baseItem + lineDistance) &&
                        trees[lineInd + distance].includes(item + lineDistance)
                    ) extraSquares++;
                }
            }
        }
    }
    return extraSquares;
}

function findNormalSquares() {
    let normalSquares = 0;
    for (let [treeLineInd, treeLine] of trees.entries()) {
        if (treeLine.length < 2) continue;

        for (let i = 0; i < treeLine.length - 1; i++) {
            for (let j = i + 1; j < treeLine.length; j++) {
                const pair = [treeLine[i], treeLine[j]];
                const distance = treeLine[j] - treeLine[i];

                if (treeLineInd + distance < trees.length && trees[treeLineInd + distance].includes(pair[0]) && trees[treeLineInd + distance].includes(pair[1])) squares++;
            }
        }
    }
    return normalSquares;
}

function findTreesInLine(line) {
    const trees = [];
    for (let i = 0; i < line.length; i++) {
        if (line[i] === TREE) trees.push(i);
    }
    return trees;
}

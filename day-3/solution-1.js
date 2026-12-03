import { getParsedInput } from '../utils/getParsedInput.js'

const TREE = '#';

const forest = getParsedInput('day-3-test');

const trees = [];
let squares = 0;

for (let line of forest) {
    const treesInLine = findTreesInLine(line);
    trees.push(treesInLine);
}

for (let [treeLineInd, treeLine] of trees.entries()) {
    if (treeLine.length < 2) continue;

    for (let i = 0; i < treeLine.length - 1; i++) {
        for (let j = i + 1; j < treeLine.length; j++) {
            const pair = [treeLine[i], treeLine[j]];
            const distance = treeLine[j] - treeLine[i];

            if (treeLineInd + distance >= trees.length) continue;

            if (trees[treeLineInd + distance].includes(pair[0]) && trees[treeLineInd + distance].includes(pair[1])) squares++;
        }
    }
}

console.log(squares)

function findTreesInLine(line) {
    const trees = [];
    for (let i = 0; i < line.length; i++) {
        if (line[i] === TREE) trees.push(i);
    }
    return trees;
}

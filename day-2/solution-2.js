import { getParsedInput } from '../utils/getParsedInput.js'

const program = getParsedInput('day-2')[0].split('');

const chunk = 'roygbv';

const chunkIndex = chunk.split('').reduce((acc, cur, ind) => {acc[cur] = ind; return acc;}, {});

let sum = 0;

let waypoints = chunk.repeat(10);
let waypointIndex = 0;
let change = 0;

const instructions = sortInstructions(program)

instructions.split('').forEach((item) => {
    const nextChunkIndex = chunkIndex[item];

    change = waypointIndex % chunk.length >= nextChunkIndex ?
        (chunk.length - waypointIndex % chunk.length) + nextChunkIndex :
        nextChunkIndex - waypointIndex % chunk.length;

    sum += change;
    waypointIndex += change;

    if (waypointIndex + chunk.length >= waypoints.length) {
        waypoints += chunk.repeat(10)
    }
})

console.log('sum', sum)

function sortInstructions(instructions) {
    let oldInstructions = instructions
    let newInstructions = '';

    const furthestIndexes = getFurthestIndexes();

    for (let ind of furthestIndexes) {
        const { instruction, times } = findInstructionsByChunkIndex(oldInstructions, ind);
        if (instruction) {
            newInstructions += instruction.repeat(times);
            oldInstructions = clearInstructions(oldInstructions, instruction);
        }
    }

    return newInstructions;
}

function clearInstructions(instructions, operationToRemove) {
    return instructions.filter(item => item !== operationToRemove);
}

function findInstructionsByChunkIndex(instructions, index) {
    const exists = instructions.findIndex(item => item === chunk[index]);

    return exists === -1 ? 
        { instruction: undefined, times: 0 } :
        { instruction: chunk[index], times: (instructions.join().match(new RegExp(chunk[index], 'g')) || []).length }
}

function getFurthestIndexes() {
    const furthestIndexes = [0];
    for (let i = chunk.length - 1; i > 0; i-- ) {
        furthestIndexes.push(i);
    }
    return furthestIndexes;
}

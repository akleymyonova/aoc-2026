import { getParsedInput } from '../utils/getParsedInput.js';

const instructions = getParsedInput('day-4');

let sum = 0;

for (let instruction of instructions) {
    const sequence = findShortestSequence(instruction);
    sum += sequence.length
}
console.log(sum);

function findShortestSequence(instruction) {
    let sequence = '';

    for (let seqLength = 1; seqLength <= instruction.length; seqLength++) {
        sequence = instruction.slice(0, seqLength);

        const instructionMatch = getSequenceMatchInstruction(instruction, sequence);
        if (instructionMatch.isMatch) {
            sequence = instructionMatch.fullSequence;
            break;
        }
    }

    return sequence;
}

function getSequenceMatchInstruction(instruction, sequence) {
    let isMatch = true;
    let fullSequence = sequence;

    for (let i = 0; i < instruction.length; i+=fullSequence.length) {
        const subInstruction = instruction.slice(i, i + fullSequence.length);

        for (let j = 0; j < subInstruction.length; j++) {
            if (fullSequence[j] === '?' && subInstruction[j] === '?') continue;

            if (fullSequence[j] === '?') fullSequence = fullSequence.slice(0, j) + subInstruction[j] + fullSequence.slice(j + 1);

            if (subInstruction[j] === fullSequence[j] || subInstruction[j] === '?') continue;
            else {
                isMatch = false;
                break;
            }
        }

        if (!isMatch) break;
    }

    return isMatch ? { isMatch, fullSequence } : { isMatch };
}
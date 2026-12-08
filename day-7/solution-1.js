import { getParsedInput } from '../utils/getParsedInput.js';

const instructions = getParsedInput('day-7');

const instructionsByItem = {};

instructions.forEach(instruction => {
    const item = instruction.split(' ')[0];
    if (!instructionsByItem[item]) instructionsByItem[item] = instruction;
})

const knownCoordinates = {};

const val = useInstruction(instructionsByItem['TC']);
console.log(val)


function useInstruction(instruction) {
    if (instruction.includes('is at')) {
        const [item, coordinates] = instruction.split(' is at ');

        let [x, y] = coordinates.split(',');
        x = +x;
        y = +y;
        knownCoordinates[item] = { x, y };
        return {
            item,
            x,
            y
        }
    }

    if (instruction.includes('is between')) {
        const [item, between] = instruction.split(' is between ');
        const [between1, between2] = between.split(' and ');
        
        if (!knownCoordinates[between1]) {
            useInstruction(instructionsByItem[between1]);
        }

        if (!knownCoordinates[between2]) {
            useInstruction(instructionsByItem[between2]);
        }

        const between1Coordinates = knownCoordinates[between1];
        const between2Coordinates = knownCoordinates[between2];

        const x = (between1Coordinates.x + between2Coordinates.x) / 2;
        const y = (between1Coordinates.y + between2Coordinates.y) / 2;

        knownCoordinates[item] = { x, y };

        if (item === 'HVQP') console.log(x, y)

        return {
            item,
            x,
            y
        }
    }

    // is __ from __

    const [item, coordinatesFromItem] = instruction.split(' is ');
    const [relativeCoordinates, baseItem] = coordinatesFromItem.split(' from ');

    if (!knownCoordinates[baseItem]) {
        useInstruction(instructionsByItem[baseItem]);
    }

    const [relativeX, relativeY] = relativeCoordinates.split(',');
    const x = knownCoordinates[baseItem].x + (relativeX.startsWith('+') ? 1 : -1) * +relativeX.slice(1);
    const y = knownCoordinates[baseItem].y + (relativeY.startsWith('+') ? 1 : -1) * +relativeY.slice(1);
    
    knownCoordinates[item] = { x, y };
    return {
        item,
        x,
        y
    }
}
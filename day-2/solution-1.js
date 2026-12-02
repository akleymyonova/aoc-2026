import { getParsedInput } from '../utils/getParsedInput.js'

const program = getParsedInput('day-2')[0];

const chunk = 'roygbv';

const chunkIndex = chunk.split('').reduce((acc, cur, ind) => {acc[cur] = ind; return acc;}, {});

let sum = 0;

let waypoints = chunk.repeat(10);
let waypointIndex = 0;
let change = 0;

program.split('').forEach((item) => {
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




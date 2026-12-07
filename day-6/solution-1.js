import { getParsedInput } from '../utils/getParsedInput.js';

const instructions = getParsedInput('day-6');

const knownConnections = {};
const grid = [];

let alreadyUsed = [];
let corners;

instructions.forEach(instruction => {
    const { item, connections } = parseInstruction(instruction);

    connections.forEach(connection => {
        setConnection(knownConnections, item, connection);
        setConnection(knownConnections, connection, item);
    });
})

const gridSize = Math.sqrt(Object.keys(knownConnections).length);
fillEmptyGrid(gridSize);

corners = findCorners();

generateGrid(gridSize);

const half = Math.floor(gridSize / 2);
console.log(grid[half][half])


function fillEmptyGrid() {
    for (let i = 0; i < gridSize; i++) {
        grid.push(Array(gridSize));
    }
}



function generateGrid() {
    fillFrame(0, 0, corners[1])

    const item = findUnusedIntersection(grid[0][1], grid[1][0]);

    fillRest(1, 1, item)
}

function fillFrame(x, y, item) {
    grid[x][y] = item;
    alreadyUsed.push(item);

    let nextX, nextY, nextItem;

    if (x === 0) {
        if (y !== gridSize - 1) {
            nextX = x;
            nextY = y + 1;
        } else {
            nextX = x + 1;
            nextY = y;
        }
    } else if (y === gridSize - 1) {
        if (x !== gridSize - 1) {
            nextX = x + 1;
            nextY = y;
        } else {
            nextX = x;
            nextY = y - 1;
        }
    } else if (x === gridSize - 1) {
        if (y > 0) {
            nextX = x;
            nextY = nextY = y - 1
        } else {
            nextX = x - 1;
            nextY = y;
        }
    } else {
        // y === 0
        nextY = y;
        nextX = x - 1;
    }

    if (x === 40 && y === 0) {
        console.log('here');
    }

    if (nextX === undefined || nextY === undefined || (nextX === 0 && nextY === 0)) {
        return;
    }

    if (isCorner(item)) nextItem = knownConnections[item].filter(item => !alreadyUsed.includes(item))[0];
    else {
        const isNextItemCorner = 
            (nextX === 0 && nextY === gridSize - 1) ||
            (nextX === gridSize - 1 && nextY === gridSize - 1) ||
            (nextX === gridSize - 1 && nextY === 0);
        
        let connections = knownConnections[item];
        const intendedConnectionsLength = isNextItemCorner ? 2 : 3;
        nextItem = connections.find(connection => {
            return !alreadyUsed.includes(connection) && knownConnections[connection].length === intendedConnectionsLength
        })
    }
    
    fillFrame(nextX, nextY, nextItem);
}

function fillRest(x, y, item) {
    grid[x][y] = item;
    alreadyUsed.push(item);

    let nextX, nextY;
    if (y === gridSize - 2) {
        nextY = 1;
        nextX = x + 1
    } else {
        nextY = y + 1;
        nextX = x;
    }

    if (nextX === gridSize - 1) return;

    const nextItem = findUnusedIntersection(grid[nextX - 1][nextY], grid[nextX][nextY - 1]);

    if (nextItem === '2026') console.log(nextX, nextY);

    fillRest(nextX, nextY, nextItem);
}

function findUnusedIntersection(itemA, itemB) {
    const connectionsA = knownConnections[itemA];
    const connectionsB = knownConnections[itemB];

    if (!connectionsA || !connectionsB) {
        console.log('here')
    }

    return connectionsA.find(item => !alreadyUsed.includes(item) && connectionsB.includes(item));
}


function isCorner(item) {
    return knownConnections[item].length === 2;
}

function findCorners() {
    const corners = [];
    Object.entries(knownConnections).forEach(([item, connections]) => {
        if (connections.length === 2) corners.push(item);
    })
    return corners;
}

function setConnection(allConnections, item, connection) {
    if (allConnections[item]) allConnections[item].push(connection);
    else allConnections[item] = [connection];
}

function parseInstruction(instruction) {
    const [item, connections] = instruction.split('-');
    return {
        item,
        connections: connections.split(',')
    }
}
import { readFile } from '../utils/readFile.js';

let alreadyPassed = [];

const DOWN = 'D', RIGHT = 'R', UP = 'U', LEFT = 'L', ROBOT = '@', SHELTER = 'S';

const input = readFile('day-10');

const fields = input.split(`

`).map(field => field.split('\n').map(line => line.split('')));

let result = 1;

fields.forEach(findPossibleWays)

console.log(result)



function findPossibleWays(field) {
    alreadyPassed = [];
    const robotsCoordinates = [];
    const shelterCoordinates = [];

    field[1].forEach((item, index) => {
        if (item === ROBOT) {
            robotsCoordinates.push({
                x: 1,
                y: index
            })
        }
    })

    field[field.length - 2].forEach((item, index) => {
        if (item === SHELTER) {
            shelterCoordinates.push({
                x: field.length - 2,
                y: index
            })
        }
    })

    // const result = getNextStep(field, robotsCoordinates[0], shelterCoordinates[0], '');

    let sum = 0;

    robotsCoordinates.forEach((robot, index) => {
        const possiblePaths = [];
        const result = getNextStep(field, robot, shelterCoordinates[index], '', possiblePaths);
        console.log(possiblePaths);
        sum += Math.max(...possiblePaths.map(paths => paths.length))
        // sum +=
        // sum += result.filter(res => res.found).reduce((acc, cur) => Math.max(cur.path.length, cur), 0);
    })

    result *= sum
}

function getNextStep(field, robotCoordinates, shelter, prevPath, possiblePaths) {
    alreadyPassed.push(`${robotCoordinates.x},${robotCoordinates.y}`);

    if (robotCoordinates.x === shelter.x && robotCoordinates.y === shelter.y) {
        possiblePaths.push(prevPath);
        return {
            found: true,
            path: prevPath
        }
    }

    const top = robotCoordinates.x > 0 ? { x: robotCoordinates.x - 1, y : robotCoordinates.y, path: UP } : null;
    const left = robotCoordinates.y > 0 ? { x: robotCoordinates.x, y: robotCoordinates.y - 1, path: LEFT } : null;
    const right = robotCoordinates.y < shelter.y ? { x: robotCoordinates.x, y: robotCoordinates.y + 1, path: RIGHT } : null;
    const bottom = robotCoordinates.x < shelter.y ? { x: robotCoordinates.x + 1, y : robotCoordinates.y, path: DOWN } : null;

    const possibleWays = [top, left, right, bottom].filter(way => way !== null && field[way.x][way.y] !== '#' && !alreadyPassed.includes(`${way.x},${way.y}`));
    if (possibleWays.length === 0) {
        return {
            found: false
        }
    }

    const results = possibleWays.map(way => {
        const result = getNextStep(field, way, shelter, `${prevPath}${way.path}`, possiblePaths);

        if (result.found) {
            possibleWays.push(result.path)
        }

        return result;
    })

    return results.some(res => res.found) ? { found: true, path: results.find(res => res.found).path } : { found: false }

    // console.log(results)
}



// console.log(fields)
import { getParsedInput } from '../utils/getParsedInput.js'

const parsedInput = getParsedInput('day-1');

function findThreeLeastFrequent(input) {
    const frequency = {};

    for (let value of input) {
        if (frequency[value]) frequency[value] ++;
        else frequency[value] = 1
    }

    const threeLeastFrequent = [];

    Object.entries(frequency).forEach(([number, freq]) => {
        if (threeLeastFrequent.length === 0) {
            threeLeastFrequent.push(number);
            return;
        }

        for (let [index, frequentNum] of threeLeastFrequent.entries()) {
            if (freq < frequency[frequentNum]) {
                threeLeastFrequent.splice(index, 0, number);
                threeLeastFrequent.splice(3,1);
                break;
            }
        }
    })

    return threeLeastFrequent;
}

const threeLeastFrequent = findThreeLeastFrequent(parsedInput);
const result = threeLeastFrequent.reduce((acc, cur) => acc * cur)

console.log('result', result)
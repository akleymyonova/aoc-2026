import { getParsedInput } from '../utils/getParsedInput.js'

const parsedInput = getParsedInput('day-1');

function findThreeMostFrequent(input) {
    const frequency = {};

    for (let value of input) {
        if (frequency[value]) frequency[value] ++;
        else frequency[value] = 1
    }

    const threeMostFrequent = [];

    Object.entries(frequency).forEach(([number, freq]) => {
        if (threeMostFrequent.length === 0) {
            threeMostFrequent.push(number);
            return;
        }

        for (let [index, frequentNum] of threeMostFrequent.entries()) {
            if (freq > frequency[frequentNum]) {
                threeMostFrequent.splice(index, 0, number);
                threeMostFrequent.splice(3,1);
                break;
            }
        }
    })

    return threeMostFrequent;
}

const threeMostFrequent = findThreeMostFrequent(parsedInput);
const result = threeMostFrequent.reduce((acc, cur) => acc * cur)

console.log('result', result)
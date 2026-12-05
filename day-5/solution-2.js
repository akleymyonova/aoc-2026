import { getParsedInput } from '../utils/getParsedInput.js';

const buttons = getParsedInput('day-5')[0].split(' ').map(item => item.slice(1, item.length - 1));

const results = {};

let index = 1;
let prevItemsCount = 0;

const alreadyCalculatedMap = new Map();
while(true) {
    prevItemsCount = Object.keys(results).length;

    recursion(0, '', index);

    alreadyCalculatedMap.clear();
    if (prevItemsCount === Object.keys(results).length) break;
    index++;
}


const sum = Object.keys(results).reduce((acc,cur) => acc+ +cur, 0);

console.log(results, sum)


function recursion(res, path, left) {
    if (left === 0) {
        results[res] = path;
        return;
    }

    buttons.forEach(button => {
        const newResult = useButton(res, button);
        const alreadyCalculated = alreadyCalculatedMap.get(newResult);
        if (alreadyCalculated && alreadyCalculated.includes(left)) {
            return recursion(newResult, path ? `${path} ${button}` : button, 0);
        }
        alreadyCalculatedMap.set(newResult, alreadyCalculated ? [...alreadyCalculated, left] : [left]);
        recursion(newResult, path ? `${path} ${button}` : button, left - 1)
    })
}


function useButton(input, button) {
    let newValue = 0;
    if (button.startsWith('*')) {
        newValue = input * +button.slice(1);
    } else if (button.startsWith('/')) {
        newValue = Math.floor(input / +button.slice(1));
    } else if (button === 'oct') {
        newValue = +input.toString(8);
    } else if (button === 'bksp') {
        newValue = input < 10 ? 0 : Math.floor(input / 10);
    } else if (button.includes('->')) {
        const [from, to] = button.split('->');
        newValue = Number(input.toString().replaceAll(new RegExp(from, 'g'), to));
    } else if (input === 0) {
        newValue = +button;
    } else {
        newValue = input * 10 + +button;
    }
    
    return newValue > 9999 ? input : newValue;
}

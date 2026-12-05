import { getParsedInput } from '../utils/getParsedInput.js';

const buttons = getParsedInput('day-5')[0].split(' ').map(item => item.slice(1, item.length - 1));

const results = {};
let result = 0;

// singles
buttons.forEach(button => {
    result = useButton(0, button);
    results[result] = button;
})

// pairs
for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
        result = useButton(0, buttons[i]);
        result = useButton(result, buttons[j])
        results[result] = `${buttons[i]} ${buttons[j]}`;
    }
}

// triplets
for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
        for (let k = 0; k < buttons.length; k++) {
            result = useButton(0, buttons[i]);
            result = useButton(result, buttons[j]);
            result = useButton(result, buttons[k]);
            results[result] = `${buttons[i]} ${buttons[j]} ${buttons[k]}`;
        }
    }
}

const sum = Object.keys(results).reduce((acc,cur) => acc+ +cur, 0);



console.log(results, sum);




function useButton(input, button) {
    if (button.startsWith('*')) {
        return input * +button.slice(1);
    }

    if (button.startsWith('/')) {
        return Math.floor(input / +button.slice(1));
    }

    if (button === 'oct') {
        return +input.toString(8);
    }

    if (button === 'bksp') {
        return input < 10 ? 0 : Math.floor(input / 10);
    }

    if (button.includes('->')) {
        const [from, to] = button.split('->');
        return Number(input.toString().replaceAll(new RegExp(from, 'g'), to));
    }

    if (input === 0) return +button;
    return input * 10 + +button;
}

const fs = require('fs');
const list = fs.readFileSync("input9.txt", "utf8").split('\n');// reads input and split by blank line
let invalidNumber = 0;
let min = 100000000000;
let max = 0;

for (let i = 25; i < list.length; i++) {// iterates over every number from list starting from 25
    let num = false;// checks whether its a sum of two of the previous 25 numbers
    for (let j = i - 25; j < i; j++) {
        for (let k = i - 25; k < i; k++) {// brute force loop to check
            if (Number(list[j]) + Number(list[k]) == Number(list[i]) && j != k) {// if it is a sum and not of the same numbers, it is valid
                num = true;
            }
        }
    }
    if (!num) { //found the first invalid number
        invalidNumber = Number(list[i]);
        console.log(invalidNumber);
        break;
    }
}

for (i = 0; i < list.length; i++) {// loops over all numbers in the list
    let j = i;// starting from the current number
    let k = 0;
    let sum = 0;
    let range = [];
    while (sum <= invalidNumber) {// sums the next numbers continuously and adds them to the range
        const num = Number(list[j]);// if sum exceeds the invalid number, the range is invalid
        range[k] = num;
        sum += num;
        if (sum == invalidNumber) { // if the correct range is found iterate over it to find the max and min
            for (k = 0; k < range.length; k++) {
                if (range[k] > max) {
                    max = range[k];
                }
                if (range[k] < min) {
                    min = range[k];
                }
            }
            console.log(min + max);// adds the max and min
            i = list.length;// jumps to the end of the list to break the loop and prevent a second answer
            break;
        }
        j++;
        k++;
    }
}
// references: just brute force loops
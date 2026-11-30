const fs = require('fs');
const map = fs.readFileSync("input3.txt", "utf8").split('\n');// reads input and split by new line
let trees = 0;
let j = 0;
let product = 1;
const Right = [1, 3, 5, 7, 1]
const down = [1, 1, 1, 1, 2]
for (let i = 1; i < map.length; i++) { // moves downwards
    j = (j + 3) % map[i].length; // moves 3 steps right
    if (map[i].charAt(j) === '#') { // check if tree is there
        trees += 1;
    }
}
console.log(trees)
trees = 0;
for (let k = 0; k < down.length; k++) {
    trees = 0; // reset the trees and coordinates every slope
    j = 0;
    for (let i = down[k]; i < map.length; i += down[k]) {// change i and j depending on slope
        j = (j + Right[k]) % map[i].length;
        if (map[i].charAt(j) === '#') {
            trees += 1;
        }
    }
    product *= trees; // multiply trees to total
}
console.log(product)

// references: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
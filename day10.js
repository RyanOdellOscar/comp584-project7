const fs = require('fs');
const adapters = fs.readFileSync("input10.txt", "utf8").split('\n');// reads input and split by blank line
const adapterList = [];
let oneJolt = 0; // jolt differences
let threeJolt = 0;
for (let i = 0; i < adapters.length; i++) {// convert adapter list to an array of numbers
    adapterList[i] = Number(adapters[i]);
}
adapterList.sort((a, b) => a - b); // sorts the list of adapters
adapterList.unshift(0); // add outlet
adapterList.push(adapterList[adapterList.length - 1] + 3); // add device voltage

for (i = 1; i < adapterList.length; i++) {
    if (adapterList[i] - adapterList[i - 1] === 1) {// check the differences between current and previous adapters
        oneJolt++;
    } else if (adapterList[i] - adapterList[i - 1] === 3) { // increments the differences appropriately
        threeJolt++;
    } else {
        continue;
    }
}

console.log(oneJolt * threeJolt);

const ways = new Map();
ways.set(0, 1);// make new ways map

for (const joltage of adapterList) {// use dynamic programming to efficiently find how many ways to arrange adapters
    if (joltage === 0) continue;
// adds the all arrangements from previous adapters to current one for every adapter
    ways.set(
        joltage,
        (ways.get(joltage - 1) || 0) +
        (ways.get(joltage - 2) || 0) +
        (ways.get(joltage - 3) || 0)
    );
}

console.log(ways.get(adapterList[adapterList.length - 1])); // get the total ways from the device adapter

// references: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
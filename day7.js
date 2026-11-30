const fs = require('fs');
const rules = fs.readFileSync("input7.txt", "utf8").split('\n');// reads input and split by blank line
const bagMap = new Map(); // create new map
let bagCount = 0;

for (let i = 0; i < rules.length; i++) {
    const rule = rules[i]; // split rules into bag -> allowed contents amd set it to map
    const indexOfBag = rule.indexOf("bag");
    const bag = rule.slice(0, indexOfBag - 1).trim(); // get name of bag
    const endIndex = rule.indexOf(".");
    const contentIndex = rule.indexOf("contain") + 8;
    const contentsText = rule.slice(contentIndex, endIndex).trim(); // get allowed contents
    const contents = contentsText === "no other bags" ? [] : contentsText.split(", ");
    bagMap.set(bag, contents) // set bag
}

function findGold(bag) { // recursive function to check every bag and its contents for a shiny gold bag
    for (const content of bagMap.get(bag) || []) {
        const bagType = content.slice(2, content.indexOf("bag")).trim();
        if (bagType === "shiny gold" || findGold(bagType)) return true;
    }
    return false; // return false if shiny gold bag is never found
}

for (const bag of bagMap.keys()) {
    if (bag !== "shiny gold" && findGold(bag)) bagCount++; // iterates over every bag with recursive function and increments count when found
}
console.log(bagCount);

bagCount = 0;
function countBags(bag) { // second recursive function to count all bags inside a shiny gold bag
    let bagSum = 0;
    for (const content of bagMap.get(bag) || []) {
        const bagType = content.slice(2, content.indexOf("bag")).trim();
        const quantity = Number(content.charAt(0)); // how many of this bag type are in the current bag
        bagSum += quantity * (1 + countBags(bagType)); // add contents of current bag type multiplied by quantity to sum
    }
    return bagSum; // returns sum after counting all bag contents
}

console.log(countBags("shiny gold"))

// references: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
const fs = require('fs');
const instructions = fs.readFileSync("input8.txt", "utf8").split('\n');// reads input and split by blank line
const instructionSet = new Set(); // create new set
const instructionMap = new Map(); // map to keep track of every jmp and nop command for later
let accumulator = 0;
let i = 0;

while (i >= 0 && i < instructions.length && !instructionSet.has(i)) { //loop persist only if instructions were executed only once;
    const cmd = instructions[i].slice(0, 3); // get command and number of instruction
    const num = Number(instructions[i].slice(4));
    instructionSet.add(i); // adds instruction to set to as it is being executed so it will not be executed again
    switch (cmd) {
        case "acc":
            accumulator += num; // adds to accumulator if command is acc
            i++;
            break;
        case "jmp":
            instructionMap.set(i, cmd); // jumps instructions by modifying i
            i += num;
            break;
        case "nop":
            instructionMap.set(i, cmd); // does nothing but increment i
            i++;
            break;
        default:
            break;
    }
}
console.log(accumulator);

for (const j of instructionMap.keys()) { //uses map to iterate over every jmp and nop instruction
    i = 0; // resets variables and set every command to test
    accumulator = 0;
    const set = new Set();
    while (i >= 0 && i < instructions.length && !set.has(i)) { // same loop as before
        let cmd = instructions[i].slice(0, 3);
        const num = Number(instructions[i].slice(4));
        set.add(i);
        if (i == j) {// switches the command when it gets to that specifir instruction
            if (cmd == "jmp") {
                cmd = "nop";
            } else if (cmd == "nop") {
                cmd = "jmp";
            }
        }
        switch (cmd) {
            case "acc":
                accumulator += num;
                i++;
                break;
            case "jmp":
                i += num;
                break;
            case "nop":
                i++;
                break;
            default:
                break;
        }
    }
    if (i === instructions.length) { // checks the result of the fix by seeing if the final instruction executes and terminates
        console.log(accumulator); // if repair was successful the accumulator on that instruction change is logged to console
        break;
    }
}

// references: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
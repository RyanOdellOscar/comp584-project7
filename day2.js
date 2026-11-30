const fs = require('fs');
const passwords = fs.readFileSync("input2.txt", "utf8").split('\n');// reads input and split by new line
let validPasswords = 0;
let realPasswords = 0;
for (let i = 0; i <= passwords.length - 1; i++) { // loops over list
    policy = passwords[i].split(' ') // splits each line into password and policies
    min = Number(policy[0].split('-')[0]); // get min and max characters of policy
    max = Number(policy[0].split('-')[1]);
    letter = policy[1].charAt(0); // get policy character
    password = policy[2]; // get password
    count = [...password].filter(char => char === letter).length; // count matching characters
    if (count >= min && count <= max) { // check if password follows policy
        validPasswords += 1 // adds to valid passwords
    }
}
for (let i = 0; i <= passwords.length - 1; i++) { // loops over list
    policy = passwords[i].split(' ') // splits each line into password and policies
    firstPosition = Number(policy[0].split('-')[0]); // get position of characters of policy
    secondPosition = Number(policy[0].split('-')[1]);
    letter = policy[1].charAt(0); // get policy character
    password = policy[2]; // get password
    both = password.charAt(firstPosition - 1) == letter && password.charAt(secondPosition - 1) == letter // check if both positions contain th letter
    if ((password.charAt(firstPosition - 1) == letter || password.charAt(secondPosition - 1) == letter) && !both) { // check if password follows policy
        realPasswords += 1 // adds to valid passwords
    }
}
console.log(realPasswords)

// refrence: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
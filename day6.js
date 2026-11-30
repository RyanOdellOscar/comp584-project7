const fs = require('fs');
const answers = fs.readFileSync("input6.txt", "utf8").split('\n\n');// reads input and split by blank line
let sum = 0;

for (let i = 0; i < answers.length; i++) {
    let questionsAnswered = []; // questions answered for each group
    let k = 0
    for (let j = 0; j < answers[i].length; j++) { // iterates through all answers in the group but check if a previous person answered the same question before logging it
        if (questionsAnswered.indexOf(answers[i].charAt(j)) == -1 && answers[i].charAt(j) != '\n') {
            questionsAnswered[k] = answers[i].charAt(j); // unique questions are counted
            k++;
        }
    }
    sum += questionsAnswered.length;// and added to the sum
}
console.log(sum);
sum = 0

for (let i = 0; i < answers.length; i++) {
    let questionsAnswered = [];
    let k = 0
    let groupAnswers = answers[i].split("\n"); // splits answers to answers per person
    for (let j = 0; j < groupAnswers[0].length; j++) { // iterates the first person's answers only (person A)
        let currentChar = groupAnswers[0].charAt(j) // no point adding to sum if they did not answer
        if (questionsAnswered.indexOf(currentChar) == -1) {
            let yesEveryone = true; // assumes everyone answered the same question
            for (let k = 1; k < groupAnswers.length; k++) { // compares first person's answered questions to others in the group
                if (groupAnswers[k].indexOf(currentChar) == -1) { // if the others did not answer person A's questions, it it not valid
                    yesEveryone = false;
                }
            }
            if (yesEveryone) {
                questionsAnswered[k] = currentChar; // only added when everyone in group answers
                k++;
            }
        }
    }
    sum += questionsAnswered.length;
}
console.log(sum);

// refrence: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
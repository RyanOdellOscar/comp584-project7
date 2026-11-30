const fs = require('fs');
const seats = fs.readFileSync("input5.txt", "utf8").split('\n');// reads input and split by new line
const rowTotal = 128;
const colTotal = 8;
const seatList = [];
let max = 0
for (let i = 0; i < seats.length; i++) {
    const rows = seats[i].slice(0, 7).split(""); // separate rows and collumns
    const cols = seats[i].slice(7).split("");
    let start = 0;
    let end = 127;
    let mid = 0
    for (let j = 0; j < rows.length; j++) { // use binary search to find row
        mid = Math.floor((start + end) / 2);
        if (rows[j] === 'F') {
            end = mid; // halves the range every iteration depending on F or B
        } else if (rows[j] === 'B') {
            mid++;
            start = mid;
        } else {
            break
        }
    }
    let rowNumber = mid;
    mid = 0;
    start = 0; // reset start and final number as well as range to 7
    end = 7
    for (j = 0; j < cols.length; j++) { // use binary search again
        mid = Math.floor((start + end) / 2);
        if (cols[j] === 'L') {
            end = mid;
        } else if (cols[j] === 'R') {
            mid++;
            start = mid;
        } else {
            break
        }
    }
    let colNumber = mid
    let seatID = (rowNumber * 8) + colNumber // calculates seat ID
    seatList[i] = seatID;
    if (seatID > max) {
        max = seatID;
    }
}
console.log(max)
seatList.sort((a, b) => a - b); // sorts the list of seats

for (let i = 1; i < seatList.length; i++) { // iterate over seat list to find the number missing and print it
    if (seatList[i] === seatList[i - 1] + 2) {
        console.log(seatList[i - 1] + 1);
        break;
    }
}

// references: https://www.geeksforgeeks.org/javascript/binary-search-in-javascript/
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
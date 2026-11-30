const fs = require('fs');
const passports = fs.readFileSync("input4.txt", "utf8").split('\n\n');// reads input and split by new line
let valid = 0
let missing = false; // see if any info is missing
let accurate = true; // see if any info is acurrate
const eyeColors = ["amb", "blu", "brn", "gry", "grn", "hzl", "oth"];
const fields = ["byr",
"iyr",
"eyr",
"hgt",
"hcl",
"ecl",
"pid"];
for (let i = 0; i < passports.length; i++) {
    missing = false;
    for (let j = 0; j < fields.length; j++) {
        if (!passports[i].includes(fields[j] + ':')) { // check passport to see if any required field is missing
            missing = true;
        }
    }
    if (!missing) {
        valid += 1; // if nothing is missing, it is valid
    } 
}
console.log(valid)

valid = 0;
for (let i = 0; i < passports.length; i++) {
    missing = false;
    accurate = true; // Data must be valid as well
    for (let j = 0; j < fields.length; j++) {
        if (!passports[i].includes(fields[j] + ':')) {
            missing = true;
        }
    }
    if (!missing) { // if no field is missing, check them one by one using the criteria
        passportData = passports[i].split("\n").join(" ").split(" ");
        for(k = 0; k < passportData.length; k++) {
            if (passportData[k].startsWith("byr")) {
                year = Number(passportData[k].slice(4));
                if (year < 1920 || year > 2002) {
                    accurate = false;
                }
            }
            if (passportData[k].startsWith("iyr")) {
                year = Number(passportData[k].slice(4));
                if (year < 2010 || year > 2020) {
                    accurate = false;
                }
            }
            if (passportData[k].startsWith("eyr")) {
                year = Number(passportData[k].slice(4));
                if (year < 2020 || year > 2030) {
                    accurate = false;
                }
            } // birth, issued, and expired year must fall in the range to be valid
            if (passportData[k].startsWith("hgt")) {
                const heightMatch = passportData[k].slice(4).match(/^(\d+)(cm|in)$/); // checks if hgt ends with cm or in otherwise invalid
                if (!heightMatch) {
                    accurate = false;
                } else {
                    height = Number(heightMatch[1]);
                    if (heightMatch[2] === 'cm' && (height < 150 || height > 193)) { // separate ranges for cm and in
                        accurate = false;
                    } else if (heightMatch[2] === 'in' && (height < 59 || height > 76)) {
                        accurate = false;
                    }
                }
            }
            if (passportData[k].startsWith("hcl")) {
                const hairColor = passportData[k].slice(4);
                if (!/^#[0-9a-f]{6}$/.test(hairColor)) { // checks the format of hair color
                    accurate = false;
                }
            }
            if (passportData[k].startsWith("ecl")) {
                color  = passportData[k].slice(4);
                if (eyeColors.indexOf(color) == -1) { // see if eye color is in the array
                    accurate = false;
                }
            }
            if (passportData[k].startsWith("pid")) { // see if passport number is 9 digits
                num = passportData[k].slice(4);
                if (num.length != 9) {
                    accurate = false;
                } 
            }
        }
    }
    if (!missing && accurate) { // if all data is there and accurate, it is valid
        valid += 1;
    } 
}
console.log(valid)

// references: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings
//              https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp
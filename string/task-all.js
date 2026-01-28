/***
 * Task-1:
Count how many times a string has the letter a

Task-2:
Count how many times a string has the letter a or A

Task-3:
Check whether a string contains all the vowels a, e, i, o, u

Task-4:
If a given string has either x, replace x by y. if the given string has X, replace it by Y.

Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.
Task-5:
Capitalize Every first Letter of each word in a String


 */

/**
 *  * Task-1:
Count how many times a string has the letter a
 */

let country = "bangladesh";
let count = 0;

for (let char of country) {
  if (char === "a") {
    count++;
  }
}

console.log(`string has the letter a ${count} times`);

/**
 * Task-2:
Count how many times a string has the letter a or A
 */

const songitLine = "Amar sonar bangla ami tomay valobashi";
let countA = 0;

for (let charc of songitLine) {
  if (charc === "a" || charc === "A") {
    countA++;
  }
}
console.log(`string has the letter a and A ${countA} times`);

/**
 * Task-3:
Check whether a string contains all the vowels a, e, i, o, u
 */

const songLine = "ki diya mon karila o bondhu re ontore priter agun lagaila";
let num = 0;
for (let char of songLine) {
  if ((char.toLowerCase === "a", "e", "i", "o", "u")) {
    num++;
  }
}
console.log(num);

/**
 * Task-4:
If a given string has either x, replace x by y. if the given string has X, replace it by Y.

Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.
*/
let str = "Xylophone and x-ray";
let strs = str.replaceAll("x", "y").replaceAll("X", "Y");
console.log(strs);
console.log(str);

/* 
Task-5:
Capitalize Every first Letter of each word in a String
 */
let str2 = "hello world from javascript";
let words = str2.split(" ");
// split korle string array akare ase and vene serial hoy
let result = []; // sob value ei khane add kore output dekhabo

for (let word of words) {
  // loop kore sob word a access nibo
  result.push(word[0].toUpperCase() + word.slice(1));
}
console.log(result.join(" "));
// word er 0 index er first letter capital kore porer word gula slice diye add kore + diye atkano hoiche .. pore sob word k join deya hoice

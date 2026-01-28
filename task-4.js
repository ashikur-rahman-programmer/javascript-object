/**
 * Task-4
Count the number of properties.

Input:

let student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

 */

let student = {
  name: "Ariana Grande",
  age: 21,
  city: "Gaibandha",
  isStudent: true,
};
// loop way
let num = 0;
for (let key in student) {
  num++;
}
console.log(num);

// object method way
const propNums = Object.keys(student); // object method

console.log(propNums); // keys of object
console.log(propNums.length); // number of properties.

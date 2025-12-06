"use strict";
function getLength(val) {
    return val.length;
}
console.log(getLength('345'));
console.log(getLength([3, 4, 6]));
console.log(getLength({ length: 24, age: 45 }));
function keyProperty(arr, key) {
    return arr.map(item => item[key]);
}
const users = [
    { id: 1, name: "Fizza", email: "fizzaalwani2978@gmail.com" },
    { id: 2, name: "Dua", email: "dua@gmail.com" },
];
console.log(keyProperty(users, 'id'));

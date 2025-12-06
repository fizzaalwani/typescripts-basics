"use strict";
function perform(input) {
    if (typeof input === 'string') {
        input.toLowerCase();
    }
    else {
        input.toFixed(2);
    }
}
function authorize(v) {
    if (v.role === "admin") {
        if ('access' in v) {
            console.log(v.access);
        }
    }
    else {
        if ('permission' in v) {
            console.log(v.permission);
        }
    }
}
const arrOfUnion = [1, "a", 4, "b"];
const unionOfArray = [1, 3, 5, 2];

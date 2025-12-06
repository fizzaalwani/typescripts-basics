"use strict";
function greet(name) {
    return `Hello ${name ? name?.toLocaleUpperCase() : "Guest"}`;
}
console.log(greet("Amber"));
console.log(greet());

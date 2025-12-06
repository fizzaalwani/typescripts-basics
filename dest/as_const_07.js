"use strict";
//as const tells TypeScript to treat the value as literal and readonly
const fruits = ["apple", "banana", "grapes", "strawberry"];
const roles = ["admin", "user", "operator"];
console.log(roles);
function getRole(r) {
    console.log(r);
}
getRole("admin");
//Argument of type '"op"' is not assignable to parameter of type '"admin" | "user" | "operator"'.
// getRole("op")

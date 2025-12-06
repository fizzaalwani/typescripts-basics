"use strict";
const raw = '{"id": 1,"name": "fizza"}';
const riskyUser = JSON.parse(raw);
const element = "metal";
const getElement = element;
function isUser(v) {
    return (typeof v === "object" && v !== null &&
        typeof v.id === "number" && "name" in v
        && typeof v.name === "string");
}
const maybe = JSON.parse(raw);
if (isUser(maybe)) {
    console.log(maybe.name);
}

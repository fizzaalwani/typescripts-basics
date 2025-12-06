//Type assertion allows you to set the type of a value and tell the compiler not to infer it. This is when you, as a programmer, might have a better understanding of the type of a variable than what TypeScript can infer on its own.

const raw = '{"id": 1,"name": "fizza"}';

const riskyUser = JSON.parse(raw);
const element = "metal";
const getElement =element

function isUser(v) {
    return (typeof v === "object" && v !== null &&
        typeof v.id === "number" && "name" in v
        && typeof v.name === "string");
}

const maybe = JSON.parse(raw);
if (isUser(maybe)) {
    console.log(maybe.name);
}

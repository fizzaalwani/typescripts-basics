"use strict";
function check(u) {
    if ('permission' in u) {
        return u.permission;
    }
}
const info1 = { name: "aneeba" };
const info2 = { name: "dua", contact: { email: "duaalwani@gmail.com" } };
info2.contact?.email;
// info1.contact.email
// ?? =>gives right hand default when left side is null or undefined
// || => uses the default value when left side is falsy(0,"",null,undefined,NaN)
const val = 0;
console.log(val ?? 100); //prints 0
console.log(val || 100); //prints 100

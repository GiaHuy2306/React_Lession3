"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "huy";
let lastName = "Tuan";
let firstChar = firstName.charAt(0);
if (firstChar !== firstChar.toUpperCase()) {
    firstChar = firstChar.toUpperCase();
}
firstName = firstChar + firstName.slice(1);
let fullName = firstName + " " + lastName;
console.log(fullName);
//# sourceMappingURL=bt5.js.map
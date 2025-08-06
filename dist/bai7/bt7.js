"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function removeDuplicateCharacter(str) {
    let result = '';
    let seen = new Set();
    for (const char of str) {
        if (!seen.has(char)) {
            seen.add(char);
            result += char;
        }
    }
    return result;
}
let input1 = "Banana";
let input2 = "hello word";
console.log(removeDuplicateCharacter(input1));
console.log(removeDuplicateCharacter(input2));
//# sourceMappingURL=bt7.js.map
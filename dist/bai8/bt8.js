"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Hàm kiểm tra và chuyển đổi sang số
function parseNumber(value) {
    const num = Number(value);
    if (isNaN(num)) {
        console.log(`Giá trị "${value}" không hợp lệ.`);
        return null;
    }
    return num;
}
// Hàm cộng
function add(a, b) {
    const numA = parseNumber(a);
    const numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Phép cộng không hợp lệ";
    return numA + numB;
}
// Hàm trừ
function subtract(a, b) {
    const numA = parseNumber(a);
    const numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Phép trừ không hợp lệ";
    return numA - numB;
}
// Hàm nhân
function multiply(a, b) {
    const numA = parseNumber(a);
    const numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Phép nhân không hợp lệ";
    return numA * numB;
}
// Hàm chia
function divide(a, b) {
    const numA = parseNumber(a);
    const numB = parseNumber(b);
    if (numA === null || numB === null)
        return "Phép chia không hợp lệ";
    if (numB === 0)
        return "Không thể chia cho 0";
    return numA / numB;
}
console.log(add("5", 3));
console.log(subtract("a", 3));
console.log(multiply("2", 3));
console.log(divide("6", 3));
//# sourceMappingURL=bt8.js.map
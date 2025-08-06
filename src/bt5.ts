let firstName: string = "huy"
let lastName: string = "Tuan"

let firstChar = firstName.charAt(0);
if (firstChar !== firstChar.toUpperCase()) {
    firstChar = firstChar.toUpperCase();
}

firstName = firstChar + firstName.slice(1);

let fullName: string = firstName + " " + lastName;
console.log(fullName);

const fs = require("node:fs");
const crypto = require("node:crypto");

console.log("Hello world");

var a = 1078698;
var b = 20986


crypto.pbkdf2Sync("password", "salt", 5000000, 50, 'sha512');
console.log('first key generated');

crypto.pbkdf2("password", "salt", 500000, 50, 'sha512', (err, key)=>{
    console.log("Second key generated");
});

function multiply(x,y){
    const result = a*b;
    return result;
}

const value = multiply(5,5);

console.log("value", value);
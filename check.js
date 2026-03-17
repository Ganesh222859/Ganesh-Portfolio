const fs = require('fs');
const code = fs.readFileSync('c:\\Users\\Ganesh singh\\Downloads\\ganesh-portfolio\\ganesh-portfolio\\src\\app\\page.js', 'utf8');

let curly = 0;
let paren = 0;
let angle = 0;

const lines = code.split('\n');
lines.forEach((line, i) => {
    for (let c of line) {
        if (c === '{') curly++;
        if (c === '}') curly--;
        if (c === '(') paren++;
        if (c === ')') paren--;
        if (c === '<' && !line.includes('<=') && !line.includes('=>')) angle++;
        if (c === '>') angle--;
    }
    if (curly < 0 || paren < 0) {
        console.log(`Unbalanced at line ${i + 1}: curly=${curly}, paren=${paren}`);
        process.exit(1);
    }
});

console.log(`Final: curly=${curly}, paren=${paren}`);
if (curly !== 0 || paren !== 0) {
    console.log("Syntax ERROR with braces/parens!");
} else {
    console.log("Braces/Parens OK!");
}

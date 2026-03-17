const fs = require('fs');
const parser = require('@babel/parser');

const code = fs.readFileSync('c:\\Users\\Ganesh singh\\Downloads\\ganesh-portfolio\\ganesh-portfolio\\src\\app\\page.js', 'utf8');

try {
    parser.parse(code, {
        sourceType: 'module',
        plugins: ['jsx']
    });
    console.log("Babel parse SUCCEEDED!");
} catch (err) {
    console.error("Babel parse FAILED:");
    console.error(err.message);
    if (err.loc) {
        console.error(`Line: ${err.loc.line}, Column: ${err.loc.column}`);
        const lines = code.split('\n');
        console.error("\nCode Frame:");
        console.error(lines[err.loc.line - 1]);
        console.error(' '.repeat(err.loc.column) + '^');
    }
}

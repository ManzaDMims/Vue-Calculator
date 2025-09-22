import readline from 'node:readline';
import { evaluate } from '../src/core/calc.js';


function runOnce(expr) {
const out = evaluate(expr);
console.log(out);
}


function runRepl() {
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: 'calc> ' });
console.log('Vue Calculator (CLI) – type an expression, or ":q" to quit');
rl.prompt();
rl.on('line', (line) => {
const s = line.trim();
if (s === '') { rl.prompt(); return; }
if (s === ':q' || s === ':quit' || s === ':exit' || s === 'exit' || s === 'quit') { rl.close(); return; }
try {
console.log(evaluate(s));
} catch (_) {
console.log('Error');
}
rl.prompt();
});
rl.on('close', () => process.exit(0));
}


const exprFromArgs = process.argv.slice(2).join(' ').trim();
if (exprFromArgs) runOnce(exprFromArgs); else runRepl();
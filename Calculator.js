export function isOp(ch) {
return ch === '+' || ch === '-' || ch === '*' || ch === '/';
}


export function tokenize(expr) {
	if (typeof expr !== 'string') expr = String(expr ?? '');
	const s = expr.replace(/\s+/g, '');
	const tokens = [];
	let i = 0;
	while (i < s.length) {
		const ch = s[i];
		if (isOp(ch)) {
			tokens.push(ch);
			i++;
		} else if (/\d|\./.test(ch)) {
			let num = '';
			while (i < s.length && (/\d|\./.test(s[i]))) {
				num += s[i++];
			}
			tokens.push(parseFloat(num));
		} else {
			// ignore other character
			i++;
		}
	}
	while (tokens.length && typeof tokens[tokens.length - 1] !== 'number') tokens.pop();
	return tokens;
}


export function toRPN(tokens) {
const output = [];
const ops = [];
const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };
for (const t of tokens) {
if (typeof t === 'number') { output.push(t); continue; }
while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) output.push(ops.pop());
ops.push(t);
}
while (ops.length) output.push(ops.pop());
return output;
}


export function evalRPN(rpn) {
const st = [];
for (const t of rpn) {
if (typeof t === 'number') { st.push(t); continue; }
const b = st.pop();
const a = st.pop();
if (a === undefined || b === undefined) return NaN;
switch (t) {
case '+': st.push(a + b); break;
case '-': st.push(a - b); break;
case '*': st.push(a * b); break;
case '/': st.push(b === 0 ? NaN : a / b); break; // avoid Infinity
default: return NaN;
}
}
return st.length === 1 ? st[0] : NaN;
}


export function formatResult(num) {
if (!Number.isFinite(num)) return 'Error';
return String(Number(num.toPrecision(12)));
}


export function evaluate(expr) {
const r = evalRPN(toRPN(tokenize(expr)));
return formatResult(r);
}
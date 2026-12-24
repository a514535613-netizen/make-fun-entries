// Longest palindromic substring length per input line (Manacher, O(n)).
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
const lines = data.split('\n');
// If input ends with a newline, the trailing empty segment is not a line.
if (lines.length && lines[lines.length - 1] === '' && data.endsWith('\n')) lines.pop();
const out = [];
for (const s of lines) {
  const n = s.length;
  if (n === 0) { out.push('0'); continue; }
  // d1[i]: radius count of odd palindromes centered at i
  const d1 = new Int32Array(n);
  let l = 0, r = -1, best = 1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }
  // d2[i]: radius count of even palindromes centered between i-1 and i
  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }
  out.push(String(best));
}
process.stdout.write(out.join('\n') + (out.length ? '\n' : ''));

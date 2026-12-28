// Exact rational bracket for the coefficient. Node.js, no dependencies.
const assert = require('node:assert/strict');
const S=10n**20n;
function sqrtFloor(n) {
  let x=n;
  while (true) {
    const y=(x+n/x)/2n;
    if(y>=x) return x;
    x=y;
  }
}
function atanInverse(q) {
  // 20 terms plus alternating-series remainder, in units of 1/S.
  let lo=0n, hi=0n;
  for(let i=0n;i<20n;i++) {
    const d=(2n*i+1n)*q**(2n*i+1n);
    const a=S/d;
    if(i%2n===0n){lo+=a;hi+=a+1n;}
    else {lo-=a+1n;hi-=a;}
  }
  return [lo,hi+1n+S/(41n*q**41n)];
}
const [a,b]=atanInverse(5n), [c,d]=atanInverse(239n);
const pl=16n*a-4n*d, ph=16n*b-4n*c; // Machin identity
const N=10000n;
let sum=0n;
for(let i=1n;i<=N;i++) sum+=sqrtFloor(S*S/(i**3n));
// Tail lies between integrals from N+1 and N to infinity.
const zl=sum+sqrtFloor(4n*S*S/(N+1n));
const zh=sum+N+sqrtFloor(4n*S*S/N)+1n;
const below=(x,z,p)=>x**5n*(3n*p*p)**2n<10n**35n*(5n*z*S)**2n;
assert(below(7208315n,zl,ph));
assert(!below(7208318n,zh,pl));
console.log("0.7208315 < coefficient < 0.7208318");

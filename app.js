//1.
for (let i=0;i<3;i++) setTimeout(() => console.log(i),0);                                  //0            1           2

//2
for (var i=0;i<3;i++) setTimeout(()=>console.log(i),0);                                    //3             3           3

//3
console.log(!!"false");                                                                    //true

//4
console.log(false && "hi");                                                                //false

//5
console.log(true || "bye");                                                                //true

//6
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}

//7
function factorial(n) {
  let res = 1;
  for (let i = 1; i <= n; i++) res *= i;
  return res;
}

//8
function sumToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

//9
function countDigits(n) {
  n = Math.abs(n);
  if (n === 0) return 1;
  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count;
}

//10
function reverseNumber(n) {
  let sign = Math.sign(n);
  n = Math.abs(n);
  let rev = 0;
  while (n > 0) {
    rev = rev * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return sign * rev;
}

//11
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

//12
for (let i = 2; i <= 100; i++) {
  if (isPrime(i)) console.log(i);
}

//13
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

//14
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

//15 -a-
function triangle(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) row += "*";
    console.log(row);
  }
}

//15 -b-
function reverseTriangle(n) {
  for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) row += "*";
    console.log(row);
  }
}

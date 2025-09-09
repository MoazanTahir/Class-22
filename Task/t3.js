let b = parseInt(prompt("Enter The Number : "));
let a=b;
while (b >= 10) {
    b = b / 10;
}

console.log("First Number Is : " + Math.trunc(b));
console.log("Last Number Is : "+a%10);


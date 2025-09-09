let a = [parseInt(prompt("Enter Number 1")), parseInt(prompt("Enter Number 2")), parseInt(prompt("Enter Number 3")), parseInt(prompt("Enter Number 4")), prompt("Enter Number 5"),parseInt(prompt("Enter Number 6")), parseInt(prompt("Enter Number 7")), parseInt(prompt("Enter Number 8")), parseInt(prompt("Enter Number 9")), prompt("Enter Number 10")];
let sum=parseInt(0);
let e=parseInt(0);
let o=parseInt(0);
for (let i = 0; i < a.length; i++) {
    if (a[i]%2==0) {
        e++;
        sum++;
    }
    else{
        o++;
        sum++;
    }
}
console.log("There Are " + sum + " Even And Odd Numbers");
console.log("There Are " + e + " Even Numbers");
console.log("There Are " + o + " Odd Numbers");

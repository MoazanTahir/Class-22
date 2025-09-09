let a = [parseInt(prompt("Enter Number 1")), parseInt(prompt("Enter Number 2")), parseInt(prompt("Enter Number 3")), parseInt(prompt("Enter Number 4")), prompt("Enter Number 5")];

let average = (a[0] + a[1] + a[2] + a[3] + a[4]) / 5;
console.log("Average is " + average);


if (a[4] > a[3] && a[4] > a[2] && a[4] > a[1] && a[4] > a[0]) {
    console.log(a[4] + " is Maximum");
}
else if (a[3] > a[4] && a[3] > a[2] && a[3] > a[1] && a[3] > a[0]) {
    console.log(a[3] + " is Maximum");
}
else if (a[2] > a[4] && a[2] > a[3] && a[2] > a[1] && a[2] > a[0]) {
    console.log(a[2] + " is Maximum");
}
else if (a[1] > a[4] && a[1] > a[2] && a[1] > a[3] && a[1] > a[0]) {
    console.log(a[1] + " is Maximum");
}
else if (a[0] > a[4] && a[0] > a[2] && a[0] > a[3] && a[0] > a[1]) {
    console.log(a[0] + " is Maximum");
}
if (a[4] > a[3] && a[4] > a[2] && a[4] > a[1] && a[4] > a[0]) {
    console.log(a[0] + " is Minimum");
}
else if (a[3] < a[4] && a[3] < a[2] && a[3] < a[1] && a[3] < a[0]) {
    console.log(a[3] + " is Minimum");
}
else if (a[2] < a[4] && a[2] < a[3] && a[2] < a[1] && a[2] < a[0]) {
    console.log(a[2] + " is Minimum");
}
else if (a[1] < a[4] && a[1] < a[2] && a[1] < a[3] && a[1] < a[0]) {
    console.log(a[1] + " is Minimum");
}
else if (a[0] > a[4] && a[1] > a[4] && a[2] > a[4] && a[3] > a[4]) {
    console.log(a[4] + " is Minimum");
}


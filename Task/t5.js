let a=0;
let sum=parseInt(0);
while (true) {
    a=parseInt(prompt("Enter The Number : "));
    if (a<0) {
        break;
    }
    else{
        sum=sum+a;
    }   
}
console.log("The Sum Of All The Numbers Is : "+sum);



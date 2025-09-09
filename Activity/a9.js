let n=1;
let a=parseInt(prompt("Enter Number Of Rows"));
let b=parseInt(prompt("Enter Numbers In One Row"))
for (let i = 0; i < a; i++) {
    d="";
    for (let j = 0; j <b; j++) {
        d=d+"\t"+n;
        n++;
    }
    console.log(d);
    
}
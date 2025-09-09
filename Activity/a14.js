let age=parseInt(prompt("Enter The Age : "));
if (age>=0&&age<=12) {
    console.log("You Are A Child" );
}
else if(age>=13&&age<=17){
    console.log("You Are A Teenager" );
}
else if(age>=18&&age<=64){
    console.log("You Are A Adult" );
}
else if(age>=65){
    console.log("You Are A Senior" );
}
else{
    console.log("Invalid Age");
    
}
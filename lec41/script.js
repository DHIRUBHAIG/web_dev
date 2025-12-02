let a = 10;
let b = 5;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a ** b);
console.log(a % b);
console.log(a++); //postincrement
console.log(++a); //preincrement
console.log(a--);
console.log(--a);

//comparision operator
console.log(10 > 2);
console.log("10" == 10);
console.log("10" === 10);

//ternary operator
let age = 14;
let status1 = age > 18 ? "i can vote" : "i can not vote ";
console.log(status1);

//conditional operators
let age1 = 12;
if(age1 > 10){
    console.log("you can vote ");
}
else{
    console.log("you can not vote");
}

//switch statement 
let sw = 12;
switch(sw){
    case 1 : console.log('a') ;
    break ;
    case 12 : console.log('b') ;
    break ;
    case 13 : console.log('c') ;
    break ;
    default : console.log('d') ;
}

//string concetanation 
let op1 = "vivek " ;
let op2 = "gaindhar" ;
console.log(op1+op2) ;

//upper to lower case and vice versa 
console.log(op1.toUpperCase());
console.log(op1.toLowerCase());

//substring 
let op3 = op2.substring(2,4) ;
console.log(op3) ;

//split
let sentence  = "vivek gaindhar gurjar" ;
let words = sentence.split(' ') ;
console.log(words) ; 

//join 
console.log(words.join(' , ')) ;
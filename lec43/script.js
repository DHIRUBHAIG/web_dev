//function 
function sayhello(){
    console.log("hello Vivek") ;
}

sayhello();

function table(n){
    for(let i = 1 ; i<11 ; i++){
        console.log(n*i);
    }
}

table(2);

function sum(a , b , c){
    let add = a + b + c ;
    return add ;
}

console.log(sum(1,3,5)) ;

//function declaration by variable name 
let getavg = function (a , b){
    let ans = (a+b) / 2 ;
    return ans ;
}

console.log("average is : ",getavg(12,24)) ;

//function by arrow 
let pow = (x , y) => {
    let ans2 = x**y ;
    return ans2;
}

console.log(pow(2,10));
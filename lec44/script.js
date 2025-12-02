let arr = [1,2,3,4]
console.log(arr) ;
let arr2 = ['love' , 'babbar' , 23] ;
console.log(arr2) ;
let arr1 = new Array(1,2,3,4,5);
console.log(arr1) ;
arr2.pop();
arr2.push(45);
console.log(arr2) ;
console.log("------------------------") ;
arr2.shift();
arr2.unshift(12);
console.log(arr2);
console.log(arr2.slice(1,3)) ;
arr2.splice(1 , 2 , 'hello') ;
console.log(arr2);
console.log("------------------------") ;

let arr3 = [10,29,39,48,28,84,48,10,43] ;

//map direct give output on basic of function 
arr3.map((number) => {
    if(number>40){
        console.log(number) ;
    }
})

//filter put element in ans on basis of true or false
let ans = arr3.filter((number) => {
    if(number%2 == 0){
        return true ;
    }
    else{
        return false; 
    }
})
console.log(ans) ;

//reduce
let ans1 = arr3.reduce((acc , curr) => {
    return acc+curr ;
} , 0) ;
console.log(ans1) ;

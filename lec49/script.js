let src = {
    age: 12 ,
    name: "vivek" 
};

//1st method to clone object
let dest = {...src} ;
console.log(src) ;
dest.age = 22 ;
console.log(dest) ;

//second method
let dest1 = Object.assign({} , src , dest) ;
console.log(dest1) ;

//


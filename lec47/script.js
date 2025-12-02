class human{
    //properties
    age= 12 ;
    name= "vivek" ;

    //constructor
    constructor(age){
        this.age = age ;
    }

    // function
    walk(){
        console.log("i am walking") ;
    }

    speak(myname = "xyz"){
        console.log(myname , "speak") ;
    }
}
let obj = new human(45);
console.log(obj.age) ;
console.log(obj.walk()) ;
console.log(obj.speak()) ;


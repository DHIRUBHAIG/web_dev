//redefenetion possible
var age = 11;
var age = 22;
console.log(age);

//no redefenetion allowed
let a = 12;
{
  let a = 15;
  console.log(a);
}
console.log(a);

//dynamically typed language
let x = "abc";
x = 22;
console.log(x);

//constant
const o = 23;
console.log(o);

//undefined
let q;
console.log(q);

//bigint
let w = 22124243243423423534543535345435345423523543535324543532543535543534252353245;
console.log(w);

//type of
let s = 23;
console.log(typeof(s));
let f = false;
console.log(typeof(f));

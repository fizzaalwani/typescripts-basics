let intro : string="Hello World"
let age:number=20


function getDays(year: number): number{
   return year*365
}

let eq:bigint= 233455n+422n

const token:unique symbol=Symbol('token')

getDays(3)+2 //same data type can perform math ops

//Operator '+' cannot be applied to types 'bigint' and 'int' 2
// .eq+2

console.log(intro.toUpperCase)
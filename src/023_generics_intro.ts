function identity(value: any): any {
  return value;
}

const numb = identity('5'); // works but...
const str = identity("Fizza"); // works but...

// ❌ Problem: `any` loses type info
numb.toFixed(); // ❌ no type checking //will give error here in run time 
str.toUpperCase(); // ❌ no type checking

//Because you used any, TypeScript doesn’t know whether it’s a string, number, or something else.



//Generics let you preserve the type of whatever you pass in. gives error in code 
function indentity2<T>(val :T):T{
   return val
} 

const number1=indentity2(5)
const string2=indentity2("dua")

number1.toFixed(2) //allowed
string2.toLocaleUpperCase() //allowed


function getFirstEl<T>(arr:T[]):T | undefined{
    return arr[0]
}


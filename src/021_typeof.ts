

function getType(x:unknown){
    console.log(typeof x)
}


console.log(getType("hi"))
console.log(getType(true))
console.log(getType(8))
console.log(getType(()=>{}))
console.log(getType({}))
console.log(getType([]))


//interfce => defines shape of an object,supports margining
//type =>more general used for union ,intersection, functions etc .does not support margining


interface Person{
    name:string
}
interface Person{
    age:number
}

const person1:Person={name:"abiha",age:20}


//cannot add more properties again
// type Car{
//     number:string
// }
// type Car{
//     color:string
// }
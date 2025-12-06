//interfce => shapes for object


interface User333{
   id:number,
   name:string,
   email? : string,
   readonly createdAt:Date
}

const user:User333={id:111,name:"abiha",createdAt:new Date()}

//single inheritence
interface Admin333 extends User333{
    role:string
}

const admin:Admin333={...user,role:"admin"}



interface Type{
    company:string,
    license:string
}

interface Body{
    color:string,
    shape:string
}

interface car extends Body,Type{}
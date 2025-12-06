

type Address={
    city:string,
    code:number
}

type User111={
    name:string,
    email? : string
    address:Address
}
type patchUser=Partial<User111>
type requiredUser=Required<User111>


const user122:patchUser={name:"fizza"}


const user211:requiredUser={name:"abbas",email:"abbasalwani@gmail.com",address:{city:"Lahore",code:112}}



type readUser=Readonly<User111>
const user311:readUser={name:"Zehra",email:"zehraalwani@gmail.com",address:{city:"Lahore",code:112}}


type pickUser=Pick<User111,'name'>

type omitUser=Omit<User111,"email">

//record
type role='user' | 'admin'
type roleCheck=Record<Role,User111>


//Record is a utility type that lets you create an object type with specific keys and value types — in one line.

//Record<Keys, Type>
// Keys → the type of the object’s keys

// Type → the type of the object’s values

type customeObj=Record<string,number>

const aged:customeObj={
    'abiha':20,
    'fizza':21,
    "aneeba":16,
    "dua":23,
    "banafsha":12
}

type restriction=Record<"user" | "admin" | "vendor" ,boolean>

const checkAccess:restriction={
    user:true,
    admin:false,
    vendor:false
}


//Example 3 — Values as Objects
type roleWithObj='user' | 'admin'
type user333={
    name:string,
    age:number
}


type compile=Record<roleWithObj,user333>

const get:compile={
    user:{name:"fizza",age:21},
    admin:{name:"dua",age:23}
}
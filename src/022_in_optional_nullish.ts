

type role1={role:"Admin",permissions:string[]}
type role2={role:"User",features:string[]}

type either=role1 | role2


function check( u: either){
    if('permission' in u){
        return u.permission
    }
}

//avoid run time crashes
// ?? and ||
//optional chaining => ?.

type info={
  name:string,
  contact?:{email? : string}
}

const info1:info={name:"aneeba"}
const info2: info={name:"dua",contact:{email:"duaalwani@gmail.com"}}

info2.contact?.email
// info1.contact.email

// ?? =>gives right hand default when left side is null or undefined
// || => uses the default value when left side is falsy(0,"",null,undefined,NaN)

const val =0
console.log(val ?? 100) //prints 0
console.log(val || 100) //prints 100
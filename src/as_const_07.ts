

//as const tells TypeScript to treat the value as literal and readonly
const fruits=["apple","banana","grapes","strawberry"] as const

const roles=["admin","user","operator"] as const

console.log(roles)
type Role=(typeof roles)[number]


function getRole(r:Role){
    console.log(r)
}

getRole("admin")
//Argument of type '"op"' is not assignable to parameter of type '"admin" | "user" | "operator"'.
// getRole("op")

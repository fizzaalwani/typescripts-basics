

type User={
    id:string,
    name:string,
    email? : string,
    readonly createdAt:Date
}

const user1:User={id:'1',name:"fizza",email:"fizzaalwani2978@gmail.com",createdAt:new Date()}
const user2:User={id:'2',name:"abiha",createdAt:new Date()}

// user2.createdAt=new Date()
type count={[k : string] : number}
const user3:count={whatever:12}

//An object that must have exactly those keys — "likes", "shares", and "comments" — and all values must be of type number.
type count1=Record<"likes" | "shares" | "comments" , number>
const user4:count1={"likes":1200,"comments":45,"shares":10}



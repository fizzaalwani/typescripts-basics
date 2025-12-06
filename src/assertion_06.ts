

const raw='{"id": 1,"name": "fizza"}'

const riskyUser=JSON.parse(raw) as {id:number; name:string}


const element:string="metal"
const getElement=element as string


type user={
    id:number,
    name?:string
}
function isUser(v: unknown) : v is user{
    return (
        typeof v ==="object" && v !== null &&
        typeof (v as any).id ==="number" && "name" in v
        && typeof (v as any).name === "string"
    )
}


const maybe=JSON.parse(raw) as unknown
if(isUser(maybe)){
    console.log(maybe.name)
}
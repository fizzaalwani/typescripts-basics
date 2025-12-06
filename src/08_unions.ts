


function perform(input: string | number){
   if(typeof input=== 'string'){
    input.toLowerCase()
   }else{
    input.toFixed(2)
   }
}


type admin={role:"admin" , "access":[]}
type customer={role:"customer" , permission:[]}

function authorize(v:admin | customer){
    if(v.role=== "admin"){
      if('access' in v){
        console.log(v.access)
      }
    }else{
        if('permission' in v){
        console.log(v.permission)
        }
    }
}

const arrOfUnion : (string | number)[]=[1,"a",4,"b"]
const unionOfArray:string[] | number[]=[1,3,5,2]

//A TypeScript type alias gives you a way to name a type, making complex type definitions easier to understand and reuse. Instead of repeating a structure multiple times, you can define it once and use it wherever you need it.

//union => A | B 
//intersection  => A & B


type Status="pending" | "delivered" | "waiting"

function checkStatus(status:Status){
    switch(status){
        case "pending":
            console.log("pending")
            break;
        case "delivered":
            console.log("delivered")
            break;
        case "waiting":
            console.log("waiting")
            break;
    }
}
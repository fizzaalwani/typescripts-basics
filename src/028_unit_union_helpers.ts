


type event1="keyup" | "keydown" | "onclick" | "onDoubleClick"
type event2=Exclude<event1,"keydown">



type MaybeNumber=null | undefined | number
type cleanNumber=NonNullable<MaybeNumber>

function square(n:cleanNumber){
    return n*n
}

square(4)
// square(null)
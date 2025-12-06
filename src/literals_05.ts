type direction="left" | "right" | "top"

function move(d:direction){
    console.log(d)
}

const d1="left"
move(d1)


// Literal types let you specify exact values that a variable or property can hold —
// not just the type of value (like string or number), but the specific value itself.



//since let can be chnaged later therefore err use direction type
let d2:direction ="left"
move(d2)
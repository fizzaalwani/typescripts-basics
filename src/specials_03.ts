

//union =>if not sure which data type to give from many choices use union
let notsure:string | number ="not sure"

//void=>if a function is not retuning anything return void
function logger(msg:string):void{
    console.log(msg)
}

//never=>if a function never returns anything use never
function throwErr(msg:string):never{
    throw new Error(msg)
}

//dont use 'any' bsc it can break your code
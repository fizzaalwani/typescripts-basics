

type inter1={id:string}
type inter2={createdAt:Date}

type entity=inter1 & inter2

const example:entity={id:'123',createdAt:new Date()}


type numberType={a:number}
type stringType={a:string}
type mixedType=numberType & stringType

// const a:mixedType={a:123,a:"abs"}
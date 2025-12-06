// Typically an array contains zero to many objects of a
// single type. TypeScript has special analysis around
// arrays which contain multiple types, and where the order
// in which they are indexed is important.

// These are called tuples. Think of them as a way to
// connect some data, but with less syntax than keyed objects.

const info:[number,string]=[12,"amber"]

type status=[
    statusCode:number,
    statusMsg? : string
]
const status1:status=[404,"Unathorized access"]

const things:readonly [string ,string]=["table","coffee"]
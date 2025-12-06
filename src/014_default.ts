


function greet(name? :string):string{
    return `Hello ${ name ? name?.toLocaleUpperCase(): "Guest"}`
}

console.log(greet("Amber"))
console.log(greet())
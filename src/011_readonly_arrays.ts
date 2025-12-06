

const numbers = [1, 3, 4]
const number2: ReadonlyArray<number> = [4, 7, 8]
const number3: readonly number[] = [6, 4, 5]



numbers.push(12)
numbers[0] = 12 //mutable


//read-only arrays are immutable
// number2[0]=23
// number3.push(29)


function sum(number: readonly number[]): number {
    let sum = 0;
    for (let i of number2) {
        sum = sum + i
    }
    return sum
} //passing a mutable array to a readonly params is allowed


let filtered=number2.map((no)=> no+8)


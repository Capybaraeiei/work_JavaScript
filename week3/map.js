// map() การสร้างarray ใหม่ จากarrayเดิม
const numbers = [1,2,3]

// const double = numbers.map( (num) => { return num * 2})
const double = numbers.map( (num) => num * 2)

console.log(double)
console.log(numbers);


//filter()

const computers = [
    {ram: 4, hdd: 100},
    {ram: 8, hdd: 200},
    {ram: 16, hdd: 300},
    {ram: 32, hdd: 400},
]
const iHaveCpu = computers.filter((computers) => computers.ram === 32 )
console.log(iHaveCpu)

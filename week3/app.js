console.log("สวัสดีครับ");


// Template literals ``
// const name = "Earth"
// console.log(`I'm ${name}`);
// console.log(`I'm ${name})
//     and 21 years old `);

// Arrow function

//function declaration
function addTwo( num1, num2) {
    return num1 + num2;
}

// expression function เก็บไว้ในตัวแปร
const plusone = function (num1, num2) { 
    return num1 + num2
}

// Arrow fucntion => รูปแบบที่1 
const plusTwo = (num1, num2) => { 
    return num1 + num2
}

// Arrow function => รูปแบบที่2
const plusTwoVersion2 = (num1, num2) => num1 + num2;



// ขอฟังก์ชันแบบ คูณ 4 รูปแบบ version1 - 4

//function declaration
function c1( num1, num2) {
    return num1 * num2;
}

// expression function
const multiply2 = function (num1, num2) { 
    return num1 * num2
}

// Arrow fucntion => รูปแบบที่1 
const multiply3 = (num1, num2) => { 
    return num1 * num2
}

// Arrow function => รูปแบบที่2
const multiply4 = (num1, num2) => num1 * num2;


//Spread operator ...กระจาย

let max = Math.max(2,4,6,8)
let min = Math.min(2,4,6,8)

console.log(max);
console.log(min);

const numbers = [100,200,400]

console.log( Math.max(numbers))
console.log( Math.max(...numbers))

const numOne = [10,20,30]
const numTwo = [40,50,60]
const total = [...numOne, ...numTwo]
console.log(total)

//Rest parameters ...รวม
function user (...userData) {
    console.log(userData);
}

user("Earth","21","Male","watching","listenmusic")

function person ( firstname, lastname, ...hobbies){
    console.log("lastname:", lastname);
    console.log("firstname:", firstname);
    console.log("Hobbies:", hobbies);

person("Earth","student","watching","listenmusic")
}


// Destructuring การแกะค่าออกขากarray หรือ object

const foo = ["one", "two", "three"]

const [red, yellow, green] = foo

console.log(red)
console.log(yellow)
console.log(green)


const student = {
    name: "Jirasin",
    position: "student",
    age: 21
}

console.log(student)


const {name, position, age} = student
console.log(name)
console.log(position)
console.log(age)
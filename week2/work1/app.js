const numbers = [ 10, 20, 30, 40 ];

// ใช้ method push() เพื่อ เพิ่ม ค่า 100 ต่อท้าย numbers
numbers.push(100);
console.log(numbers);

// ใช้ method pop() เพื่อ ลบ สมาชิกตัวสุดท้ายของ numbers
numbers.pop();
console.log(numbers);

// ใช้ method shift() เพื่อ ลบ สมาชิกตัวแรกของ numbers
numbers.shift();
console.log(numbers);

// ใช้ method unshift() เพื่อ เพิ่ม ค่า 500 ไว้เป็นสมาชิกตัวแรกของ numbers
numbers.unshift(500);
console.log(numbers);

// ประกาศตัวแปร firstNumbers ด้วย const และกำหนดค่าเป็น [10, 20, 30]
// ประกาศตัวแปร secondNumbers ด้วย const และกำหนดค่าเป็น [300, 500, 700]
const firstNumbers = [10, 20, 30];
const secondNumbers = [300, 500, 700];
const totalNumbers = firstNumbers.concat(secondNumbers);
console.log(totalNumbers);

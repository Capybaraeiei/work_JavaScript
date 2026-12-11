// step2
// "มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"
let fruits = ["มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"];
console.log(fruits);

// ใช้ method includes() ตรวจสอบ ว่าใน fruits มี "ทุเรียน" หรือไม่
console.log(fruits.includes("ทุเรียน")); // true

// ใช้ method includes() ตรวจสอบ ว่าใน fruits มี "ส้ม" หรือไม่
console.log(fruits.includes("ส้ม")); // false

// ใช้ method join() ต่อ สมาชิกทั้งหมดใน fruits เป็น String โดยใช้ตัวคั่น " / "
console.log(fruits.join("/")); // มะม่วง/ทุเรียน/มังคุด/เงาะ

// step3
// ใช้ method reverse() สลับ ลำดับสมาชิกใน fruits จากหลังมาหน้า
fruits.reverse();
console.log(fruits); // ["เงาะ", "มังคุด", "ทุเรียน", "มะม่วง"]

// ใช้ method slice() ตัด สมาชิกตั้งแต่ index 0 ถึงก่อน index 2 ออกมา
let slicedFruits = fruits.slice(0,2);
console.log(slicedFruits); // ["เงาะ","มังคุด"]

// ใช้ method slice() ตัด สมาชิกตั้งแต่ index 1 ถึงก่อน index 4 ออกมา
let slicedFruits2 = fruits.slice(1,4);
console.log(slicedFruits2); // ["มังคุด","ทุเรียน","มะม่วง"]

// step4
let prices = [250, 45, 1200, 80, 300];
// ใช้ method sort() กับ prices โดยไม่ใส่ argument ใด ๆ แล้วเก็บผลไว้ในตัวแปร sortDefault
let sortDefault = prices.sort();
console.log(sortDefault); // [45, 80, 250, 300, 1200]

// ใช้ method sort() กับ prices โดยส่ง compare function (arrow function ที่รับพารามิเตอร์ a และ b) เพื่อเรียง จากน้อยไปมาก แล้วเก็บผลไว้ในตัวแปร sortPricesAsc
let sortPricesAsc = prices.sort((a, b) => a - b);
console.log(sortPricesAsc); // [45, 80, 250, 300, 1200]








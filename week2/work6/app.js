// Step 1: สร้าง Object และแสดงผล
const car = {
    brand: "Toyota",
    year: 2024,
    colors: ["White", "Black", "Silver"],
    isElectric: false
};
console.log(car);


// Step 2: เข้าถึงข้อมูลใน Object
console.log(typeof car);          // ตรวจสอบชนิดข้อมูล
console.log(car.colors[0]);       // เข้าถึง colors ด้วย Dot Notation และดึงตัวแรก (index 0)
console.log(car["isElectric"]);   // เข้าถึง isElectric ด้วย Bracket Notation


// Step 3: แก้ไขค่า Property เดิม
console.log(car.brand);           // แสดงผล brand ปัจจุบัน ("Toyota")
console.log(car.brand = "Honda"); // เปลี่ยนค่าเป็น "Honda" และแสดงผลในบรรทัดเดียว


// Step 4: เพิ่ม Property ใหม่
car.model = "Civic";              // เพิ่ม property model
console.log(car);                 // แสดงผล Object ล่าสุด
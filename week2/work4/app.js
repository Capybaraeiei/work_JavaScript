// Step 2: สร้าง Function แบบ Function Declaration
function calculateTotal(price) {
    console.log(`Total price: ${price} THB`);
}

// เรียกใช้ calculateTotal โดยส่ง argument เป็น 500
calculateTotal(500);


// Step 3: สร้าง Function แบบ Function Expression
const applyDiscount = function(discount) {
    console.log(`You saved: ${discount} THB`);
};

// เรียกใช้ applyDiscount โดยส่ง argument เป็น 50
applyDiscount(50);
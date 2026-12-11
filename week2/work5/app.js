// Step 2: สร้าง Function หลักที่รับ Callback
function processOrder(callback) {
    const orderStatus = "จัดส่งสำเร็จแล้ว";
    callback(orderStatus);
}

// Step 3: เรียกใช้ Function หลักพร้อมส่ง Callback เข้าไป
processOrder(function(status) {
    console.log(`สถานะสินค้าของคุณ: ${status}`);
});
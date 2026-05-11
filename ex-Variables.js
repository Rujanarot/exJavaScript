// การประกาศตัวแปร (Declaration) และการกำหนดค่า (Assignment)
let playerName = "สมชาย";
let score = 0;

// การกำหนดค่าใหม่ (Re-assignment) ให้ตัวแปร let
score = 10;
// playerName = "Rujanarot";
console.log(playerName); // ผลลัพธ์: สมชาย
console.log(score); // ผลลัพธ์: 10

// การใช้ const สำหรับค่าคงที่
const pi = 3.14159;
const country = "Thailand";
//country = "Japan"; // หากทำแบบนี้จะเกิด Error เพราะ const เปลี่ยนค่าไม่ได้
// pi = 3.14; // หากทำแบบนี้จะเกิด Error เพราะ const เปลี่ยนค่าไม่ได้
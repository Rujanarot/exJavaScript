function showtext(score) {
if (score >= 10 & score <= 25) {
    console.log("ต่ำ");
} else if (score >= 35 & score <= 55) {
    console.log("กลาง");
} else if (score >= 75 & score <= 100) {
    console.log("สูง");
} else {
    console.log("ไม่แสดงค่า");
}
}
showtext(25);
function sum(a, b) {
    return a + b;
}

let firstNumber = Number(prompt("Nhập số thứ nhất:"));
let secondNumber = Number(prompt("Nhập số thứ hai:"));

if (isNaN(firstNumber) || isNaN(secondNumber)) {
    alert("Dữ liệu không hợp lệ!");
} else {
    let total = sum(firstNumber, secondNumber);
    alert("Tổng của " + firstNumber + " và " + secondNumber + " là: " + total);
}

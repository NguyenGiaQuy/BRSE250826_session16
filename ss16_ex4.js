function isEven(number) {
    return number % 2 === 0;
}

let number = Number(prompt("Nhập vào một số nguyên bất kỳ:"));

if (isNaN(number) || !Number.isInteger(number)) {
    alert("Vui lòng nhập một số nguyên!");
} else {
    let result = isEven(number);

    if (result) {
        alert("isEven(" + number + ") = " + result + "\n" + number + " là số chẵn");
    } else {
        alert("isEven(" + number + ") = " + result + "\n" + number + " là số lẻ");
    }
}

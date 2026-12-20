function isPalindrome(text) {
    let cleaned = text.toLowerCase().split(" ").join("");
    let left = 0;
    let right = cleaned.length - 1;

    while (left < right) {
        if (cleaned[left] !== cleaned[right]) {
            return false;
        }
        left++;
        right--;
    }

    return true;
}

let text = prompt("Nhập vào một chuỗi ký tự:");

if (text === null || text.trim() === "") {
    alert("Chuỗi không được để trống!");
} else if (isPalindrome(text)) {
    alert("\"" + text + "\" là chuỗi đối xứng");
} else {
    alert("\"" + text + "\" không phải là chuỗi đối xứng");
}

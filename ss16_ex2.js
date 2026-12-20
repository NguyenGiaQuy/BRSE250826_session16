function findMin(array) {
    if (array.length === 0) {
        return "Mảng rỗng, không có giá trị nhỏ nhất";
    }

    let min = array[0];

    for (let i = 1; i < array.length; i++) {
        if (array[i] < min) {
            min = array[i];
        }
    }

    return min;
}

const arr1 = [3, 5, 1, 8, -3, 7, 8];
const arr2 = [7, 12, 6, 9, 20, 56, 89];
const arr3 = [];
const arr4 = [0, 0, 0, 0, 0];

document.write("arr1 = [" + arr1.join(", ") + "] => " + findMin(arr1) + "<br>");
document.write("arr2 = [" + arr2.join(", ") + "] => " + findMin(arr2) + "<br>");
document.write("arr3 = [" + arr3.join(", ") + "] => " + findMin(arr3) + "<br>");
document.write("arr4 = [" + arr4.join(", ") + "] => " + findMin(arr4) + "<br>");

console.log(findMin(arr1));
console.log(findMin(arr2));
console.log(findMin(arr3));
console.log(findMin(arr4));

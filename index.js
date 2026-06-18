// Exercise 1

function calculateDiscount(price, discountPercent) {
    let finalPrice = price - (price * discountPercent / 100);
    return finalPrice;
}
document.write("<h2>Exercise 1 - Calculate Discount</h2>");
document.write("Giá sau giảm giá 100 với 20%: " + calculateDiscount(100, 20) + "<br>");
document.write("Giá sau giảm giá 500 với 10%: " + calculateDiscount(500, 10) + "<br>");
document.write("Giá sau giảm giá 1000 với 5%: " + calculateDiscount(1000, 5) + "<br>");

// Exercise 2

document.write("<h2>Exercise 2</h2>");
function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

document.write("Tổng tất cả các phần tử[1,2,3,4] = " + sumArray([1, 2, 3, 4]) + "<br>");
document.write("Tổng tất cả các phần tử[10,20,30] = " + sumArray([10, 20, 30]) + "<br>");
document.write("Tổng tất cả các phần tử[5] = " + sumArray([5]) + "<br>");

// Exercise 3

document.write("<h2>Exercise 3</h2>");
function checkGrade(score) {
    if (score >= 80) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else {
        return "F";
    }
}

document.write("Xếp hạng điểm(85) = " + checkGrade(85) + "<br>");
document.write("Xếp hạng điểm(75) = " + checkGrade(75) + "<br>");
document.write("Xếp hạng điểm(65) = " + checkGrade(65) + "<br>");
document.write("Xếp hạng điểm(55) = " + checkGrade(55) + "<br>");

// Exercise 4

document.write("<h2>Exercise 4</h2>")
function findStudent(students, name) {
    return students.includes(name);
}

let students = ["An", "Binh", "Chi", "Dung"];

document.write("findStudent(students, 'Chi') = " + findStudent(students, "Chi") + "<br>");
document.write("findStudent(students, 'Minh') = " + findStudent(students, "Minh") + "<br>");
document.write("findStudent(students, 'An') = " + findStudent(students, "An") + "<br>");

// Exercise 5

document.write("<h2>Exercise 5</h2>")
function filterLargeNumbers(numbers, threshold) {
    let result = [];

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > threshold) {
            result.push(numbers[i]);
        }
    }

    return result;
}

document.write(
    "Số lớn hơn 20 trong mảng[10,25,5,40,15] = " +
    filterLargeNumbers([10, 25, 5, 40, 15], 20) +
    "<br>"
);

document.write(
    "Số lơn hơn 150 trong mảng[100,200,300] = " +
    filterLargeNumbers([100, 200, 300], 150) +
    "<br>"
);

// Exercise 6

document.write("<h2>Exercise 6</h2>")
function findMax(numbers) {
    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return max;
}

document.write("Số lớn nhất trong mảng[45,23,89,12,67] = " + findMax([45, 23, 89, 12, 67]) + "<br>");
document.write("Số lớn nhất trong mảng[100,50,200] = " + findMax([100, 50, 200]) + "<br>");
document.write("Số lớn nhất trong mảng[1,2,3] = " + findMax([1, 2, 3]) + "<br>");


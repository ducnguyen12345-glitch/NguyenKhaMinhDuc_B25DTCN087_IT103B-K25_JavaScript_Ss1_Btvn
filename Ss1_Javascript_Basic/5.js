let bookName = prompt("Nhập tên sách!");
let pulish = prompt("Nhập năm xuất bản của sách!");

let year = new Date().getFullYear();
let bookAge = year - pulish;

console.log("Sách: ", bookName);
console.log("Năm xuất bản: ", pulish);
console.log("Tuổi của sách: ", bookAge + " năm");



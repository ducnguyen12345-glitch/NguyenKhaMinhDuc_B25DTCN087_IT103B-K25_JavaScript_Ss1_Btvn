let bookName = prompt("Nhập tên sách: ");
let number = prompt("Nhập số thứ tự của sách trong thư viện: ");

console.log("Tên sách gốc: ", bookName);
console.log("Mã sách sau chuẩn hóa: ","LIB-" + bookName.trim().toUpperCase() + `-${number}`);


console.log(`locc`)

var user = `ng van a`;
console.log("username = ", user );

var user = `le van b`;
console.log(`username khi dduowcj khai baos lai:`, user);

//hoisting (sử dụng biến trước khi khai báo, tuy nhiên giá trị là undefined)
console.log(`age`, age);
var age = 30;

//Nhược điểm: code khó bảo trì, khó kiểm soát được biến, khó phát hiện lỗi

//Từ năm 2015, JS phát hành phiên bản ES6 (thêm 2 từ khóa let va const)
let studentName = `Nguyễn C`
console.log(studentName);

studentName = `Nguyễn bc `
console.log(`StudentName sau khi gán lại: `,studentName);
// phạm vi (block) {}

// cac kiểu dữ liệu cơ bản
//1 kiểu số
const firstNumber = 10;
const secondNumber = 20;

console.log(firstNumber);
console.log(`Kiểu dữ liệu của biến firstNumber `, typeof firstNumber);


console.log( $(firstNumber)+  `+` + $(secondNumber) + `=` , firstNumber+secondNumber);


// 2 Kiểu chuỗi
const email = "nva@gmail.com";
const address = "Thanh Xuân, Hà Nội";

//1. Thao tác nối chuỗi
console.log("email = " + email + "-" + "Địa chỉ:" + address);

//Template string(``)
console.log(`Email = ${email}, Adress = ${address}`)

// 3 Kiểu boolean (true/false)
console.log(false)

// 4. Kiểu undefined
let gender;
console.log("gender: ", gender);

// 5. kiểu null: Khi khai báo 1 biến, nếu chúng ta" chưa muốn hoặc không xác định
// trước được giá trị của biến đó "Thì mặc định có thể gán là mull

// 6. Kiểu NaN
console.log("Kiểu dữ liệu của NaN", typeof NaN);
console.log("result: ", 10 / "abc");

const isConfirm = confirm("Bạn có xác nhận đăng xuất!")

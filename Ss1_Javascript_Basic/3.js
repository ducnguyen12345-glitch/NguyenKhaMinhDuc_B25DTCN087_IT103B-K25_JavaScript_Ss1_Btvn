let oldBooks = +(prompt("Nhập số sách cũ!"));
let newBooks = +(prompt("Nhập số sách mới nhập!"));



if(isNaN(oldBooks) || isNaN(newBooks)) {
    console.log("Bạn giỡn mặt hả nhập số đi má!!!");
    
}else{
    let sum = oldBooks + newBooks;
    console.log(`Tổng số sách hiện tại: `,sum);
    
}
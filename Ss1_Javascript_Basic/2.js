let quantity = Number(prompt("Nhập số lượng sách trong thư viện"));

if(isNaN(quantity)) {
    console.log("Vui lòng nhập số hợp lệ!");
    
}else{
    console.log(`Thư viện hiện có ${quantity} cuốn sách. `);
}


 //BAI TAP !    
// Tình huống Automation: Bạn cần kiểm tra xem tính năng Giảm giá (Discount) trên trang Shopee hoạt động có đúng logic toán học không.


// Dữ liệu đầu vào:


// Giá gốc (Lấy từ UI - String): " 1.000.000 đ "
// Phần trăm giảm (Lấy từ DB - Number): 20 (tức là 20%)
// Giá sau gảm (Lấy từ UI - String): " 800.000 đ "
// Yêu cầu: Viết code để:


// Làm sạch và chuyển đổi Giá gốc về Number.
// Tính toán giá mong đợi: Giá gốc * (100 - 20) / 100.
//—---------------------------------------------
//Dứ liệu shopee đưa ban đầu, giảm 20"
console.log('BAI TAP 1');

let originalPrice=" 1.000.000 đ "
let giaSauGiam="800.000";

//làm sạch giá gốc
originalPrice=originalPrice.trim();
originalPrice=originalPrice.replaceAll(".","");
originalPrice=originalPrice.replace("đ","");

console.log("Giá trước khi giảm: ", + originalPrice);

//ép kiểu Number cho giá gốc
let giaGoc=Number(originalPrice);

//tính toán giá sau khi giảm và in ra 
let discountProcent=20;
let discountPrice=(giaGoc*(100-discountProcent)/100);
console.log("Giá sau khi giảm: " + discountPrice);

//so sánh giá sau khi tính toán có đúng với giá shopee đưa ra, trả về: TRUE/FALSE
giaSauGiam=giaSauGiam.trim();
giaSauGiam=giaSauGiam.replaceAll(".","");
let giaSau=Number(giaSauGiam);
console.log("Giá so sánh với Shopee sau khi giảm: ", giaSau===discountPrice);






//BAI TAP 2
// Bạn đang viết script test cho trang thương mại điện tử. Bạn lấy được thông tin đơn hàng từ giao diện web, nhưng dữ liệu trả về rất “bẩn” (lẫn lộn chữ, số, ký tự lạ, khoảng trắng).


// Nhiệm vụ của bạn là làm sạch chúng, tính toán tổng tiền, và in ra một cái Hóa đơn (Receipt) chuẩn chỉnh.    
// let tenSanPham = "   macbook pro m3   ";
// let giaGoc = "Price: 30,000,000 vnđ";
// let soLuong = "Sl: 2 máy";
// let maGiamGia = "DISCOUNT CODE: 10% OFF";
        
// Bạn phải viết code xử lý để khi chạy console.log, màn hình hiện ra y hệt như sau:
// HÓA ĐƠN THANH TOÁN - ID: #0002
// Sản phẩm: MACBOOK PRO M3
// Đơn giá: 30000000
// Số lượng: 2
// Tổng tiền (Gốc): 60000000
// Giảm giá: 10%
// THÀNH TIỀN: 54.000.000 VNĐ
console.log('');

console.log('BAI TAP 2');

let id="0002";
console.log("HÓA ĐƠN THANH TOÁN- ID: #" + id);

let tenSanPham = "   macbook pro m3   "; // dữ liệu đầu vào
tenSanPham=tenSanPham.trim();
tenSanPham=tenSanPham.toUpperCase();
console.log("Sản phẩm: "+ tenSanPham);

let giaGoc2 = "Price: 30,000,000 vnđ";  // dữ liệu đầu vào
giaGoc2=giaGoc2.replaceAll(",","");
giaGoc2=giaGoc2.replace("vnđ","");
giaGoc2=giaGoc2.trim();
let donGia=giaGoc2.indexOf(":");
let giaMoiSanPham=giaGoc2.substring(donGia+2);
console.log("Đơn giá: "+ giaMoiSanPham);

let giaMoiSanPhamNum=Number(giaMoiSanPham);

let soLuong = "Sl: 2 máy";	 //dữ liệu đầu vào
soLuong=soLuong.replace("Sl:","");
soLuong=soLuong.replace("máy","");
soLuong=soLuong.trim();
let soLuongNum=Number(soLuong);
console.log("Số lượng: "+soLuongNum);

//tinh toan tien theo so luong may
let tien=giaMoiSanPhamNum*soLuongNum;
console.log("Tổng tiền (Gốc): "+ tien);

// tinh toan giam gia 10%
let phanTramGiamGia=10
console.log("Giảm giá: "+phanTramGiamGia + "%");


let giaDiscount=tien*(100-phanTramGiamGia)/100;
//console.log(giaDiscount);

console.log("THÀNH TIỀN: " + giaDiscount.toLocaleString()+" VNĐ");

// let str = text.toString();

// let result = str.slice(0, -6) + '.' +
//              str.slice(-6, -3) + '.' +
//              str.slice(-3);

//console.log(result); // 54.000.000

let userAge = 20;
let passwordInput = "Neko1234";
let isTermAccepted = true;

// điều kiện 1: tuổi >= 18
let isAgeValid = userAge >= 18;

// điều kiện 2: password đủ 8 ký tự
let isPasswordValid = passwordInput.length === 8;

// nút đăng ký chỉ enable khi TẤT CẢ đều đúng
let isSubmitButtonEnabled = isAgeValid && isPasswordValid && isTermAccepted;

// in kết quả
console.log("Submit enabled:", isSubmitButtonEnabled);





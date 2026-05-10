console.log(' ');

console.log('VI DU GOI HAM CO BAN');

function dangNhap(taiKhoan, matKhau)
{
    console.log(`Dang nhap user: ${taiKhoan}`);
    console.log(`Dang nhap password: ${matKhau}`);
    console.log('Click login button');
}
//Khoi dong ham 
dangNhap("adminphuong","1234");
console.log('TC02');
dangNhap("adminphuong2", "abcd");
console.log(' ');
console.log('VI DU 2 - RETURN TRA VE GIA TRI DE MANG DI RA NGOAI FUNCTION - KHI GAP RETURN HAM SE NGUNG NGAY');
function tinhTongTien(a,b)
{
    const result= a+b;
    //console.log(result);
    return result;
}
let tienThanhToan=tinhTongTien(100, 2);
console.log(tienThanhToan);

function layTenHienThi()
    {
        return "phuong";
    }
let tenHienThiUI=layTenHienThi();
console.log(tenHienThiUI);

function isAdult(tuoi)
{
    return tuoi>=18;
}
console.log(isAdult(20));
console.log(isAdult(7));










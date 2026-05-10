// const sanPhamUI = [
//   { ten: "Chuột", gia: 150000, tonKho: true },
//   { ten: "Bàn phím", gia: 500000, tonKho: false },
//   { ten: "Màn hình", gia: 3000000, tonKho: true },
//   { ten: "Tai nghe", gia: 200000, tonKho: true },
// ];

// // mảng chứa kết quả
// const sanPhamConHang = [];

// for (let i = 0; i < sanPhamUI.length; i++) {
//   let sanPham = sanPhamUI[i];

//   // nếu còn hàng thì lấy
//   if (sanPham.tonKho === true) {
//     sanPhamConHang.push(sanPham);
//   }
// }

// console.log(sanPhamConHang);

// const sanPhamUI = [
//   { ten: "Chuột", gia: 150000, tonKho: true },
//   { ten: "Bàn phím", gia: 500000, tonKho: false },
//   { ten: "Màn hình", gia: 3000000, tonKho: true },
//   { ten: "Tai nghe", gia: 200000, tonKho: true },
// ];

// const sanPhamGiaRe = sanPhamUI.filter((sanPham) => {
//   return sanPham.gia < 200000;
// });

// console.log(sanPhamGiaRe);

// const sanPhamUI = [
//   { ten: "Chuột", gia: 150000, tonKho: true },
//   { ten: "Bàn phím", gia: 500000, tonKho: false },
//   { ten: "Màn hình", gia: 3000000, tonKho: true },
//   { ten: "Tai nghe", gia: 200000, tonKho: true },
// ];

// const kiemTraDieuKien = sanPhamUI.filter((sanPham) => {
//   return sanPham.gia < 200000 && sanPham.tonKho === true;
// });

// console.log(kiemTraDieuKien);

//console.log('Find: tim phan tu dau tien. Vi du bai tap nho');
// const users = [
//   { id: 1, ten: "neko", role: "admin" },
//   { id: 2, ten: "mew", role: "tester" },
//   { id: 3, ten: "Cat", role: "te" },
// ];

// const adminUser = users.find((user) => {
//   return user.role === "admin";
// });

// console.log(adminUser);

// function demSoLan()
// {let count  =0;
//     count++;
//     console.log(count);
    
// }
// demSoLan();

const utils ={
    lamSach: function(text)
    {return text.trim().toLowerCase();
    },
};
console.log(utils.lamSach("   HELLO   "));

const moiTruong="staging"
const layUrl=
moiTruong==="staging"
?function(){return "https://staging.phuong.vn";
}
: function(){return "https://phuong.vn";};
console.log(layUrl());

const cart={
    item:3,
    getSummary(){
        return `co ${this.item} san pham`
    },
};
console.log(cart.getSummary());
//
const giaSanPham=[15000, 20000, 40000];
function locGiaCao(gia){
    return gia >=20000;
}
const ketQua1=giaSanPham.filter(locGiaCao);
console.log(ketQua1);
//
const ketQua2=giaSanPham.filter(function(gia)
{return gia>=20000;});
console.log(ketQua2);

//
const ketQua3=giaSanPham.filter((gia)=> gia>=20000);
console.log(ketQua3);
//

function guiThongBao(message, target)
{
    if(typeof target==="undefined")
    {console.log(`${message}`);
    return;
    }
    if (typeof target==="number")
    {console.log(`${message},${target}`);
    return;
    }
    console.log('target khong hop le');
    
}
guiThongBao("deploy xong");
guiThongBao("deploy xong",101);
//
function timSo2(arr){
    for(let i=0; i<arr.length; i++)
    {
        if(arr[i]===5)
        {return;}
        console.log(arr[i]);        
    }
    console.log('Da xong');
    
}
timSo2([1, 2, 3, 4, 5, 6, 7]);
//default parameter
function taoUser(options){
    const{ten, tuoi=47, email, position="test"}=options;
    console.log(`${ten}, ${tuoi},${email},${position}`);
    
}
taoUser({
    ten:"phuong do", 
    email:"phuongdo@gmail.com",
    tuoi:50,
   
});
//destruct 
const danhSach=["admin", "1234", "staging"];
const   [user, pass, moiTruong2]= ["admin", "1234", "staging"];
console.log(user);
console.log(pass);
console.log(moiTruong2);









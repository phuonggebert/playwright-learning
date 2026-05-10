let userTest=
{
    hoTen: "Phuong Do",
    tuoi:47,
    isVip: true,
    quyenHan:["read","write"],
};
let thongTinCanLay1="tuoi";
console.log(userTest.thongTinCanLay1);
console.log(userTest[thongTinCanLay1]);

let config={browser: "Chrome", timeout: 5000};
console.log('Ban dau', config);

console.log('  ');
let spTiki={id:"SP01", ten:"ban phim", gia: 50000};
let danhSachKey=Object.keys(spTiki);
console.log(danhSachKey);
console.log(danhSachKey.includes("gia"));

let danhSachValue=Object.values(spTiki);
console.log(danhSachValue);
console.log(danhSachValue.includes("ban phim"));

let danhSachCap=Object.entries(spTiki);
console.log(danhSachCap);
console.log(danhSachCap[2]);
console.log(Object.hasOwn(spTiki, "id"));
console.log(' ');

console.log('VONG LAP FOR');


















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

let name="Phuong";
//console.log(`Xin chao ${name}`);
console.log(`Xin chao ${name}`);

//co 1 chuoi slug="PP" -> dau ra la playwright-basic-first-test
let slug="Playwright Basic First Test";
console.log(slug.trim().toLowerCase().replaceAll(" ","-"));

//vd: let text="  sale  ";
//text.trim().includes("sale").toLowerCase() -> tra ra du lieu khac kieu vi includes tra ve True/False

//padStart()  dung de lap day khoang trong o phia truoc chuoi. 
//padStart la phuong thuc cua String , can ep kieu sang chuoi










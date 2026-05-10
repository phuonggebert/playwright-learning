// - người dùng gõ thừa khoảng trắng
// - role viết hoa viết thường lung tung
// - checkbox `remember me` lúc thì là `true`, lúc là `"yes"`, lúc là `"on"`
// - dev truyền object input vào nhiều nơi, chỉ cần sửa trực tiếp nhầm một lần là bug dây chuyền

// object trong JS được truyền theo dạng tham chiếu

const input = {
  email: " A@gmail.com ",
  role: "admin",
};

function nornalize(data) {
  data.email = data.email.trim();
  data.role = data.role.toLowerCase();
}

function logOriginal(data) {
  console.log(data.email);
}

function nornalizeInput(input) {
  return {
    ...input,
    email: input.email.trim(),
    role: input.role.toLowerCase(),
  };
}

logOriginal(input);

// nornalize(input);

nornalizeInput(input);

logOriginal(input);

//vấn đeef
//nornalize ko tọa object mới -> nó sửa luôn input gốc -> nếu chỗ khác vẫn nghĩ input là dữ liệu ban đầu
//thì sẽ lỗi logic

// 

//object đầu vào có dạng
//  formInput: {
// //       username: "  Neko_Admin  ",
// //       password: "  12345678  ",
// //       role: " tester ",
// //       rememberMe: "yes",
// //       device: "  chrome-win11  ",
// //     },

let {}

// const loginTestData = [
//   {
//     name: "Case 1 - Hợp lệ cơ bản",
//     formInput: {
//       username: "  Neko_Admin  ",
//       password: "  12345678  ",
//       role: " tester ",
//       rememberMe: "yes",
//       device: "  chrome-win11  ",
//     },
//   },
//   {
//     name: "Case 2 - Role rỗng, phải dùng defaultRole",
//     formInput: {
//       username: "  guest_user  ",
//       password: "  abcdefgh  ",
//       role: "   ",
//       rememberMe: "no",
//       device: " firefox ",
//     },
//   },
//   {
//     name: "Case 3 - Username rỗng",
//     formInput: {
//       username: "    ",
//       password: "12345678",
//       role: "tester",
//       rememberMe: "yes",
//       device: "chrome",
//     },
//   },
//   {
//     name: "Case 4 - Username có khoảng trắng ở giữa",
//     formInput: {
//       username: "neko admin",
//       password: "12345678",
//       role: "tester",
//       rememberMe: "yes",
//       device: "chrome",
//     },
//   },
//   {
//     name: "Case 5 - Password quá ngắn",
//     formInput: {
//       username: "valid_user",
//       password: "123",
//       role: "tester",
//       rememberMe: true,
//       device: "chrome",
//     },
//   },
//   {
//     name: "Case 6 - Role không hợp lệ",
//     formInput: {
//       username: "valid_user",
//       password: "12345678",
//       role: "manager",
//       rememberMe: "on",
//       device: "chrome",
//     },
//   },
//   {
//     name: "Case 7 - rememberMe là boolean true",
//     formInput: {
//       username: "admin01",
//       password: "abcdefgh",
//       role: "admin",
//       rememberMe: true,
//       device: "edge",
//     },
//   },
//   {
//     name: "Case 8 - rememberMe là chuỗi lạ",
//     formInput: {
//       username: "viewer01",
//       password: "abcdefgh",
//       role: "viewer",
//       rememberMe: "maybe",
//       device: "safari",
//     },
//   },
// ];
// ```

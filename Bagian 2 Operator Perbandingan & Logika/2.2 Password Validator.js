let password = "JavaScript123";
let panjangPassword = password.length;

let panjangCukup = panjangPassword >= 8;
let tidakTerlalu = panjangPassword <= 20;

let passwordValid = panjangCukup && tidakTerlalu;
console.log("Password valid:", passwordValid);

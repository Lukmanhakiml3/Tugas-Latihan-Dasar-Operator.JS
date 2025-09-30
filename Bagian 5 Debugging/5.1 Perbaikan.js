let umur = 20; // sebaiknya number bukan string
let batasUmur = 18;
let bisaBerkendara = umur >= batasUmur; 
console.log("Bisa berkendara:", bisaBerkendara);

let poin = 100;
poin = poin + 50; // harus pakai assignment
console.log("Poin:", poin);

let x = 10;
let y = x++; // y=10, x=11
let z = ++x; // x=12, z=12
console.log("x:", x, "y:", y, "z:", z);

let hasil = 10 + 5 * 2; // operator precedence = 10 + (5*2)=20
console.log("Hasil:", hasil);

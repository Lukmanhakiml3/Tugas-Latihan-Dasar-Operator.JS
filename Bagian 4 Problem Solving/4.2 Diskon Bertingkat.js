let hargaAsli = 250000;
let isMember = true;
let jumlahBeli = 3;

let persenDiskon = !isMember ? 0 :
                   jumlahBeli > 3 ? 15 :
                   jumlahBeli >= 2 ? 10 :
                   jumlahBeli === 1 ? 5 : 0;

let nominalDiskon = hargaAsli * persenDiskon / 100;
let hargaSetelahDiskon = hargaAsli - nominalDiskon;

console.log(`Harga Asli: Rp ${hargaAsli}`);
console.log(`Status Member: ${isMember ? "Ya" : "Tidak"}`);
console.log(`Jumlah Item: ${jumlahBeli}`);
console.log(`Diskon: ${persenDiskon}% (Rp ${nominalDiskon})`);
console.log(`Harga Final: Rp ${hargaSetelahDiskon}`);

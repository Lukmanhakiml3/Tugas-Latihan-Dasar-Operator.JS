let angka = 15;

let isGenap = angka % 2 === 0;
let statusGanjilGenap = isGenap ? "Genap" : "Ganjil";

let isKelipatanTiga = angka % 3 === 0;
let isKelipatanLima = angka % 5 === 0;
let isKelipatanTigaDanLima = isKelipatanTiga && isKelipatanLima;

let hasilFizzBuzz = isKelipatanTigaDanLima ? "FizzBuzz" :
                    isKelipatanTiga ? "Fizz" :
                    isKelipatanLima ? "Buzz" : angka;

console.log(`Angka: ${angka}`);
console.log(`Status: ${statusGanjilGenap}`);
console.log(`FizzBuzz: ${hasilFizzBuzz}`);

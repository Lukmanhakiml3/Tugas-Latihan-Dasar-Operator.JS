// === Bagian 1: Operator Aritmatika ===
let a = 15;
let b = 4;

let penjumlahan = a + b;
let pengurangan = a - b;
let perkalian = a * b;
let pembagian = a / b;
let sisaBagi = a % b;
let pangkat = a ** b;

console.log("a + b =", penjumlahan);
console.log("a - b =", pengurangan);
console.log("a * b =", perkalian);
console.log("a / b =", pembagian);
console.log("a % b =", sisaBagi);
console.log("a ** b =", pangkat);

// Challenge: luas lingkaran
let jariJari = 7;
let pi = 3.14159;
let luasLingkaran = pi * jariJari ** 2;
console.log("Luas lingkaran:", luasLingkaran);

// === Bagian 1.2: Operator Penugasan ===
let score = 100;
score += 50;
score -= 25;
score *= 2;
score /= 4;
score %= 30;
console.log("Score akhir:", score);

// === Bagian 1.3: Increment & Decrement ===
let lantai = 5;
console.log("Lantai saat ini:", lantai);
console.log("Naik 1 lantai (pre-increment):", ++lantai);
console.log("Naik 1 lantai lagi (post-increment):", lantai++);
console.log("Lantai sekarang:", lantai);
console.log("Turun 1 lantai:", --lantai);
console.log("Turun 1 lantai lagi:", --lantai);
console.log("Lantai akhir:", lantai);

// === Bagian 2.1: Sistem Penilaian ===
let nilaiMatematika = 85;
let nilaiBahasaIndonesia = 78;
let nilaiIPA = 92;
let nilaiMinimal = 75;

let lulusMatematika = nilaiMatematika >= nilaiMinimal;
let lulusBahasaIndonesia = nilaiBahasaIndonesia >= nilaiMinimal;
let lulusIPA = nilaiIPA >= nilaiMinimal;

let lulusSemuaMapel = lulusMatematika && lulusBahasaIndonesia && lulusIPA;
let adaYangLulus = lulusMatematika || lulusBahasaIndonesia || lulusIPA;

console.log("Lulus Matematika:", lulusMatematika);
console.log("Lulus Bahasa Indonesia:", lulusBahasaIndonesia);
console.log("Lulus IPA:", lulusIPA);
console.log("Lulus Semua Mapel:", lulusSemuaMapel);
console.log("Ada Yang Lulus:", adaYangLulus);

// === Bagian 2.2: Password Validator ===
let password = "JavaScript123";
let panjangPassword = password.length;
let panjangCukup = panjangPassword >= 8;
let tidakTerlalu = panjangPassword <= 20;
let passwordValid = panjangCukup && tidakTerlalu;
console.log("Password valid:", passwordValid);

// === Bagian 3.1: RPG Stats ===
let nama = "Warrior";
let level = 10;
let baseHP = 100;
let baseAttack = 25;
let baseDefense = 15;

let totalHP = baseHP + (level * 10);
let totalAttack = baseAttack + (level * 3);
let totalDefense = baseDefense + (level * 2);

let combatPower = (totalHP + totalAttack + totalDefense) * level;
let rank = combatPower >= 2000 ? "S" : combatPower >= 1500 ? "A" : combatPower >= 1000 ? "B" : "C";

console.log(`=== ${nama} Level ${level} ===`);
console.log("HP:", totalHP);
console.log("Attack:", totalAttack);
console.log("Defense:", totalDefense);
console.log("Combat Power:", combatPower);
console.log("Rank:", rank);

// === Bagian 3.2: Battle System ===
let player1HP = 120;
let player1Attack = 30;
let player1Name = "Hero";
let player2HP = 100;
let player2Attack = 35;
let player2Name = "Monster";

console.log("=== BATTLE START ===");
player2HP -= player1Attack;
console.log(`${player1Name} menyerang ${player2Name} sebesar ${player1Attack} damage!`);
console.log(`${player2Name} HP tersisa: ${player2HP}`);
player1HP -= player2Attack;
console.log(`${player2Name} menyerang ${player1Name} sebesar ${player2Attack} damage!`);
console.log(`${player1Name} HP tersisa: ${player1HP}`);
let pemenang = player1HP > player2HP ? player1Name : player2HP > player1HP ? player2Name : "Draw";
console.log(`=== PEMENANG: ${pemenang} ===`);

// === Bagian 4.1: Ganjil Genap & FizzBuzz ===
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

// === Bagian 4.2: Diskon Bertingkat ===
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

// === Bagian 5.1: Debugging ===
let umur = 20;
let batasUmur = 18;
let bisaBerkendara = umur >= batasUmur; 
console.log("Bisa berkendara:", bisaBerkendara);
let poin = 100;
poin = poin + 50; 
console.log("Poin:", poin);
let x = 10;
let y = x++;
let z = ++x;
console.log("x:", x, "y:", y, "z:", z);
let hasil = 10 + 5 * 2; 
console.log("Hasil:", hasil);
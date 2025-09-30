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

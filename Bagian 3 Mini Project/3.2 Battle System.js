// Player 1
let player1HP = 120;
let player1Attack = 30;
let player1Name = "Hero";

// Player 2
let player2HP = 100;
let player2Attack = 35;
let player2Name = "Monster";

console.log("=== BATTLE START ===");
// Turn 1
player2HP -= player1Attack;
console.log(`${player1Name} menyerang ${player2Name} sebesar ${player1Attack} damage!`);
console.log(`${player2Name} HP tersisa: ${player2HP}`);

// Turn 2
player1HP -= player2Attack;
console.log(`${player2Name} menyerang ${player1Name} sebesar ${player2Attack} damage!`);
console.log(`${player1Name} HP tersisa: ${player1HP}`);

// Tentukan pemenang
let pemenang = player1HP > player2HP ? player1Name : player2HP > player1HP ? player2Name : "Draw";
console.log(`=== PEMENANG: ${pemenang} ===`);

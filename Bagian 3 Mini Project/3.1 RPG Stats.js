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

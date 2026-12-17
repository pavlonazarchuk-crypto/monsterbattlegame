const player = {
    n: "Герой",
    h: 100,
    sila: 20
};

const monster = {
    n: "Гоблін",
    h: 80,
    sila: 15
};

const inve = ["Меч", "Щит", "Зілля здоров'я"];

function attack() {
    console.log(`${player.n} атакує монстра!`);
    monster.h -= player.sila;
    if (monster.h < 0) {
        monster.h = 0;
    }
    console.log(`Здоров'я монстра: ${monster.h} HP`);
}

function monsterAttack() {
    console.log(`${monster.n} атакує героя!`);
    player.h -= monster.sila;
    if (player.h < 0) {
        player.h = 0;
    }
    console.log(`Здоров'я героя: ${player.h} HP`);
}

function showStatus() {
    console.log(`Гравець: ${player.n}`);
    console.log(`Здоров'я: ${player.h} HP`);
    console.log();
    console.log(`Монстр: ${monster.n}`);
    console.log(`Здоров'я: ${monster.h} HP`);
}

function startBattle() {
    console.log("Гра «Битва з монстром»");
    console.log();

    showStatus();
    console.log();

    let round = 1;

    while (player.h > 0 && monster.h > 0) {
        console.log(`=== Раунд ${round} ===`);

        attack();
        console.log();
        if (monster.h <= 0) {
            break;
        }
        monsterAttack();
        console.log();

        round++;
    }

    console.log("=== БИТВА ЗАВЕРШЕНА ===");

    if (monster.h <= 0) {
        console.log("🏆 Перемога!");
        console.log(`${player.n} переміг монстра!`);
    } else if (player.h <= 0) {
        console.log("💀 Поразка!");
        console.log(`${player.n} загинув від рук монстра.`);
    }
}

startBattle();
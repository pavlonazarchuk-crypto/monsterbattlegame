// Батьківський клас Character
class Character {
    #h;

    constructor(n, h, attackPower) {
        this.n = n;
        this.#h = h;
        this.attackPower = attackPower;
    }

    get h() {
        return this.#h;
    }

    // Метод атаки монстра
    attack(target) {
        console.log(`${this.n} атакує ${target.n}!`);
        target.takeDamage(this.attackPower);
    }

    // Отримання урону
    takeDamage(damage) {
        this.#h -= damage;
        if (this.#h < 0) {
            this.#h = 0;
        }
        console.log(`Здоров'я ${this.n}: ${this.#h} HP`);
    }

    // показання статусу
    showStatus() {
        console.log(`Персонаж: ${this.n}`);
        console.log(`Здоров'я: ${this.#h} HP`);
    }

    // перевірка, чи живий персонаж
    isAlive() {
        return this.#h > 0;
    }
}

class Player extends Character {
    constructor(n) {
        super(n, 100, 20); // здоров'я 100, атака 20
        this.inventory = ["Меч", "Щит", "Зілля здоров'я"];
    }

    showStatus() {
        console.log(`Гравець: ${this.n}`);
        console.log(`Здоров'я: ${this.h} HP`);
        console.log(`Інвентар: ${this.inventory.join(", ")}`);
    }
}

class Monster extends Character {
    constructor(n) {
        super(n, 80, 15); // здоров'я 80, атака 15
    }

    showStatus() {
        console.log(`Монстр: ${this.n}`);
        console.log(`Здоров'я: ${this.h} HP`);
    }
}

// Функція битви
function startBattle(player, monster) {
    console.log("Гра «Битва з монстром»");
    console.log();

    // Початковий статус
    player.showStatus();
    console.log();
    monster.showStatus();
    console.log();

    let round = 1;

    // Цикл битви триває, поки обидва живі
    while (player.isAlive() && monster.isAlive()) {
        console.log(`=== Раунд ${round} ===`);

        // Хід гравця
        player.attack(monster);
        console.log();

        // Якщо монстр загинув то не даємо йому атакувати
        if (!monster.isAlive()) {
            break;
        }

        // Хід монстра
        monster.attack(player);
        console.log();

        round++;
    }

    // Визначення переможця
    console.log("=== БИТВА ЗАВЕРШЕНА ===");

    if (monster.isAlive() === false) {
        console.log("🏆 Перемога!");
        console.log(`${player.n} переміг монстра!`);
    } else {
        console.log("💀 Поразка!");
        console.log(`${player.n} загинув від рук монстра.`);
    }
}

// Створення екземплярів та запуск гри
const hero = new Player("Герой");
const goblin = new Monster("Гоблін");

startBattle(hero, goblin);

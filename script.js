
const heroNames = ["🐲", "🦖", "🦁"];
const enemyNames = ["👹", "🐉", "🦂"];

let heroHP;
let enemyHP;
let round;
let wins;
let playing;
let waiting;

let specialReady;
let potionReady;

const $ = (id) => document.getElementById(id);

// Start or restart the game
function start() {
    heroHP = 100;
    enemyHP = 100;
    round = 1;
    wins = 0;

    playing = true;
    waiting = false;

    specialReady = true;
    potionReady = true;

    $("next").hidden = true;

    $("message").textContent =
        "Welcome to Monster Battle! Choose your attack to begin.";

    showMonsters();
    update();
}

// Display monsters
function showMonsters() {
    $("hero").textContent = heroNames[(round - 1) % 3];
    $("enemy").textContent = enemyNames[(round - 1) % 3];
}

// Update health and score
function update() {
    $("heroHP").textContent = heroHP;
    $("enemyHP").textContent = enemyHP;

    $("heroBar").style.width = heroHP + "%";
    $("enemyBar").style.width = enemyHP + "%";

    $("round").textContent = round;
    $("score").textContent = "⭐ Wins: " + wins;
}

// Enemy attack
function enemyTurn() {
    if (!playing) return;

    const damage = 10 + Math.floor(Math.random() * 11);

    heroHP = Math.max(0, heroHP - damage);

    $("message").textContent =
        "👹 Enemy attacked! You lost " + damage + " HP.";

    update();

    if (heroHP <= 0) {
        playing = false;
        waiting = false;

        $("message").textContent =
            "💀 GAME OVER! You lost the battle. Click RESTART to try again.";

        return;
    }

    waiting = false;
}

// Player attack
function attack() {
    if (!playing || waiting) return;

    waiting = true;

    const damage = 15 + Math.floor(Math.random() * 16);

    enemyHP = Math.max(0, enemyHP - damage);

    $("message").textContent =
        "⚔️ Great attack! Enemy lost " + damage + " HP.";

    update();
    checkWin();

    if (playing) {
        setTimeout(enemyTurn, 700);
    }
}

// Special attack
function special() {
    if (!playing || waiting) return;

    if (!specialReady) {
        $("message").textContent =
            "🔥 Special Attack has already been used in this battle!";
        return;
    }

    waiting = true;
    specialReady = false;

    const damage = 35 + Math.floor(Math.random() * 16);

    enemyHP = Math.max(0, enemyHP - damage);

    $("message").textContent =
        "🔥 SUPER ATTACK! Enemy lost " + damage + " HP!";

    update();
    checkWin();

    if (playing) {
        setTimeout(enemyTurn, 700);
    }
}

// Heal the player
function heal() {
    if (!playing || waiting) return;

    if (!potionReady) {
        $("message").textContent =
            "❌ Your healing potion has already been used!";
        return;
    }

    if (heroHP === 100) {
        $("message").textContent =
            "❤️ Your health is already full!";
        return;
    }

    waiting = true;
    potionReady = false;

    heroHP = Math.min(100, heroHP + 30);

    $("message").textContent =
        "❤️ Healing potion used! Your health increased by 30 HP.";

    update();

    setTimeout(enemyTurn, 700);
}

// Check whether the player wins
function checkWin() {
    if (enemyHP <= 0) {
        playing = false;
        waiting = false;

        wins++;

        update();

        if (round === 3) {
            $("message").textContent =
                "🏆 CHAMPION! Congratulations! You won all three battles!";
        } else {
            $("message").textContent =
                "🎉 Enemy defeated! Get ready for the next battle!";

            $("next").hidden = false;
        }
    }
}

// Start the next battle
function nextBattle() {
    if (playing || round >= 3) return;

    round++;

    heroHP = 100;
    enemyHP = 100;

    playing = true;
    waiting = false;

    specialReady = true;
    potionReady = true;

    $("next").hidden = true;

    $("message").textContent =
        "⚔️ Battle " + round + " has started! Defeat your enemy!";

    showMonsters();
    update();
}

// Button events
$("attack").addEventListener("click", attack);
$("special").addEventListener("click", special);
$("heal").addEventListener("click", heal);
$("next").addEventListener("click", nextBattle);
$("restart").addEventListener("click", start);

// Initialize the game
start();


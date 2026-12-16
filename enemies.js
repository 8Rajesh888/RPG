const r = require("raylib");
const { selectWeightedOption, biomes } = require("./biomes");
const { distanceBtwnTwoEntities, range, getDirection, distanceBtwnTwoPoints } = require("./geometry");
const { enemySpawnConfig, rows, cols, cells } = require("./config");
const { player, getIndex } = require("./player");

const enemies = [];
const spawnState = {
    lastSpawnTime: 0
};

const enemyTypes = {
    slime: {
        width: 20, height: 20,
        hitbox: { x: 2, y: 5, width: 16, height: 13 }
    },
    skeleton: {
        width: 24, height: 28,
        hitbox: { x: 5, y: 9, width: 14, height: 17 }
    },
    wildBoar: {
        width: 28, height: 24,
        hitbox: { x: 3, y: 7, width: 22, height: 15 }
    },

    iceWolf: {
        width: 28, height: 24,
        hitbox: { x: 4, y: 7, width: 20, height: 15 }
    },
    iceGolem: {
        width: 36, height: 36,
        hitbox: { x: 5, y: 9, width: 26, height: 25 }
    },
    frostBat: {
        width: 24, height: 20,
        hitbox: { x: 4, y: 5, width: 16, height: 12 }
    },

    snowWolf: {
        width: 28, height: 24,
        hitbox: { x: 4, y: 7, width: 20, height: 15 }
    },
    wildBear: {
        width: 36, height: 36,
        hitbox: { x: 5, y: 10, width: 26, height: 23 }
    },
    iceSpider: {
        width: 24, height: 24,
        hitbox: { x: 3, y: 6, width: 18, height: 16 }
    },

    forestWolf: {
        width: 28, height: 24,
        hitbox: { x: 4, y: 7, width: 20, height: 15 }
    },
    mushroomMonster: {
        width: 28, height: 32,
        hitbox: { x: 5, y: 11, width: 18, height: 18 }
    },
    forestEnt: {
        width: 36, height: 40,
        hitbox: { x: 7, y: 14, width: 22, height: 23 }
    },

    jungleSnake: {
        width: 28, height: 20,
        hitbox: { x: 3, y: 6, width: 22, height: 12 }
    },
    poisonFrog: {
        width: 24, height: 20,
        hitbox: { x: 3, y: 5, width: 18, height: 13 }
    },
    junglePanther: {
        width: 32, height: 28,
        hitbox: { x: 4, y: 8, width: 24, height: 17 }
    },

    wildWolf: {
        width: 28, height: 24,
        hitbox: { x: 4, y: 7, width: 20, height: 15 }
    },
    giantBeetle: {
        width: 28, height: 24,
        hitbox: { x: 3, y: 5, width: 22, height: 17 }
    },
    grassGolem: {
        width: 32, height: 36,
        hitbox: { x: 5, y: 10, width: 22, height: 24 }
    },

    scorpion: {
        width: 28, height: 24,
        hitbox: { x: 3, y: 7, width: 22, height: 15 }
    },
    sandWorm: {
        width: 36, height: 24,
        hitbox: { x: 4, y: 5, width: 28, height: 17 }
    },
    fireLizard: {
        width: 28, height: 24,
        hitbox: { x: 4, y: 7, width: 20, height: 15 }
    },

    hyena: {
        width: 28, height: 24,
        hitbox: { x: 4, y: 7, width: 20, height: 15 }
    },
    thornBeast: {
        width: 32, height: 32,
        hitbox: { x: 5, y: 9, width: 22, height: 20 }
    },
    wildFox: {
        width: 24, height: 24,
        hitbox: { x: 3, y: 7, width: 18, height: 15 }
    }
};

const commonEnemies = [
    { name: "slime", weight: 40 },
    { name: "skeleton", weight: 35 },
    { name: "wildBoar", weight: 25 }
];

const enemy = {
    x: 20,
    y: 20,
    width: 20,
    height: 20,
    speed: 100,
    health: 100,
    state: "patrol",
    hitbox: {
        x: 0,
        y: 0,
        width: 20,
        height: 20,
    },
    patrolRadius: 10 * cells,

};

const generateId = () => {
    let id = 0;
    const getId = () => {
        return id++;
    }
    return getId;
}
const getId = generateId();

const isFarFromOtherEnemies = (candidate) => {
    return enemies.every((enemy) => {
        return distanceBtwnTwoEntities(candidate, enemy) >=
            enemySpawnConfig.minDistanceBetweenEnemies * cells;
    });
};

const isValidSpawnPosition = (enemy, decorationMap) => {
    const distance = distanceBtwnTwoEntities(player, enemy);
    const isValidSpawnDistance =
        distance >= enemySpawnConfig.minSpawnDistance * cells &&
        distance <= enemySpawnConfig.maxSpawnDistance * cells;
    const isOutOfBounds =
        enemy.x < 0 ||
        enemy.x > cols * cells ||
        enemy.y < 0 ||
        enemy.y > rows * cells;

    const enemyXGrid = getIndex(enemy.x, cells);
    const enemyYGrid = getIndex(enemy.y, cells);
    const isWithinMap =
        enemyXGrid >= 0 &&
        enemyXGrid < cols &&
        enemyYGrid >= 0 &&
        enemyYGrid < rows;
    const isOverlappingDecoration = isWithinMap
        ? decorationMap[enemyYGrid][enemyXGrid] != null
        : true;

    return isValidSpawnDistance && isFarFromOtherEnemies(enemy) && !isOutOfBounds && !isOverlappingDecoration;
};

const create = (biomeMap, decorationMap) => {
    let candidate = null;
    let attempts = 0;
    const maxAttempts = 50;

    do {
        const offsetX = r.GetRandomValue(-50, 50);
        const offsetY = r.GetRandomValue(-50, 50);

        candidate = {
            x: player.x + offsetX * cells,
            y: player.y + offsetY * cells,
        };
        const candidateXGrid = getIndex(candidate.x, cells);
        const candidateYGrid = getIndex(candidate.y, cells);
        const currentBiome = biomeMap[candidateYGrid][candidateXGrid];
        const name = selectWeightedOption(biomes[currentBiome].enemies);
        const enemyConfig = enemyTypes[name];
        candidate = { ...candidate, ...enemyConfig, name };

        attempts++;
    } while (!isValidSpawnPosition(candidate, decorationMap) && attempts < maxAttempts);

    if (!isValidSpawnPosition(candidate, decorationMap)) return null;
    const patrolPosition = { x: candidate.x, y: candidate.y };

    return { ...enemy, direction: { x: 1, y: 0 }, directionTimer: 0, ...candidate, id: getId(), patrolPosition };
};

const spawnEnemies = (biomeMap, decorationMap) => {
    const { minSpawnCount, maxSpawnCount } = enemySpawnConfig;
    if (enemies.length >= enemySpawnConfig.maxEnemies) return
    const random = r.GetRandomValue(minSpawnCount, maxSpawnCount);
    const noOfEnemies = random + enemies.length > enemySpawnConfig.maxEnemies ? enemySpawnConfig.maxEnemies - enemies.length : random;

    range(noOfEnemies).forEach(() => {
        const enemy = create(biomeMap, decorationMap);
        if (enemy) enemies.push(enemy)
    });
}

const updateEnemy = (enemy, dt) => {
    enemy.directionTimer += dt;
    const distanceFromPlayer = distanceBtwnTwoEntities(player, enemy);
    if (distanceFromPlayer <= 25 * cells) {
        enemy.state = "chase";
        enemy.direction = { x: getDirection(player.x - enemy.x), y: getDirection(player.y - enemy.y) };
        const magnitude = Math.sqrt(enemy.direction.x ** 2 + enemy.direction.y ** 2);
        if (magnitude > 0) {
            enemy.direction = { x: enemy.direction.x / magnitude, y: enemy.direction.y / magnitude };
        }
    }

    if (distanceFromPlayer > 25 * cells && enemy.state === "chase") {
        enemy.state = "patrol";
        enemy.patrolPosition = r.Vector2(enemy.x, enemy.y);
    }

    if (enemy.state === "patrol") {
        const distanceFromSpwan = distanceBtwnTwoPoints(enemy.patrolPosition, enemy);
        if (distanceFromSpwan > enemy.patrolRadius) {
            enemy.directionTimer = 0;

            enemy.direction = {
                x: getDirection(enemy.patrolPosition.x - enemy.x),
                y: getDirection(enemy.patrolPosition.y - enemy.y)
            };
            const magnitude = Math.sqrt(enemy.direction.x ** 2 + enemy.direction.y ** 2);
            if (magnitude > 0) {
                enemy.direction = { x: enemy.direction.x / magnitude, y: enemy.direction.y / magnitude };
            }
        } else if (enemy.directionTimer >= 2) {
            enemy.directionTimer = 0;
            enemy.direction = {
                x: r.GetRandomValue(-1, 1),
                y: r.GetRandomValue(-1, 1),
            };
            const magnitude = Math.sqrt(enemy.direction.x ** 2 + enemy.direction.y ** 2);
            if (magnitude > 0) {
                enemy.direction = { x: enemy.direction.x / magnitude, y: enemy.direction.y / magnitude };
            }
        }
    }

    enemy.x = enemy.x + enemy.direction.x * enemy.speed * dt;
    enemy.y = enemy.y + enemy.direction.y * enemy.speed * dt;
}

const updateEnemies = (biomeMap, decorationMap) => {
    const elapsedTime = r.GetTime();
    if (elapsedTime - spawnState.lastSpawnTime >= enemySpawnConfig.spawnInterval) {
        spawnEnemies(biomeMap, decorationMap)
        spawnState.lastSpawnTime = elapsedTime;
    }

    const dt = r.GetFrameTime();
    enemies.forEach(enemy => updateEnemy(enemy, dt));
}

const drawEnemies = () => {
    enemies.forEach(enemy => r.DrawRectangleRec(enemy, r.YELLOW))
}

module.exports = { updateEnemies, drawEnemies }
const r = require("raylib");
const { selectWeightedOption, biomes } = require("./biomes");
const { distanceBtwnTwoEntities, range, getDirection, distanceBtwnTwoPoints, getCentre } = require("./geometry");
const { enemySpawnConfig, rows, cols, cells } = require("./config");
const { getIndex } = require("./player");
const { findPath } = require("./pathFinding");
const { findValidPosition, checkMovementCollision } = require("./collision.js");
const frames = require("./frames.js")

const enemies = [];
const spawnState = {
    lastSpawnTime: 0,
};

const enemyTypes = {
    slime: {
        width: 20, height: 20, speed: 65,
        frameDuration: 0.16,
        chaseRange: 20, attackRange: 1,
        behavior: "aggressive",
        hitbox: { x: 2, y: 5, width: 16, height: 13 },
    },
    skeleton: {
        width: 24, height: 28, speed: 85,
        frameDuration: 0.13,
        chaseRange: 22, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 9, width: 14, height: 17 },
    },
    wildBoar: {
        width: 28, height: 24, speed: 115,
        frameDuration: 0.09,
        chaseRange: 18, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 7, width: 22, height: 15 },
    },

    iceWolf: {
        width: 28, height: 24, speed: 110,
        frameDuration: 0.10,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    iceGolem: {
        width: 36, height: 36, speed: 45,
        frameDuration: 0.22,
        chaseRange: 16, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 9, width: 26, height: 25 },
    },
    frostBat: {
        width: 24, height: 20, speed: 125,
        frameDuration: 0.07,
        chaseRange: 24, attackRange: 3,
        behavior: "aggressive",
        hitbox: { x: 4, y: 5, width: 16, height: 12 },
    },

    snowWolf: {
        width: 28, height: 24, speed: 110,
        frameDuration: 0.10,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    wildBear: {
        width: 36, height: 36, speed: 55,
        frameDuration: 0.18,
        chaseRange: 18, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 10, width: 26, height: 23 },
    },
    iceSpider: {
        width: 24, height: 24, speed: 90,
        frameDuration: 0.11,
        chaseRange: 16, attackRange: 1,
        behavior: "aggressive",
        hitbox: { x: 3, y: 6, width: 18, height: 16 },
    },

    forestWolf: {
        width: 28, height: 24, speed: 110,
        frameDuration: 0.10,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    mushroomMonster: {
        width: 28, height: 32, speed: 55,
        frameDuration: 0.18,
        chaseRange: 16, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 5, y: 11, width: 18, height: 18 },
    },
    forestEnt: {
        width: 36, height: 40, speed: 40,
        frameDuration: 0.24,
        chaseRange: 14, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 7, y: 14, width: 22, height: 23 },
    },

    jungleSnake: {
        width: 28, height: 20, speed: 100,
        frameDuration: 0.11,
        chaseRange: 18, attackRange: 2.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 6, width: 22, height: 12 },
    },
    poisonFrog: {
        width: 24, height: 20, speed: 75,
        frameDuration: 0.15,
        chaseRange: 14, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 5, width: 18, height: 13 },
    },
    junglePanther: {
        width: 32, height: 28, speed: 135,
        frameDuration: 0.08,
        chaseRange: 24, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 8, width: 24, height: 17 },
    },

    wildWolf: {
        width: 28, height: 24, speed: 105,
        frameDuration: 0.10,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    giantBeetle: {
        width: 28, height: 24, speed: 65,
        frameDuration: 0.15,
        chaseRange: 14, attackRange: 1,
        behavior: "aggressive",
        hitbox: { x: 3, y: 5, width: 22, height: 17 },
    },
    grassGolem: {
        width: 32, height: 36, speed: 45,
        frameDuration: 0.22,
        chaseRange: 16, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 10, width: 22, height: 24 },
    },

    scorpion: {
        width: 28, height: 24, speed: 85,
        frameDuration: 0.12,
        chaseRange: 18, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 3, y: 7, width: 22, height: 15 },
    },
    sandWorm: {
        width: 36, height: 24, speed: 60,
        frameDuration: 0.17,
        chaseRange: 20, attackRange: 2.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 5, width: 28, height: 17 },
    },
    fireLizard: {
        width: 28, height: 24, speed: 95,
        frameDuration: 0.11,
        chaseRange: 18, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },

    hyena: {
        width: 28, height: 24, speed: 105,
        frameDuration: 0.10,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    thornBeast: {
        width: 32, height: 32, speed: 55,
        frameDuration: 0.18,
        chaseRange: 16, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 9, width: 22, height: 20 },
    },
    wildFox: {
        width: 24, height: 24, speed: 120,
        frameDuration: 0.09,
        chaseRange: 20, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 7, width: 18, height: 15 },
    }
};

const commonEnemies = [
    { name: "slime", weight: 40 },
    { name: "skeleton", weight: 35 },
    { name: "wildBoar", weight: 25 }
];

const enemy = {
    health: 100,
    state: "patrol",
    pathRetryInterval: 3
};

const generateId = () => {
    let id = 1;
    return () => id++;
};

const directionMap = {
    "-1": {
        "-1": "upLeft",
        "0": "left",
        "1": "downLeft",
    },
    "0": {
        "-1": "up",
        "0": null,
        "1": "down",
    },
    "1": {
        "-1": "upRight",
        "0": "right",
        "1": "downRight",
    },
};

const getId = generateId();

const create = (biomeMap, decorationMap, decorationProperties, player) => {
    let candidate = null;
    const maxAttempts = 10;

    for (let attempts = 0; attempts < maxAttempts; attempts++) {
        const offsetX = r.GetRandomValue(-50, 50);
        const offsetY = r.GetRandomValue(-50, 50);

        const position = {
            x: player.x + offsetX * cells,
            y: player.y + offsetY * cells,
        };

        const candidateXGrid = getIndex(position.x, cells);
        const candidateYGrid = getIndex(position.y, cells);

        if (
            !biomeMap[candidateYGrid] ||
            !biomeMap[candidateYGrid][candidateXGrid]
        ) continue;

        const currentBiome = biomeMap[candidateYGrid][candidateXGrid];

        const name = selectWeightedOption(biomes[currentBiome].enemies);
        const enemyConfig = enemyTypes[name];

        const nextCandidate = {
            ...position,
            ...enemyConfig,
            name
        };

        const validPosition = findValidPosition(
            position,
            enemyConfig.hitbox,
            decorationMap,
            decorationProperties,
            cols,
            rows,
            cells,
            5
        );

        if (!validPosition) continue;

        nextCandidate.x = validPosition.x;
        nextCandidate.y = validPosition.y;

        candidate = nextCandidate;
        break;
    }

    if (!candidate) return null;

    const patrolPosition = {
        x: candidate.x,
        y: candidate.y
    };

    return {
        ...enemy,
        ...candidate,
        direction: { x: 1, y: 0 },
        directionTimer: 0,
        id: getId(),
        patrolPosition,
        path: [],
        pathIndex: 0,
        lastPathTarget: null,
        pathRetryTimer: 0,
        frameTimer: 0,
        frameIndex: 0,
        currentDirection: "right",
        previousDirection: "right",
    };
};


const getGridPosition = (entity) => {
    const centre = getCentre(entity);

    return {
        x: getIndex(centre.x, cells),
        y: getIndex(centre.y, cells)
    };
};

function hasPlayerMoved(lastPathTarget, player) {
    if (!lastPathTarget) return true;

    const playerPos = getGridPosition(player);
    const distance = distanceBtwnTwoPoints(lastPathTarget, playerPos);

    return distance >= 5;
}

const spawnEnemies = (biomeMap, decorationMap, decorationProperties, player) => {
    const { minSpawnCount, maxSpawnCount } = enemySpawnConfig;
    if (enemies.length >= enemySpawnConfig.maxEnemies) return
    const random = r.GetRandomValue(minSpawnCount, maxSpawnCount);
    const noOfEnemies = random + enemies.length > enemySpawnConfig.maxEnemies ? enemySpawnConfig.maxEnemies - enemies.length : random;

    range(noOfEnemies).forEach(() => {
        const enemy = create(biomeMap, decorationMap, decorationProperties, player);
        if (enemy) enemies.push(enemy)
    });
}

const changeDirection = (enemy, isMoving) => {
    const x = isMoving.x ? Math.sign(enemy.direction.x) : 0;
    const y = isMoving.y ? Math.sign(enemy.direction.y) : 0;

    const state = directionMap[x]?.[y] ?? enemy.currentDirection;
    enemy.previousDirection = enemy.currentDirection;
    enemy.currentDirection = state;
}

const resetAnimationStats = (enemy) => {
    enemy.frameIndex = 0;
    enemy.frameTimer = 0;
}

const updateAnimation = (enemy, dt, isMoving) => {
    changeDirection(enemy, isMoving);

    if (enemy.currentDirection !== enemy.previousDirection) {
        resetAnimationStats(enemy);
    }

    enemy.frameTimer += dt;
    enemy.frameIndex = Math.floor(enemy.frameTimer / enemy.frameDuration) % 7;

    !(isMoving.x || isMoving.y) && resetAnimationStats(enemy);
};

const updateEnemy = (enemy, dt, decorationMap, decorationProperties, player, isWalkable) => {
    if (enemy.state === "chase" && !enemy.path) {
        enemy.pathRetryTimer += dt;
    }
    enemy.directionTimer += dt;

    const distanceFromPlayer = distanceBtwnTwoEntities(player, enemy);

    if (distanceFromPlayer <= enemy.chaseRange * cells) {

        if (
            enemy.state !== "chase" ||
            hasPlayerMoved(enemy.lastPathTarget, player) ||
            (!enemy.path && enemy.pathRetryTimer >= enemy.pathRetryInterval)
        ) {
            enemy.state = "chase";
            const playerPos = getGridPosition(player);
            const enemyPos = getGridPosition(enemy);

            enemy.path = findPath(enemyPos, playerPos, isWalkable);
            enemy.pathRetryTimer = 0;

            if (!enemy.path) {
                enemy.direction = { x: 0, y: 0 };
                enemy.pathIndex = 0;
            } else {
                enemy.pathIndex = enemy.path.length > 1 ? 1 : 0;
            }

            enemy.lastPathTarget = playerPos;
        }

    } else if (enemy.state === "chase") {
        enemy.state = "patrol";
        enemy.path = [];
        enemy.pathIndex = 0;
        enemy.lastPathTarget = null;
        enemy.direction = { x: 0, y: 0 };
        enemy.patrolPosition = r.Vector2(enemy.x, enemy.y);
    }

    if (enemy.state === "chase") {
        const target = enemy.path?.[enemy.pathIndex];

        if (!target) {
            enemy.direction = { x: 0, y: 0 };
        } else {
            const enemyCentre = getCentre(enemy);

            const targetX = (target.x + 0.5) * cells;
            const targetY = (target.y + 0.5) * cells;

            const dx = targetX - enemyCentre.x;
            const dy = targetY - enemyCentre.y;

            const distance = Math.hypot(dx, dy);

            if (distance < 3) {
                enemy.pathIndex++;
            }

            const nextTarget = enemy.path[enemy.pathIndex];

            if (!nextTarget) {
                enemy.direction = { x: 0, y: 0 };
                enemy.path = null;
            } else {
                const nextX = (nextTarget.x + 0.5) * cells;
                const nextY = (nextTarget.y + 0.5) * cells;

                enemy.direction = {
                    x: getDirection(nextX - enemyCentre.x),
                    y: getDirection(nextY - enemyCentre.y)
                };

                const magnitude = Math.hypot(
                    enemy.direction.x,
                    enemy.direction.y
                );

                if (magnitude > 0) {
                    enemy.direction.x /= magnitude;
                    enemy.direction.y /= magnitude;
                }
            }
        }
    }

    if (enemy.state === "patrol") {
        const distanceFromSpawn = distanceBtwnTwoPoints(enemy.patrolPosition, enemy);

        if (distanceFromSpawn > enemy.patrolRadius) {
            enemy.directionTimer = 0;

            enemy.direction = {
                x: getDirection(enemy.patrolPosition.x - enemy.x),
                y: getDirection(enemy.patrolPosition.y - enemy.y)
            };

            const magnitude = Math.hypot(enemy.direction.x, enemy.direction.y);

            if (magnitude > 0) {
                enemy.direction.x /= magnitude;
                enemy.direction.y /= magnitude;
            }

        } else if (enemy.directionTimer >= 2) {
            enemy.directionTimer = 0;

            enemy.direction = {
                x: r.GetRandomValue(-1, 1),
                y: r.GetRandomValue(-1, 1)
            };

            const magnitude = Math.hypot(enemy.direction.x, enemy.direction.y);

            if (magnitude > 0) {
                enemy.direction.x /= magnitude;
                enemy.direction.y /= magnitude;
            }
        }
    };

    const nextX = enemy.x + enemy.direction.x * enemy.speed * dt;
    const nextY = enemy.y + enemy.direction.y * enemy.speed * dt;

    const { isCollided, isOutOfBounds } = checkMovementCollision(
        enemy, nextX, nextY, player, enemies,
        decorationMap, decorationProperties,
        cols, rows, cells
    );

    let isMoving = { x: false, y: false };
    if (!(isCollided.x || isOutOfBounds.x)) {
        isMoving.x = enemy.x !== nextX;
        enemy.x = nextX;
    }
    if (!(isCollided.y || isOutOfBounds.y)) {
        isMoving.y = enemy.y !== nextY;
        enemy.y = nextY;
    }

    updateAnimation(enemy, dt, isMoving)
}

const updateEnemies = (dt, biomeMap, decorationMap, decorationProperties, player, isWalkable) => {
    const elapsedTime = r.GetTime();
    const playerPos = player.position();
    const playerHitboxData = player.makeHitboxData();
    if (elapsedTime - spawnState.lastSpawnTime >= enemySpawnConfig.spawnInterval) {
        spawnEnemies(biomeMap, decorationMap, decorationProperties, playerPos);
        spawnState.lastSpawnTime = elapsedTime;
    };

    enemies.forEach(enemy => updateEnemy(enemy, dt, decorationMap, decorationProperties, playerHitboxData, isWalkable));
}

const drawEnemies = (enemiesTextures) => {
    // enemies.forEach(enemy => console.log({ [enemy.id]: enemy.currentDirection, timer: enemy.frameTimer, index: enemy.frameIndex }));
    // enemies.forEach(enemy => r.DrawRectangleRec(enemy, r.YELLOW));
    const scale = 0.1;
    for (const enemy of enemies) {
        const frame = frames[enemy.currentDirection][enemy.frameIndex];

        r.DrawTexturePro(
            enemiesTextures.wildWolf,
            frame.source,
            r.Rectangle(
                enemy.x + enemy.width / 2,
                enemy.y + enemy.height / 2,
                enemy.width,
                enemy.height
            ),
            r.Vector2(
                enemy.width / 2,
                enemy.height / 2
            ),
            0,
            r.WHITE
        );
    }

}

const drawHitboxes = () => {
    enemies.forEach(enemy =>
        r.DrawRectangleLines(enemy.x + enemy.hitbox.x, enemy.y + enemy.hitbox.y, enemy.hitbox.width, enemy.hitbox.height, r.WHITE));
}

module.exports = { updateEnemies, drawEnemies, drawHitboxes, enemies }

const r = require("raylib");
const { selectWeightedOption, biomes } = require("./biomes");
const { distanceBtwnTwoEntities, range, getDirection, distanceBtwnTwoPoints, getCentre } = require("./geometry");
const { enemySpawnConfig, rows, cols, cells } = require("./config");
const { getIndex } = require("./player");
const { findPath } = require("./pathFinding");

const enemies = [];
const spawnState = {
    lastSpawnTime: 0,
};

const enemyTypes = {
    slime: {
        width: 20, height: 20,
        chaseRange: 20, attackRange: 1,
        behavior: "aggressive",
        hitbox: { x: 2, y: 5, width: 16, height: 13 },
    },
    skeleton: {
        width: 24, height: 28,
        chaseRange: 22, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 9, width: 14, height: 17 },
    },
    wildBoar: {
        width: 28, height: 24,
        chaseRange: 18, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 7, width: 22, height: 15 },
    },

    iceWolf: {
        width: 28, height: 24,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    iceGolem: {
        width: 36, height: 36,
        chaseRange: 16, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 9, width: 26, height: 25 },
    },
    frostBat: {
        width: 24, height: 20,
        chaseRange: 24, attackRange: 3,
        behavior: "aggressive",
        hitbox: { x: 4, y: 5, width: 16, height: 12 },
    },

    snowWolf: {
        width: 28, height: 24,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    wildBear: {
        width: 36, height: 36,
        chaseRange: 18, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 10, width: 26, height: 23 },
    },
    iceSpider: {
        width: 24, height: 24,
        chaseRange: 16, attackRange: 1,
        behavior: "aggressive",
        hitbox: { x: 3, y: 6, width: 18, height: 16 },
    },

    forestWolf: {
        width: 28, height: 24,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    mushroomMonster: {
        width: 28, height: 32,
        chaseRange: 16, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 5, y: 11, width: 18, height: 18 },
    },
    forestEnt: {
        width: 36, height: 40,
        chaseRange: 14, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 7, y: 14, width: 22, height: 23 },
    },

    jungleSnake: {
        width: 28, height: 20,
        chaseRange: 18, attackRange: 2.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 6, width: 22, height: 12 },
    },
    poisonFrog: {
        width: 24, height: 20,
        chaseRange: 14, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 3, y: 5, width: 18, height: 13 },
    },
    junglePanther: {
        width: 32, height: 28,
        chaseRange: 24, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 8, width: 24, height: 17 },
    },

    wildWolf: {
        width: 28, height: 24,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    giantBeetle: {
        width: 28, height: 24,
        chaseRange: 14, attackRange: 1,
        behavior: "aggressive",
        hitbox: { x: 3, y: 5, width: 22, height: 17 },
    },
    grassGolem: {
        width: 32, height: 36,
        chaseRange: 16, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 10, width: 22, height: 24 },
    },

    scorpion: {
        width: 28, height: 24,
        chaseRange: 18, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 3, y: 7, width: 22, height: 15 },
    },
    sandWorm: {
        width: 36, height: 24,
        chaseRange: 20, attackRange: 2.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 5, width: 28, height: 17 },
    },
    fireLizard: {
        width: 28, height: 24,
        chaseRange: 18, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },

    hyena: {
        width: 28, height: 24,
        chaseRange: 22, attackRange: 1.5,
        behavior: "aggressive",
        hitbox: { x: 4, y: 7, width: 20, height: 15 },
    },
    thornBeast: {
        width: 32, height: 32,
        chaseRange: 16, attackRange: 2,
        behavior: "aggressive",
        hitbox: { x: 5, y: 9, width: 22, height: 20 },
    },
    wildFox: {
        width: 24, height: 24,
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
    pathRetryInterval: 3
};

const generateId = () => {
    let id = 0;
    return () => id++;
}

const getId = generateId();

const isFarFromOtherEnemies = (candidate) => {
    return enemies.every((enemy) => {
        return distanceBtwnTwoEntities(candidate, enemy) >=
            enemySpawnConfig.minDistanceBetweenEnemies * cells;
    });
};

const isValidSpawnPosition = (enemy, decorationMap, player) => {
    const distance = distanceBtwnTwoEntities(player, enemy);
    const isValidSpawnDistance =
        distance >= enemySpawnConfig.minSpawnDistance * cells &&
        distance <= enemySpawnConfig.maxSpawnDistance * cells;
    const isOutOfBounds =
        enemy.x < 0 ||
        enemy.x >= cols * cells ||
        enemy.y < 0 ||
        enemy.y >= rows * cells;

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

const create = (biomeMap, decorationMap, player) => {
    let candidate = null;
    const maxAttempts = 50;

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

        if (!isValidSpawnPosition(nextCandidate, decorationMap, player)) {
            continue;
        }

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
        direction: { x: 1, y: 0 },
        directionTimer: 0,
        ...candidate,
        id: getId(),
        patrolPosition,
        path: [],
        pathIndex: 0,
        lastPathTarget: null,
        pathRetryTimer: 0,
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

const spawnEnemies = (biomeMap, decorationMap, player) => {
    const { minSpawnCount, maxSpawnCount } = enemySpawnConfig;
    if (enemies.length >= enemySpawnConfig.maxEnemies) return
    const random = r.GetRandomValue(minSpawnCount, maxSpawnCount);
    const noOfEnemies = random + enemies.length > enemySpawnConfig.maxEnemies ? enemySpawnConfig.maxEnemies - enemies.length : random;

    range(noOfEnemies).forEach(() => {
        const enemy = create(biomeMap, decorationMap, player);

        if (enemy) enemies.push(enemy)
    });

}

const updateEnemy = (enemy, dt, decorationMap, decorationProperties, player, isWalkable) => {
    if (enemy.state === "chase" && !enemy.path) {
        enemy.pathRetryTimer += dt;
    }
    enemy.directionTimer += dt;

    const distanceFromPlayer = distanceBtwnTwoEntities(player, enemy);

    if (distanceFromPlayer <= 25 * cells) {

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
    }

    const nextX = enemy.x + enemy.direction.x * enemy.speed * dt;
    const nextY = enemy.y + enemy.direction.y * enemy.speed * dt;

    const leftX = nextX + enemy.hitbox.x;
    const rightX = leftX + enemy.hitbox.width;
    const topX = enemy.y + enemy.hitbox.y;
    const bottomX = topX + enemy.hitbox.height;

    const leftY = enemy.x + enemy.hitbox.x;
    const rightY = leftY + enemy.hitbox.width;
    const topY = nextY + enemy.hitbox.y;
    const bottomY = topY + enemy.hitbox.height;

    const minX = Math.min(leftX, rightX, leftY, rightY);
    const maxX = Math.max(leftX, rightX, leftY, rightY);

    const minY = Math.min(topY, bottomY, topX, bottomX);
    const maxY = Math.max(topY, bottomY, topX, bottomX);

    const padding = 2;

    const firstCol = Math.max(0, Math.floor(minX / cells) - padding);
    const lastCol = Math.min(cols - 1, Math.floor(maxX / cells) + padding);
    const firstRow = Math.max(0, Math.floor(minY / cells) - padding);
    const lastRow = Math.min(rows - 1, Math.floor(maxY / cells) + padding);

    const enemyRectX = r.Rectangle(
        nextX + enemy.hitbox.x,
        enemy.y + enemy.hitbox.y,
        enemy.hitbox.width,
        enemy.hitbox.height
    );

    const enemyRectY = r.Rectangle(
        enemy.x + enemy.hitbox.x,
        nextY + enemy.hitbox.y,
        enemy.hitbox.width,
        enemy.hitbox.height
    );

    let isCollidedX = false;
    let isCollidedY = false;

    for (let row = firstRow; row <= lastRow; row++) {
        for (let col = firstCol; col <= lastCol; col++) {
            if (row < 0 || col < 0 || row >= rows || col >= cols) continue;
            const dec = decorationMap[row][col];
            if (!dec) continue;

            const properties = decorationProperties[dec];
            const decorationHitbox = properties.hitbox
            if (!properties.collision) continue;

            const worldX = col * cells + decorationHitbox.x;
            const worldY = row * cells + decorationHitbox.y;
            const decRect = r.Rectangle(worldX, worldY, decorationHitbox.width, decorationHitbox.height)
            if (r.CheckCollisionRecs(enemyRectX, decRect)) {
                isCollidedX |= true;
            }
            if (r.CheckCollisionRecs(enemyRectY, decRect)) {
                isCollidedY |= true;
            }
        }
    }

    const isOutOfBoundsX = leftX < 0 || rightX > cols * cells;
    const isOutOfBoundsY = topY < 0 || bottomY > rows * cells;

    if (!(isCollidedX || isOutOfBoundsX)) {
        enemy.x += nextX - enemy.x;
    }
    if (!(isCollidedY || isOutOfBoundsY)) {
        enemy.y += nextY - enemy.y;
    }
}

const updateEnemies = (biomeMap, decorationMap, decorationProperties, player, isWalkable) => {
    const elapsedTime = r.GetTime();
    const playerPos = player.position();
    if (elapsedTime - spawnState.lastSpawnTime >= enemySpawnConfig.spawnInterval) {
        spawnEnemies(biomeMap, decorationMap, playerPos)
        spawnState.lastSpawnTime = elapsedTime;
    }

    const dt = r.GetFrameTime();
    enemies.forEach(enemy => updateEnemy(enemy, dt, decorationMap, decorationProperties, playerPos, isWalkable));
}

const drawEnemies = () => {
    enemies.forEach(enemy => r.DrawRectangleRec(enemy, r.YELLOW))
}

const drawHitboxes = () => {
    enemies.forEach(enemy =>
        r.DrawRectangleLines(enemy.x + enemy.hitbox.x, enemy.y + enemy.hitbox.y, enemy.hitbox.width, enemy.hitbox.height, r.WHITE))
}

module.exports = { updateEnemies, drawEnemies, drawHitboxes }

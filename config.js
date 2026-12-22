const rows = 1000;
const cols = 1000;
const cells = 20;
const scale = 0.008;
const followSpeed = 10;
// const screenWidth = 860;
// const screenHeight = 510;
const screenWidth = 1720;
const screenHeight = 1050;

const enemySpawnConfig = {
    safeRadius: 20,
    minDistanceBetweenEnemies: 8,
    spawnInterval: 10,
    minSpawnCount: 1,
    maxSpawnCount: 3,
    minSpawnDistance: 20,
    maxSpawnDistance: 50,
    maxEnemies: 50,
};

module.exports = {
    rows,
    cols,
    cells,
    scale,
    followSpeed,
    screenWidth,
    screenHeight,
    enemySpawnConfig
};

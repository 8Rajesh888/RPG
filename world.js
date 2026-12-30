const r = require("raylib");
const { screenWidth, screenHeight } = require("./config");
const { generateClimateMaps } = require("./noise");
const { generateBiomeMap, generateTerrainMaps } = require("./terrain");
const { createPlayer, frames } = require("./player");
const { createCamera, updateCamera } = require("./camera");
const { loadTextures, drawWorld } = require("./drawing");
const { getDecorationProperties } = require("./biomes");
const { updateEnemies, enemies } = require("./enemies");
const { setFunctions } = require("./pathFinding");
const { rows, cols, scale, cells } = require("./config");

function running() {
    return !r.WindowShouldClose();
}

function setup() {

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "biomes");
    r.SetTargetFPS(60);

    const textures = loadTextures();
    const { temperatureMap, moistureMap } = generateClimateMaps(rows, cols, scale);
    const biomeMap = generateBiomeMap(temperatureMap, moistureMap);
    const { terrainMap, decorationMap } = generateTerrainMaps(biomeMap);
    const decorationProperties = getDecorationProperties();
    const player = createPlayer(cols, rows, cells, decorationMap, decorationProperties, textures.mc, frames);
    const camera = createCamera(player.position());
    const { isWalkable } = setFunctions(decorationMap, decorationProperties)

    return { camera, decorationMap, terrainMap, textures, decorationProperties, biomeMap, player, isWalkable };
}

function update({ camera, decorationMap, decorationProperties, biomeMap, player, isWalkable }) {
    const dt = r.GetFrameTime();
    player.update(dt, enemies);
    updateCamera(dt, camera, player);
    updateEnemies(dt, biomeMap, decorationMap, decorationProperties, player, isWalkable);
}

function draw(w) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    r.BeginMode2D(w.camera);

    drawWorld(w);

    r.EndMode2D();
    r.EndDrawing();
}

function teardown(w) {
    const { enemiesTextures, ...otherTextures } = w.textures;
    Object.values(enemiesTextures).forEach((texture) => r.UnloadTexture(texture));
    Object.values(otherTextures).forEach((texture) => r.UnloadTexture(texture));
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
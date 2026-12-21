const r = require("raylib");
const { screenWidth, screenHeight } = require("./config");
const { generateClimateMaps } = require("./noise");
const { generateBiomeMap, generateTerrainMaps } = require("./terrain");
const { updatePlayer, createPlayer } = require("./player");
const { createCamera, updateCamera } = require("./camera");
const { loadTextures, drawWorld } = require("./drawing");
const { getDecorationProperties } = require("./biomes");
const { updateEnemies, drawEnemies } = require("./enemies");
const { setFunctions } = require("./pathFinding");
const { rows, cols, scale } = require("./config");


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
    const player = createPlayer();
    const camera = createCamera(player);
    const decorationProperties = getDecorationProperties();
    const { isWalkable } = setFunctions(decorationMap, decorationProperties)

    return { camera, decorationMap, terrainMap, textures, decorationProperties, biomeMap, player, isWalkable };
}

function update({ camera, decorationMap, decorationProperties, biomeMap, player, isWalkable }) {
    updatePlayer(camera, decorationMap, decorationProperties, player);
    updateCamera(camera, player);
    updateEnemies(biomeMap, decorationMap, decorationProperties, player, isWalkable);
}

function draw(w) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    r.BeginMode2D(w.camera);

    drawWorld(w);
    drawEnemies();

    r.EndMode2D();
    r.EndDrawing();
}

function teardown(w) {
    Object.values(w.textures).forEach((texture) => r.UnloadTexture(texture));
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
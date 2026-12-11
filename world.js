const r = require("raylib");
const { screenWidth, screenHeight } = require("./config");
const { generateClimateMaps } = require("./noise");
const { generateBiomeMap, generateTerrainMaps } = require("./terrain");
const { updatePlayer } = require("./player");
const { createCamera, updateCamera } = require("./camera");
const { loadTextures, drawWorld } = require("./drawing");

function running() {
    return !r.WindowShouldClose();
}

function setup() {

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "biomes");
    r.SetTargetFPS(60);

    const textures = loadTextures();
    const { temperatureMap, moistureMap } = generateClimateMaps();
    const biomeMap = generateBiomeMap(temperatureMap, moistureMap);
    const { terrainMap, decorationMap } = generateTerrainMaps(biomeMap);
    const camera = createCamera();
    return { camera, decorationMap, terrainMap, textures };
}

function update({ camera }) {
    updatePlayer(camera);
    updateCamera(camera);
}

function draw(w) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    r.BeginMode2D(w.camera);

    drawWorld(w.terrainMap, w.decorationMap, w.textures);

    r.EndMode2D();
    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
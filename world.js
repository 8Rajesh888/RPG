const r = require("raylib");
const { screenWidth, screenHeight } = require("./config");
const { generateClimateMaps } = require("./noise");
const { generateBiomeMap, generateTerrainMaps } = require("./terrain");
const { updatePlayer } = require("./player");
const { createCamera, updateCamera } = require("./camera");
const { loadTextures, drawWorld } = require("./drawing");
const { getDecorationProperties } = require("./biomes");

function running() {
    return !r.WindowShouldClose();
}

function setup() {

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screenWidth, screenHeight, "biomes");
    r.SetTargetFPS(200);

    const textures = loadTextures();
    const { temperatureMap, moistureMap } = generateClimateMaps();
    const biomeMap = generateBiomeMap(temperatureMap, moistureMap);
    const { terrainMap, decorationMap } = generateTerrainMaps(biomeMap);
    const camera = createCamera();
    const decorationProperties = getDecorationProperties();

    return { camera, decorationMap, terrainMap, textures, decorationProperties };
}

function update({ camera, decorationMap, decorationProperties }) {
    updatePlayer(camera, decorationMap, decorationProperties);
    updateCamera(camera);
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
    Object.entries(w.textures).forEach(([_, texture]) => r.UnloadTexture(texture));
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
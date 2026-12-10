const r = require("raylib");
const { rows, cols, cells } = require("./config");
const { generateClimateMaps } = require("./noise");
const { generateBiomeMap, generateTerrainMaps } = require("./terrain");
const { updatePlayer } = require("./player");
const { createCamera, updateCamera } = require("./camera");
const { loadTextures, drawWorld } = require("./drawing");

const { temperatureMap, moistureMap } = generateClimateMaps();
const biomeMap = generateBiomeMap(temperatureMap, moistureMap);
const { terrainMap, decorationMap } = generateTerrainMaps(biomeMap);

r.SetTraceLogLevel(r.LOG_NONE);
r.InitWindow(cols * cells, rows * cells, "biomes");
r.SetTargetFPS(60);
loadTextures();

const camera = createCamera();

function update() {
    updatePlayer(camera);
    updateCamera(camera);
}

function drawing() {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    r.BeginMode2D(camera);

    drawWorld(terrainMap, decorationMap);

    r.EndMode2D();
    r.EndDrawing();
}

while (!r.WindowShouldClose()) {
    update();
    drawing();
}

r.CloseWindow();

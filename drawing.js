const r = require("raylib");
const { rows, cols, cells } = require("./config");
const { tiles } = require("./tiles");

const DEBUG = true;
const oldLog = console.log;
const myLog = x => DEBUG && oldLog(x);
console.log = myLog;

const dbg = x => console.log(x) || x;

const loadTextures = () => {
    const mc = r.LoadTexture("./assets/classic.png");
    const texture = r.LoadTexture("./assets/biomeee.png");
    const textureFlat = r.LoadTexture("./assets/biome_flat.png");
    const cactusTexture = r.LoadTexture("./assets/cactus.png");

    return { mc, texture, cactusTexture, textureFlat }
}

const drawTerrain = (startRow, endRow, startCol, endCol, terrainMap, texture) => {
    for (let y = startRow; y <= endRow; y++) {
        for (let x = startCol; x <= endCol; x++) {
            const screenX = x * cells;
            const screenY = y * cells;

            const terrain = terrainMap[y][x];
            r.DrawTexturePro(
                texture,
                tiles[terrain],
                r.Rectangle(screenX, screenY, cells, cells),
                r.Vector2(0, 0),
                0,
                r.WHITE
            );
        }
    };
};

const drawProps = (startRow, endRow, startCol, endCol, decorationMap, cactusTexture, decorationProperties, texture) => {
    for (let y = startRow; y <= endRow; y++) {
        for (let x = startCol; x <= endCol; x++) {
            const screenX = x * cells;
            const screenY = y * cells;

            const decoration = decorationMap[y][x];
            if (decoration === null) continue;

            const properties = decorationProperties[decoration];
            const dest = properties.destRect;

            if (decoration === "cactus") {
                r.DrawTexturePro(
                    cactusTexture,
                    r.Rectangle(0, 0, cactusTexture.width, cactusTexture.height),
                    r.Rectangle(
                        screenX + dest.x,
                        screenY + dest.y,
                        dest.width,
                        dest.height
                    ),
                    r.Vector2(0, 0),
                    0,
                    r.WHITE
                );
            } else {

                r.DrawTexturePro(
                    texture,
                    tiles[decoration],
                    r.Rectangle(
                        screenX + dest.x,
                        screenY + dest.y,
                        dest.width,
                        dest.height
                    ),
                    r.Vector2(0, 0),
                    0,
                    r.WHITE
                );
            }
        }
    };
};

const getScreenDimensions = (camera) => {
    const topLeft = r.GetScreenToWorld2D(
        r.Vector2(0, 0),
        camera
    );
    const bottomRight = r.GetScreenToWorld2D(
        r.Vector2(r.GetScreenWidth(), r.GetScreenHeight()),
        camera
    );

    const topRight = r.GetScreenToWorld2D(
        r.Vector2(r.GetScreenWidth(), 0),
        camera
    );
    const bottomLeft = r.GetScreenToWorld2D(
        r.Vector2(0, r.GetScreenHeight()),
        camera
    );

    const minX = Math.min(
        topLeft.x, topRight.x, bottomLeft.x, bottomRight.x
    );

    const maxX = Math.max(
        topLeft.x, topRight.x, bottomLeft.x, bottomRight.x
    );

    const minY = Math.min(
        topLeft.y, topRight.y, bottomLeft.y, bottomRight.y
    );

    const maxY = Math.max(
        topLeft.y, topRight.y, bottomLeft.y, bottomRight.y
    );

    const padding = 2;

    const startCol = Math.max(0, Math.floor(minX / cells) - padding);
    const endCol = Math.min(cols - 1, Math.floor(maxX / cells) + padding);

    const startRow = Math.max(0, Math.floor(minY / cells) - padding);
    const endRow = Math.min(rows - 1, Math.floor(maxY / cells) + padding);
    return { startRow, endRow, startCol, endCol };
};

const drawWorld = (w) => {
    const { terrainMap, decorationMap, textures, camera, decorationProperties, player } = w;
    const { texture, cactusTexture, textureFlat } = textures;

    const { startRow, endRow, startCol, endCol } = getScreenDimensions(camera);

    if (w.camera.zoom < 1) {
        drawTerrain(startRow, endRow, startCol, endCol, terrainMap, textureFlat);
    } else {
        drawTerrain(startRow, endRow, startCol, endCol, terrainMap, texture);
        drawProps(startRow, endRow, startCol, endCol, decorationMap, cactusTexture, decorationProperties, texture);
    }

    player.draw();

}

module.exports = { loadTextures, drawWorld };



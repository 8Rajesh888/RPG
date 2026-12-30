const r = require("raylib");
const { rows, cols, cells } = require("./config");
const { tiles } = require("./tiles");
const { drawEnemies, drawHitboxes } = require("./enemies");

const MARK_HIT_BOX = false;
// const DEBUG = true;
// const oldLog = console.log;
// const myLog = x => DEBUG && oldLog(x);
// console.log = myLog;

// const dbg = x => console.log(x) || x;

const loadTextures = () => {
    const mc = r.LoadTexture("assets/RPG_Illustrated_Sprites/players/hoodedRogue.png");
    r.SetTextureFilter(mc, r.TEXTURE_FILTER_POINT);
    const texture = r.LoadTexture("assets/RPG_Illustrated_Sprites/biome_illustrated.png");
    console.log({ width: texture.width, height: texture.height });
    const textureFlat = r.LoadTexture("assets/RPG_Illustrated_Sprites/biome_flat.png");
    const cactusTexture = r.LoadTexture("./assets/cactus.png");
    const enemiesTextures = {
        slime: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/slime.png"),
        skeleton: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/skeleton.png"),
        wildBoar: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/wildBoar.png"),

        iceWolf: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/iceWolf.png"),
        iceGolem: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/iceGolem.png"),
        frostBat: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/frostBat.png"),

        snowWolf: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/snowWolf.png"),
        wildBear: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/wildBear.png"),
        iceSpider: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/iceSpider.png"),

        forestWolf: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/forestWolf.png"),
        mushroomMonster: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/mushroomMonster.png"),
        forestEnt: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/forestEnt.png"),

        jungleSnake: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/jungleSnake.png"),
        poisonFrog: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/poisonFrog.png"),
        junglePanther: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/junglePanther.png"),

        wildWolf: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/wildWolf.png"),
        giantBeetle: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/giantBeetle.png"),
        grassGolem: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/grassGolem.png"),

        scorpion: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/scorpion.png"),
        sandWorm: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/sandWorm.png"),
        fireLizard: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/fireLizard.png"),

        hyena: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/hyena.png"),
        thornBeast: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/thornBeast.png"),
        wildFox: r.LoadTexture("assets/RPG_Illustrated_Sprites/enemies/wildFox.png"),
    };

    return { mc, texture, cactusTexture, textureFlat, enemiesTextures }
}

const drawTerrain = (viewport, terrainMap, texture) => {
    const { startRow, endRow, startCol, endCol } = viewport;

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

const drawProps = (viewport, decorationMap, decorationProperties, textures) => {
    const { startRow, endRow, startCol, endCol } = viewport;
    const { cactusTexture, texture } = textures;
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
            };

            if (MARK_HIT_BOX) {
                drawHitbox({ x: screenX, y: screenY, hitbox: properties.hitbox })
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

const drawHitbox = (entity) => {
    r.DrawRectangleLines(entity.x + entity.hitbox.x, entity.y + entity.hitbox.y, entity.hitbox.width, entity.hitbox.height, r.WHITE)
}

const drawEntities = (player, enemiesTextures) => {
    drawEnemies(enemiesTextures);
    player.draw();
}

const drawWorld = (w) => {
    const { terrainMap, decorationMap, textures, camera, decorationProperties, player } = w;

    const viewport = getScreenDimensions(camera);
    if (w.camera.zoom < 1) {
        drawTerrain(viewport, terrainMap, textures.textureFlat);
    } else {
        drawTerrain(viewport, terrainMap, textures.texture);
        drawProps(viewport, decorationMap, decorationProperties, textures);
        MARK_HIT_BOX && player.drawHitbox();
    }

    drawEntities(player, textures.enemiesTextures);
    MARK_HIT_BOX && drawHitboxes()

}

module.exports = { loadTextures, drawWorld };
const r = require("raylib");
const { rows, cols, cells } = require("./config");
const { tiles } = require("./tiles");
const { player, frames } = require("./player");

const loadTextures = () => {
    const mc = r.LoadTexture("./assets/Hooded Rogue Pixel Sprite Sheet.png");
    const texture = r.LoadTexture("./assets/biomeee.png");
    const cactusTexture = r.LoadTexture("./assets/cactus.png");

    return { mc, texture, cactusTexture }
}

const drawWorld = (terrainMap, decorationMap, textures) => {
    const { mc, texture, cactusTexture } = textures;

    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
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

            const decoration = decorationMap[y][x];
            if (decoration === null) continue;

            if (decoration === "cactus") {
                r.DrawTexturePro(
                    cactusTexture,
                    r.Rectangle(0, 0, cactusTexture.width, cactusTexture.height),
                    r.Rectangle(screenX, screenY, cells, cells),
                    r.Vector2(0, 0),
                    0,
                    r.WHITE
                );
            } else {
                r.DrawTexturePro(
                    texture,
                    tiles[decoration],
                    r.Rectangle(screenX, screenY, cells, cells),
                    r.Vector2(0, 0),
                    0,
                    r.WHITE
                );
            }
        }
    }

    const frame = frames[player.direction][player.count];
    const playerScale = player.scale;

    r.DrawTexturePro(
        mc,
        frame.source,
        r.Rectangle(
            Math.round(player.x),
            Math.round(player.y),
            frame.width * playerScale,
            frame.height * playerScale
        ),
        r.Vector2(
            frame.anchorX * playerScale,
            frame.anchorY * playerScale
        ),
        0,
        r.WHITE
    );
}

module.exports = { loadTextures, drawWorld };

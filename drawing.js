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

const drawWorld = (w) => {
    const { terrainMap, decorationMap, textures, camera } = w;
    const { mc, texture, cactusTexture } = textures;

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

            const decoration = decorationMap[y][x];
            if (decoration === null) continue;

            if (decoration === "cactus") {
                r.DrawTexturePro(
                    cactusTexture,
                    r.Rectangle(0, 0, cactusTexture.width, cactusTexture.height),
                    r.Rectangle(screenX, screenY, cells, cells),
                    r.Vector2(0, 0),
                    0,
                    r.WHITE,
                );
            } else {
                r.DrawTexturePro(
                    texture,
                    tiles[decoration],
                    r.Rectangle(screenX, screenY, cells, cells),
                    r.Vector2(0, 0),
                    0,
                    r.WHITE,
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

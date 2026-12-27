const r = require("raylib");
const { findValidPosition, checkMovementCollision } = require("./collision");

const DEBUG = true;
const oldLog = console.log;
const myLog = x => DEBUG && oldLog(x);
console.log = myLog;

const dbg = x => console.log(x) || x;

const createPlayer = (cols, rows, cells, decorationMap, decorationProperties, mc, frames) => {
    let speed = 100;
    // let health = 100;

    let direction = "down";
    let previousDirection = "down";

    const hitbox = {
        x: -5,
        y: -5,
        width: 10,
        height: 5
    };

    const spawn = findValidPosition(
        {
            x: (cols / 2) * cells,
            y: (rows / 2) * cells
        },
        hitbox,
        decorationMap,
        decorationProperties,
        cols,
        rows,
        cells,
        10
    );

    let x = spawn.x;
    let y = spawn.y;

    let count = 0;
    let scale = 0.1;
    let frameTimer = 0;
    let frameDuration = 0.12;

    return {
        draw: () => {
            {
                const frame = frames[direction][count];

                r.DrawTexturePro(
                    mc,
                    frame.source,
                    r.Rectangle(
                        Math.round(x),
                        Math.round(y),
                        frame.width * scale,
                        frame.height * scale
                    ),
                    r.Vector2(
                        frame.anchorX * scale,
                        frame.anchorY * scale
                    ),
                    0,
                    r.WHITE
                );
            }
        },

        drawHitbox: () => {
            r.DrawRectangleLines(x + hitbox.x, y + hitbox.y, hitbox.width, hitbox.height, r.WHITE)
        },

        update: (dt) => {
            let moveX = 0;
            let moveY = 0;

            if (r.IsKeyDown(r.KEY_W) || r.IsKeyDown(r.KEY_UP)) moveY -= 1;
            if (r.IsKeyDown(r.KEY_S) || r.IsKeyDown(r.KEY_DOWN)) moveY += 1;
            if (r.IsKeyDown(r.KEY_A) || r.IsKeyDown(r.KEY_LEFT)) moveX -= 1;
            if (r.IsKeyDown(r.KEY_D) || r.IsKeyDown(r.KEY_RIGHT)) moveX += 1;

            const length = Math.sqrt(moveX * moveX + moveY * moveY);

            if (length > 0) {
                moveX /= length;
                moveY /= length;
            }

            const nextX = x + moveX * speed * dt;
            const nextY = y + moveY * speed * dt;

            const { isCollided, isOutOfBounds } = checkMovementCollision(x, y, nextX, nextY, hitbox, decorationMap, decorationProperties, cols, rows, cells);

            if (!isCollided.x && !isOutOfBounds.x) {
                x = nextX;
            }

            if (!isCollided.y && !isOutOfBounds.y) {
                y = nextY;
            }

            if (length > 0) {
                if (moveY > 0 && moveX < 0) direction = "downLeft";
                else if (moveY < 0 && moveX < 0) direction = "upLeft";
                else if (moveY < 0 && moveX > 0) direction = "upRight";
                else if (moveY > 0 && moveX > 0) direction = "downRight";
                else if (moveY > 0) direction = "down";
                else if (moveY < 0) direction = "up";
                else if (moveX < 0) direction = "left";
                else if (moveX > 0) direction = "right";
            }

            // sandhya
            // sandhya
            // sandhya
            // sandhya
            // sandhya
            // sandhya
            // sandhya
            // sandhya
            // sandhya

            if (direction !== previousDirection) {
                count = 0;
                frameTimer = 0;
                previousDirection = direction;
            }

            if (length > 0) {
                frameTimer += dt;

                while (frameTimer >= frameDuration) {
                    frameTimer -= frameDuration;
                    count = (count + 1) % 7;
                }
            } else {
                count = 0;
                frameTimer = 0;
            };

        },

        position: () => ({ x, y, hitbox })
    }
};

const getIndex = (x, dim) => (Math.floor(x / dim));

const frameData = {
    down: [
        [82, 29, 132, 221, 66],
        [337, 29, 132, 221, 66],
        [610, 29, 115, 221, 57.5],
        [847, 29, 121, 221, 60.5],
        [1091, 29, 126, 221, 63],
        [1341, 29, 125, 221, 62.5],
        [1590, 29, 125, 221, 62.5],
    ],

    downRight: [
        [65, 1894, 149, 221, 74.5],
        [318, 1894, 151, 221, 75.5],
        [574, 1894, 150, 215, 75],
        [819, 1894, 151, 221, 75.5],
        [1092, 1894, 148, 221, 74],
        [1342, 1894, 144, 221, 72],
        [1593, 1894, 123, 221, 61.5],
    ],

    right: [
        [70, 1621, 138, 226, 69],
        [326, 1621, 137, 226, 68.5],
        [581, 1621, 138, 226, 69],
        [824, 1621, 136, 226, 68],
        [1091, 1619, 131, 228, 65.5],
        [1343, 1621, 133, 226, 66.5],
        [1597, 1621, 113, 226, 56.5],
    ],

    upRight: [
        [82, 1354, 138, 226, 69],
        [338, 1354, 131, 226, 65.5],
        [595, 1353, 130, 222, 65],
        [854, 1353, 123, 222, 61.5],
        [1093, 1353, 133, 227, 66.5],
        [1343, 1354, 134, 221, 67],
        [1601, 1353, 133, 227, 66.5],
    ],

    up: [
        [82, 1086, 138, 227, 69],
        [332, 1086, 161, 227, 80.5],
        [593, 1086, 155, 227, 77.5],
        [836, 1086, 141, 222, 70.5],
        [1088, 1086, 145, 224, 72.5],
        [1342, 1086, 144, 227, 72],
        [1597, 1086, 141, 222, 70.5],
    ],

    upLeft: [
        [98, 819, 122, 227, 61],
        [360, 819, 121, 221, 60.5],
        [604, 819, 132, 226, 66],
        [848, 819, 132, 227, 66],
        [1097, 819, 131, 223, 65.5],
        [1345, 819, 131, 227, 65.5],
        [1602, 819, 120, 227, 60],
    ],

    left: [
        [100, 563, 138, 216, 69],
        [355, 563, 144, 216, 72],
        [610, 558, 138, 221, 69],
        [854, 558, 144, 217, 72],
        [1097, 558, 142, 220, 71],
        [1345, 558, 143, 221, 71.5],
        [1601, 557, 142, 222, 71],
    ],

    downLeft: [
        [94, 296, 126, 221, 63],
        [338, 296, 155, 221, 77.5],
        [593, 296, 156, 215, 78],
        [844, 296, 147, 221, 73.5],
        [1091, 296, 146, 221, 73],
        [1343, 296, 143, 221, 71.5],
        [1594, 296, 145, 221, 72.5],
    ],
};

function createFrames() {
    const frames = {};

    for (const direction in frameData) {
        frames[direction] = frameData[direction].map(
            ([x, y, width, height, anchorX]) => ({
                source: r.Rectangle(x, y, width, height),
                width,
                height,
                anchorX,
                anchorY: height,
            })
        );
    }

    return frames;
}

const frames = createFrames();

module.exports = { createPlayer, getIndex, frames };
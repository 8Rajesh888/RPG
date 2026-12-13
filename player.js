const r = require("raylib");
const { cols, rows, cells } = require("./config");
const { unPassableProps } = require("./tiles");


const DEBUG = true;
const oldLog = console.log;
const myLog = x => DEBUG && oldLog(x);
console.log = myLog;

const dbg = x => console.log(x) || x;

const directions = {
    downLeft: { x: -1, y: 1 },
    upLeft: { x: -1, y: -1 },
    upRight: { x: 1, y: -1 },
    downRight: { x: 1, y: 1 },
    down: { x: 0, y: 1 },
    up: { x: 0, y: -1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
}

const player = {
    x: (cols / 2) * cells,
    y: (rows / 2) * cells,

    speed: 180,

    direction: "down",
    previousDirection: "down",

    hitbox: {
        x: -10,
        y: -10,
        width: 20,
        height: 10
    },

    count: 0,
    scale: 0.2,
    frameTimer: 0,
    frameDuration: 0.12,
};
const isOutOfBounds = player => {
    console.log({
        rightwall: 0 <= player.x,
        leftWall: player.x <= cols * cells,
        topWall: 0 <= player.y,
        bottomWall: player.y <= rows * cells,
    });

    return !(0 <= player.x && player.x <= cols * cells && 0 <= player.y && player.y <= rows * cells);
}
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

function updatePlayer(camera, decorationMap, decorationProperties) {
    const dt = r.GetFrameTime();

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

    const left = player.x + player.hitbox.x;
    const right = left + player.hitbox.width;

    const top = player.y + player.hitbox.y;
    const bottom = top + player.hitbox.height;

    const firstCol = getIndex(left, cells) - 1;
    const lastCol = getIndex(right - 1, cells) + 1;

    const firstRow = getIndex(top, cells) - 1;
    const lastRow = getIndex(bottom - 1, cells) + 1;

    let isCollided = false;
    const speed = player.speed / camera.zoom;
    const nextX = player.x + moveX * speed * dt;
    const nextY = player.y + moveY * speed * dt;

    const playerRect = r.Rectangle(
        nextX + player.hitbox.x,
        nextY + player.hitbox.y,
        player.hitbox.width,
        player.hitbox.height
    );

    for (let row = firstRow; row <= lastRow; row++) {
        for (let col = firstCol; col <= lastCol; col++) {
            const dec = decorationMap[row][col];
            if (!dec) continue;

            const properties = decorationProperties[dec];
            const decorationHitbox = properties.hitbox
            if (!properties.collision) continue;

            const worldX = col * cells + decorationHitbox.x;
            const worldY = row * cells + decorationHitbox.y;
            const decRect = r.Rectangle(worldX, worldY, decorationHitbox.width, decorationHitbox.height)
            isCollided |= r.CheckCollisionRecs(playerRect, decRect);
        }
    }

    console.log({ player, width: cols * cells, height: rows * cells })
    if (!(isCollided || dbg(isOutOfBounds(player)))) {
        player.x += moveX * speed * dt;
        player.y += moveY * speed * dt;
    }

    if (length > 0) {
        if (moveY > 0 && moveX < 0) player.direction = "downLeft";
        else if (moveY < 0 && moveX < 0) player.direction = "upLeft";
        else if (moveY < 0 && moveX > 0) player.direction = "upRight";
        else if (moveY > 0 && moveX > 0) player.direction = "downRight";
        else if (moveY > 0) player.direction = "down";
        else if (moveY < 0) player.direction = "up";
        else if (moveX < 0) player.direction = "left";
        else if (moveX > 0) player.direction = "right";
    }

    if (player.direction !== player.previousDirection) {
        player.count = 0;
        player.frameTimer = 0;
        player.previousDirection = player.direction;
    }

    if (length > 0) {
        player.frameTimer += dt;

        while (player.frameTimer >= player.frameDuration) {
            player.frameTimer -= player.frameDuration;
            player.count = (player.count + 1) % 7;
        }
    } else {
        player.count = 0;
        player.frameTimer = 0;
    }
}

const drawPlayer = (mc, player) => {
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
module.exports = { player, updatePlayer, drawPlayer };
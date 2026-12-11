const r = require("raylib");
const { cols, rows, cells } = require("./config");
const { unPassableProps } = require("./tiles");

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

    count: 0,
    scale: 0.2,
    frameTimer: 0,
    frameDuration: 0.12,
};

const getIndex = (x, dim) => (Math.floor(x / dim));

const frameData = {
    down: [
        [44, 13, 98, 145, 50],
        [201, 13, 97, 144, 52],
        [361, 13, 91, 143, 46],
        [514, 13, 90, 144, 61.5],
        [665, 13, 91, 144, 40.5],
        [819, 13, 96, 144, 38.5],
        [980, 13, 90, 143, 43.5],
    ],

    downLeft: [
        [54, 177, 93, 145, 32.5],
        [208, 177, 106, 145, 65.5],
        [367, 177, 105, 143, 29],
        [522, 177, 101, 145, 32.5],
        [675, 177, 105, 145, 34],
        [837, 177, 100, 142, 38],
        [989, 177, 98, 145, 28],
    ],

    left: [
        [55, 341, 104, 144, 35.5],
        [216, 341, 104, 143, 44],
        [373, 339, 99, 146, 54],
        [526, 339, 98, 144, 45.5],
        [679, 340, 101, 144, 29.5],
        [833, 339, 104, 145, 41],
        [987, 339, 104, 146, 48.5],
    ],

    upLeft: [
        [56, 505, 103, 145, 43],
        [216, 505, 101, 140, 43.5],
        [373, 505, 95, 145, 45.5],
        [526, 505, 98, 145, 29.5],
        [679, 505, 101, 142, 46],
        [832, 505, 101, 145, 60.5],
        [990, 503, 101, 147, 26.5],
    ],

    up: [
        [49, 670, 94, 146, 43],
        [205, 670, 101, 146, 38.5],
        [367, 671, 98, 145, 45],
        [518, 671, 97, 142, 47.5],
        [672, 671, 98, 143, 48],
        [828, 669, 96, 147, 43],
        [980, 671, 101, 142, 47],
    ],

    upRight: [
        [49, 836, 96, 145, 42.5],
        [208, 837, 98, 144, 34],
        [367, 837, 98, 142, 46],
        [518, 836, 97, 142, 39.5],
        [671, 837, 99, 144, 51],
        [825, 837, 99, 142, 46.5],
        [983, 837, 97, 144, 57],
    ],

    right: [
        [46, 1002, 90, 146, 52],
        [203, 1002, 93, 146, 51],
        [357, 1002, 98, 146, 60],
        [510, 1002, 94, 146, 44],
        [661, 1002, 98, 146, 45],
        [815, 1002, 97, 148, 51.5],
        [976, 1002, 91, 146, 48.5],
    ],

    downRight: [
        [39, 1169, 93, 145, 51.5],
        [195, 1169, 98, 145, 62.5],
        [357, 1169, 95, 141, 64.5],
        [509, 1169, 93, 145, 34.5],
        [661, 1169, 96, 145, 47],
        [815, 1169, 95, 144, 38.5],
        [971, 1169, 96, 145, 37.5],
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

function updatePlayer(camera, decorationMap) {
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

    const xDec = getIndex(player.x, cells) + directions[player.direction].x;
    const yDec = getIndex(player.y, cells) + directions[player.direction].y;

    if (!(unPassableProps.includes(decorationMap[yDec][xDec]))) {
        const speed = player.speed / camera.zoom;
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

module.exports = { player, frames, updatePlayer };
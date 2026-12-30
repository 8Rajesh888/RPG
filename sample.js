const r = require("raylib")

const directions = [
    "down",
    "downLeft",
    "left",
    "upLeft",
    "up",
    "upRight",
    "right",
    "downRight",
];
const frameWidth = 128;
const frameHeight = 128;
const frameCount = 7;

function createFrames() {
    const frames = {};

    for (let y = 0; y < directions.length; y++) {
        const direction = directions[y];
        frames[direction] = [];
        for (let x = 0; x < frameCount; x++) {
            frames[direction][x] = {
                source: r.Rectangle(x * frameWidth, y * frameHeight, frameWidth, frameHeight),
                frameWidth,
                frameHeight,
                anchorX: frameWidth / 2,
                anchorY: frameHeight / 2,
            }
        }
    }

    return frames;
}

const f = createFrames();
// console.log(f);
console.log(f.down[0]);
console.log(f.right[3]);
console.log(f.downRight[6]);
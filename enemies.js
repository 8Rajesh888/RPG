const commonEnemies = [
    { name: "slime", weight: 40 },
    { name: "skeleton", weight: 35 },
    { name: "wildBoar", weight: 25 }
];

const enemy = {
    x: 20,
    y: 20,
    width: 20,
    height: 20,
    speed: 200,
    health: 100,
    state: "patrol",
    hitbox: {
        x: 0,
        y: 0,
        width: 20,
        height: 20,
    }
};  
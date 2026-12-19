const TILE_SIZE = 128;

const getRect = (col, row) => ({
    x: col * TILE_SIZE,
    y: row * TILE_SIZE,
    width: TILE_SIZE,
    height: TILE_SIZE
});

const tiles = {
    flowerGrass: getRect(0.002, 0 - 0.002),
    dirt: getRect(1.002, 0 - 0.002),
    sand: getRect(2.002, 0 - 0.002),
    water: getRect(3.002, 0 - 0.002),
    stone: getRect(4.002, 0 - 0.002),
    snow: getRect(5.002, 0 - 0.002),
    pineTree: getRect(6.002, 0 - 0.002),
    snowPineTree: getRect(7.002, 0 - 0.002),

    sandDetail: getRect(0.002, 1 - 0.002),
    stoneDetail: getRect(1.002, 1 - 0.002),
    woodenBridge: getRect(2.002, 1 - 0.002),
    shore: getRect(3.002, 1 - 0.002),
    stoneArch: getRect(4.002, 1 - 0.002),
    woodenBridgeVertical: getRect(5.002, 1 - 0.002),
    ice: getRect(6.002, 1 - 0.002),
    snowRock: getRect(7.002, 1 - 0.002),

    treeGreen: getRect(0.002, 2 - 0.002),
    treePink: getRect(1.002, 2 - 0.002),
    treeOrange: getRect(2.002, 2 - 0.002),
    pineTree2: getRect(3.002, 2 - 0.002),
    treeSmall: getRect(4.002, 2 - 0.002),
    berryBush: getRect(5.002, 2 - 0.002),
    flowersWhite: getRect(6.002, 2 - 0.002),
    flowersPink: getRect(7.002, 2 - 0.002),

    houseRed: getRect(0.002, 3 - 0.002),
    houseBlue: getRect(1.002, 3 - 0.002),
    houseYellow: getRect(2.002, 3 - 0.002),
    houseBrown: getRect(3.002, 3 - 0.002),
    windmill: getRect(4.002, 3 - 0.002),
    tower: getRect(5.002, 3 - 0.002),
    market: getRect(6.002, 3 - 0.002),
    well: getRect(7.002, 3 - 0.002),

    crate: getRect(0.002, 4 - 0.002),
    barrel: getRect(1.002, 4 - 0.002),
    fence: getRect(2.002, 4 - 0.002),
    stoneWall: getRect(3.002, 4 - 0.002),
    sign: getRect(4.002, 4 - 0.002),
    lamp: getRect(5.002, 4 - 0.002),
    cart: getRect(6.002, 4 - 0.002),
    haystack: getRect(7.002, 4 - 0.002),

    rockCluster: getRect(0.002, 5 - 0.002),
    rock: getRect(1.002, 5 - 0.002),
    pebbles: getRect(2.002, 5 - 0.002),
    stump: getRect(3.002, 5 - 0.002),
    log: getRect(4.002, 5 - 0.002),
    mushroomRed: getRect(5.002, 5 - 0.002),
    flowersPurple: getRect(6.002, 5 - 0.002),
    tallGrass: getRect(7.002, 5 - 0.002),

    bench: getRect(0.002, 6 - 0.002),
    campfire: getRect(1.002, 6 - 0.002),
    fenceGate: getRect(2.002, 6 - 0.002),
    flagRed: getRect(3.002, 6 - 0.002),
    flagBlue: getRect(4.002, 6 - 0.002),
    statue: getRect(5.002, 6 - 0.002),
    fountain: getRect(6.002, 6 - 0.002),
    chest: getRect(7.002, 6 - 0.002),

    pottedFlowers: getRect(0.002, 7 - 0.002),
    pottedPlant: getRect(1.002, 7 - 0.002),
    berryBush2: getRect(2.002, 7 - 0.002),
    gate: getRect(3.002, 7 - 0.002),
    signSmall: getRect(4.002, 7 - 0.002),
    stumpSmall: getRect(5.002, 7 - 0.002),
    lampPost: getRect(6.002, 7 - 0.002),
    lantern: getRect(7.002, 7 - 0.002)
};

module.exports = { tiles, getRect };
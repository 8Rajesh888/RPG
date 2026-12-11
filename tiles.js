const TILE_SIZE = 128;

const unPassableProps = ["water", "pineTree", "snowPineTree", "snowRock", "treeGreen", "treePink", "treeOrange", "pineTree2", "treeSmall", "houseRed", "houseBlue", "houseYellow", "houseBrown", "windmill", "tower", "market", "well", "crate", "barrel", "fence", "stoneWall", "sign", "lamp", "cart", "haystack", "rockCluster", "rock", "pebbles", "stump", "log", "bench", "campfire", "fenceGate", "flagRed", "flagBlue", "statue", "fountain", "chest", "gate", "signSmall", "stumpSmall", "lampPost"];

const getRect = (col, row) => ({
    x: col * TILE_SIZE,
    y: row * TILE_SIZE,
    width: TILE_SIZE,
    height: TILE_SIZE
});

const tiles = {
    flowerGrass: getRect(0, 0),
    dirt: getRect(1, 0),
    sand: getRect(2, 0),
    water: getRect(3, 0),
    stone: getRect(4, 0),
    snow: getRect(5, 0),
    pineTree: getRect(6, 0),
    snowPineTree: getRect(7, 0),

    sandDetail: getRect(0, 1),
    stoneDetail: getRect(1, 1),
    woodenBridge: getRect(2, 1),
    shore: getRect(3, 1),
    stoneArch: getRect(4, 1),
    woodenBridgeVertical: getRect(5, 1),
    ice: getRect(6, 1),
    snowRock: getRect(7, 1),

    treeGreen: getRect(0, 2),
    treePink: getRect(1, 2),
    treeOrange: getRect(2, 2),
    pineTree2: getRect(3, 2),
    treeSmall: getRect(4, 2),
    berryBush: getRect(5, 2),
    flowersWhite: getRect(6, 2),
    flowersPink: getRect(7, 2),

    houseRed: getRect(0, 3),
    houseBlue: getRect(1, 3),
    houseYellow: getRect(2, 3),
    houseBrown: getRect(3, 3),
    windmill: getRect(4, 3),
    tower: getRect(5, 3),
    market: getRect(6, 3),
    well: getRect(7, 3),

    crate: getRect(0, 4),
    barrel: getRect(1, 4),
    fence: getRect(2, 4),
    stoneWall: getRect(3, 4),
    sign: getRect(4, 4),
    lamp: getRect(5, 4),
    cart: getRect(6, 4),
    haystack: getRect(7, 4),

    rockCluster: getRect(0, 5),
    rock: getRect(1, 5),
    pebbles: getRect(2, 5),
    stump: getRect(3, 5),
    log: getRect(4, 5),
    mushroomRed: getRect(5, 5),
    flowersPurple: getRect(6, 5),
    tallGrass: getRect(7, 5),

    bench: getRect(0, 6),
    campfire: getRect(1, 6),
    fenceGate: getRect(2, 6),
    flagRed: getRect(3, 6),
    flagBlue: getRect(4, 6),
    statue: getRect(5, 6),
    fountain: getRect(6, 6),
    chest: getRect(7, 6),

    pottedFlowers: getRect(0, 7),
    pottedPlant: getRect(1, 7),
    berryBush2: getRect(2, 7),
    gate: getRect(3, 7),
    signSmall: getRect(4, 7),
    stumpSmall: getRect(5, 7),
    lampPost: getRect(6, 7),
    lantern: getRect(7, 7)
};

module.exports = { tiles, getRect, unPassableProps };
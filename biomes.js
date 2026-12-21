const { cells } = require("./config");

const getBiome = (temperature, moisture) => {

    if (temperature < 0.1) {
        return "tundra";
    }

    if (temperature < 0.38) {
        return "taiga";
    }

    if (temperature >= 0.48 && moisture < 0.18) {
        return "desert";
    }

    if (moisture < 0.38) {
        return "shrubland";
    }

    if (temperature >= 0.70 && moisture >= 0.70) {
        return "tropicalRainforest";
    }

    if (
        temperature >= 0.40 &&
        temperature < 0.65 &&
        moisture >= 0.70
    ) {
        return "temperateForest";
    }

    return "grassland";
};


function smoothBiomeMap(biomeMap) {
    const rows = biomeMap.length;
    const cols = biomeMap[0].length;

    const smoothedMap = biomeMap.map(row => [...row]);

    for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {

            const counts = {};

            for (let dy = -1; dy <= 1; dy++) {
                for (let dx = -1; dx <= 1; dx++) {

                    if (dx === 0 && dy === 0) continue;

                    const neighbor = biomeMap[y + dy][x + dx];

                    counts[neighbor] = (counts[neighbor] || 0) + 1;
                }
            }

            const currentBiome = biomeMap[y][x];

            const [majorityBiome, majorityCount] =
                Object.entries(counts)
                    .sort((a, b) => b[1] - a[1])[0];

            if (
                majorityBiome !== currentBiome &&
                majorityCount >= 5
            ) {
                smoothedMap[y][x] = majorityBiome;
            }
        }
    }

    return smoothedMap;
}


const selectWeightedOption = (options) => {
    const totalWeight = options.reduce(
        (total, texture) => total + texture.weight, 0
    );

    const random = Math.random() * totalWeight;

    let cumulativeWeight = 0;

    for (const texture of options) {
        cumulativeWeight += texture.weight;

        if (random < cumulativeWeight) {
            return texture.name;
        }
    }
};

const biomes = {
    tundra: {
        terrain: [
            { name: "snow", weight: 80 },
            { name: "ice", weight: 20 }
        ],

        decorations: [
            {
                name: "snowRock",
                weight: 50,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "rockCluster",
                weight: 30,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 2, y: 5, width: 16, height: 13 },
                collision: true
            },
            {
                name: "pebbles",
                weight: 20,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 2, y: 5, width: 16, height: 12 },
                collision: false
            }
        ],
        decorationChance: 0.15,

        enemies: [
            { name: "iceWolf", weight: 50 },
            { name: "iceGolem", weight: 30 },
            { name: "frostBat", weight: 20 }
        ],
        enemySpawnChance: 0.05,
    },

    taiga: {
        terrain: [
            { name: "snow", weight: 50 },
            { name: "flowerGrass", weight: 35 },
            { name: "dirt", weight: 15 }
        ],

        decorations: [
            {
                name: "pineTree2",
                weight: 65,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "snowPineTree",
                weight: 20,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "snowRock",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "stump",
                weight: 5,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 4, y: 9, width: 12, height: 9 },
                collision: true,
            }
        ],

        decorationChance: 0.35,

        enemies: [
            { name: "snowWolf", weight: 45 },
            { name: "wildBear", weight: 35 },
            { name: "iceSpider", weight: 20 }
        ],
        enemySpawnChance: 0.06,
    },

    temperateForest: {
        terrain: [
            { name: "flowerGrass", weight: 65 },
            { name: "dirt", weight: 25 },
            { name: "stone", weight: 10 }
        ],

        decorations: [
            {
                name: "treeGreen",
                weight: 35,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "treeOrange",
                weight: 20,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "treePink",
                weight: 15,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "berryBush",
                weight: 15,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "flowersWhite",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 7, width: 10, height: 11 },
                collision: false
            },
            {
                name: "mushroomRed",
                weight: 5,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 6, y: 8, width: 8, height: 10 },
                collision: false
            }
        ],

        decorationChance: 0.40,

        enemies: [
            { name: "forestWolf", weight: 40 },
            { name: "mushroomMonster", weight: 35 },
            { name: "forestEnt", weight: 25 }
        ],
        enemySpawnChance: 0.07,
    },

    tropicalRainforest: {
        terrain: [
            { name: "flowerGrass", weight: 65 },
            { name: "dirt", weight: 35 }
        ],

        decorations: [
            {
                name: "treeGreen",
                weight: 35,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "treeSmall",
                weight: 20,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "berryBush2",
                weight: 15,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "berryBush",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "tallGrass",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 5, width: 10, height: 13 },
                collision: false
            },
            {
                name: "flowersPurple",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 7, width: 10, height: 11 },
                collision: false
            }
        ],

        decorationChance: 0.55,

        enemies: [
            { name: "jungleSnake", weight: 40 },
            { name: "poisonFrog", weight: 35 },
            { name: "junglePanther", weight: 25 }
        ],
        enemySpawnChance: 0.09,
    },

    grassland: {
        terrain: [
            { name: "flowerGrass", weight: 75 },
            { name: "dirt", weight: 20 },
            { name: "stone", weight: 5 }
        ],

        decorations: [
            {
                name: "tallGrass",
                weight: 35,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 5, width: 10, height: 13 },
                collision: false
            },
            {
                name: "flowersWhite",
                weight: 20,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 7, width: 10, height: 11 },
                collision: false
            },
            {
                name: "flowersPurple",
                weight: 15,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 7, width: 10, height: 11 },
                collision: false
            },
            {
                name: "treeSmall",
                weight: 15,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "rock",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "stumpSmall",
                weight: 5,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 4, y: 9, width: 12, height: 9 },
                collision: true
            }
        ],

        decorationChance: 0.25,

        enemies: [
            { name: "wildWolf", weight: 45 },
            { name: "giantBeetle", weight: 35 },
            { name: "grassGolem", weight: 20 }
        ],
        enemySpawnChance: 0.08,
    },

    desert: {
        terrain: [
            { name: "sand", weight: 90 },
            { name: "sandDetail", weight: 10 }
        ],

        decorations: [
            {
                name: "rock",
                weight: 5,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "cactus",
                weight: 45,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 7, y: 9, width: 6, height: 11 },
                collision: true
            },
            {
                name: "rockCluster",
                weight: 20,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 2, y: 5, width: 16, height: 13 },
                collision: true
            },
            {
                name: "pebbles",
                weight: 20,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 2, y: 5, width: 16, height: 12 },
                collision: false
            }
        ],

        decorationChance: 0.15,

        enemies: [
            { name: "scorpion", weight: 45 },
            { name: "sandWorm", weight: 35 },
            { name: "fireLizard", weight: 20 }
        ],
        enemySpawnChance: 0.07,
    },

    shrubland: {
        terrain: [
            { name: "flowerGrass", weight: 55 },
            { name: "dirt", weight: 35 },
            { name: "stone", weight: 10 }
        ],

        decorations: [
            {
                name: "treeSmall",
                weight: 25,
                destRect: { x: 0, y: -cells, width: cells, height: cells * 2 },
                hitbox: { x: 6, y: 10, width: 8, height: 10 },
                collision: true
            },
            {
                name: "berryBush",
                weight: 25,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "berryBush2",
                weight: 20,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "rock",
                weight: 15,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 3, y: 7, width: 14, height: 11 },
                collision: true
            },
            {
                name: "tallGrass",
                weight: 10,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 5, y: 5, width: 10, height: 13 },
                collision: false
            },
            {
                name: "stumpSmall",
                weight: 5,
                destRect: { x: 0, y: 0, width: cells, height: cells },
                hitbox: { x: 4, y: 9, width: 12, height: 9 },
                collision: true
            }
        ],

        decorationChance: 0.30,

        enemies: [
            { name: "hyena", weight: 40 },
            { name: "thornBeast", weight: 35 },
            { name: "wildFox", weight: 25 }
        ],
        enemySpawnChance: 0.06,
    }
};

const getDecorationProperties = () => {
    const decorationProperties = {};

    for (const biome of Object.values(biomes)) {
        for (const decoration of biome.decorations) {
            decorationProperties[decoration.name] = decoration;
        }
    }

    return decorationProperties;
}

module.exports = { getBiome, selectWeightedOption, biomes, getDecorationProperties, smoothBiomeMap };
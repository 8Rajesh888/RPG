// Converts temperature and moisture values into a biome name.
const getBiome = (temperature, moisture) => {

    if (temperature < 0.18) {
        return "tundra";
    }

    if (moisture < 0.18) {
        return "desert";
    }

    if (temperature < 0.38 && moisture >= 0.35) {
        return "taiga";
    }

    if (temperature >= 0.68 && moisture >= 0.65) {
        return "tropicalRainforest";
    }

    if (temperature >= 0.30 && temperature < 0.68 && moisture >= 0.55) {
        return "temperateForest";
    }

    if (temperature >= 0.55 && moisture < 0.38) {
        return "shrubland";
    }

    return "grassland";
};

// Selects one option using relative weights.
const selectWeightedOption = (terrain) => {
    const totalWeight = terrain.reduce(
        (total, texture) => total + texture.weight, 0
    );

    const random = Math.random() * totalWeight;

    let cumulativeWeight = 0;

    for (const texture of terrain) {
        cumulativeWeight += texture.weight;

        if (random < cumulativeWeight) {
            return texture.name;
        }
    }
};

// Terrain and decoration choices for each biome.
const biomes = {
    tundra: {
        terrain: [
            { name: "snow", weight: 80 },
            { name: "ice", weight: 20 }
        ],

        decorations: [
            { name: "snowRock", weight: 50 },
            { name: "rockCluster", weight: 30 },
            { name: "pebbles", weight: 20 }
        ],

        decorationChance: 0.15
    },

    taiga: {
        terrain: [
            { name: "snow", weight: 50 },
            { name: "flowerGrass", weight: 35 },
            { name: "dirt", weight: 15 }
        ],

        decorations: [
            { name: "pineTree", weight: 40 },
            { name: "pineTree2", weight: 25 },
            { name: "snowPineTree", weight: 20 },
            { name: "snowRock", weight: 10 },
            { name: "stump", weight: 5 }
        ],

        decorationChance: 0.35
    },

    temperateForest: {
        terrain: [
            { name: "flowerGrass", weight: 65 },
            { name: "dirt", weight: 25 },
            { name: "stone", weight: 10 }
        ],

        decorations: [
            { name: "treeGreen", weight: 35 },
            { name: "treeOrange", weight: 20 },
            { name: "treePink", weight: 15 },
            { name: "berryBush", weight: 15 },
            { name: "flowersWhite", weight: 10 },
            { name: "mushroomRed", weight: 5 }
        ],

        decorationChance: 0.40
    },

    tropicalRainforest: {
        terrain: [
            { name: "flowerGrass", weight: 65 },
            { name: "dirt", weight: 35 }
        ],

        decorations: [
            { name: "treeGreen", weight: 35 },
            { name: "treeSmall", weight: 20 },
            { name: "berryBush2", weight: 15 },
            { name: "berryBush", weight: 10 },
            { name: "tallGrass", weight: 10 },
            { name: "flowersPurple", weight: 10 }
        ],

        decorationChance: 0.55
    },

    grassland: {
        terrain: [
            { name: "flowerGrass", weight: 75 },
            { name: "dirt", weight: 20 },
            { name: "stone", weight: 5 }
        ],

        decorations: [
            { name: "tallGrass", weight: 35 },
            { name: "flowersWhite", weight: 20 },
            { name: "flowersPurple", weight: 15 },
            { name: "treeSmall", weight: 15 },
            { name: "rock", weight: 10 },
            { name: "stumpSmall", weight: 5 }
        ],

        decorationChance: 0.25
    },

    desert: {
        terrain: [
            { name: "sand", weight: 90 },
            { name: "sandDetail", weight: 10 }
        ],

        decorations: [
            { name: "rock", weight: 5 },
            { name: "cactus", weight: 45 },
            { name: "rockCluster", weight: 20 },
            { name: "pebbles", weight: 20 }
        ],

        decorationChance: 0.15
    },

    shrubland: {
        terrain: [
            { name: "flowerGrass", weight: 55 },
            { name: "dirt", weight: 35 },
            { name: "stone", weight: 10 }
        ],

        decorations: [
            { name: "treeSmall", weight: 25 },
            { name: "berryBush", weight: 25 },
            { name: "berryBush2", weight: 20 },
            { name: "rock", weight: 15 },
            { name: "tallGrass", weight: 10 },
            { name: "stumpSmall", weight: 5 }
        ],

        decorationChance: 0.30
    }
};

module.exports = { getBiome, selectWeightedOption, biomes };

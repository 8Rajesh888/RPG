const { rows, cols } = require("./config");
const { getBiome, selectWeightedOption, biomes, smoothBiomeMap } = require("./biomes");

function generateBiomeMap(temperatureMap, moistureMap) {
    const biomeMap = [];

    for (let y = 0; y < rows; y++) {
        const row = [];

        for (let x = 0; x < cols; x++) {
            row.push(getBiome(temperatureMap[y][x], moistureMap[y][x]));
        }

        biomeMap.push(row);
    }

    return smoothBiomeMap(smoothBiomeMap(smoothBiomeMap(biomeMap)));
}

function generateTerrainMaps(biomeMap) {
    const terrainMap = [];
    const decorationMap = [];

    for (let y = 0; y < rows; y++) {
        const terrainRow = [];
        const decorationRow = [];

        for (let x = 0; x < cols; x++) {
            const biome = biomeMap[y][x];
            const config = biomes[biome];

            const terrain = selectWeightedOption(config.terrain);
            let decoration = null;

            if (Math.random() < config.decorationChance || biome === "temperateForest") {
                const selected = selectWeightedOption(config.decorations);
                decoration = selected;
            }

            terrainRow.push(terrain);
            decorationRow.push(decoration);
        }

        terrainMap.push(terrainRow);
        decorationMap.push(decorationRow);
    }

    return { terrainMap, decorationMap };
}

module.exports = { generateBiomeMap, generateTerrainMaps };

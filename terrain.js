const { rows, cols } = require("./config");
const { getBiome, selectWeightedOption, biomes } = require("./biomes");

function hasWithinRadius(terrain, values, row, col, radius) {
    for (let y = row - radius; y <= row + radius; y++) {
        for (let x = col - radius; x <= col + radius; x++) {
            if (!terrain[y] || terrain[y][x] === undefined) continue;
            if (values.includes(terrain[y][x])) return true;
        }
    }
    return false;
}

function shouldPlaceTree(terrain, row, col) {
    const hasNearbyTree = hasWithinRadius(
        terrain,
        ["treeGreen"],
        row,
        col,
        2
    );

    return hasNearbyTree ? Math.random() < 0.8 : Math.random() < 0.2;
}

function generateBiomeMap(temperatureMap, moistureMap) {
    const biomeMap = [];

    for (let y = 0; y < rows; y++) {
        const row = [];

        for (let x = 0; x < cols; x++) {
            row.push(getBiome(temperatureMap[y][x], moistureMap[y][x]));
        }

        biomeMap.push(row);
    }

    return biomeMap;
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

            if (!config) {
                throw new Error(`Missing biome configuration: ${biome}`);
            }

            const terrain = selectWeightedOption(config.terrain);
            let decoration = null;

            if (Math.random() < config.decorationChance) {
                const selected = selectWeightedOption(config.decorations);

                if (selected === "treeGreen") {
                    if (shouldPlaceTree(decorationMap, y, x)) {
                        decoration = selected;
                    }
                } else {
                    decoration = selected;
                }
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

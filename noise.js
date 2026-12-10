const { Noise } = require("noisejs");
const { rows, cols, scale } = require("./config");

function generateClimateMaps() {
    const temperatureNoise = new Noise(Math.random());
    const moistureNoise = new Noise(Math.random());

    const temperatureMap = [];
    const moistureMap = [];

    for (let y = 0; y < rows; y++) {
        const temperatureRow = [];
        const moistureRow = [];

        for (let x = 0; x < cols; x++) {
            const temperatureValue = temperatureNoise.perlin2(
                x * scale,
                y * scale
            );

            const moistureValue = moistureNoise.perlin2(
                x * scale,
                y * scale
            );

            temperatureRow.push((temperatureValue + 1) / 2);
            moistureRow.push((moistureValue + 1) / 2);
        }

        temperatureMap.push(temperatureRow);
        moistureMap.push(moistureRow);
    }

    return { temperatureMap, moistureMap };
}

module.exports = { generateClimateMaps };

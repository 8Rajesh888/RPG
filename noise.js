const { Noise } = require("noisejs");

function generateClimateMaps(rows, cols, scale) {
    const seed = Math.random();
    console.log({ seed });

    const temperatureNoise = new Noise(seed);
    const moistureNoise = new Noise(seed + 2);

    const temperatureMap = [];
    const moistureMap = [];

    for (let y = 0; y < rows; y++) {
        const temperatureRow = [];
        const moistureRow = [];

        for (let x = 0; x < cols; x++) {
            const temperatureValue = temperatureNoise.simplex2(
                x * scale,
                y * scale
            );

            const moistureValue = moistureNoise.simplex2(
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
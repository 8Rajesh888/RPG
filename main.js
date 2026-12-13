const world = require("./world");

function loop(w) {
    while (world.running()) {
        world.update(w);
        world.draw(w);
    }
}

function main() {
    const w = world.setup();
    loop(w);
    world.teardown(w);
}

main();
const r = require("raylib");
const { followSpeed } = require("./config");
const { player } = require("./player");

function createCamera() {
    return r.Camera2D(
        r.Vector2(0, 0),
        r.Vector2(player.x, player.y),
        0,
        1
    );
}

function updateCamera(camera) {
    const dt = r.GetFrameTime();
    const zoomSpeed = 1.5;

    if (r.IsKeyDown(r.KEY_EQUAL) || r.IsKeyDown(r.KEY_KP_ADD)) {
        camera.zoom *= Math.exp(zoomSpeed * dt);
    }

    if (r.IsKeyDown(r.KEY_MINUS) || r.IsKeyDown(r.KEY_KP_SUBTRACT)) {
        camera.zoom *= Math.exp(-zoomSpeed * dt);
    }

    camera.zoom = Math.max(0.5, Math.min(32, camera.zoom));

    if (r.IsKeyDown(r.KEY_ONE)) {
        camera.rotation = (camera.rotation + 1) % 360;
    }

    if (r.IsKeyDown(r.KEY_TWO)) {
        camera.rotation = (camera.rotation - 1) % 360;
    }

    camera.offset = r.Vector2(
        r.GetScreenWidth() / 2,
        r.GetScreenHeight() / 2
    );

    const smoothness = 1 - Math.exp(-followSpeed * dt);
    camera.target.x += (player.x - camera.target.x) * smoothness;
    camera.target.y += (player.y - camera.target.y) * smoothness;
}

module.exports = { createCamera, updateCamera };

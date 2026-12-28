const r = require("raylib");

const hasDecorationCollision = (
    rect,
    decorationMap,
    decorationProperties,
    cols,
    rows,
    cells
) => {
    const firstCol = Math.max(0, Math.floor(rect.x / cells) - 1);
    const lastCol = Math.min(
        cols - 1,
        Math.floor((rect.x + rect.width) / cells) + 1
    );

    const firstRow = Math.max(0, Math.floor(rect.y / cells) - 1);
    const lastRow = Math.min(
        rows - 1,
        Math.floor((rect.y + rect.height) / cells) + 1
    );

    for (let row = firstRow; row <= lastRow; row++) {
        for (let col = firstCol; col <= lastCol; col++) {
            const decoration = decorationMap[row][col];

            if (!decoration) continue;

            const properties = decorationProperties[decoration];

            if (!properties?.collision) continue;

            const hitbox = properties.hitbox;

            const decorationRect = r.Rectangle(
                col * cells + hitbox.x,
                row * cells + hitbox.y,
                hitbox.width,
                hitbox.height
            );

            if (r.CheckCollisionRecs(rect, decorationRect)) {
                return true;
            }
        }
    }

    return false;
};

const findValidPosition = (
    preferredPosition,
    hitbox,
    decorationMap,
    decorationProperties,
    cols,
    rows,
    cells,
    searchRadius = 20
) => {
    const centerCol = Math.floor(preferredPosition.x / cells);
    const centerRow = Math.floor(preferredPosition.y / cells);

    for (let radius = 0; radius <= searchRadius; radius++) {
        for (let rowOffset = -radius; rowOffset <= radius; rowOffset++) {
            for (let colOffset = -radius; colOffset <= radius; colOffset++) {

                if (Math.abs(rowOffset) + Math.abs(colOffset) !== radius) {
                    continue;
                }

                const col = centerCol + colOffset;
                const row = centerRow + rowOffset;

                if (col < 0 || col >= cols || row < 0 || row >= rows) {
                    continue;
                }

                const x = col * cells + cells / 2;
                const y = row * cells + cells / 2;

                const rect = r.Rectangle(
                    x + hitbox.x,
                    y + hitbox.y,
                    hitbox.width,
                    hitbox.height
                );

                const outOfBounds =
                    rect.x < 0 ||
                    rect.y < 0 ||
                    rect.x + rect.width > cols * cells ||
                    rect.y + rect.height > rows * cells;

                if (outOfBounds) continue;

                if (hasDecorationCollision(
                    rect,
                    decorationMap,
                    decorationProperties,
                    cols,
                    rows,
                    cells
                )) {
                    continue;
                }

                return { x, y };
            }
        }
    }
};

function checkMovementCollision(
    x,
    y,
    nextX,
    nextY,
    hitbox,
    decorationMap,
    decorationProperties,
    cols,
    rows,
    cells,
) {
    const leftX = nextX + hitbox.x;
    const rightX = leftX + hitbox.width;
    const topX = y + hitbox.y;

    const leftY = x + hitbox.x;
    const topY = nextY + hitbox.y;
    const bottomY = topY + hitbox.height;

    const playerRectX = r.Rectangle(leftX, topX, hitbox.width, hitbox.height);

    const playerRectY = r.Rectangle(leftY, topY, hitbox.width, hitbox.height);

    const isCollidedX = hasDecorationCollision(
        playerRectX,
        decorationMap,
        decorationProperties,
        cols,
        rows,
        cells,
    );

    const isCollidedY = hasDecorationCollision(
        playerRectY,
        decorationMap,
        decorationProperties,
        cols,
        rows,
        cells,
    );

    const isOutOfBoundsX = leftX < 0 || rightX > cols * cells;
    const isOutOfBoundsY = topY < 0 || bottomY > rows * cells;
    return {
        isCollided: { x: isCollidedX, y: isCollidedY },
        isOutOfBounds: { x: isOutOfBoundsX, y: isOutOfBoundsY },
    };
}

module.exports = { findValidPosition, hasDecorationCollision, checkMovementCollision };
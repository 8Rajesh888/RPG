const r = require("raylib");

const hasObjectCollision = (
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

                if (hasObjectCollision(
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

const hasEntityCollision = (entity1, entity2) => {
    const entity1Rect = r.Rectangle(
        entity1.x + entity1.hitbox.x,
        entity1.y + entity1.hitbox.y,
        entity1.hitbox.width,
        entity1.hitbox.height
    );
    const entity2Rect = r.Rectangle(
        entity2.x + entity2.hitbox.x,
        entity2.y + entity2.hitbox.y,
        entity2.hitbox.width,
        entity2.hitbox.height
    );
    return r.CheckCollisionRecs(entity1Rect, entity2Rect);
}

const checkMovementCollision = (
    entity,
    nextX,
    nextY,
    player,
    enemies,
    decorationMap,
    decorationProperties,
    cols,
    rows,
    cells,
) => {
    const { x, y, hitbox, id } = entity;
    const leftX = nextX + hitbox.x;
    const rightX = leftX + hitbox.width;
    const topX = y + hitbox.y;

    const leftY = x + hitbox.x;
    const topY = nextY + hitbox.y;
    const bottomY = topY + hitbox.height;

    const entityRectX = r.Rectangle(leftX, topX, hitbox.width, hitbox.height);

    const entityRectY = r.Rectangle(leftY, topY, hitbox.width, hitbox.height);

    const isCollidedWithObjectX = hasObjectCollision(
        entityRectX,
        decorationMap,
        decorationProperties,
        cols,
        rows,
        cells,
    );

    const isCollidedWithObjectY = hasObjectCollision(
        entityRectY,
        decorationMap,
        decorationProperties,
        cols,
        rows,
        cells,
    );

    let isCollidedWithEntityX = false;
    let isCollidedWithEntityY = false;

    for (const enemy of enemies) {
        if (id !== enemy.id) {
            isCollidedWithEntityX ||= hasEntityCollision({ x: nextX, y, hitbox }, enemy);
            isCollidedWithEntityY ||= hasEntityCollision({ x, y: nextY, hitbox }, enemy);
        }
    }

    if (id !== 0) {
        isCollidedWithEntityX ||= hasEntityCollision({ x: nextX, y, hitbox }, player);
        isCollidedWithEntityY ||= hasEntityCollision({ x, y: nextY, hitbox }, player);
    }

    const isOutOfBoundsX = leftX < 0 || rightX > cols * cells;
    const isOutOfBoundsY = topY < 0 || bottomY > rows * cells;
    return {
        isCollided: {
            x: isCollidedWithObjectX || isCollidedWithEntityX,
            y: isCollidedWithObjectY || isCollidedWithEntityY,
        },
        isOutOfBounds: { x: isOutOfBoundsX, y: isOutOfBoundsY },
    };
}

module.exports = { findValidPosition, hasObjectCollision, checkMovementCollision };
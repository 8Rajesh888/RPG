const sqr = (n) => {
    return n * n;
}

const sqrt = (n) => {
    return n ** 0.5;
}

const distanceBtwnTwoEntities = (entity1, entity2) => {
    return sqrt(sqr((entity1.x - entity2.x)) + sqr((entity1.y - entity2.y)));
}

const getCenter = (center, centerofrect, size) => {
    return center + (centerofrect - size) / 2;
}

const range = x => [..." ".repeat(x)].map((x) => x);

const getDirection = x => {
    if (x > 0) return 1;
    if (x < 0) return -1;
    return 0;
}

const getCentre = entity => ({
    x: entity.x + entity.hitbox.x + entity.hitbox.width / 2,
    y: entity.y + entity.hitbox.y + entity.hitbox.height / 2,
})

module.exports = {
    getCenter, distanceBtwnTwoEntities, range, getDirection, getCentre

}
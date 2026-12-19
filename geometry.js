const sqr = (n) => {
    return n * n;
}

const sqrt = (n) => {
    return n ** 0.5;
}

const distanceBtwnTwoEntities = (entity1, entity2) => {
    const centreOfEntity1 = getCentre(entity1);
    const centreOfEntity2 = getCentre(entity2);

    return sqrt(sqr((centreOfEntity1.x - centreOfEntity2.x)) + sqr((centreOfEntity1.y - centreOfEntity2.y)));
}

const distanceBtwnTwoPoints = (point1, point2) => {
    return Math.hypot(
        point1.x - point2.x,
        point1.y - point2.y
    );
};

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
    distanceBtwnTwoEntities, range, getDirection, getCentre, distanceBtwnTwoPoints

}
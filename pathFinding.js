function getNeighbours(node) {
    return [
        { x: node.x - 1, y: node.y - 1 },
        { x: node.x, y: node.y - 1 },
        { x: node.x + 1, y: node.y - 1 },

        { x: node.x - 1, y: node.y },
        { x: node.x + 1, y: node.y },

        { x: node.x - 1, y: node.y + 1 },
        { x: node.x, y: node.y + 1 },
        { x: node.x + 1, y: node.y + 1 }
    ];
}

const reconstructPath = (current) => {
    const path = [];

    while (current) {
        path.unshift({ x: current.x, y: current.y });
        current = current.parent;
    }

    return path;
};

const setFunctions = (decorationMap, decorationProperties) => {
    const isInBounds = (x, y) =>
        x >= 0 &&
        x < decorationMap[0].length &&
        y >= 0 &&
        y < decorationMap.length;

    return {
        isWalkable: (cord) => {
            if (!isInBounds(cord.x, cord.y)) return false;
            const decoration = decorationMap[cord.y][cord.x];
            if (decoration === null) return true;
            const properties = decorationProperties[decoration];
            if (!properties) return false;
            return !properties.collision;
        }
    };
};

const getOctileDistance = (current, dest) => {
    const dx = Math.abs(current.x - dest.x);
    const dy = Math.abs(current.y - dest.y);
    return Math.max(dx, dy) + (Math.sqrt(2) - 1) * Math.min(dx, dy);
}


function findPath(start, dest, isWalkable) {
    const openList = [];
    const closedList = [];

    const startNode = {
        x: start.x,
        y: start.y,
        g: 0,
        h: getOctileDistance(start, dest),
        f: 0,
        parent: null
    };

    startNode.f = startNode.g + startNode.h;
    openList.push(startNode);

    while (openList.length > 0) {
        openList.sort((a, b) => a.f - b.f);

        const current = openList.shift();

        closedList.push(current);

        if (current.x === dest.x && current.y === dest.y) {
            return reconstructPath(current);
        }

        const neighbours = getNeighbours(current);

        for (const neighbour of neighbours) {
            if (!isWalkable(neighbour)) continue;

            const isClosed = closedList.some(node =>
                node.x === neighbour.x &&
                node.y === neighbour.y
            );

            if (isClosed) continue;

            const dx = Math.abs(neighbour.x - current.x);
            const dy = Math.abs(neighbour.y - current.y);
            const isDiagonal = dx === 1 && dy === 1;

            if (isDiagonal) {
                if (
                    !isWalkable({ x: neighbour.x, y: current.y }) ||
                    !isWalkable({ x: current.x, y: neighbour.y })
                ) continue;
            }

            const movementCost = isDiagonal ? Math.SQRT2 : 1;
            const tentativeG = current.g + movementCost;

            let nextNode = openList.find(node =>
                node.x === neighbour.x &&
                node.y === neighbour.y
            );

            if (!nextNode) {
                nextNode = {
                    x: neighbour.x,
                    y: neighbour.y,
                    g: tentativeG,
                    h: getOctileDistance(neighbour, dest),
                    f: 0,
                    parent: current
                };

                nextNode.f = nextNode.g + nextNode.h;
                openList.push(nextNode);

            } else if (tentativeG < nextNode.g) {
                nextNode.g = tentativeG;
                nextNode.f = nextNode.g + nextNode.h;
                nextNode.parent = current;
            }
        }
    }

    return null;
}

module.exports = { findPath, setFunctions }
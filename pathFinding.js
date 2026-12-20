const { rows, cols } = require("./config");

function createMinHeap() {
    const heap = [];

    function swap(i, j) {
        [heap[i], heap[j]] = [heap[j], heap[i]];
    }

    function push(node) {
        heap.push(node);

        let index = heap.length - 1;

        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (heap[parentIndex].f <= heap[index].f) break;

            swap(index, parentIndex);
            index = parentIndex;
        }
    }

    function pop() {
        if (heap.length === 0) return null;

        const min = heap[0];
        const last = heap.pop();

        if (heap.length > 0) {
            heap[0] = last;

            let index = 0;

            while (true) {
                const left = 2 * index + 1;
                const right = 2 * index + 2;

                let smallest = index;

                if (
                    left < heap.length &&
                    heap[left].f < heap[smallest].f
                ) {
                    smallest = left;
                }

                if (
                    right < heap.length &&
                    heap[right].f < heap[smallest].f
                ) {
                    smallest = right;
                }

                if (smallest === index) break;

                swap(index, smallest);
                index = smallest;
            }
        }

        return min;
    }

    return {
        push,
        pop,
        size: () => heap.length
    };
}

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
        path.unshift({
            x: current.x,
            y: current.y
        });

        current = current.parent;
    }

    return path;
};

const setFunctions = (decorationMap, decorationProperties) => {
    const isInBounds = (x, y) =>
        y >= 0 &&
        y < decorationMap.length &&
        x >= 0 &&
        x < decorationMap[y].length;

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

    return Math.max(dx, dy) +
        (Math.SQRT2 - 1) * Math.min(dx, dy);
};


function findPath(start, dest, isWalkable) {
    if (!isWalkable(start) || !isWalkable(dest)) return null;

    const openList = createMinHeap();

    const visited = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );

    const gScores = Array.from(
        { length: rows },
        () => Array(cols).fill(Infinity)
    );

    const startNode = {
        x: start.x,
        y: start.y,
        g: 0,
        h: getOctileDistance(start, dest),
        f: 0,
        parent: null
    };

    startNode.f = startNode.g + startNode.h;

    gScores[start.y][start.x] = 0;
    openList.push(startNode);

    while (openList.size() > 0) {
        const current = openList.pop();

        if (visited[current.y][current.x]) continue;

        visited[current.y][current.x] = true;

        if (current.x === dest.x && current.y === dest.y) {
            return reconstructPath(current);
        }

        const neighbours = getNeighbours(current);

        for (const neighbour of neighbours) {
            if (!isWalkable(neighbour)) continue;

            const dx = Math.abs(neighbour.x - current.x);
            const dy = Math.abs(neighbour.y - current.y);

            const isDiagonal = dx === 1 && dy === 1;

            if (isDiagonal) {
                if (
                    !isWalkable({ x: neighbour.x, y: current.y }) ||
                    !isWalkable({ x: current.x, y: neighbour.y })
                ) continue;
            }

            if (visited[neighbour.y][neighbour.x]) continue;

            const movementCost = isDiagonal ? Math.SQRT2 : 1;
            const tentativeG = current.g + movementCost;

            if (tentativeG >= gScores[neighbour.y][neighbour.x]) {
                continue;
            }

            const h = getOctileDistance(neighbour, dest);

            const nextNode = {
                x: neighbour.x,
                y: neighbour.y,
                g: tentativeG,
                h,
                f: tentativeG + h,
                parent: current
            };

            gScores[neighbour.y][neighbour.x] = tentativeG;

            openList.push(nextNode);
        }
    }

    return null;
}

module.exports = {
    findPath,
    setFunctions,
    createMinHeap
};

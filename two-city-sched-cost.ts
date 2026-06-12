function twoCitySchedCost(costs: number[][]): number {
    const n = costs.length / 2;
    let total = costs.reduce((sum, [a, _]) => a + sum, 0) // all people to a

    const gap = costs.map(([a, b], index) => [index, b - a]).sort((a, b) => a[1] - b[1]) // what happen if all people to b

    // change those cheaper cost to b
    for (let i = 0; i < n; i++) {
        total += gap[i][1]
    }

    return total
};
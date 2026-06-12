function numIslands(grid: string[][]): number {
    const queue: [number, number][] = []
    let count = 0

    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            if (grid[i][j] === "0") continue
            if (grid[i][j] === "1") {
                queue.push([i, j])
                count++
            }


            while (queue.length > 0) {
                const tem = queue.shift()
                if (!tem) continue

                const [a, b] = tem
                if (grid[a][b] === "0") continue

                if (a - 1 >= 0 && grid[a - 1][b] === "1") queue.push([a - 1, b])
                if (a + 1 < grid.length && grid[a + 1][b] === "1") queue.push([a + 1, b])
                if (b - 1 >= 0 && grid[a][b - 1] === "1") queue.push([a, b - 1])
                if (b + 1 < grid[0].length && grid[a][b + 1] === "1") queue.push([a, b + 1])

                grid[a][b] = "0"
            }
        }
    }

    return count
};
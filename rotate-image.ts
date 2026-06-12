function rotate(matrix: number[][]): void {
    const n = matrix.length
    let tem

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            tem = matrix[i][j]
            matrix[i][j] = matrix[j][i]
            matrix[j][i] = tem
        }
    }


    for (let i = 0; i < n; i++) {
        for (let j = 0; j < Math.floor(n / 2); j++) {
            tem = matrix[i][j]
            matrix[i][j] = matrix[i][n - 1 - j]
            matrix[i][n - 1 - j] = tem
        }
    }
}
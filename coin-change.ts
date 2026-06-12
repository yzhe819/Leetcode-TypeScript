function coinChange(coins: number[], amount: number): number {
    const arr: number[] = new Array(amount + 1).fill(Infinity);

    // init condition
    arr[0] = 0

    for (let i = 1; i < arr.length; i++) {
        const min: number[] = []
        for (const coin of coins) {
            const index = i - coin
            if (index < 0) continue
            if (arr[index] !== Infinity) {
                min.push(arr[index] + 1)
            }
        }
        const tem = Math.min(...min)
        if (min.length === 0) {
            arr[i] = Infinity
        } else {
            arr[i] = tem
        }
    }

    console.log(arr)

    return arr[arr.length - 1] === Infinity ? -1 : arr[arr.length - 1]
};
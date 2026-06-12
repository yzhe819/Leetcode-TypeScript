function climbStairs(n: number): number {
    const arr: number[] = new Array(n + 1).fill(-1);

    // init condition
    arr[0] = 1 // floor 1
    arr[1] = 1 // floor 2

    for (let i = 2; i <= n; i++) {
        arr[i] = arr[i - 1] + arr[i - 2]
    }

    return arr[arr.length - 1]
};
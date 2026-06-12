function rob(nums: number[]): number {
    if (nums.length <= 2) {
        return Math.max(...nums)
    }

    // divide the entire nums to two part to avoid the circle issue
    const path1 = nums.slice(0, nums.length - 1) // to the last second house
    const path2 = nums.slice(1, nums.length)

    return Math.max(think(path1), think(path2))

};

function think(nums: number[]): number {
    if (nums.length <= 2) {
        return Math.max(...nums)
    }

    // store
    const dp = new Array(nums.length).fill(0)

    // init condition
    dp[0] = nums[0]
    dp[1] = Math.max(nums[0], nums[1])

    for (let i = 2; i < nums.length; i++) {
        dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i])
    }

    return dp[dp.length - 1]
}
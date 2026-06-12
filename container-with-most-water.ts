function maxArea(height: number[]): number {
    let max = 0, left = 0, right = height.length - 1
    while (left < right) {
        const width = right - left
        const size = Math.min(height[right], height[left]) * width
        max = Math.max(size, max)
        if (height[right] > height[left]) {
            left++
        } else {
            right--
        }
    }
    return max
};
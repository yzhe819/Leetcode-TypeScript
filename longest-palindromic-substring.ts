function longestPalindrome(s: string): string {
    const arr = s.split("")
    let tem: string = arr[0]
    let left: number, right: number
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === arr[i + 1]) {
            left = i
            right = i + 1
            // when i+1 is equal or larger than arr.length
            // arr[i+1] -> undefined, not equal here, we donot need to worried about the index exceed issue
        }



        while (left >= 0 && right <= arr.length - 1) {
            if (arr[left] === arr[right]) {
                tem = tem.length > right - left + 1 ? tem : s.slice(left, right + 1)
                left--
                right++
            } else {
                break;
            }
        }

        if (arr[i + 1] === arr[i - 1]) {
            left = i - 1
            right = i + 1
        }

        while (left >= 0 && right <= arr.length - 1) {
            if (arr[left] === arr[right]) {
                tem = tem.length > right - left + 1 ? tem : s.slice(left, right + 1)
                left--
                right++
            } else {
                break;
            }
        }
    }

    return tem
};
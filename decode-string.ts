function decodeString(s: string): string {
    const arr: string[] = s.split("")
    const stack: string[] = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== "]") {
            if (!isNaN(Number(arr[i]))) {
                const isNum = !isNaN(Number(stack[stack.length - 1]))
                if (isNum) {
                    let num = stack.pop()
                    num += arr[i]
                    stack.push(num)
                } else {
                    stack.push(arr[i])
                }
            } else {
                stack.push(arr[i])
            }
        } else {
            let tem: string[] = []
            while (stack[stack.length - 1] !== "[") {
                tem.push(stack.pop())
            }

            stack.pop() // remove the old [
            tem = tem.reverse() // reverse the order to fix the stack order change

            if (!isNaN(Number(stack[stack.length - 1]))) {
                const num = Number(stack.pop())
                for (let j = 0; j < num; j++) {
                    for (const item of tem) {
                        stack.push(item)
                    }
                }
            }
        }
    }

    let result = ''
    for (const item of stack) {
        result += item
    }

    return result
};
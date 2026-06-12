function isValid(s: string): boolean {
    const stack = []
    const arr = s.split("")
    for (let i = 0; i < s.length; i++) {
        const res = isLeftSymbol(arr[i])
        if (res) {
            stack.push(arr[i])
        } else {
            // do the check here
            const stored = stack.pop() ?? null
            if (!stored) {
                return false
            }
            const tem = match(stored, arr[i])
            if (!tem) {
                return false
            }
        }
    }


    if (stack.length === 0) {
        return true
    } else {
        return false
    }

};

function isLeftSymbol(s: string) {
    return ["(", "[", "{"].includes(s)
}

function match(left: string, right: string) {
    if (left === "(") return right === ")"
    if (left === "{") return right === "}"
    if (left === "[") return right === "]"
}
// the most different part of this question and the task scheduler 1 is
// this question requires the tasks that need to be completed in order

function taskSchedulerII(tasks: number[], space: number): number {
    const map: Map<number, number> = new Map()
    let sum = 0
    for (const task of tasks) {
        if (map.has(task)) {
            sum = Math.max(sum, map.get(task)! + space + 1)
        }

        // how much time will you cost to achieve and run this task
        map.set(task, sum)

        // add the current
        sum++;
    }

    return sum
};

// space 3
// [1,idle, idle, idle]
// [1]
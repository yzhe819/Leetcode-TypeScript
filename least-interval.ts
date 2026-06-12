
function leastInterval(tasks: string[], n: number): number {
    let total = 0 // must take one task from the beginning
    const map: Map<string, number> = new Map() //  [[a, 2],[b, 3],[c, 4]]

    for (const item of tasks) {
        map.set(item, (map.get(item) ?? 0) + 1)
    }

    const order = Array.from(map.entries())

    const pq = new PriorityQueue<number>((a, b) => b - a);

    for (const item of order) {
        pq.enqueue(item[1])
    }

    while (pq.size() > 0) {
        const temp: number[] = []
        // how many task can be run on this space
        // this space is based on the n
        let space = n + 1


        while (space > 0 && pq.size() > 0) {
            let item = pq.dequeue();
            if (item - 1 > 0) temp.push(item - 1);
            total++;
            space--;
        }

        for (const item of temp) {
            pq.enqueue(item);
        }

        if (pq.size() > 0) {
            total += space;
        }


    }



    return total
};
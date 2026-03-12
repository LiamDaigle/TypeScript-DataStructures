import Queue from "../Queue";

let queue = new Queue<string>();
beforeEach(() => {
    const values = ["one", "two", "three", "four", "five"]
    values.forEach((el) => queue.enqueue(el));
})
test("regular enqueue operation", () => {
    const initialCapacity = queue.size();
    const val = "value";
    queue.enqueue(val)
    const capacityAfterEnqueue = queue.size();
    const rear = queue.getRear();

    expect(capacityAfterEnqueue).toBe(initialCapacity + 1);
    expect(rear).toBe(val)
})

test("enqueue value after a dequeue", () => {
    const initialCapacity = queue.size();
    const initialFront = queue.getFront();
    const val = "value";

    queue.dequeue();
    queue.enqueue(val);

    const capacityAfterEnqueue = queue.size();
    const rear = queue.getRear();
    const front = queue.getFront();

    expect(capacityAfterEnqueue).toBe(initialCapacity);
    expect(rear).toBe(val)
    expect(front).not.toBe(initialFront);
})

test("enqueue empty list", () => {
    queue.clear();
    const val = "value";
    queue.enqueue(val);

    expect(queue.size()).toBe(1);
    expect(queue.getFront()).toBe(val);
    expect(queue.getRear()).toBe(val);
})

test("enqueue at full capacity", () => {
    //Capacity should increase by 1
    //The rear should be this value
    queue = new Queue<string>(5);
    const values = ["one", "two", "three", "four", "five"];
    values.forEach((el) => queue.enqueue(el));
    const enqueuedValue = "six";
    queue.enqueue(enqueuedValue);

    expect(queue.size()).toBe(6)
    expect(queue.getRear()).toBe(enqueuedValue)

})

test("regular dequeue operation", () => {
    //Capacity should decreaseby 1
    //The head should be a new value
    const initialCapacity = queue.size();
    const initialFront = queue.getFront();
    const dequeuedValue = queue.dequeue();

    expect(dequeuedValue).toBe("one");
    expect(queue.getFront()).not.toBe(initialFront)
    expect(queue.size()).toBe(initialCapacity - 1)
})

test("dequeue operation on empty list", () => {
    //Capacity should be 0
    //The value returned should be undefined
    queue.clear();
    expect(queue.dequeue()).toBeUndefined();
    expect(queue.size()).toBe(0);
})

test("dequeue operation on a one element list", () => {
    //Capacity should be 0
    //The front and rear should be undefined
    queue.clear();
    queue.enqueue("one")
    queue.dequeue();

    expect(queue.size()).toBe(0)
    expect(queue.getFront()).toBeUndefined();
    expect(queue.getRear()).toBeUndefined();
})


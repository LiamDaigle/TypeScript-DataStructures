import LinkedList from "../LinkedList"

const list = new LinkedList<string>();

afterEach(() => {
    list.clear();
})

test("insert into empty list", () => {
    const val = "testValue";
    list.insert(val);
    expect(list.getSize()).toBe(1)
    expect(list.getHead()?.val).toBe(val)
    expect(list.getTail()?.val).toBe(val)
})

test("insert into one element list", () => {
    const val = "testValue";
    const val2 = "testValueTwo"
    list.insert(val);
    list.insert(val2);

    expect(list.getSize()).toBe(2)
    expect(list.getHead()?.val).toBe(val)
    expect(list.getTail()?.val).toBe(val2)
})

test("find element that exists at beginning of list", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "one";
    const result = list.find(toFind)

    expect(result).not.toBeNull()
})

test("find element that exists at end of list", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "six";
    const result = list.find(toFind)

    expect(result).not.toBeNull()
})

test("find element that exists", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "four";
    const result = list.find(toFind)

    expect(result).not.toBeNull()
})

test("find element that does not exist", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "seven";
    const result = list.find(toFind)

    expect(result).toBeNull()
})

test("find element in empty list", () => {
    const toFind = "one";
    const result = list.find(toFind)

    expect(result).toBeNull()
})

test("deleting by position < 0", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(-1);

    expect(list.getSize()).toBe(listSizeBeforeDeletion);
})

test("deleting by postion greater than or equal to the size of the list", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(listSizeBeforeDeletion);
    list.deleteAt(listSizeBeforeDeletion + 1)

    expect(list.getSize()).toBe(listSizeBeforeDeletion);
})

test("deleting by value on empty list", () => {
    list.delete("one");
    expect(list.getSize()).toBe(0);
})

test("deleting by position on empty list", () => {
    list.deleteAt(0);
    expect(list.getSize()).toBe(0);
})

test("deleting by value on one element list", () => {
    const val = "one"
    list.insert(val);

    list.delete(val)
    expect(list.getHead()).toBeNull()
    expect(list.getTail()).toBeNull()
    expect(list.getSize()).toBe(0)
})

test("deleting by position on one element list", () => {
    const val = "one"
    list.insert(val);

    list.deleteAt(0)
    expect(list.getHead()).toBeNull()
    expect(list.getTail()).toBeNull()
    expect(list.getSize()).toBe(0)
})

test("deleting tail by value on list of size > 1", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.delete("six");

    const tail = list.getTail();
    expect(tail).not.toBeNull();

    const headValue = tail?.val;
    expect(headValue).toBe("five");
    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

test("deleting head by value on list of size > 1", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.delete("one");

    const head = list.getHead();
    expect(head).not.toBeNull();

    const headValue = head?.val;
    expect(headValue).toBe("two");
    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

test("deleting tail by position on list of size > 1", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(listSizeBeforeDeletion - 1);

    const tail = list.getTail();
    expect(tail).not.toBeNull();

    const headValue = tail?.val;
    expect(headValue).toBe("five");
    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

test("deleting head by position on list of size > 1", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(0);

    const head = list.getHead();
    expect(head).not.toBeNull();

    const headValue = head?.val;
    expect(headValue).toBe("two");
    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

test("deleting regular node by value", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.delete("three");

    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

test("deleting regular node by position", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(2);

    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

test("clear method empties the list", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.clear();

    expect(list.getHead()).toBeNull();
    expect(list.getTail()).toBeNull();
    expect(list.getSize()).toBe(0);
})
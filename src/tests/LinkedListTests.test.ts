import LinkedList from "../LinkedList"

const list = new LinkedList<string>();

afterEach(() => {
    list.clear();
})

//Insert empty list
test("insert into empty list", () => {
    const val = "testValue";
    list.insert(val);
    expect(list.getSize()).toBe(1)
    expect(list.getHead()?.val).toBe(val)
    expect(list.getTail()?.val).toBe(val)
})
//Insert list with one value
test("insert into one element list", () => {
    const val = "testValue";
    const val2 = "testValueTwo"
    list.insert(val);
    list.insert(val2);

    expect(list.getSize()).toBe(2)
    expect(list.getHead()?.val).toBe(val)
    expect(list.getTail()?.val).toBe(val2)
})

//Find element at beginning of list (head)
test("find element that exists at beginning of list", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "one";
    const result = list.find(toFind)

    expect(result).not.toBeNull()
})
//Find element at end of list (tail)
test("find element that exists at end of list", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "six";
    const result = list.find(toFind)

    expect(result).not.toBeNull()
})
//Find element that exists
test("find element that exists", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "four";
    const result = list.find(toFind)

    expect(result).not.toBeNull()
})
//Find element that does not exist
test("find element that does not exist", () => {
    const values = ["one", "two","three","four","five","six"]
    values.forEach((el) => list.insert(el))

    const toFind = "seven";
    const result = list.find(toFind)

    expect(result).toBeNull()
})

//Find on empty list
test("find element in empty list", () => {
    const toFind = "one";
    const result = list.find(toFind)

    expect(result).toBeNull()
})

//Deleting by position < 0
test("deleting by position < 0", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(-1);

    expect(list.getSize()).toBe(listSizeBeforeDeletion);
})
//Deleting by position >= size
test("deleting by postion greater than or equal to the size of the list", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(listSizeBeforeDeletion);
    list.deleteAt(listSizeBeforeDeletion + 1)

    expect(list.getSize()).toBe(listSizeBeforeDeletion);
})

//Deleting by value on empty list
test("deleting by value on empty list", () => {
    list.delete("one");
    expect(list.getSize()).toBe(0);
})
//Deleting by position on empty list
test("deleting by position on empty list", () => {
    list.deleteAt(0);
    expect(list.getSize()).toBe(0);
})

//Deleting by value on one element list
test("deleting by value on one element list", () => {
    const val = "one"
    list.insert(val);

    list.delete(val)
    expect(list.getHead()).toBeNull()
    expect(list.getTail()).toBeNull()
    expect(list.getSize()).toBe(0)
})
//Deleting by position on one element list
test("deleting by position on one element list", () => {
    const val = "one"
    list.insert(val);

    list.deleteAt(0)
    expect(list.getHead()).toBeNull()
    expect(list.getTail()).toBeNull()
    expect(list.getSize()).toBe(0)
})

//Deleting tail by value on list size > 1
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
//Deleting head by value on list size > 1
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

//Deleting tail by position on list size > 1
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
//Deleting head by position on list size > 1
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
//Deleting regular node by value
test("deleting regular node by value", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.delete("three");

    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})
//Deleting regular node by position
test("deleting regular node by position", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.deleteAt(2);

    expect(list.getSize()).toBe(listSizeBeforeDeletion - 1)
})

//Head is null on clear
test("clear method empties the list", () => {
    const values = ["one", "two","three","four","five","six"]
    const listSizeBeforeDeletion = values.length;
    values.forEach((el) => list.insert(el))

    list.clear();

    expect(list.getHead()).toBeNull();
    expect(list.getTail()).toBeNull();
    expect(list.getSize()).toBe(0);
})
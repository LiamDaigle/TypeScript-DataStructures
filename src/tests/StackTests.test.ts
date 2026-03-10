import Stack from "../Stack"

const stack = new Stack<string>();

beforeEach(() => {
    stack.push("one")
})

afterEach(() => {
    stack.clear();
})

test("push adds to top of stack", () => {
    const topValue = "two";
    stack.push(topValue)

    expect(stack.top()).toBe("two");
    expect(stack.size()).toBe(2)
})

test("pop an empty stack", () => {
    //Clear default values
    stack.clear();

    const result = stack.pop();

    expect(result).toBeUndefined();
    expect(stack.size()).toBe(0)
})

test("pop a regular value", () => {
    const topValue = "two"
    stack.push(topValue);
    const sizeBeforePop = stack.size();

    const result = stack.pop();
    expect(result).toBe(topValue)
    expect(stack.size()).toBe(sizeBeforePop - 1)
})

test("top an empty list", () => {
    stack.clear();
    const result = stack.top();

    expect(result).toBeUndefined();
    expect(stack.size()).toBe(0);
})

test("use isEmpty on empty stack", () => {
    stack.clear();
    
    const result = stack.isEmpty();
    expect(result).toBeTruthy();
})

test("use isEmpty on non-empty stack", () => {
    const result = stack.isEmpty();
    expect(result).toBeFalsy();
})

test("clear empties the entire stack", () => {
    stack.clear();
    expect(stack.top()).toBeUndefined();
    expect(stack.size()).toBe(0)
})
class Stack<T> {
    private _array: Array<T>;
    constructor(){
        this._array = [];
    }
    push(value:T): void {
        this._array.push(value);
    }
    pop(): T | undefined {
        return this._array.pop();
    }
    top(): T | undefined {
        return this._array[this._array.length - 1];
    }
    isEmpty(): boolean {
        return this._array.length === 0 ? true : false;
    }
    size(): number {
        return this._array.length;
    }
    clear(): void {
        this._array = [];
    }
}

export default Stack;
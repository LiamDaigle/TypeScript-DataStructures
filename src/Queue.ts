class Queue<T> {
    //Make it circular index position % array.length
    //If you dequeue then enqueue you might have to wrap around to a prior index
    //If the capacity (number of elements in the array that aren't empty) == size, double the size of the queue.
    private _array: Array<T | undefined>;
    private _front: number;
    private _rear: number;
    private _capacity: number;
    private DEFAULT_CAPACITY = 20;
    constructor(initialCapacity?: number){
        this._array = initialCapacity === undefined || initialCapacity <= 0 ? new Array<T>(this.DEFAULT_CAPACITY) : new Array<T>(initialCapacity);
        this._front = 0;
        this._rear = -1;
        this._capacity = 0;
    }

    enqueue(value:T):void {

        let nextIndex;
        //If we haven't enqueued anything yet
        if(this._rear === -1)
            nextIndex = 0;
        else
            nextIndex = this.incrementCircularIndex(this._rear)
        
        this._array[nextIndex] = value;
        //On a queue with one element, the element is the front and rear.
        this._rear = nextIndex;
        this._capacity += 1;

        //Capacity reached size of array, double its length
        if(this._capacity === this._array.length){
            let newArray = new Array<T | undefined>(this._array.length * 2);
            newArray = newArray.fill(undefined)

            let index = 0;
            while(this._array[this._front] !== undefined){
                newArray[index] = this._array[this._front];
                this._array[this._front] = undefined;
                this._front = this.incrementCircularIndex(this._front);
                index++;
            }

            this._front = 0;
            this._rear = this._array.length - 1;
            this._array = newArray;
        }
    }

    dequeue(): T | undefined {
        const dequeuedValue = this._array[this._front];
        this._array[this._front] = undefined;

        if(dequeuedValue !== undefined){
            this._front = this.incrementCircularIndex(this._front);
            this._capacity -= 1;
        }
        return dequeuedValue;
    }

    getFront(): T | undefined {
        return this._array[this._front];
    }

    getRear(): T | undefined {
        return this._array[this._rear];
    }

    isEmpty(): boolean {
        return this._capacity === 0 ? true : false;
    }

    size(): number {
        return this._capacity;
    }

    clear(): void {
        this._array = new Array<T>(this.DEFAULT_CAPACITY);
        this._front = 0;
        this._rear = -1;
        this._capacity = 0;
    }

    private incrementCircularIndex(index: number): number{
        return (index + 1) % this._array.length;
    }
}

export default Queue;
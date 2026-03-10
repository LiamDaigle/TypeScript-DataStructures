interface Node<T> {
    val: T,
    next: Node<T> | null
}

class LinkedList<T> {

    private _head: Node<T> | null;
    private _tail: Node<T> | null;
    private _size: number;
    constructor(){
        this._head = null;
        this._size = 0;
        this._tail = null;
    }

    getSize():number {
        return this._size
    }

    getHead():Node<T> | null {
        return this._head;
    }

    getTail():Node<T> | null {
        return this._tail;
    }

    insert(value:T): void {

        const node:Node<T> = {val:value, next:null}

        if(this._size === 0){
            this._head = node;
            this._tail = node;
            this._size += 1;
            return;
        }

        if(this._tail === null)
            return;

        this._tail.next = node;
        this._tail = node;
        this._size += 1;
    }

    print(): void {
        //Prints the linked list
        let ptr = this._head;

        let tabs = ""
        while(ptr !== null){
            console.log(tabs + "|->" + ptr.val)
            tabs += "\t"

            ptr = ptr.next;
        }
    }

    find(value: T): Node<T> | null {
        //Finds the first occurrence of the node with that value and returns a pointer to it. Returns null if it doesn't exist
        let ptr = this._head;

        while(ptr !== null){
            if(ptr.val === value)
                return ptr;
            ptr = ptr.next;
        }
        return null;
    }

    delete(value: T): void {
        //Delete first occurrence of node with that value
        let ptr = this._head;

        //If we are trying to remove head
        if(ptr?.val === value){
            this._head = ptr.next;
            ptr.next = null;
            this._size--;
            //If the size is now 0, we removed the last value so the tail must also be null
            if(this._size === 0)
                this._tail = null;

            return;
        }

        while(ptr !== null){
            if(ptr.next !== null && ptr.next.val === value)
                break;
            ptr = ptr.next;
        }

        if(ptr === null)
            return;

        const prevPtr = ptr;

        //Make ptr point to position to be deleted
        ptr = ptr.next;

        //Set the previous node's next field equal to our target's next field, then make our target point to null.
        if(ptr !== null){
            prevPtr.next = ptr.next;
            ptr.next = null;
        }

        //If our previous value now points to null, it is the new tail.
        if(prevPtr.next === null){
            this._tail = prevPtr;
        }
        this._size -= 1;
    }

    deleteAt(position: number): void {

        //Protect against incorrect positions
        if(position < 0 || position >= this._size)
            return;

        let ptr = this._head;
        let localPosition = 0;

        while(position !== 0 && localPosition < position - 1 && ptr !== null){
            ptr = ptr.next;
            localPosition++;
        }

        if(ptr === null)
            return;

        if(position === 0){
            this._head = ptr.next;
            ptr.next = null;
            this._size--;
            //If the size is now 0, we removed the last value so the tail must also be null
            if(this._size === 0)
                this._tail = null;
            return;
        }

        const prevPtr = ptr;

        //Make ptr point to position to be deleted
        ptr = ptr.next;

        //Set the previous node's next field equal to our target's next field, then make our target point to null.
        if(ptr === null){
            prevPtr.next = null;
        }
        else{
            prevPtr.next = ptr.next;
            ptr.next = null;
        }
        //If our previous value now points to null, it is the new tail.
        if(prevPtr.next === null){
            this._tail = prevPtr;
        }
        this._size -= 1;
    }
    clear(): void {
        //Clears entire linked list (i.e. delete all nodes)
        if(this._size === 0)
            return;

        let ptr = this._head;
        if(ptr === null)
            return;

        let nextPtr = ptr.next;

        while(ptr !== null){
            ptr.next = null;
            ptr = nextPtr;
            if(nextPtr !== null)
                nextPtr = nextPtr.next;
            this._size--;
        }

        this._head = null;
        this._tail = null;
        this._size = 0;
    }
}

export default LinkedList;
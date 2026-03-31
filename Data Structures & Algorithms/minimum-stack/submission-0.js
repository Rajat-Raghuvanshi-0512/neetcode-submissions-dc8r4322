class MinStack {
    constructor() {
        this.stack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if (!this.stack.length) {
            this.stack.push([val, val])
            return
        }
        let min = Math.min(val, this.stack[this.stack.length - 1][1])
        this.stack.push([val, min])
    }

    /**
     * @return {void}
     */
    pop() {
        if (!this.stack.length) return;
        this.stack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        if (!this.stack.length) return -1;
        return this.stack[this.stack.length - 1][0]
    }

    /**
     * @return {number}
     */
    getMin() {
        if (!this.stack.length) return -1;
        return this.stack[this.stack.length - 1][1]
    }
}

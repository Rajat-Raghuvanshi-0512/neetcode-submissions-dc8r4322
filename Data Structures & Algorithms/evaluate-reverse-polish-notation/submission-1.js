class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evaluate(first, second, op) {
        if (op == '+') {
            return first + second
        }
        else if (op == '-') {
            return first - second
        }
        else if (op == '*') {
            return first * second
        } else {
            return Math.trunc(first / second)
        }
    }
    evalRPN(tokens) {
        let operator = ['+', '-', '*', '/']
        let stack = []
        for (let i = 0; i < tokens.length; i++) {
            if (operator.includes(tokens[i])) {
                let secondNumber = stack.pop()
                let firstNumber = stack.pop()
                stack.push(Number(this.evaluate(firstNumber, secondNumber, tokens[i])))
            } else {
                stack.push(Number(tokens[i]))
            }
        }
        return stack.pop()
    }
}

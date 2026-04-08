function fibs(num) {
    let arr = [];
    for (let i = 0; i < num; i++) {
        if (i < 2) {
            arr.push(i);
        }
        else {
            let n = arr[arr.length - 1] + arr[arr.length - 2];
            arr.push(n);
        }
    }
    return arr;
}

function fibsRec(num) {
    let arr = []
    for (let i = 0; i < num; i++) {
        const n = fib(i)
        arr.push(n)
    }
    return arr;
}

function fib(n) {
    if (n < 2)
        return n
    else 
        return (fib(n-1) + fib(n-2))
}

export { fibs, fibsRec };
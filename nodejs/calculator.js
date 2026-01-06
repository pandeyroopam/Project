
// smaller library for performing mathematic operation

function add(a, b){
    return a+b;
}

function multiply(a, b){
    return a*b;
}

function divide(a, b){
    return a/b;
}

function subtract(a, b){
    return a-b;
}

function factorial(a){
    let ans = 1;
    while(a > 0){
       ans *= a;
       a--;
    }
    return ans;
}

module.exports = {
    add,
    multiply,
    divide,
    subtract,
    factorial
};
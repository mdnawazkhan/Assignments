document.getElementById('runBtn').addEventListener('click', function() {
    let output = "";

    output += "1. EVEN NUMBERS 1-100:\n";
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) output += i + " ";
    }

    function calculate(a, b, op) {
        switch (op) {
            case '+': return a + b;
            case '-': return a - b;
            case '*': return a * b;
            case '/': return b !== 0 ? a / b : "Error";
            default: return "Invalid";
        }
    }
    output += "\n\n2. CALCULATOR (10 * 5):\n" + calculate(10, 5, '*');

    function findTax(salary) {
        switch (true) {
            case (salary > 0 && salary <= 500000): return 0;
            case (salary <= 1000000): return salary * 0.10;
            case (salary <= 1500000): return salary * 0.20;
            case (salary > 1500000): return salary * 0.30;
            default: return "Invalid";
        }
    }
    output += "\n\n3. TAX FOR 1,200,000:\n" + findTax(1200000);

    function sumOfProductOfDigits(n1, n2) {
        let sum = 0;
        while (n1 > 0 || n2 > 0) {
            sum += (n1 % 10) * (n2 % 10);
            n1 = Math.floor(n1 / 10);
            n2 = Math.floor(n2 / 10);
        }
        return sum;
    }
    output += "\n\n4. SUM OF PRODUCTS (6, 34):\n" + sumOfProductOfDigits(6, 34);

    document.getElementById('displayArea').innerText = output;
});
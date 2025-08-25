    let currentNumberSystem = 'binary';
    
    function showForm() {
      const form = document.getElementById("formSection");
      const output = document.getElementById("output");
      output.style.display = "none";
      output.innerHTML = "";
      const selected = document.getElementById("functionSelect").value;

      let html = "";

      switch (selected) {
        case "basic":
          html = `
              <label><i class="fas fa-calculator"></i> Basic Arithmetic Operation</label>
              <div class="input-group">
                <label for="firstNum">First Number</label>
                <input type="number" id="firstNum" step="any" placeholder="e.g. 5.5">
              </div>
              <div class="input-group">
                <label for="operator">Operator</label>
                <select id="operator">
                  <option value="+">Addition (+)</option>
                  <option value="-">Subtraction (-)</option>
                  <option value="*">Multiplication (×)</option>
                  <option value="/">Division (÷)</option>
                  <option value="%">Modulus (%)</option>
                </select>
              </div>
              <div class="input-group">
                <label for="secondNum">Second Number</label>
                <input type="number" id="secondNum" step="any" placeholder="e.g. 3.2">
              </div>
              <button onclick="calcBasic()"><i class="fas fa-equals"></i> Calculate</button>
          `;
          break;
        case "binary":
          html = `
              <label><i class="fas fa-digital-tachograph"></i> Number System Calculator</label>
              <div class="number-system">
                <button class="number-system-btn active" onclick="setNumberSystem('binary')">
                  <i class="fas fa-1"></i><i class="fas fa-0"></i> Binary
                </button>
                <button class="number-system-btn" onclick="setNumberSystem('hexadecimal')">
                  <i class="fas fa-hashtag"></i> Hexadecimal
                </button>
                <button class="number-system-btn" onclick="setNumberSystem('decimal')">
                  <i class="fas fa-numbers"></i> Decimal
                </button>
              </div>
              <div class="input-group">
                <label for="binary1">First Number</label>
                <input type="text" id="binary1" placeholder="Enter binary (e.g., 1010)" maxlength="16">
              </div>
              <div class="input-group">
                <label for="binary2">Second Number</label>
                <input type="text" id="binary2" placeholder="Enter binary (e.g., 1101)" maxlength="16">
              </div>
              <div class="input-group">
                <label for="binaryOperation">Operation</label>
                <select id="binaryOperation">
                  <option value="add">Addition (+)</option>
                  <option value="subtract">Subtraction (-)</option>
                  <option value="multiply">Multiplication (×)</option>
                  <option value="divide">Division (÷)</option>
                  <option value="and">AND</option>
                  <option value="or">OR</option>
                  <option value="xor">XOR</option>
                </select>
              </div>
              <button onclick="calcBinary()"><i class="fas fa-calculator"></i> Calculate</button>
          `;
          break;
        case "factorial":
          html = `
              <label><i class="fas fa-exclamation-circle"></i> Factorial Calculator</label>
              <div class="input-group">
                <label for="factInput">Enter a number</label>
                <input type="number" id="factInput" placeholder="e.g. 5" min="0">
              </div>
              <button onclick="calcFactorial()"><i class="fas fa-calculator"></i> Calculate</button>
          `;
          break;
        case "cube":
          html = `
              <label><i class="fas fa-cube"></i> Cube Calculator</label>
              <div class="input-group">
                <label for="cube1">First Number</label>
                <input type="number" id="cube1" placeholder="Enter a number">
              </div>
              <div class="input-group">
                <label for="cube2">Second Number</label>
                <input type="number" id="cube2" placeholder="Enter another number">
              </div>
              <button onclick="calcCube()"><i class="fas fa-calculator"></i> Calculate</button>
          `;
          break;
        case "electricity":
          html = `
              <label><i class="fas fa-bolt"></i> Electricity Bill Calculator</label>
              <div class="input-group">
                <label for="units">Units Consumed</label>
                <input type="number" id="units" placeholder="Enter units consumed" min="0">
              </div>
              <button onclick="calcElectricity()"><i class="fas fa-calculator"></i> Calculate</button>
          `;
          break;
        case "prime":
          html = `
              <label><i class="fas fa-shield-alt"></i> Prime Number Checker</label>
              <div class="input-group">
                <label for="primeInput">Enter a number</label>
                <input type="number" id="primeInput" placeholder="Enter a number to check" min="2">
              </div>
              <button onclick="checkPrime()"><i class="fas fa-check"></i> Check</button>
          `;
          break;
        case "traffic":
          html = `
              <label><i class="fas fa-taxi"></i> Traffic Meter Calculator</label>
              <div class="input-group">
                <label for="distance">Distance Travelled (km)</label>
                <input type="number" id="distance" placeholder="Enter distance in km" min="0">
              </div>
              <button onclick="calcTraffic()"><i class="fas fa-calculator"></i> Calculate</button>
          `;
          break;
        case "love":
          html = `
              <label><i class="fas fa-heart"></i> Love Calculator</label>
              <div class="input-group">
                <label for="yourName">Your Name</label>
                <input type="text" id="yourName" placeholder="Enter your name">
              </div>
              <div class="input-group">
                <label for="partnerName">Partner's Name</label>
                <input type="text" id="partnerName" placeholder="Enter partner's name">
              </div>
              <button onclick="calcLove()"><i class="fas fa-heart"></i> Calculate Love</button>
          `;
          break;
        case "greater":
          html = `
              <label><i class="fas fa-sort-amount-up"></i> Find Greatest & Smallest Number</label>
              <div class="input-group">
                <label for="numA">Number A</label>
                <input type="number" id="numA" placeholder="Enter first number">
              </div>
              <div class="input-group">
                <label for="numB">Number B</label>
                <input type="number" id="numB" placeholder="Enter second number">
              </div>
              <div class="input-group">
                <label for="numC">Number C</label>
                <input type="number" id="numC" placeholder="Enter third number">
              </div>
              <button onclick="findGreaterAndSmallest()"><i class="fas fa-search"></i> Find</button>
          `;
          break;
        case "perfect":
          html = `
              <label><i class="fas fa-star"></i> Perfect Number Checker</label>
              <div class="input-group">
                <label for="perfectNum">Enter a number</label>
                <input type="number" id="perfectNum" placeholder="Enter a number to check" min="1">
              </div>
              <button onclick="checkPerfectNumber()"><i class="fas fa-check"></i> Check</button>
          `;
          break;
        default:
          html = "<p class='placeholder-text'>Select a function from the dropdown above to get started.</p>";
      }

      form.innerHTML = html;
      form.classList.add('fade-in');
      
      // Set up validation for binary inputs if needed
      if (selected === "binary") {
        setTimeout(() => {
          const binary1Input = document.getElementById("binary1");
          const binary2Input = document.getElementById("binary2");
          
          if (binary1Input && binary2Input) {
            binary1Input.addEventListener("input", validateInput);
            binary2Input.addEventListener("input", validateInput);
          }
        }, 100);
      }
    }
    
    function setNumberSystem(system) {
      currentNumberSystem = system;
      const buttons = document.querySelectorAll(".number-system-btn");
      buttons.forEach(btn => btn.classList.remove("active"));
      event.target.classList.add("active");
      
      const binary1Input = document.getElementById("binary1");
      const binary2Input = document.getElementById("binary2");
      
      if (system === "binary") {
        binary1Input.placeholder = "Enter binary (e.g., 1010)";
        binary2Input.placeholder = "Enter binary (e.g., 1101)";
      } else if (system === "hexadecimal") {
        binary1Input.placeholder = "Enter hexadecimal (e.g., A3F)";
        binary2Input.placeholder = "Enter hexadecimal (e.g., 1B6)";
      } else {
        binary1Input.placeholder = "Enter decimal (e.g., 123)";
        binary2Input.placeholder = "Enter decimal (e.g., 456)";
      }
      
      // Clear inputs
      binary1Input.value = "";
      binary2Input.value = "";
    }
    
    function validateInput() {
      const value = this.value;
      if (currentNumberSystem === "binary") {
        if (!/^[01]*$/.test(value)) {
          this.value = value.slice(0, -1);
        }
      } else if (currentNumberSystem === "hexadecimal") {
        if (!/^[0-9A-Fa-f]*$/.test(value)) {
          this.value = value.slice(0, -1);
        }
      } else {
        // For decimal, allow numbers only
        if (!/^[0-9]*$/.test(value)) {
          this.value = value.slice(0, -1);
        }
      }
    }
    
    function showOutput(message) {
      const output = document.getElementById("output");
      output.innerHTML = message;
      output.style.display = "block";
      output.classList.add('fade-in');
    }
    
    function calcBinary() {
      const num1 = document.getElementById("binary1").value;
      const num2 = document.getElementById("binary2").value;
      const operation = document.getElementById("binaryOperation").value;
      
      if (!num1 || !num2) {
        showOutput("Please enter both numbers");
        return;
      }
      
      // Validate inputs
      let valid = true;
      if (currentNumberSystem === "binary") {
        valid = /^[01]+$/.test(num1) && /^[01]+$/.test(num2);
      } else if (currentNumberSystem === "hexadecimal") {
        valid = /^[0-9A-Fa-f]+$/.test(num1) && /^[0-9A-Fa-f]+$/.test(num2);
      } else {
        valid = /^[0-9]+$/.test(num1) && /^[0-9]+$/.test(num2);
      }
      
      if (!valid) {
        showOutput(`Invalid ${currentNumberSystem} input`);
        return;
      }
      
      // Convert to decimal
      let radix;
      if (currentNumberSystem === "binary") {
        radix = 2;
      } else if (currentNumberSystem === "hexadecimal") {
        radix = 16;
      } else {
        radix = 10;
      }
      
      const decimal1 = parseInt(num1, radix);
      const decimal2 = parseInt(num2, radix);
      
      let result;
      let operationText;
      
      switch(operation) {
        case 'add':
          result = decimal1 + decimal2;
          operationText = `Addition: ${num1} + ${num2}`;
          break;
        case 'subtract':
          result = decimal1 - decimal2;
          operationText = `Subtraction: ${num1} - ${num2}`;
          break;
        case 'multiply':
          result = decimal1 * decimal2;
          operationText = `Multiplication: ${num1} × ${num2}`;
          break;
        case 'divide':
          if (decimal2 === 0) {
            showOutput("Cannot divide by zero");
            return;
          }
          result = decimal1 / decimal2;
          operationText = `Division: ${num1} ÷ ${num2}`;
          break;
        case 'and':
          result = decimal1 & decimal2;
          operationText = `Bitwise AND: ${num1} & ${num2}`;
          break;
        case 'or':
          result = decimal1 | decimal2;
          operationText = `Bitwise OR: ${num1} | ${num2}`;
          break;
        case 'xor':
          result = decimal1 ^ decimal2;
          operationText = `Bitwise XOR: ${num1} ^ ${num2}`;
          break;
      }
      
      // Format result
      let binaryResult, hexResult, decimalResult;
      
      if (Number.isInteger(result)) {
        binaryResult = (result >>> 0).toString(2);
        hexResult = (result >>> 0).toString(16).toUpperCase();
        decimalResult = result.toString();
      } else {
        // For floating point results
        binaryResult = "N/A for floating point";
        hexResult = "N/A for floating point";
        decimalResult = result.toString();
      }
      
      showOutput(`
        <div style="margin-bottom: 15px;"><i class="fas fa-project-diagram"></i> ${operationText}</div>
        <div><i class="fas fa-hashtag"></i> Decimal: <span class="result-badge">${decimalResult}</span></div>
        <div><i class="fas fa-1"></i><i class="fas fa-0"></i> Binary: <span class="result-badge">${binaryResult}</span></div>
        <div><i class="fas fa-hashtag"></i> Hexadecimal: <span class="result-badge">${hexResult}</span></div>
      `);
    }

    function calcBasic() {
      const a = parseFloat(document.getElementById("firstNum").value);
      const o = document.getElementById("operator").value;
      const b = parseFloat(document.getElementById("secondNum").value);
      
      if (isNaN(a) || isNaN(b) || !o) {
        showOutput("Please enter valid numbers and operator");
        return;
      }
      
      let result;
      let operationText;
      
      switch(o) {
        case '+':
          result = a + b;
          operationText = `Sum of ${a} & ${b} is <span class="result-badge">${result}</span>`;
          break;
        case '-':
          result = a - b;
          operationText = `Difference between ${a} & ${b} is <span class="result-badge">${result}</span>`;
          break;
        case '*':
          result = a * b;
          operationText = `Product of ${a} & ${b} is <span class="result-badge">${result}</span>`;
          break;
        case '/':
          if (b === 0) {
            showOutput("Cannot divide by zero");
            return;
          }
          result = a / b;
          operationText = `Quotient of ${a} / ${b} is <span class="result-badge">${result}</span>`;
          break;
        case '%':
          result = a % b;
          operationText = `Remainder of ${a} % ${b} is <span class="result-badge">${result}</span>`;
          break;
        default:
          showOutput("Invalid operator. Please use +, -, *, /, or %");
          return;
      }
      
      showOutput(operationText);
    }

    function calcFactorial() {
      const n = parseInt(document.getElementById("factInput").value);
      if (n < 0) {
        showOutput("Please enter a non-negative number");
        return;
      }
      let sum = 1;
      for (let i = 1; i <= n; i++) {
        sum *= i;
      }
      showOutput(`Factorial of ${n} is <span class="result-badge">${sum.toLocaleString()}</span>`);
    }

    function calcCube() {
      const a = parseInt(document.getElementById("cube1").value);
      const b = parseInt(document.getElementById("cube2").value);
      const c = a ** 3;
      const d = b ** 3;
      const bigger = a > b ? a : b;
      showOutput(`
        Cube of ${a} is <span class="result-badge">${c}</span><br>
        Cube of ${b} is <span class="result-badge">${d}</span><br>
        ${bigger} is the bigger number.
      `);
    }

    function calcElectricity() {
      const n = parseInt(document.getElementById("units").value);
      let bill = 0;
      if (n <= 200) bill = n * 3.8;
      else if (n <= 300) bill = n * 4.4;
      else if (n <= 400) bill = n * 5.1;
      else bill = n * 5.8;

      showOutput(`Your electricity bill is <span class="result-badge">₹${bill.toFixed(2)}</span>`);
    }

    function checkPrime() {
      const n = parseInt(document.getElementById("primeInput").value);
      if (n < 2) {
        showOutput("Not a Prime number");
        return;
      }
      let count = 0;
      for (let i = 1; i <= n; i++) {
        if (n % i === 0) count++;
      }
      const isPrime = count === 2;
      showOutput(isPrime ? 
        `${n} is a <span class="result-badge">Prime</span> number` : 
        `${n} is <span class="result-badge">Not Prime</span>`);
    }

    function calcTraffic() {
      const n = parseInt(document.getElementById("distance").value);
      let bill = 100;
      if (n <= 5) bill = 100;
      else if (n <= 15) bill += (n - 5) * 10;
      else if (n <= 25) bill += (10 * 10) + (n - 15) * 8;
      else bill += (10 * 10) + (10 * 8) + (n - 25) * 5;

      showOutput(`Taxi bill for ${n} km is <span class="result-badge">₹${bill}</span>`);
    }

    function calcLove() {
      const yourName = document.getElementById("yourName").value.trim();
      const partnerName = document.getElementById("partnerName").value.trim();
      if (yourName === "" || partnerName === "") {
        showOutput("Please enter both names.");
        return;
      }
      const rate = (Math.random() * 100).toFixed(2);
      showOutput(`
        <div style="text-align: center;">
          <i class="fas fa-heart" style="color: #ff6b6b; font-size: 2rem;"></i>
          <h3>${yourName} ❤️ ${partnerName}</h3>
          <div style="font-size: 2.5rem; font-weight: bold; margin: 15px 0;">${rate}%</div>
          <div>Compatibility Match!</div>
        </div>
      `);
    }

    function findGreaterAndSmallest() {
      const a = parseInt(document.getElementById("numA").value);
      const b = parseInt(document.getElementById("numB").value);
      const c = parseInt(document.getElementById("numC").value);
      let greatest, smallest;

      if (a > b && a > c) greatest = a;
      else if (b > c) greatest = b;
      else greatest = c;

      if (a < b && a < c) smallest = a;
      else if (b < c) smallest = b;
      else smallest = c;

      showOutput(`
        Greatest number is <span class="result-badge">${greatest}</span><br>
        Smallest number is <span class="result-badge">${smallest}</span>
      `);
    }

    function checkPerfectNumber() {
      const n = parseInt(document.getElementById("perfectNum").value);
      let sum = 0;
      for (let i = 1; i < n; i++) {
        if (n % i === 0) sum += i;
      }
      const isPerfect = sum === n;
      showOutput(isPerfect ? 
        `<span class="result-badge">Yes</span>, ${n} is a Perfect Number!` : 
        `<span class="result-badge">No</span>, ${n} is not a Perfect Number`);
    }

    // Initialize the page
    document.addEventListener('DOMContentLoaded', function() {
      const formSection = document.getElementById("formSection");
      formSection.innerHTML = "<p class='placeholder-text'>Select a function from the dropdown above to get started.</p>";
    });

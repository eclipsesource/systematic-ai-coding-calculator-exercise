// Calculator logic and UI wiring.
// Basic arithmetic is computed client-side. Square uses the backend API.

const Operations = {
  '+': AddOperation,
  '-': SubtractOperation,
  '*': MultiplyOperation,
  '/': DivideOperation,
};

const Calculator = {
  displayEl: document.getElementById('display'),
  currentValue: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,

  init() {
    document.querySelector('.buttons').addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;

      const action = btn.dataset.action;
      const value = btn.dataset.value;

      switch (action) {
        case 'digit':    this.inputDigit(value); break;
        case 'decimal':  this.inputDecimal(); break;
        case 'operator': this.handleOperator(value); break;
        case 'equals':   this.handleEquals(); break;
        case 'square':   this.handleSquare(); break;
        case 'clear':    this.clear(); break;
      }
    });
  },

  updateDisplay() {
    this.displayEl.textContent = this.currentValue;
  },

  inputDigit(digit) {
    if (this.waitingForOperand) {
      this.currentValue = digit;
      this.waitingForOperand = false;
    } else {
      this.currentValue = this.currentValue === '0' ? digit : this.currentValue + digit;
    }
    this.updateDisplay();
  },

  inputDecimal() {
    if (this.waitingForOperand) {
      this.currentValue = '0.';
      this.waitingForOperand = false;
      this.updateDisplay();
      return;
    }
    if (!this.currentValue.includes('.')) {
      this.currentValue += '.';
      this.updateDisplay();
    }
  },

  handleOperator(nextOperator) {
    const current = parseFloat(this.currentValue);

    // If there's a pending operation, compute it first
    if (this.operator && !this.waitingForOperand) {
      const result = Operations[this.operator].compute(this.previousValue, current);
      this.currentValue = this.formatResult(result);
      this.updateDisplay();
      this.previousValue = result;
    } else {
      this.previousValue = current;
    }

    this.operator = nextOperator;
    this.waitingForOperand = true;
  },

  handleEquals() {
    if (this.operator === null) return;

    const current = parseFloat(this.currentValue);
    const result = Operations[this.operator].compute(this.previousValue, current);

    this.currentValue = this.formatResult(result);
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = true;
    this.updateDisplay();
  },

  async handleSquare() {
    const number = parseFloat(this.currentValue);
    try {
      const result = await SquareOperation.compute(number);
      this.currentValue = this.formatResult(result);
      this.waitingForOperand = true;
      this.updateDisplay();
    } catch (err) {
      this.currentValue = 'Error';
      this.updateDisplay();
    }
  },

  formatResult(value) {
    if (!isFinite(value)) return 'Error';
    const rounded = parseFloat(value.toPrecision(12));
    return String(rounded);
  },

  clear() {
    this.currentValue = '0';
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.updateDisplay();
  },
};

Calculator.init();

class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement
        this.currentOperandTextElement = currentOperandTextElement
        this.clear()
    }

    clear() {
        this.currentOperand = ''
        this.previousOperand = ''
        this.operation = undefined
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1)
    }

    appendNumber(number) {
        if (number === ',' && this.currentOperand.includes(',')) return
        this.currentOperand = this.currentOperand.toString() + number.toString()
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return
        if (this.previousOperand !== '') {
            this.compute()
        }
        this.operation = operation
        this.previousOperand = this.currentOperand
        this.currentOperand = ''
    }

    compute() {
        let computation
        const prev = parseFloat(this.previousOperand.replace(',', '.'))
        const current = parseFloat(this.currentOperand.replace(',', '.'))
        if (isNaN(prev) || isNaN(current)) return
        switch (this.operation) {
            case 'add':
                computation = prev + current
                break
            case 'subtract':
                computation = prev - current
                break
            case 'multiply':
                computation = prev * current
                break
            case 'divide':
                computation = prev / current
                break
            default:
                return
        }
        this.currentOperand = computation.toString().replace('.', ',')
        this.operation = undefined
        this.previousOperand = ''
    }

    toggleSign() {
        if (this.currentOperand === '') return
        this.currentOperand = (parseFloat(this.currentOperand.replace(',', '.')) * -1).toString().replace('.', ',')
    }

    percentage() {
        if (this.currentOperand === '') return
        this.currentOperand = (parseFloat(this.currentOperand.replace(',', '.')) / 100).toString().replace('.', ',')
    }

    getDisplayNumber(number) {
        return number
    }

    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand)
        if (this.operation != null) {
            const symbols = {
                add: '+',
                subtract: '-',
                multiply: '×',
                divide: '÷'
            }
            this.previousOperandTextElement.innerText = `${this.getDisplayNumber(this.previousOperand)} ${symbols[this.operation] || this.operation}`
        } else {
            this.previousOperandTextElement.innerText = ''
        }
    }
}

const numberButtons = document.querySelectorAll('[data-number]')
const operationButtons = document.querySelectorAll('[data-operation]')
const equalsButton = document.querySelector('[data-action="equals"]')
const deleteButton = document.querySelector('.backspace')
const allClearButton = document.querySelector('[data-action="clear"]')
const toggleSignButton = document.querySelector('[data-action="toggle-sign"]')
const percentButton = document.querySelector('[data-action="percent"]')
const previousOperandTextElement = document.querySelector('.previous-operand')
const currentOperandTextElement = document.querySelector('.current-operand')

if (!previousOperandTextElement || !currentOperandTextElement) {
    console.error('Hata: Ekran öğeleri bulunamadı. `previous-operand` veya `current-operand` eksik olabilir.')
}
if (numberButtons.length === 0) console.warn('Uyarı: Hiç sayı butonu bulunamadı (`data-number`).')
if (operationButtons.length === 0) console.warn('Uyarı: Hiç işlem butonu bulunamadı (`data-operation`).')

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement)

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText)
        calculator.updateDisplay()
    })
})

operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operation = button.dataset.operation || button.innerText
        calculator.chooseOperation(operation)
        calculator.updateDisplay()
    })
})

if (equalsButton) {
    equalsButton.addEventListener('click', () => {
        calculator.compute()
        calculator.updateDisplay()
    })
} else {
    console.warn('equalsButton bulunamadı (`data-action="equals"`).')
}

if (allClearButton) {
    allClearButton.addEventListener('click', () => {
        calculator.clear()
        calculator.updateDisplay()
    })
} else {
    console.warn('allClearButton bulunamadı (`data-action="clear"`).')
}

if (deleteButton) {
    deleteButton.addEventListener('click', () => {
        calculator.delete()
        calculator.updateDisplay()
    })
} else {
    console.warn('deleteButton bulunamadı (`.backspace`).')
}

if (toggleSignButton) {
    toggleSignButton.addEventListener('click', () => {
        calculator.toggleSign()
        calculator.updateDisplay()
    })
} else {
    console.warn('toggleSignButton bulunamadı (`data-action="toggle-sign"`).')
}

if (percentButton) {
    percentButton.addEventListener('click', () => {
        calculator.percentage()
        calculator.updateDisplay()
    })
} else {
    console.warn('percentButton bulunamadı (`data-action="percent"`).')
}

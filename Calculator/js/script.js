let display = document.getElementById('display')
let currentVal = ''

function appendInput(value) {
    currentVal += value
    display.value = currentVal
}
function calc() {
    let result = eval(currentVal)
    console.log(result)
     display.value = result 
}

function clearDisplay(){
      display.value = '0'
      currentVal = ''
}

function checkPrime(){
  
  let number = Number(document.getElementById("number").value)
  
  let display = document.getElementById("answer")
  
  let isPrime = false 
  let rangeDecider = Math.floor(Math.sqrt(number))
  let dividers = []
  
  for (var i = 2; i < rangeDecider + 1; i++) {
    dividers.push(i)
  }
  
  
  let results = []
  for (var i = 0; i < dividers.length; i++) {
    results.push(number % dividers[i])
  }
  
   if (number <= 1) {
      display.textContent = `${number} is not a valid number to be a Prime number`
  } else if (results.includes(0) === false) {
     display.textContent = `${number} is a prime number`
  } else {
      display.textContent = `${number} is not a prime number`
  }
}


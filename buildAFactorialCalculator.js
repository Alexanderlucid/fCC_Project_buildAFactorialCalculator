let num = 5;

// FACTORIAL CALCULATOR FUNCTION USING A FOR LOOP
function factorialCalculatorUsingForLoop(num){
  let result = 1;
  for(let i = num; i>=1; i--){
    result *= i
  }
  return result
}

function factorialCalculatorUsingWhileLoop(num){
  let result = 1;
  while(num >= 1){
    result *= num;
    num--;
  }
  return result
}

function factorialCalculatorUsingDoWhileLoop(num){
  let result = 1;
  do{
    result *= num;
    num--;
  }
  while(num >= 1);
  return result
}

let factorial = factorialCalculatorUsingForLoop(num);
// factorial = factorialCalculatorUsingWhileLoop(num);
// factorial = factorialCalculatorUsingDoWhileLoop(num);
let resultMsg = `Factorial of ${num} is ${factorial}`
console.log(resultMsg);
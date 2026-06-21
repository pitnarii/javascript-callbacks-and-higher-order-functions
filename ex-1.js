// Exercise #1: For Each Function
//add employee salaries to 5000
//loop + callback function (addSalary5000)
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  // Start coding here
  let newSalaries = []
  for (let salary of employeeSalaries) {
    newSalaries.push(salary + 5000)
  }
    return newSalaries;

}

function forEach(array, operation) {
  // Start coding here
  return operation(array)
}

// Using `forEach` function here
let salary = forEach(employeeSalaries, addSalary5000)
console.log(salary);



/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
addSalaries5000
2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
forEach
====================================
*/

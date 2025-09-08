// function name(name){
// this.name=name;
// }

// console.log(name("Aaditya"));



//Input in javascript

var arr=["Athrava","Malik","Aaditya","Sraswat"]

var employees = [
  { name: "Atharva Malik", rollNo: 2300290120069 },
  { name: "Aaditya Sharma", rollNo: 2300290120070 }
];

employees.forEach(i=>{
  console.log(i);
})


employees.forEach(i=>{
  console.log(i.name);
})

let arr = prompt("Enter numbers separated by commas").split(",").map(Number);
console.log(arr);


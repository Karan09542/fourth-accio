/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map(item => {
    if(item.profession === "developer") console.log(`id: ${item.id}, Name: ${item.name}, Age: ${item.age}, Profession: ${item.profession}`)
  })
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach(item => {
    if(item.profession === "developer") console.log(`id: ${item.id}, Name: ${item.name}, Age: ${item.age}, Profession: ${item.profession}`)
  })
}

function addData() {
  //Write your code here, just console.log
  const newData = {id:4, name:"susan", age:"20", profession:"intern"} 
  arr.push(newData)
  arr.forEach(item => {
    console.log(`id: ${item.id}, Name: ${item.name}, Age: ${item.age}, Profession: ${item.profession}`)
  })

}

function removeAdmin() {
  //Write your code here, just console.log
  arr = arr.filter(item => item.profession !== "admin")
  arr.forEach(item => {
    console.log(`id: ${item.id}, Name: ${item.name}, Age: ${item.age}, Profession: ${item.profession}`)
  })
}

function concatenateArray() {
  //Write your code here, just console.log
  const arr2 = [
    { id: 7, name: "shiv", age: Infinity, profession: "Sitaram"},
    { id: 8, name: "krishan", age: Infinity, profession: "Radhe Radhe"},
    { id: 11, name: "Ram", age: Infinity, profession: "Radhe Radhe Bholenath"},
  ]

  arr = arr.concat(arr2)
  arr.forEach(item => {
    console.log(`id: ${item.id}, Name: ${item.name}, Age: ${item.age}, Profession: ${item.profession}`)
  })
}

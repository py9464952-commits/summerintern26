
  let student={
name:"palak",
age:21,
course:"Btech CSE",
city:"Lucknow",

}
console.log(student);

// question 2

//update
student.city="ludhiyana"
student.age=22

console.log(student);
//question 3
//add
student.email="palakydv23"
student.mobile=9752345432
console.log(student);
// question 4
// delete
delete student.mobile;
console.log(student);
//question 5
let employee ={
    id:202634,
    name:"archita",
    department:"account",
    salary:40000,

}
console.log(employee);
// question 6
let product={
    productname:"notebook",
    price:100,
    category:"stationary",
    stock:500,
}
console.log(product);
product.stock=1000
console.log(product);
// question 8
for(let key in product){
    console.log(key+"-"+product[key]);
}
// //question…
// //[8:49 am, 23/06/2026]
//  palak: let company={
//     companyname:"Tata",
//     founder:"Jamsetji Nusserwanji Tata",
//     establishedYear:1660,
//     elmployees:25000,
// }
// console.log(company);
// company.location="goa"
// company.employees=27000
// delete company.founder;
// console.log(company);


// creating an object

// let Employee={
//     name:"palak",
//     salary:50000,
//     profile:"palak34",
//     add:"gola",
//     joioningdate:"10.11.25"

// }
// //accesing the object
// //console.log(Employee);
// console.log("joiningdate:",Employee.joiningDate)

// let croma={
//     name:"AC",
//     cost:54000,
//     warranty:"2year"
// }
// console.log(croma);

// //2.CRUD operation
// let leader={
//     name:"sonali"}

// //add
// leader.age=30
// console.log(leader);

// //Update
// emplooyee.name="palak"
// emplooyee.profile="palak34"
// console.log(employee)

// //3.checking the properties
// console.log("add"in emplooyee);//false
// console.log("name"in emplooyee);//true

//

let leader ={
    name:"Akhilesh yadav",
    age:50,
    profile:"samaajwadi party leader",
    work:"good work for only yadav",
}
//iterating
for(let key in leader){
    console.log(key+"_"+leader[key]);
}
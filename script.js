// // VARIABLES
// // let
// let age = 20;
// age = 23;
// console.log(age);

// //const
// const town = "garissa";
// console.log(town);

// const name = "Amina";
// console.log(name);

// const month = "june";
// console.log(month);

// //DATA TYPE
// //number
// const price = 200;
// console.log(price);


// //string

// const days = "50";
// console.log(days);

// //boolean
// const isLoggedIn ="false";
// console.log(isLoggedIn);

// //undefined
// let score;
// console.log(score);

// //null
// const user ="null";
// console.log(user);

// //OPERATORS
// //ARITHMETIC OPERATORS
// const a = 30;
// const b = 5;
// //addition
// console.log(a+b);

// //multiplication
// console.log(a*b);

// //subtracion
// console.log(a-b);

// //division
// console.log(a/b);

// //reminders/ mudulus
// console.log(a%b);

// //COMPERISION OPERATORS
// //Equal- TO
// console.log(a==b);

// //Srict Equal= TO
// console.log(a===b);

// //Not Equal- TO
// console.log(a!==b);

// //Greater Than
// console.log(a>b);

// //Less Than
// console.log(a<b);


// //LOGICAL OPWERATIONS
// //AND (&&)
//  const year= 25;
//  const hasID = true;
//  year >= 18 && hasID;
//  console.log(year >= 18 && hasID);


//  //OR (//)
//  const day = true;
//  const  night= false;
//  console.log(day || night);

//  //NOT (!)
//  let isLogIn= false;
//  console.log(!isLogIn);


// let username =" admin" ;
// let password =" 1234";
// if (username==="admin" && password==="1234") {
//     console.log("logIn successfully");
// }
// else{
//     console.log("access denied");

// }


// //CONDITIONS (if , else if , else)
//     //if
//     let miaka = 24
//     if (miaka>=18){
//         console.log("adult");
//     }

//     //if... else
    
//         if(miaka>=18){
//             console.log("adult");
//         }
//         else{
//             console.log("young");
//         }

//         //if...elese if...else
//             let grade = 60
//         if (grade>=90){
//             console.log("gradeA");
//         }
//         else if(grade>=80){
//             console.log("grade B");
//         }
//         else{
//             console.log("grade C");
//         }


        //AGE CHEKER 
      
let age = Number(prompt("Enter your age:"));

if (age >= 0 && age <= 12) {
    console.log("You are a child");
}
else if (age >= 13 && age <= 20) {
    console.log("You are a teenager");
}
else if (age >= 21 && age <= 59) {
    console.log("You are an adult");
}
else if (age >= 60 && age <= 70) {
    console.log("You are a senior");
} else {
    console.log('invalid age')
}

    

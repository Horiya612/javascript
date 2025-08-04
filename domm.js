// let a = document.getElementsByClassName("h3")
// console.log(a[1].innerText)
// console.log(a[0].innerText)
// console.log(a[0].innerText)
// b.addEventListener("click",function(){
// let heading =document.createElement("h3")
// heading.innerText ="horiya again"
// console.log(heading)
// document.body.append(heading)
// })


// call back
// function greet(name, callback) {
//   console.log(`Hello, ${name}!`);
//   callback(); // Execute the callback function
// }

// function sayGoodbye() {
//   console.log("Goodbye!");
// };
// greet("Alice", sayGoodbye); // Passing sayGoodbye as a callback

// //call back

function getdata(callback){
  setTimeout(function(){
    console.log(2)
    if(callback){
      callback()
    }
  },2000)
}
console.log(1)
getdata(Function(){
  console.log(3)

})
//  get(function(){
//   console.log(3)
//   if(call){
//       call()
//     }
//   },1000)
  


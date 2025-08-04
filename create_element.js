let b = document.getElementById("btn")
b.addEventListener("click",function(){
    let heading = document.createElement("h1")
    heading.innerText = "Horiya"
    console.log(heading)
    document.body.append(heading)
})
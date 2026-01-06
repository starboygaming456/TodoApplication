// let form = document.getElementsByTagName("form");
let list = document.getElementById("list")
function Add(event){
    console.log(event)
    event.preventDefault();
    let inputValue = document.getElementById("input").value;
    let li = document.createElement("li");
    li.textContent = inputValue;
    list.append(li);
}
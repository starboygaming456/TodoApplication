let list = document.getElementById("list")
function Add(event){
    event.preventDefault();
    let inputValue = document.getElementById("input").value;
    let li = document.createElement("li");
    li.textContent = inputValue;
    let btn = document.createElement("button");
    btn.onclick = ()=>li.remove()
    btn.textContent = "Remove";
    list.append(li);
    li.append(btn);
}
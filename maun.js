function addItem(){
    const input = document.querySelector("itemInput");
    const value = input.value.trim();
    if(value === "") return;
    const li = document.createElement("li");
    li.textContent = value;
    document.querySelector("li").appendChild(li);
   const dletbtn = document.createElement("button")
   dletbtn.textContent = "Delete"
    dletbtn.onclick = () => li.remove()
    input.value = "";
}



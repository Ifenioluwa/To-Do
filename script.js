const inputButton =document.getElementById('input-btn');
const listItem =document.getElementById('list-item');
function addTask() {
    if (inputButton.value==="") {
        alert("input Something !");
        
    } else {
        let li =document.createElement("li");
        li.innerHTML=inputButton.value;
        listItem.append(li);
        let span = document.createElement('span');
        span.innerHTML = "Delete";
        li.append(span);
        // deleteButton.textContent="DELETE";
        // deleteButton.add.classList("delete-button");
        // deleteButton.append(span);
 
    }
    inputButton.value = '';
    
}
   listItem.addEventListener("click",function(button) {
    if (button.target.tagName ==="SPAN") {
        button.target.parentElement.remove();
        
    }
 }
      );
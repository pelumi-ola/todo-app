//Weldone esther this is what we call self effort

const textInput = document.getElementById("textInput");
const addButton = document.getElementById("addButton");
const itemList = document.getElementById("itemList");
const errorText = document.getElementById("errorText");
const counter = document.getElementById("counter");

//adding eventListener to a button
addButton.addEventListener("click", (e) => {
  //getting the value of a text input
  const addText = textInput.value.trim();

  //showing error when text input is empty
  if (addText === "") {
    errorText.textContent = "Your list is empty";
    errorText.style.color = "red";
  } else {
    //clearing the error text if not empty
    errorText.textContent = "";

    //creating a li in the ul
    //creating span for the text
    //creating actions button
    const newList = document.createElement("li");
    const text = document.createElement("span");
    const doneBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    //textContent add text to the element while style add style to the element
    text.textContent = addText;
    text.style.color = "white";
    doneBtn.textContent = "Done";
    doneBtn.style.background = "gray";
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "gray";

    //styling the parent list li where text and buttons are
    newList.style.display = "flex";
    newList.style.alignItems = "center";
    newList.style.gap = "20px";
    newList.style.marginTop = "20px";

    //appending child to the li
    newList.appendChild(text);
    newList.appendChild(doneBtn);
    newList.appendChild(deleteBtn);

    //total counter
    function updateCount() {
      const task = itemList.querySelectorAll("li");
      counter.textContent = task.length;
    }
    //appending li to the parent element ul
    itemList.appendChild(newList);
    updateCount();
    //clearing input text
    textInput.value = "";

    //done and delete button actions
    // the disable true helps to disable button so its only one actions that work per time
    doneBtn.onclick = () => {
      doneBtn.style.background = "green";

      doneBtn.disabled = true;
      deleteBtn.disabled = true;
    };

    deleteBtn.onclick = () => {
      deleteBtn.style.background = "red";
      text.style.textDecoration = "line-through";

      deleteBtn.disabled = true;
      doneBtn.disabled = true;
    };
  }
});

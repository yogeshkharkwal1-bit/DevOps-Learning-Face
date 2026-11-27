// Note: `let` without `const` creates a global variable — bad practice but kept here for learning
let task_btn = document.querySelector("button");
let delete_btn = document.querySelector(".delete");
let input = document.querySelector("input");
let ul = document.querySelector("ul");

// Note: Click handler creates a new <li> with input text + delete button, appends to the list
task_btn.addEventListener("click", function () {
    let li = document.createElement("li");
    li.textContent = input.value;
    ul.appendChild(li);
    let delt = document.createElement("button");
    delt.textContent = "delete item";
    li.appendChild(delt);
    input.value = "";
});

// Note: Event delegation — single listener on <ul> catches clicks on dynamically added delete buttons
ul.addEventListener("click", function (event) {
    let li = document.createElement("li");
    li.textContent = input.value;
    ul.appendChild(li);
    let delt = document.createElement("button");
    delt.textContent = "delete item";
    li.appendChild(delt);
    input.value = "";
});

ul.addEventListener("click", function (event) {
    // Note: `event.target.nodeName === "BUTTON"` checks if a <button> (not the <li>) was clicked
    if(event.target.nodeName === "BUTTON"){
        // Note: event.target is the delete button; its parent is the <li> to remove from the list
        let item = event.target.parentElement;
        ul.removeChild(item);
        console.log("deleted");
    }
    });
const div = document.getElementById("MyDiv");

const heading = document.createElement("h1");
heading.className = "highlight";
heading.style.backgroundColor = "pink";
heading.textContent = "Welcome to my DOM homework";
div.appendChild(heading);

const paragraph = document.createElement("p");
paragraph.textContent = "this is my first dom homwork assignment";
div.appendChild(paragraph);

const list = document.createElement("ul");

const item1 = document.createElement("il");
item1.textContent = "item 1 ";
list.appendChild(item1);

const item2 = document.createElement("il");
item2.textContent = "item 2 ";
list.appendChild(item2);

const item3 = document.createElement("il");
item3.textContent = "item 3 ";
list.appendChild(item3);
div.appendChild(list);

let count = 1;
const button = document.createElement("button");
button.textContent = "add new list item";
button.addEventListener("click", function() {
    const newItem = document.createElement("il");
    newItem.textContent = "new list item " + count;
    list.appendChild(newItem);
    count++;
})
div.appendChild(button);


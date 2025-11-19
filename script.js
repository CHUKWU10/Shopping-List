const app = document.getElementById("app") || document.body;

const body = document.body;

const container = document.createElement("div");
app.appendChild(container);


body.style.fontFamily = "'Poppins', sans-serif";
body.style.textAlign = "center";
body.style.marginTop = "40px";
body.style.transition = "all 0.5s ease";
body.style.backgroundColor = "#ebf1f8";
body.style.color = "#333";


container.style.width = '400px';
container.style.display = 'flex';
container.style.flexDirection = 'column';
container.style.alignItems = 'center';
container.style.justifyContent = 'center';
container.style.margin = '60px auto';
container.style.padding = '20px';
container.style.borderRadius = '12px';
container.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
container.style.fontFamily = 'Arial, sans-serif';
container.style.backgroundColor = '#fefefe';



const title = document.createElement("h2");
container.appendChild(title);

title.textContent = "Shopping List";
title.style.textAlign = "center";
title.style.marginBottom = "30px";


const input = document.createElement("input");
container.appendChild(input);
input.type = "text";
input.placeholder = "Enter an item";
input.style.width = "80%"; 
input.style.padding = "8px";
input.style.fontSize = "16px";
input.style.border = "1px solid #ccc";
input.style.borderRadius = "6px";
input.style.outline = "none";
input.style.marginBottom = "1.5rem";

const style = document.createElement("style");
style.textContent = `
  input::placeholder {
    opacity: 0.6;
    color: green;
  }
`;
document.head.appendChild(style);


const cont = document.createElement("div");
container.appendChild(cont);

cont.style.display = "flex";
cont.style.alignItems = "center";
cont.style.justifyContent = "center";
cont.style.gap = "2rem";



const addButton = document.createElement("button");
cont.appendChild(addButton);

addButton.textContent = "Add";
addButton.style.padding = "8px 14px";
addButton.style.fontSize = "16px";
addButton.style.border = "none";
addButton.style.borderRadius = "6px";
addButton.style.backgroundColor = "#4caf50";
addButton.style.color = "white";
addButton.style.fontWeight = "bold";
addButton.style.cursor = "pointer";


addButton.addEventListener('mouseover', () => {
    addButton.style.backgroundColor = "#45a049";
});

addButton.addEventListener('mouseout', () => {
    addButton.style.backgroundColor = "#4caf50";
});


const clearAllBtn = document.createElement('button');
cont.appendChild(clearAllBtn);

clearAllBtn.textContent = 'Remove';
clearAllBtn.style.backgroundColor = '#ff4d4d';
clearAllBtn.style.color = 'white';
clearAllBtn.style.border = 'none';
clearAllBtn.style.fontSize = "16px";
clearAllBtn.style.borderRadius = '6px';
clearAllBtn.style.padding = '8px 14px';
clearAllBtn.style.cursor = 'pointer';
clearAllBtn.style.fontWeight = 'bold';

clearAllBtn.addEventListener('mouseover', () => {
    clearAllBtn.style.backgroundColor = '#e60000';
});
clearAllBtn.addEventListener('mouseout', () => {
    clearAllBtn.style.backgroundColor = '#ff4d4d';
});


const list = document.createElement('ul');
container.appendChild(list);

list.style.listStyle = "none";
// list.style.padding = ""
list.style.marginTop = "10px";


function createListItem(text) {
const li = document.createElement('li');
li.style.display = 'flex';
li.style.justifyContent = 'center';
li.style.alignItems = 'center';
li.style.padding = '8px';
li.style.margin = '30px 12px 8px 12px';
li.style.backgroundColor = '#f0f0f0';
li.style.borderRadius = '6px';
li.style.fontSize = '16px';

const span = document.createElement('span');
span.textContent = text;
span.style.textAlign = 'center';
span.style.flex = '1';
span.style.marginRight = '10px';


const itemRemove = document.createElement('button');
  itemRemove.textContent = 'Remove';
  itemRemove.style.backgroundColor = '#ff4d4d';
  itemRemove.style.color = 'white';
  itemRemove.style.border = 'none';
  itemRemove.style.borderRadius = '5px';
  itemRemove.style.padding = '5px 8px';
  itemRemove.style.cursor = 'pointer';

  itemRemove.addEventListener('mouseover', () => {
    itemRemove.style.backgroundColor = '#e60000';
  });
  itemRemove.addEventListener('mouseout', () => {
    itemRemove.style.backgroundColor = '#ff4d4d';
  });

  itemRemove.addEventListener('click', () => {
    li.remove();
    input.focus();
  });

  li.appendChild(span);
  li.appendChild(itemRemove);
  return li;

}


function addItem() {
  const itemText = input.value.trim();
  if (itemText === '') {
    // optional: brief visual feedback for empty input
    input.style.border = "1px solid #ff4d4d";
    setTimeout(() => input.style.border = "1px solid #ccc", 700);
    return;
  }

  const li = createListItem(itemText);
  list.appendChild(li);

  input.value = '';
  input.focus();
}

// Wire up Add button
addButton.addEventListener('click', addItem);

// Enter key handling on input
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addItem();
  }
});

// Clear All button behavior
clearAllBtn.addEventListener('click', () => {
  // remove all children of list
  while (list.firstChild) list.removeChild(list.firstChild);
  input.focus();
});

// Focus input on load
input.focus();
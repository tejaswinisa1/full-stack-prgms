<!DOCTYPE html>
<html>
<head>
  <title>Event Delegation and DOM Manipulation</title>
  <style>
    ul { cursor: pointer; padding: 10px; background: #f0f0f0; }
    li { padding: 5px; margin: 3px; background: lightblue; border-radius: 5px; }
    li:hover { background: skyblue; }
  </style>
</head>
<body>
  <h2>Event Delegation Example</h2>
  <button id="addBtn">Add Item</button>
  <button id="removeBtn">Remove Last Item</button>
  
  <ul id="myList">
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
  </ul>

  <script>
    // Get references
    const ul = document.getElementById("myList");
    const addBtn = document.getElementById("addBtn");
    const removeBtn = document.getElementById("removeBtn");

    // Event Delegation: ul handles events of li
    ul.addEventListener("click", function(event) {
      if (event.target.tagName === "LI") {
        alert("You clicked on: " + event.target.textContent);
      }
    });

    // Add new li element dynamically
    addBtn.addEventListener("click", function() {
      const newLi = document.createElement("li");
      newLi.textContent = "New Item " + (ul.childElementCount + 1);
      ul.appendChild(newLi);
    });

    // Remove last li element
    removeBtn.addEventListener("click", function() {
      if (ul.lastElementChild) {
        ul.removeChild(ul.lastElementChild);
      } else {
        alert("No items to remove!");
      }
    });

    // Access nodes (example)
    console.log("First Child:", ul.firstElementChild.textContent);
    console.log("Last Child:", ul.lastElementChild.textContent);
    console.log("All Children:", ul.childNodes);
  </script>
</body>
</html>		

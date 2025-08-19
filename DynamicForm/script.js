const addBtn = document.getElementById("addBtn");
const inputContainer = document.getElementById("inputContainer");

addBtn.addEventListener("click", () => {
  const div = document.createElement("div");
  div.classList.add("inputGroup");
  div.innerHTML = `
    <input type="text" name="field[]" placeholder="Enter value">
    <button type="button" class="removeBtn">Remove</button>
  `;
  inputContainer.appendChild(div);
});

// Event delegation for remove buttons
inputContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("removeBtn")) {
    e.target.parentElement.remove();
  }
});

// Just for demo: prevent real submit
document.getElementById("dynamicForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Form submitted!");
});

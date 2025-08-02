createGrid();

function createGrid(gridSize = 16) {
    const container = document.querySelector(".gridContainer");
    for (let i = 0; i < gridSize * gridSize; i++){
        const gridItem = document.createElement("div");
        gridItem.classList.add("gridItem");
        gridItem.style.width = `${960 / gridSize}px`;
        gridItem.style.height = `${960 / gridSize}px`;
        container.appendChild(gridItem);
        gridItem.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, 
    ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
   });
    }
}

const gridBtn = document.querySelector(".gridSizeChange");
gridBtn.addEventListener("click", () => {
    const newSize = prompt("Enter new grid size (1-100):");
    if (newSize >= 1 && newSize <= 100) {
        const container = document.querySelector(".gridContainer");
        container.innerHTML = "";
        createGrid(newSize);
    } else {
        alert("Please enter a valid number between 1 and 100.");
    }
});
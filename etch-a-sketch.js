const drawingContainer = document.querySelector(".drawing-container");
const sizeChangeButton = document.querySelector(".size-changer")

sizeChangeButton.addEventListener("click", () => getSizeInput());

for (let height = 0; height < 16; height++) {
    let drawingRow = document.createElement("div")
    drawingContainer.appendChild(drawingRow)
    for (let width = 0; width < 16; width++) {
        let drawingPixel = document.createElement("div");
        drawingPixel.classList.add("drawing-pixel");
        drawingPixel.addEventListener("mouseover", invertPixelColor);
        drawingRow.appendChild(drawingPixel);
    }
}

function invertPixelColor(event) {
    console.log(event);
    console.log(event.target);
    console.log(event.target.classList);
    if (event.target.classList.contains("black")) {
        event.target.classList.remove("black");
    } else {
        event.target.classList.add("black");
    }
}

function getSizeInput() {
    let size = parseInt(prompt("What size (n*n) should the drawing be? (1-100)"));
    if (size > 100 || size < 1) {
        return;
    } else {
        makeNewBoard(size);
    }
}

function makeNewBoard(size) {
    drawingContainer.innerHTML = "";
    for (let height = 0; height < size; height++) {
        let drawingRow = document.createElement("div")
        drawingContainer.appendChild(drawingRow)
        for (let width = 0; width < size; width++) {
            let drawingPixel = document.createElement("div");
            drawingPixel.classList.add("drawing-pixel");
            drawingPixel.addEventListener("mouseover", invertPixelColor);
            drawingRow.appendChild(drawingPixel);
        }
    }
}
const drawingContainer = document.querySelector(".drawing-container");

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
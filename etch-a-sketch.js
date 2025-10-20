const drawingContainer = document.querySelector(".drawing-container");

for (let height = 0; height < 16; height++) {
    let drawingRow = document.createElement("div")
    drawingContainer.appendChild(drawingRow)
    for (let width = 0; width < 16; width++) {
        let drawingPixel = document.createElement("div");
        drawingPixel.classList.add("drawing-pixel");
        drawingRow.appendChild(drawingPixel);
    }
}
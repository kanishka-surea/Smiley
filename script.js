
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");
const colorPicker = document.getElementById("color");
const widthPicker = document.getElementById("width");
const eraserButton = document.getElementById("eraser");
const clearButton = document.getElementById("clear");

let isDrawing = false;
let startX = 0;
let startY = 0;
let lastX = 0;
let lastY = 0;
let isEraser = false;

// Set canvas background
ctx.fillStyle = "white";
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Get mouse position
function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
    };
}

// Start drawing
canvas.addEventListener("pointerdown", function(event) {
    isDrawing = true;

    const pos = getPosition(event);

    startX = pos.x;
    startY = pos.y;
    lastX = pos.x;
    lastY = pos.y;

    canvas.setPointerCapture(event.pointerId);

    if (shapeSelect.value === "line" && !isEraser) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
    }
});

// Draw on canvas
canvas.addEventListener("pointermove", function(event) {
    if (!isDrawing) return;

    const pos = getPosition(event);

    const color = isEraser ? "white" : colorPicker.value;

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = isEraser ? 25 : widthPicker.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (isEraser || shapeSelect.value === "line") {
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    lastX = pos.x;
    lastY = pos.y;
});

// Finish drawing
canvas.addEventListener("pointerup", function(event) {
    if (!isDrawing) return;

    const pos = getPosition(event);

    if (!isEraser) {
        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = widthPicker.value;
        ctx.lineCap = "round";

        if (shapeSelect.value === "rectangle") {
            ctx.strokeRect(
                startX,
                startY,
                pos.x - startX,
                pos.y - startY
            );
        }

        if (shapeSelect.value === "circle") {
            const radius = Math.sqrt(
                Math.pow(pos.x - startX, 2) +
                Math.pow(pos.y - startY, 2)
            );

            ctx.beginPath();
            ctx.arc(startX, startY, radius, 0, Math.PI * 2);
            ctx.stroke();
        }

        if (shapeSelect.value === "line") {
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        }
    }

    isDrawing = false;
});

// Stop drawing if pointer leaves
canvas.addEventListener("pointercancel", function() {
    isDrawing = false;
});

// Eraser button
eraserButton.addEventListener("click", function() {
    isEraser = !isEraser;

    eraserButton.textContent = isEraser ? "Eraser ON" : "Eraser";

    eraserButton.style.background =
        isEraser ? "#16a34a" : "#64748b";
});

// Clear canvas
clearButton.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Disable eraser when selecting a shape
shapeSelect.addEventListener("change", function() {
    isEraser = false;
    eraserButton.textContent = "Eraser";
    eraserButton.style.background = "#64748b";
});

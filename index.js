let container = document.querySelector(".container");
let gridButton = document.getElementById("submit-grid");
let clearGridButton = document.getElementById("clear-grid");
let gridWidth = document.getElementById("width-range");
let gridHeight = document.getElementById("height-range");
let colorButton = document.getElementById("color-input");
let eraseBtn = document.getElementById("erase-btn");
let paintBtn = document.getElementById("paint-btn");
let generateArtBtn = document.getElementById("generate-art");
let widthValue = document.getElementById("width-value");
let heightValue = document.getElementById("height-value");

let events = {
    mouse: {
        down: "mousedown",
        move: "mousemove",
        up: "mouseup"
    },
    touch: {
        down: "touchstart",
        mobe: "touchmove",
        up: "touchend",
    },
};

let deviceType = "";

let draw = false;
let erase = false;

const isTouchDevice = () => {
    try {
        document.createEvent("TouchEvent");
        deviceType = "touch";
        return true;
    } catch (e) {
        deviceType = "mouse";
        return false;
    }
};

isTouchDevice();

gridButton.addEventListener("click", () => {
    container.innerHTML = "";
    let count = 0;
    for (let i = 0; i < gridHeight.value; i++) {
        count += 2;
        let div = document.createElement("div");
        div.classList.add("gridRow");

        for (let j = 0; j < gridWidth.value; j++) {
            count += 2;
            let col = document.createElement("div");
            col.classList.add("gridCol");
            col.setAttribute("id", `gridCol${count}`);
            col.addEventListener(events[deviceType].down, () => {
                draw = true;
                if (erase) {
                    col.style.backgroundColor = "transparent";
                } else {
                    col.style.backgroundColor = colorButton.value;
                }
            });

            col.addEventListener(events[deviceType].move, (e) => {
                let elementId = document.elementFromPoint(
                    !isTouchDevice() ? e.clientX : e.touches[0].clientX,
                    !isTouchDevice() ? e.clientY : e.touches[0].clientY,
                ).id;
                checker(elementId);
            });

            col.addEventListener(events[deviceType].up, () => {
                draw = false;
            });

            div.appendChild(col);

        }

        container.appendChild(div);

    }
});

function checker(elementId) {
    let gridColumns = document.querySelectorAll(".gridCol");
    gridColumns.forEach((element) => {
        if (elementId == element.id) {
            if (draw && !erase) {
                element.style.backgroundColor = colorButton.value;
            } else if (draw && erase) {
                element.style.backgroundColor = "transparent";
            }
        }
    });
}

clearGridButton.addEventListener("click", () => {
    container.innerHTML = "";
});

eraseBtn.addEventListener("click", () => {
    erase = true;
});

paintBtn.addEventListener("click", () => {
    erase = false;
});

const generateOutlineShape = () => {
    let gridColumns = document.querySelectorAll(".gridCol");
    if (gridColumns.length === 0) {
        alert("Please create a grid first!");
        return;
    }

    // Clear grid first
    gridColumns.forEach((element) => {
        element.style.backgroundColor = "transparent";
    });

    const width = parseInt(gridWidth.value);
    const height = parseInt(gridHeight.value);
    const shapes = ['heart', 'square', 'circle', 'star'];
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];

    let outlinePositions = [];

    if (randomShape === 'heart') {
        // Heart shape outline
        const centerX = Math.floor(width / 2);
        const centerY = Math.floor(height / 2);
        for (let row = 0; row < height; row++) {
            for (let col = 0; col < width; col++) {
                const x = col - centerX;
                const y = row - centerY;
                if ((x * x + (y - 0.5) * (y - 0.5) - 1) * (x * x + (y - 0.5) * (y - 0.5) - 1) * (x * x + (y - 0.5) * (y - 0.5) - 1) - x * x * (y - 0.5) * (y - 0.5) * (y - 0.5) <= 0.1) {
                    outlinePositions.push(row * width + col);
                }
            }
        }
    } else if (randomShape === 'square') {
        // Square outline
        const startX = Math.floor(width * 0.2);
        const startY = Math.floor(height * 0.2);
        const endX = Math.floor(width * 0.8);
        const endY = Math.floor(height * 0.8);
        for (let row = startY; row < endY; row++) {
            for (let col = startX; col < endX; col++) {
                if (row === startY || row === endY - 1 || col === startX || col === endX - 1) {
                    outlinePositions.push(row * width + col);
                }
            }
        }
    } else if (randomShape === 'circle') {
        // Circle outline
        const centerX = Math.floor(width / 2);
        const centerY = Math.floor(height / 2);
        const radius = Math.floor(Math.min(width, height) / 3);
        for (let row = 0; row < height; row++) {
            for (let col = 0; col < width; col++) {
                const distance = Math.sqrt((col - centerX) ** 2 + (row - centerY) ** 2);
                if (distance >= radius - 1 && distance <= radius + 1) {
                    outlinePositions.push(row * width + col);
                }
            }
        }
    } else if (randomShape === 'star') {
        // Star outline
        const centerX = Math.floor(width / 2);
        const centerY = Math.floor(height / 2);
        const outerRadius = Math.floor(Math.min(width, height) / 2.5);
        const innerRadius = Math.floor(outerRadius / 2.5);

        for (let row = 0; row < height; row++) {
            for (let col = 0; col < width; col++) {
                const x = col - centerX;
                const y = row - centerY;
                const angle = Math.atan2(y, x);
                const distance = Math.sqrt(x * x + y * y);
                const expectedRadius = (Math.abs(Math.cos(angle * 2.5)) > 0.5) ? outerRadius : innerRadius;
                if (distance >= expectedRadius - 1.5 && distance <= expectedRadius + 1.5) {
                    outlinePositions.push(row * width + col);
                }
            }
        }
    }

    // Color the outline black
    gridColumns.forEach((element, index) => {
        if (outlinePositions.includes(index)) {
            element.style.backgroundColor = "#000000";
        }
    });
};

generateArtBtn.addEventListener("click", () => {
    generateOutlineShape();
});

gridWidth.addEventListener("input", () => {
    widthValue.innerHTML = gridWidth.value < 9 ? `0${gridWidth.value}` : gridWidth.value;
});

gridHeight.addEventListener("input", () => {
    heightValue.innerHTML = gridHeight.value < 9 ? `0${gridHeight.value}` : gridHeight.value;
});

window.onload = () => {
    gridHeight.value = 0;
    gridWidth.value = 0;
};
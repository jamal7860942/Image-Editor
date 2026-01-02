let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
}

const imageCanvas = document.querySelector('#image-canvas');
const imageInput = document.querySelector('#image-input');
const canvasCtx = imageCanvas.getContext('2d');
const resetBtn = document.querySelector("#reset-btn");
const downloadBtn = document.querySelector("#download-btn");
const presetDiv = document.querySelector('.presets');
const filtersDiv = document.querySelector('.filters');

let file = null;
let image = null;


function createFilterElement(name, unit, value, min, max) {
    const div = document.createElement('div');
    div.classList.add('filter');

    const input = document.createElement('input');
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement('p');
    p.innerText = name;
    p.style.textTransform = "capitalize";

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", (e) => {
        filters[name].value = input.value;
        // console.log(name,filters[name].value);
        applyFilter(name, unit, filters[name].value);
    })

    return div;
}

function createFilters() {
    Object.keys(filters).forEach(filter => {
        let filterElement = createFilterElement(filter, filters[filter]["unit"], filters[filter]["value"], filters[filter]["min"], filters[filter]["max"]);
        filtersDiv.appendChild(filterElement);
    })
}
createFilters();
imageInput.addEventListener("change", (event) => {
    const placeholder = document.querySelector('.placeholder');
    placeholder.style.display = "none";
    imageCanvas.style.display = "initial";
    file = event.target.files[0];

    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);
    }
})

function applyFilter(filterName, unit, value) {
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    if (filterName === 'saturation') {
        filterName = 'saturate';
    }
    if (filterName === 'hueRotation') {
        filterName = 'hue-rotate';
    }
    // console.log(filterName);
    canvasCtx.filter = `${filterName}(${value}${unit})`;
    canvasCtx.drawImage(image, 0, 0);
}
function resetFilters() {
    filters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        hueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg"
        },
        blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        grayscale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
    }
    Object.keys(filters).forEach(key => {
        applyFilter(key, filters[key].unit, filters[key].value);
    })
    filtersDiv.innerHTML = "";
    createFilters();
}
resetBtn.addEventListener('click', resetFilters)

downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = imageCanvas.toDataURL();
    link.click();
})
let presets = {
    cinematic: {
        brightness: 90,
        contrast: 190,
        saturation: 150,
        hueRotation: 340,
        sepia: 30
    },
    deepColor: {
        brightness: 100,
        contrast: 175,
        saturation: 200,
        hueRotation: 10
    },
    drama: {
        brightness: 90,
        contrast: 200,
        saturation: 60,
        sepia: 20
    },
    vintage: {
        brightness: 110,
        contrast: 85,
        saturation: 60,
        sepia: 80,
        hueRotation: 10
    },
    faded: {
        brightness: 135,
        contrast: 50,
        saturation: 40,
        blur: 0
    },
    noir: {
        brightness: 90,
        contrast: 180,
        saturation: 0,
        grayscale: 100
    },
    tealOrange: {
        brightness: 110,
        contrast: 160,
        saturation: 160,
        hueRotation: 190
    },
    dreamy: {
        brightness: 125,
        contrast: 80,
        saturation: 120,
        blur: 3
    },
    foggy: {
        brightness: 120,
        contrast: 60,
        saturation: 80,
        blur: 2,
        sepia: 20
    },
    bleach: {
        brightness: 140,
        contrast: 140,
        saturation: 10
    },
    popArt: {
        brightness: 115,
        contrast: 140,
        saturation: 180,
        hueRotation: 90,
        invert: 10
    },
    infrared: {
        invert: 100,
        hueRotation: 180,
        brightness: 110,
        contrast: 130,
        saturation: 150
    },
};
function createPresetElement(name) {
    let presetButton = document.createElement('button');

    presetButton.textContent = name;
    presetButton.classList.add('preset');

    presetButton.addEventListener('click', () => {
        Object.keys(presets[name]).forEach(key => {
            filters[key].value = presets[name][key];
            filtersDiv.innerHTML = "";
            createFilters();
            applyFilter(key, filters[key].unit, filters[key].value);
            // resetFilters();
        })
    })

    return presetButton;
}
function createPreset() {
    Object.keys(presets).forEach(preset => {
        const presetButtonElement = createPresetElement(preset);
        presetDiv.appendChild(presetButtonElement);
    })
}
createPreset();

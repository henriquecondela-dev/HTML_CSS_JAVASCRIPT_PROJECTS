const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");
const paletteInfo=document.querySelectorAll(".color-info");
generateBtn.addEventListener("click", generatePalette);

paletteInfo.forEach((palette)=>{
    palette.addEventListener("click", function(event){
        if(event.target.classList.contains("copy-btn")){
            const hexValue= event.currentTarget.querySelector(".hex-value").textContent;
            //console.log(hexValue)
            navigator.clipboard.writeText(hexValue)
            .then(()=>showCopySuccess())
            .catch((err)=>console.lod(err));
        }
    })
})

function generatePalette() {
    const colors = [];

    for (let i = 0; i < 5; i++) {
        colors.push(generateRandomColor())
    }
    updatePaletteDisplay(colors)
}
function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");
    colorBoxes.forEach((box, index) => {
        const color = colors[index];
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hex-value");

        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    })
}
function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
//generatePalette();
const button = document.querySelector("#btn")
const floor = document.querySelector("#floor")

button.addEventListener("click", function() {
    //random color 256 to power of 3 = 16 777 216
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16)
    button.setAttribute("color", "#00ff00")
    floor.setAttribute("color", randomColor)
})

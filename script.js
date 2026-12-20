const button = document.querySelector("#btn")
const floor = document.querySelector("#floor")
const light = document.querySelector("#light")
const room = document.querySelector("#room")

button.addEventListener("click", function() {
    const eventNumber = Math.floor(Math.random() * 3)
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")
    button.setAttribute("color", "#00ff00")

    if (eventNumber === 0){
        //Party
        floor.setAttribute("color", randomColor)
    } else if (eventNumber ===1){
        //Night
        room.setAttribute("color", "#000000")
        light.setAttribute("intensity", "0.01")
        button.setAttribute("color", "#ff3333")
    } else{
        //Rainbow
        floor.setAttribute("color", randomColor)
        button.setAttribute("color", randomColor)
    }
})

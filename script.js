const button = document.querySelector("#btn")
const floor = document.querySelector("#floor")
const light = document.querySelector("#light")
const room = document.querySelector("#room")

//value
const btn_on = "#00ff00"
const bright_light = "1.5"
const dim_light = "0.1"
//initial setup
//button.setAttribute("color", "#1F344B")
//room.setAttribute("color", "")

button.addEventListener("click", function() {
    const eventNumber = Math.floor(Math.random() * 5)
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")
    button.setAttribute("color", btn_on)

    if (eventNumber === 0){
        //Party
        floor.setAttribute("color", randomColor)
        light.setAttribute("intensity", bright_light)
        button.setAttribute("color", btn_on)
    } else if (eventNumber ===1){
        //Night
        room.setAttribute("color", "#000000")
        light.setAttribute("intensity", dim_light)
        button.setAttribute("color", "#ff3333")
    } else if (eventNumber ===2){
        //Rainbow
        floor.setAttribute("color", randomColor)
        light.setAttribute("intensity", bright_light)
        button.setAttribute("color", randomColor)
    } else if (eventNumber ===3){
        //Freeze
        room.setAttribute("color", "#ACBAEA")
        floor.setAttribute("color", "#A0AFF9")
        light.setAttribute("intensity", dim_light)

    } else{
        //Sunset
        room.setAttribute("color", "#FF6B6B")
        floor.setAttribute("color", "#FEC47F")
        light.setAttribute("intensity", bright_light)
    

    }
})

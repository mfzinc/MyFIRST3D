const button = document.querySelector("#btn")
const floor = document.querySelector("#floor")
const light = document.querySelector("#light")
const walls = document.querySelectorAll(".wall")
const text = document.querySelector("#text")
const door = document.querySelector("#door")
const doorPivot = document.querySelector("#doorPivot")
const camera = document.querySelector("#camera")

//value
const btn_on = "#00ff00"
const btn_off = "#ff0000"
const bright_light = "1.5"
const dim_light = "0.1"
const text_pos = "-3 2 -2"

//initial
const orgFloor =  floor.getAttribute("color")
const orgLight = light.getAttribute("intensity")
const orgTextPos = text.getAttribute("position")
const orgWallColors = Array.from(walls, wall => wall.getAttribute("color"))
//door
let doorOpen = false
let IsAnimating = false

//pos
setInterval(function(){
    const playerPos = camera.object3D.position
    const doorPos = doorPivot.object3D.position
    const distance = playerPos.distanceTo(doorPos)
    // console.log(distance)
    if (distance<3){
        console.log("Door ACTIVATED")
    }

}, 100)


function resetRoom(){
    walls.forEach(function(wall, index){
        wall.setAttribute("color", orgWallColors[index])
    })
    button.setAttribute("color", btn_off)
    floor.setAttribute("color", orgFloor)
    light.setAttribute("intensity", orgLight)
    text.setAttribute("position", orgTextPos)
}

button.addEventListener("click", function() {
    const eventNumber = Math.floor(Math.random() * 5)
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")
    resetRoom()
    button.setAttribute("color", btn_on)

    if (eventNumber === 0){
        //Party
        floor.setAttribute("color", randomColor)
        light.setAttribute("intensity", bright_light)
        button.setAttribute("color", btn_on)
        text.setAttribute("value", "Party Mode")
        text.setAttribute("position", text_pos)

    } else if (eventNumber ===1){
        //Night
        walls.forEach(function(wall){
            wall.setAttribute("color", "#000000")
        })
        light.setAttribute("intensity", dim_light)
        button.setAttribute("color", "#ff3333")
        text.setAttribute("value", "Night Mode")
        text.setAttribute("position", text_pos)

    } else if (eventNumber ===2){
        //Rainbow
        floor.setAttribute("color", randomColor)
        light.setAttribute("intensity", bright_light)
        button.setAttribute("color", randomColor)
        text.setAttribute("value", "Rainbow Mode")
        text.setAttribute("position", text_pos)

    } else if (eventNumber ===3){
        //Freeze
        walls.forEach(function(wall){
            wall.setAttribute("color", "#A0AFF9")
        })
        light.setAttribute("intensity", dim_light)
        button.setAttribute("color", "#D6FFFA")
        text.setAttribute("value", "Freeze Mode")
        text.setAttribute("position", text_pos)

    } else{
        //Sunset
        walls.forEach(function(wall){
            wall.setAttribute("color", "#FF6B6B")
        })
        floor.setAttribute("color", "#FEC47F")
        light.setAttribute("intensity", bright_light)
        button.setAttribute("color", "#FFCC33")
        text.setAttribute("value", "Sunset Mode")
        text.setAttribute("position", text_pos)
    

    }
})

door.addEventListener("click", function(){
    //! = not
    if (IsAnimating === true){
        return//stop
    }
    doorOpen = !doorOpen
    IsAnimating = true
    
    if (doorOpen){
        doorPivot.setAttribute("animation", "property: rotation; to: 0 90 0; loop: false; dur: 1000; easing: easeInOutQuad")
        //door open
    }else{
        doorPivot.setAttribute("animation", "property: rotation; to: 0 0 0; loop: false; dur: 1000; easing: easeInOutQuad")
        //door close
    }

    setTimeout(function(){
        IsAnimating = false
    }, 1000)
})

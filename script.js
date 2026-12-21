const button = document.querySelector('#btn')
const clickSound = document.querySelector("#clickSound")
const computerText = document.querySelector("#computerText")


let isAnimating = false

const orginalPosition = button.getAttribute("position")

button.addEventListener("click", function(){
    computerText.setAttribute("value", "WARNING: UNAUTHORIZED ACTIVATION DETECTED")
    if (isAnimating){
        return
    }

    isAnimating = true

    //off light
    document.querySelector("#ambientlight").setAttribute("light", "intensity", 0)
    document.querySelector("#mainlight").setAttribute("light", "intensity", 0)
    //warning light
    document.querySelector("#redlight").setAttribute("light", "intensity", 2)
    clickSound.currentTime = 0
    clickSound.play()

    //Press down
    button.setAttribute("animation", {
        property: "position",
        to:"0 0.35 -2",
        dur: 120,
        easing: "easeInQuad"
    })

    //Release
    setTimeout(function(){
        button.setAttribute("animation",{
            property:"position",
            to:"0 0.55 -2",
            dur: 200,
            easing: "easeOutElastic"
        })

        setTimeout(function(){
            isAnimating = false
        }, 220)
    }, 120)

})
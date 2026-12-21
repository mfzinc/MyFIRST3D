const button = document.querySelector('#btn')
const clickSound = document.querySelector("#clickSound")
const computerText = document.querySelector("#computerText")
const computerScreen = document.querySelector("#computerScreen")

const orginalPosition = button.getAttribute("position")

let isAnimating = false
let pressCount = 0

button.addEventListener("click", function(){
    if (isAnimating){
        return
    }

    isAnimating = true
    pressCount++

    if (pressCount === 1){
        computerText.setAttribute("value", "WARNING: UNAUTHORIZED ACTIVATION DETECTED")
    }else if(pressCount === 2){
        computerText.setAttribute("value", "PLEASE STOP PRESSING THAT")
    }else if(pressCount ===3){
        computerText.setAttribute("value", "I SAID STOPP!!!!!!")

        //glitch
        computerScreen.setAttribute("animation",{
            property: "material.color",
            from:"#071625",
            to:"#FF0000",
            dur: 100,
            dir: "alternative",
            loop: 6
        })
    }else{
        computerText.setAttribute("value", "WHY ARE YOU LIKE THIS?!?!")
    }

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
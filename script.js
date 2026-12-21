const button = document.querySelector('#btn')
const clickSound = document.querySelector("#clickSound")
const computerText = document.querySelector("#computerText")
const computerScreen = document.querySelector("#computerScreen")
const secretDoor = document.querySelector("#secretDoor")
const doorFrame = document.querySelector("#doorFrame")
const doorPivot = document.querySelector("#doorPivot")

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
    }else if(pressCount ===4){
        computerText.setAttribute("value", "WHY ARE YOU LIKE THIS?!?!")
    }else if(pressCount ===5){
        computerText.setAttribute("value", "SySTEM ERROR!!! CONTROL LOST!")
        roomMalfunction()
    }else if(pressCount ===6){
        computerText.setAttribute("value", "WAITT...THAT DOOR WASNT THERE BEFORE.")
        secretDoor.setAttribute("visible", true)
        doorFrame.setAttribute("visible", true)
    }else{
        openSecretDoor()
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

function roomMalfunction(){
    const mainlight = document.querySelector("#mainlight")
    const redlight = document.querySelector("#redlight")
    const ambientlight = document.querySelector("#ambientlight")
    
    let flickers = 0

    const glitchInterval = setInterval(function(){
        mainlight.setAttribute("light", "intensity", Math.random() * 2)
        redlight.setAttribute("light", "intensity", Math.random() * 3)
        ambientlight.setAttribute("light", "intensity", Math.random())

        flickers++
        if(flickers >= 12){
            clearInterval(glitchInterval)
        }
    }, 150)

}

function openSecretDoor(){
    computerText.setAttribute("value","OH NO... YOU FOUND THE EXIT.")
    doorPivot.setAttribute("visible", true)
    doorPivot.setAttribute("animation",{
        property:"rotation",
        to: "0 -70 0",
        dur: 1800,
        easing: "easeInOutQuad"
    })
}
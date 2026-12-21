const button = document.querySelector('#btn')
const clickSound = document.querySelector("#clickSound")

let isAnimating = false

const orginalPosition = button.getAttribute("position")

button.addEventListener("click", function(){

    if (isAnimating){
        return
    }

    isAnimating = true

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
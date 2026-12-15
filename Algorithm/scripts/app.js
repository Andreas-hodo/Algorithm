const day = document.getElementById("KH")
const month = document.getElementById("KM")
const year = document.getElementById("KX")
const century = document.getElementById("KC")

const calculateBtn = document.getElementById("button_calculate")
calculateBtn.addEventListener("click",calculate)

const resetBtn = document.getElementById("button_reset")
resetBtn.addEventListener("click",reset)


function calculate(){

}

function reset(){
 const fields = document.querySelectorAll(".field input")
 fields.forEach(field => field.value = "")
}

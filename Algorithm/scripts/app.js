const day = document.getElementById("KH")
const month = document.getElementById("KM")
const year = document.getElementById("KX")
const century = document.getElementById("KC")
const fields = document.querySelectorAll(".field input")
const ErrorElement = document.getElementById("label_error")

const calculateBtn = document.getElementById("button_calculate")
calculateBtn.addEventListener("click",calculate)

const resetBtn = document.getElementById("button_reset")
resetBtn.addEventListener("click",reset)


function isvalidDate(date){
  const borders = {day:[0,0],month:[1,12],year:[0,99],century:[20,21]}//{day:12,month:5,year:67,century:21}
  const dateEntries = Object.entries(date)
  for(let [name,num] of dateEntries){
    const [border1,border2] = borders[name]
    if(num < border1 || num > border2) return false
  }
  return true
}

function EmptyFields(){  
  for(let field of fields) if(field.value.length == 0) return true 
  return false    
}

function calculate(){
    const errors = {empty:"Παρακαλω συμπληρωστε ολα τα πεδια!",invalid:"Παρακαλω ελενξτε τις τιμες που εισαγατε!"}
    let fieldsEmpty = EmptyFields()
    let errorText = fieldsEmpty ? errors.empty : ""
    ErrorElement.innerText = errorText  
    if(fieldsEmpty) return
    const validDate = isvalidDate({day:0,month:5,year:67,century:21})
    errorText = validDate ? "" : errors.invalid
    ErrorElement.innerText = errorText
}

function reset(){ 
 fields.forEach(field => field.value = "")
}

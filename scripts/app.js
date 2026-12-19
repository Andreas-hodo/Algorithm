(()=>{
const day = document.getElementById("KH")
const month = document.getElementById("KM")
const year = (document.getElementById("KX"))
const century = document.getElementById("KC")
const fields = document.querySelectorAll(".field input")
const ErrorElement = document.getElementById("label_error")
const resultElement = document.getElementById("result") 

const calculateBtn = document.getElementById("button_calculate")
calculateBtn.addEventListener("click",calculate)

const resetBtn = document.getElementById("button_reset")
resetBtn.addEventListener("click",reset)

function isLeapYear(year){
  return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
}

function getLower7(num){//The immediate lower multiple of 7
  const P = Math.floor(num / 7)//quotient
  return P * 7
}

function getFullYear(year,century){
  const subnum = year == 0 ? 0 : -100
  return century * 100 + subnum + year
}

function isvalidDate(date){
  const borders = {day:[1,0],month:[1,12],year:[0,99],century:[20,21]}
  const month = date.month
  borders.day[1] = month == 2 ? 28 : (month % 2 == 1 && month <= 7) || (month % 2 == 0 && (month > 7 && month <= 12)) ? 31 : 30
  const year = getFullYear(date.year,date.century)
  if(month == 2) borders.day[1] = isLeapYear(year) ? 29 : 28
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

function getCodes(date){
  const monthNums = [0,3,3,6,1,4,6,2,5,0,3,5]
  const centuryNums = {20:0,21:1}
  const P = Math.floor(date.year / 12)//quotient
  const Y = date.year % 12//remainder
  const startKX = (P + Y + (Math.floor(Y / 4)))
  const KX = startKX - getLower7(startKX) - centuryNums[date.century]//year code
  const KM = monthNums[date.month - 1]//month code
  const KH = date.day//day code
  let code = KX + KM + KH
  code = isLeapYear(date.year) && date.month <= 2 ? code - 1 : code
  return code
}

function calculate(){
  const errors = {empty:"Παρακαλω συμπληρωστε ολα τα πεδια!",invalid:"Παρακαλω ελεγξτε τις τιμες που εισαγατε!"}
  const weekdayNames = ["Κυριακη","Δευτερα","Τριτη","Τεταρτη","Πεμπτη","Παρασκευη","Σαββατο"]
  const monthnames = ["Ιανουαριου","Φεβρουαριου","Μαρτιου","Απριλιου","Μαιου","Ιουνιου","Ιουλιου","Αυγουστου","Σεπτεμβριου","Οκτωβριου","Νοεμβριου","Δεκεμβριου"]
  resultElement.innerText = ""
  let fieldsEmpty = EmptyFields()
  let errorText = fieldsEmpty ? errors.empty : ""
  ErrorElement.innerText = errorText  
  if(fieldsEmpty) return
  let date = {day:day.value,month:month.value,year:year.value,century:century.value}
  const intNums = Object.values(date).map(num => parseInt(num))
  let keys = ["day","month","year","century"]
  intNums.forEach((num,i) =>{    
   let prop = {}
   prop[keys[i]] = num 
   Object.assign(date,prop) 
  }) 
  const validDate = isvalidDate(date)
  errorText = validDate ? "" : errors.invalid
  ErrorElement.innerText = errorText
  if(!validDate) return
  const codes = getCodes(date)
  const number = codes - getLower7(codes)
  resultElement.innerText = `${weekdayNames[number]} ${date.day} ${monthnames[date.month - 1]} ${getFullYear(date.year,date.century)}`
}

function reset(){ 
 fields.forEach(field => field.value = "")
 resultElement.innerText = ""
 ErrorElement.innerText = ""
}

console.log("github repo: https://github.com/Andreas-hodo/Algorithm")
})()

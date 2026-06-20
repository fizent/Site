const inputW = document.querySelector("#weight")
const inputH = document.querySelector("#height")
const spanW = document.querySelector("#weight-val")
const spanH = document.querySelector("#height-val")
const pShowW = document.querySelector("#result") 
const category = document.querySelector("#category")
function Change() {
    const InpW = inputW.value 
    const InpH = inputH.value
    spanH.innerHTML = `${InpH} cm`
    spanW.innerHTML = `${InpW} kg`

    IBM = (InpW / (Math.pow(InpH / 100, 2))).toFixed(1)  /// یک رقم اعشار نگه میدارد

    pShowW.innerHTML = IBM

    if(IBM <= 22) {
        category.innerHTML = 'very thin'
        pShowW.style.color = 'yellow'
    }else if(IBM > 22  && IBM < 53.1) {
        category.innerHTML = 'Average weight'
        pShowW.style.color = '#0be881'
    }else if(IBM >= 53.1) {
        category.innerHTML = 'fat'
        pShowW.style.color = 'red'

    }
}


inputH.addEventListener("change", Change)
inputW.addEventListener("change", Change)


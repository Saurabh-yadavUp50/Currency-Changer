let button = document.querySelector(".button")
let Amount = document.querySelector(".amountvalue");
let selects = document.querySelectorAll(".select");
let flagimage = document.querySelector(".flagimage");
let Message = document.querySelector(".msg");
 let from =document.getElementById("from");
 let to =document.getElementById("to");

  let p = document.createElement("p");
  Message.appendChild(p);

for (let select of selects){
     for (let code in currencyCountry) {
     let option = document.createElement("option");
     option.value = code;
     option.text = code;
        if(select.id==="from" && code==="USD"){
        option.selected ="true"
     }
     else if (select.id==="to" && code==="INR"){
        option.selected ="true"

     }
     select.appendChild(option);
}

select.addEventListener("change",(e)=>{
    updateflag(e.target);
});
}


const updateflag =(element)=>{
    let currencycode=element.value;
    let countrycode = currencyCountry[currencycode];
    let parentDiv = element.parentElement;
    let img = parentDiv.querySelector(".flagimage");

    img.src = `https://flagsapi.com/${countrycode}/flat/64.png`;
    
}

button.addEventListener("click",async()=>{
    let AmountValue = parseFloat(Amount.value);
    if (isNaN(AmountValue)|| AmountValue<= 0){
        AmountValue=1;
    }
    else{
    let url =`https://v6.exchangerate-api.com/v6/fd8bfcd0830f9f9c3c7a796e/latest/${from.value}`;
    let responce = await fetch(url);
    let data = await responce.json();
    let rate = data.conversion_rates[to.value];
    let result = AmountValue *rate;

console.log(result);
Showresult();
function Showresult() {

    p.innerText =` ${Amount.value} ${from.value } = ${result} ${to.value}`

}
    }

});

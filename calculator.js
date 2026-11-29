"use strict";
const result=document.getElementById("result");
const previous=document.getElementById("previous");
let expression="";
function append(value){if(expression==="Error")expression="";if(expression.length>=30)return;expression+=value;result.value=expression}
function clearDisplay(){expression="";result.value="0";previous.textContent=""}
function deleteLast(){expression=expression.slice(0,-1);result.value=expression||"0"}
function calculate(){
  try{
    if(!expression)return;
    if(!/^[0-9+\-*/%.() ]+$/.test(expression))throw new Error("Invalid");
    const answer=Function('"use strict"; return ('+expression+')')();
    if(!Number.isFinite(answer))throw new Error("Invalid");
    previous.textContent=expression+" =";
    expression=String(Number.parseFloat(answer.toPrecision(12)));
    result.value=expression;
  }catch{result.value="Error";expression="Error"}
}
document.addEventListener("keydown",(event)=>{
  if("0123456789+-*/.%".includes(event.key))append(event.key);
  if(event.key==="Enter")calculate();
  if(event.key==="Backspace")deleteLast();
  if(event.key==="Escape")clearDisplay();
});

const container = document.querySelector("#container");
const btn = document.querySelector("#btn");

let gridValueInput=0;

const color=document.querySelector("#background");
let colorValue=color.value;
color.addEventListener('input', (event) => {
    colorValue = event.target.value;
});


const createDivs= size=>{
    for (let i = 0; i < size*size; i++) {
  const innerDiv = document.createElement("div");
  innerDiv.classList.add("innerDiv");
   const divWidthPercentage = 100 / size;
 innerDiv.style.width = `${divWidthPercentage}%`;
        innerDiv.style.paddingBottom = `${divWidthPercentage}%`;
        innerDiv.style.backgroundColor="#C0C0C0";
  container.appendChild(innerDiv);
  
  innerDiv.addEventListener("mouseenter",()=>{
     innerDiv.style.backgroundColor=colorValue;
})
}
}

createDivs(100);





btn.addEventListener("click",()=>{
   
 const input = Number(window.prompt("Enter the no. of squares per side for the new grid: "));
 if(input<=100){
    gridValueInput=input;
 }else{
    alert("Please try again with a value lower than or equal to 100");
 }


   
    while (container.hasChildNodes()) {
  container.removeChild(container.firstChild);
}

createDivs(gridValueInput);


});









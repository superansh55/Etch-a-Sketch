const container = document.querySelector("#container");

for (let i = 0; i < 256; i++) {
  const innerDiv = document.createElement("div");
    innerDiv.textContent=i;
  innerDiv.classList.add("innerDiv");
  container.appendChild(innerDiv);
  
  innerDiv.addEventListener("mouseenter",()=>{
     innerDiv.classList.add("divColor");
})
}





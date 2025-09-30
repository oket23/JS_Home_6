let changeBtn = document.getElementById("myBtn");

changeBtn.addEventListener("click", () =>{
    const newDiv = document.createElement("div");

    newDiv.textContent = "Its New Div";
    newDiv.style.backgroundColor = `rgb(${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)})`;
    newDiv.style.color = "white";
    newDiv.style.padding = "10px";
    newDiv.style.margin = "10px 0";
    newDiv.style.borderRadius = "5px";

    document.querySelector(".container").appendChild(newDiv);
});
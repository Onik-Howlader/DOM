let serialCount = 1;
document.getElementById("submit-btn").addEventListener("click", function(){
    const inputValue = document.querySelector("textarea").value;
    console.log(inputValue);

    const container = document.getElementById("review");
    const p = document.createElement('p');
    p.innerText = serialCount + ". " +  inputValue;
    container.appendChild(p);
    serialCount+=1;
    document.querySelector("textarea").value = " ";
});
let count = 0

const display = document.getElementById("count");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const root = document.getElementById("root");


increase.addEventListener("click", function() { 
    count++;
    display.textContent = count;
    root.style.background = "orange";
    
});

decrease.addEventListener("click", function() { 
    count--;
    display.textContent = count;
    root.style.backgroundColor = "blue";
});

reset.addEventListener("click", function() { 
    count = 0;
    display.textContent = count;
    root.style.backgroundColor = "grey";
});


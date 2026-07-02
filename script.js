// select elements
const count= document.getElementById("count");
const increaseBtn= document.getElementById("increase");
const decreaseBtn= document.getElementById("decrease");
const resetBtn= document.getElementById("reset");

// variable
let counter= 0;

// function to update UI
function updateCounter(){
    count.textContent= counter;
    if (
        counter>0
    ){
        count.style.color=" #22c55e";
    }
    else if(
        counter<0
    ){
        count.style.color="#ff4d4d";
    }else
    {
        count.style.color= "white";
    }
    count.animate(
        [
            {transform:"scale(1.3)"},

            {transform:"scale(1)"}
        ],
        {duration:180}
    );

}

// increase
increaseBtn.addEventListener("click",function(){
    counter++;
    updateCounter();
});

// decrease
decreaseBtn.addEventListener("click",function(){
    counter--;
    updateCounter();
});

// reset
resetBtn.addEventListener("click",function(){
    counter=0;
    updateCounter();
});


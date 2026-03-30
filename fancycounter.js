const incrementButton1 = document.querySelector('.counter_button--increase');
const decrementButton1 = document.querySelector('.counter_button--decrease');
const resetButtonE1 = document.querySelector('.counter_reset-btton');
const counterValue1 = document.querySelector('.counter_value');



resetButtonE1.addEventListener('click', function() {
    counterValue1.textContent = 0;
});



decrementButton1.addEventListener('click', function() {
     const currentvalue = counterValue1.textContent;
    const currentvalueasnumber = +currentvalue;
    let newvalue = currentvalueasnumber - 1;
    if (newvalue < 0) {
        newvalue = 0;
    }
    counterValue1.textContent = newvalue;
});


incrementButton1.addEventListener('click', function() {
    const currentvalue = counterValue1.textContent;
    const currentvalueasnumber = +currentvalue;
    const newvalue = currentvalueasnumber + 1;
    counterValue1.textContent = newvalue;
});


document.addEventListener('keyup', function() {
    const currentvalue = counterValue1.textContent;
    const currentvalueasnumber = +currentvalue;
    const newvalue = currentvalueasnumber + 1;
    counterValue1.textContent = newvalue; 
});
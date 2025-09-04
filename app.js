const input = document.querySelector('#height');
const error = document.querySelector('#error');
const result = document.getElementById('result');
let clearErr;
let clearResult;


function updatedVal() {
    // console.log(input.value)
    if (input.value <= 0 || isNaN(input.value)) {
        error.innerHTML = "Please write a valid number!!";

        //function for clearing error and input value
        clearTimeout(clearErr);
        clearErr = setTimeout(() => {
            input.value = '';
            error.innerHTML = '';
        }, 2000);
    } else {
        // 1 feet = 30.48cms
        result.innerHTML = (+input.value * 30.48).toFixed(2);

        //function for clearing result and input value
        clearTimeout(clearResult);
        clearResult = setTimeout(() => {
            input.value = "";
            result.innerHTML = "";
        }, 3000);
    }

}

//event listener for converting feets to cm by using updateVal function
input.addEventListener('input', updatedVal);
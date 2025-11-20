function reverseAndDisplay(){
    let num = parseInt(N.value);     //Read Input

    if(isNaN(num)){
        result.classList.add("error");
        R.innerHTML = "ERROR";
        errorMsg.style.display = "block";
        
    }
    else{
        result.classList.remove("error");
        errorMsg.style.display = "none";
        let res = reverseDigits(num);   // Funnction Call
        R.innerHTML = res;             // Display Result 
    }
}
function reverseDigits(num){
    // Negative sign
    let negSign = 1;
    if(num < 0)
        negSign = -1;
    num = Math.abs(num); //convert 

    let reverse = 0;
    while(num != 0)
    {
        let digit = num % 10; // Take last digit
        reverse = (reverse * 10) + digit; // Handle reverse order
        num = Math.floor(num / 10);  // Remove last digit
    }
    return reverse * negSign;
}
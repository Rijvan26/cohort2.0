var ageInput = document.querySelector('input');
var button = document.querySelector('button');
var resultDiv = document.querySelector('#result'); // Assuming you have a div with id "result" to show the message

button.addEventListener('click', function() {
  var age = ageInput.value.trim();
  if (age === "") {
    resultDiv.textContent = "please enter the age";
    resultDiv.style.fontSize = '35px';
    resultDiv.style.color = 'red';
    resultDiv.style.backgroundColor = 'gray';
    resultDiv.style.marginTop = '35px';


  } else if (!/^\d+$/.test(age)) { 
    resultDiv.textContent = "Please enter a valid number.";
    resultDiv.style.fontSize = '35px';
    resultDiv.style.backgroundColor = 'gray';
    resultDiv.style.marginTop = '35px';
    resultDiv.style.color = 'red';




  } 
   else{
  var age = parseInt(ageInput.value); // Convert input value to integer
  
  if (age >= 18) {
    resultDiv.textContent = "You are eligible!";
    resultDiv.style.fontSize = '35px';
    resultDiv.style.color = 'green';
    resultDiv.style.backgroundColor = 'gray';
    resultDiv.style.marginTop = '35px';
  } else if (age < 0) {
    resultDiv.textContent = "Invalid age";
    resultDiv.style.fontSize = '35px';
    resultDiv.style.color = 'red';
    resultDiv.style.backgroundColor = 'gray';
    resultDiv.style.marginTop = '35px';


  } else {
    resultDiv.textContent = "You are not eligible to vote";
    resultDiv.style.fontSize = '35px';
    resultDiv.style.color = 'red';
    resultDiv.style.backgroundColor = 'gray';
    resultDiv.style.marginTop = '35px';


  }
}
});


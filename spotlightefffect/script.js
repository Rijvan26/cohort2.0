
const para = document.querySelector('h1')
const text = para.innerText
const charac = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

let interval = null;
let iteration = 0; 
para.addEventListener("mouseover", 

  function randomtext () {
    iteration = 0;
    interval = setInterval(() => {
      const str = text.split("").map((char,index) => {
    if (index < iteration) {
      return char
    }
    return charac.split("")[Math.floor(Math.random()*charac.length)]
  }).join("")

  para.textContent = str;
  iteration += 0.2
  
  if (iteration >= text.length) {
    clearInterval(interval);
  }


    }, 30);
 
  });



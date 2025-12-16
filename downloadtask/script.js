var grow = 0;
var bten = document.querySelector('button')
var inner = document.querySelector('.inner')
var h2 = document.querySelector('h2')

bten.addEventListener('click', function() {
     bten.style.pointerEvents = 'none'

     var nums = Math.floor(Math.random()*100)
  var int = setInterval (() => {
    grow++;
    h2.innerHTML = grow+'%'
    inner.style.width = grow+ '%'    
  },nums);

  setTimeout ( () => {
     clearInterval(int)
     bten.innerHTML = "Downloded"
     bten.style.opacity = 0.5
  },nums*100)

  console.log(`Downloaded in ${nums} seconds`);
  
})
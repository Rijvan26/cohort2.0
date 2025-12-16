let main = document.querySelector('main')
let bten = document.querySelector('button')

bten.addEventListener("click", function() {
  var box = document.createElement('div')  
  var x = Math.random()*100
  var y = Math.random()*100
  var h = Math.floor(Math.random()*40) + 20;
  var w = Math.floor(Math.random()*40) + 20;
  var c1 =  Math.random()*256;
  var c2 =  Math.random()*256;
  var c3 =  Math.random()*256;

  box.style.zIndex = Math.floor(Math.random()*10);
  box.style.height = h+'px'
  box.style.width = w+'px'

  box.style.left = x+'%'
  box.style.top = y+'%'

  box.style.border = '2px solid'
 box.style.borderColor = 'gold'
  box.style.backgroundColor = `rgb(${c1},${c2},${c3})`
  box.style.borderRadius = '50%'
  box.style.position = 'absolute'

   main.appendChild(box)  
})
var main = document.querySelector('#main')
var h = document.querySelector('h2')
var box = document.querySelector('.box')


main.addEventListener("mousemove", function(dets){
   box.style.left =  dets.x + 'px'
   box.style.top =  dets.y + 'px' 

})

var main = document.querySelector('main')
var img = document.querySelectorAll('img')
var elem = document.querySelectorAll('.elem')

elem.addEventListener('mousemove', function(dets) {
  img.style.left = dets.x + 'px'
  img.style.top = dets.y + 'px'
  console.log('hey');
  

})

elem.addEventListener('mouseenter', function() {
  img.style.opacity = 1;
})

elem.addEventListener('mouseleave', function() {
  img.style.opacity = 0;
})
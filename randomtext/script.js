var main = document.querySelector('main')
var bten = document.querySelector('button')
var arr = ["js is love", "proud sheryians", "its not over untill i win", "future developer", "harsh bhaiya zindabad", "sarthak bhaiya ki jai ho", "impossible is i i am possible"];

bten.addEventListener('click', function() {

  var x = Math.random()*100
  var y = Math.random()*100
 var r = Math.random()*360
 var s = Math.floor(Math.random()*100)
  

  var texts = document.createElement('h2')
  nums = Math.floor(Math.random()*arr.length)
  texts.innerHTML = arr[nums]

texts.style.left = x+'%'
texts.style.top = y+'%'
texts.style.rotate = r+'deg'
texts.style.position = 'absolute'
texts.style.fontSize = s+'px'



  main.appendChild(texts)
  
})
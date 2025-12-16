let arr = [
  {
    dp: "https://i.pinimg.com/736x/eb/f4/a4/ebf4a4dbc618022ddc184f9632fbd88c.jpg" ,
    story: "https://i.pinimg.com/736x/26/8f/c9/268fc9a7425c6be83afcd1f81462bcfd.jpg" 
  },
   {
    dp: "https://i.pinimg.com/736x/fa/51/ae/fa51aecdc3757492913a6e2d88ebb00e.jpg" ,
    story: "https://i.pinimg.com/736x/ce/17/3b/ce173b3318fb195a37ab722cfb6f4085.jpg" 
  },
   {
    dp: "https://i.pinimg.com/736x/47/cc/b6/47ccb6e35d3e758e6245e092912de226.jpg" ,
    story: "https://i.pinimg.com/736x/26/8f/c9/268fc9a7425c6be83afcd1f81462bcfd.jpg" 
  },
   {
    dp: "https://i.pinimg.com/736x/fa/64/fa/fa64fa0b4aabcd526120a4bf1ed0e725.jpg" ,
    story: "https://i.pinimg.com/736x/08/7a/e2/087ae28dc46e259b795275ebdc6b0a0d.jpg" 
  },
    {
    dp: "https://i.pinimg.com/736x/40/e2/df/40e2dfd82537a0814c53ed7f6ad30349.jpg" ,
    story: "https://i.pinimg.com/736x/46/2b/a9/462ba996fece2b658fadc7d3768ac9fe.jpg" 
  },
    {
    dp: "https://i.pinimg.com/736x/e1/88/7f/e1887ffd6ac158974eb5e0d5ecb7cdd8.jpg" ,
    story: "https://i.pinimg.com/736x/ba/b3/d8/bab3d80a85dce6cdcc83696858815c90.jpg" 
  },
]
var storiyan = document.querySelector('#storiyan')
var clutter = ""
arr.forEach(function(elem, idx){
   clutter += `<div class="story">
          <img id="${idx}" src="${elem.dp}" alt="">
        </div>`     
})

storiyan.innerHTML = clutter

storiyan.addEventListener("click", function(dets){
  document.querySelector('#full-screen').style.display = "block"
  document.querySelector('#full-screen').style.backgroundImage = `url(${arr[dets.target.id].story})`
  
  setTimeout(function(){
   document.querySelector('#full-screen').style.display = "none"
},3000)

});




// var steri = document.querySelector('storiyan')
// var clutter = ""

// arr.forEach(function(elem, idx){
//   clutter += ` <div class="story">
//           <img id="${idx}"src="${elem.dp}" alt="">
//         </div> `
// })

// steri.innerHTML = clutter;



var bten = document.querySelector('#btpfp')
var likebtn = document.querySelector('#blike')
var imge = document.querySelector('.mimg')

bten.addEventListener("click", function() {
  if (bten.textContent === "Follow") {
    bten.textContent = "Following"
  } else {
    bten.textContent = "Follow"
  }
})

imge.addEventListener("dblclick", function() {
   likebtn.style.transform = 'translate(-50%, -50%) scale(1.5) rotate (0deg)';
   likebtn.style.opacity= "1"

   setTimeout(() => {
    likebtn.style.transform = 'translate(-50%, -300%) scale(1) rotate (90deg)';
   likebtn.style.opacity= "1"
   },800);

   setTimeout(() => {
    likebtn.style.transform = 'translate(-50%, -50%) scale(0) rotate (0deg)';
   likebtn.style.opacity= "0"
   }, 1000);

})

var hearti = document.querySelector(".ri-heart-3-line")

hearti.addEventListener("click", function(){

  if(hearti.style.color === "white") {
  hearti.style.color = "red"

  } else {
  hearti.style.color = "white"

  }

  
})
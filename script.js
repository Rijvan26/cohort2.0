var arr = [
  {
    team: "RCB",
    fname: 'ROYAL CHALLENGERS BENGLURU',
   primary: 'red',
    secondary: '#870102', 
    box1clr: '#DC783D',
    cptn: 'CAPTAIN: RAJAT PATIDAR ',
    tropies: 'Tropies:🏆',

    img: 'https://i.pinimg.com/736x/c9/5c/a0/c95ca0ead27c1fd3eebaafc8b4a2d75c.jpg',
    sound: 'yaarkiau.mp3'

   
  }, 
  {
    team: 'CSK',
    fname: 'CHENNAI SUPERKINGS',
    primary: 'yellow',
    secondary: '#F2B30D',
    box1clr: '#A85507',
    cptn: 'CAPTAIN: MSD ',
    tropies: 'Tropies:🏆🏆🏆🏆🏆',
    img: 'https://i.pinimg.com/736x/fc/ac/1e/fcac1ebcb4c80fe0c50875015cc7e898.jpg',
    sound: 'Bole-Jo-Koyal-Bago-Me.mp3'
   
  },

   {
    team: 'LSG',
    fname: 'LUKHNOW SUPERGIANTS',
    primary: 'lightblue',
    secondary: '#2C3A80',
    box1clr: '#DC783D',
    cptn: 'CAPTAIN: RISHAB PANT ',
    tropies: ' Tropies:🤡',
    img: 'https://i.pinimg.com/736x/86/c6/14/86c61402da3732392321dc9f4c6375fb.jpg',
     sound: 'chaltiau.mp3',


  },
   {
    team: 'RR',
    fname: 'RAJASTHAN ROYALS',
    primary: 'yellow',
    secondary: '#FF69B4',
    box1clr: '#DC783D',
    cptn: 'CAPTAIN: SANJU SAMSON ',
    tropies: 'Tropies:🏆',

    img: 'https://i.pinimg.com/736x/c1/28/07/c12807aaf650f43a0aa9720dd64a14d5.jpg',
    sound: 'keshbalau.mp3'

  },
   {
    team: 'MI',
    fname: 'MUMBAI INDIANS',
    primary: 'blue',
    secondary: '#003E82',
    box1clr: '#01274D',
    trophies: '5',
    cptn: 'CAPTAIN: HARDIK PANDYA ',
    tropies: 'Tropies:🏆🏆🏆🏆🏆',

     img: 'https://i.pinimg.com/736x/2e/82/b2/2e82b229b9eef3c8fe1baa7970c99610.jpg',
     
    sound: 'paisahau.mp3'

  },
   {
    team: 'SRH',
    fname: 'SUNRISERS HYEDRABAD',
    primary: 'white',
    secondary: '#EC721F',
    box1clr: '#C3282F',
    cptn: 'CAPTAIN: PAT CUMMINS ',
    tropies: 'Tropies:🏆',
     sound: 'Bole-Jo-Koyal-Bago-Me.mp3',
     img: 'https://i.pinimg.com/736x/81/30/26/813026418f3ec75b2a6298fb3e81f0e0.jpg',
    sound: 'chambalau.mp3'
     
  },
  {
     team: 'DC',
    primary: 'white',
    secondary: '#282969',
    box1clr: '#DA1724',
    fname: 'DEHLI CAPITAL',
    cptn: 'CAPTAIN: AXAR PATEL',
    tropies: 'Tropies:🤡',
    img: 'https://i.pinimg.com/736x/aa/47/3f/aa473f6551cbabe358b59834382a407f.jpg',
    sound: 'daru_badnaam.mp3'

  },
  {
     team: 'KKR',
    fname: 'KOLKATA KNIGHT RIDERS',
    primary: 'white',
    box1clr: '#D6AC5A',
    secondary: '#301D3D',
    cptn: 'CAPTAIN: AJINKYA RAHANE ',
    tropies: 'Tropies:🏆🏆🏆',
    img: 'https://i.pinimg.com/736x/f7/b5/58/f7b55823246e24db47755122401ae1e4.jpg',
    sound: 'badsaau.mp3'

  },
  {
     team: 'PBKS',
    fname: 'PUNJAB KINGS',
    primary: 'white',
    secondary: '#DDBD98',
    box1clr: '#D8001F',
    cptn: 'CAPTAIN: SHREYAS IYER ',
    tropies: 'Tropies:🤡',
    img: 'https://i.pinimg.com/736x/6a/90/75/6a9075c90746ca7d0f9de928546ef285.jpg',
    sound: 'arjanau.mp3'

  }

]

var teams = Math.floor(Math.random()*arr.length);
var bten = document.querySelector('button');
var dabba = document.querySelector('.box1');
var dabba2 = document.querySelector('.box2');

var main = document.querySelector('main')
var text = document.querySelector('h1')
var fname = document.querySelector('.fname')
var cptn = document.querySelector('.cptn')
var tropies = document.querySelector('.trop')


bten.addEventListener('click', function() {
var nums = Math.floor(Math.random()*arr.length);
   text.innerHTML = arr[nums].team
   fname.innerHTML = arr[nums].fname
   cptn.innerHTML = arr[nums].cptn
   cptn.style.color = "white"
tropies.innerHTML = arr[nums].tropies

  dabba.style.backgroundImage = `url(${arr[nums].img})`
  dabba.style.backgroundSize = "cover";
  dabba.style.backgroundPosition = "center";
  dabba.style.backgroundRepeat = "no-repeat";  
  dabba2.style.backgroundColor = arr[nums].box1clr

  main.style.backgroundColor = arr[nums].secondary
  // dabba2.style.backgroundColor = arr[nums].secondary

// main.style.backgroundImage = `url(${arr[nums].bcgimg})`
// main.style.backgroundSize = "cover";
// main.style.backgroundPosition = "center";
// main.style.backgroundRepeat = "no-repeat";

     const audioPlayer = document.getElementById('audioPlayer');
    audioPlayer.src = arr[nums].sound;
    audioPlayer.load(); // Reload the audio with the new source
    audioPlayer.play();


  
  console.log(arr[nums].team)
  
})
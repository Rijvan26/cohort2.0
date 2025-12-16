const reels = [
  {
    id: 1,
    username: "tech_raj",
    isFollowed: true,
    video: "vedio2.mp4",
    likeCount: 15400,
    isLiked: false,
    commentCount: 320,
    remixCount: 18,
    shareCount: 210,
    description: "Built a 3D card hover effect using vanilla CSS."
  },
  {
    id: 2,
    username: "designwithamna",
    isFollowed: false,
    video: "video35.mp4",
    likeCount: 8700,
    isLiked: true,
    commentCount: 140,
    remixCount: 9,
    shareCount: 88,
    description: "UI glow effect without using box-shadow 😮."
  },
  {
    id: 3,
    username: "frontend_ayush",
    video: "video4.mp4",
    isFollowed: true,
    likeCount: 23000,
    isLiked: false,
    commentCount: 600,
    remixCount: 33,
    shareCount: 310,
    description: "JS tips that actually improve your project."
  },
  {
    id: 4,
    username: "codebyriya",
    video: "vedio7.mp4",
    isFollowed: false,
    likeCount: 4500,
    isLiked: false,
    commentCount: 98,
    remixCount: 4,
    shareCount: 40,
    description: "Stop using random colors — use HSL."
  },
  {
    id: 5,
    username: "dev_harsh",
    video: "vedio6.mp4",
    isFollowed: true,
    likeCount: 12900,
    isLiked: true,
    commentCount: 220,
    remixCount: 12,
    shareCount: 190,
    description: "CSS animation that feels 'premium'."
  },
  {
    id: 6,
    username: "jsbyme",
    video: "video5.mp4",

    isFollowed: false,
    likeCount: 5600,
    isLiked: false,
    commentCount: 110,
    remixCount: 7,
    shareCount: 55,
    description: "One-line JS tricks nobody talks about."
  },
  {
    id: 7,
    username: "ux_manish",
    video: "video4.mp4",

    isFollowed: true,
    likeCount: 19800,
    isLiked: true,
    commentCount: 480,
    remixCount: 22,
    shareCount: 240,
    description: "How to make your UI look expensive."
  },
  {
    id: 8,
    username: "coderitika",
    isFollowed: false,
    likeCount: 3200,
    isLiked: false,
    commentCount: 60,
    remixCount: 3,
    shareCount: 22,
    description: "Pure CSS loader — no images, no SVG."
  },
  {
    id: 9,
    username: "webwithadi",
    isFollowed: true,
    video: "video3.mp4",
    likeCount: 7200,
    isLiked: true,
    commentCount: 150,
    remixCount: 10,
    shareCount: 95,
    description: "GSAP + ScrollTrigger mini demo."
  },
  {
    id: 10,
    video: "video1.mp4",
    username: "ri_jvan",
    isFollowed: false,
    likeCount: 30500,
    isLiked: true,
    commentCount: 980,
    remixCount: 45,
    shareCount: 410,
    description: "My new HTML/CSS project — super clean UI."
  }
];

var allreels = document.querySelector(".all-reels")


function adddata() {
   var sum = ''
reels.forEach(function(elem,idx){
  sum = sum + ` <div class="reel">
          
           <video autoplay muted src="${elem.video}"></video>
          
          <div class="bottom">
        <div class="user">
            <img src="https://i.pinimg.com/736x/91/d7/e4/91d7e401c58272812597805385de6e6c.jpg" alt="">

            <h4>${elem.username}</h4>
          <button id="${idx}" class="follow">${elem.isFollowed?'unfollow':'Follow'}</button>
        </div>
        <div class="desc">
          <p>${elem.description}</p>
        </div>
        <div class="right">
        <div id="${idx}" class="like">
            <h4>${elem.isLiked?'<i class="ri-heart-3-fill"></i>':'<i class="ri-heart-line">'}</i></h4>
          <h6>${elem.likeCount}</h6>
        </div>
          <div class="comment">
            <h4><i i class="ri-question-answer-line"></i></h4>
          <h6>${elem.commentCount}</h6>
          </div>
          <div class="remix">
            <h4><i id="remixi" class="ri-git-pull-request-line"></i></h4>
            <h6>${elem.remixCount}</h6>
          </div>
         <div class="share">
           <h4><i class="ri-share-forward-line"></i></h4>
           <h6>${elem.shareCount}  </h6>
         </div>
         <div class="thrdot">
          <h4><i class="ri-more-2-fill"></i></h4>
         </div>
        </div>
        </div>
        </div>`
})

allreels.innerHTML = sum;

}

adddata()

allreels.addEventListener("click", function(dets){
if (dets.target.className = "like") {

  if (!reels[dets.target.id].isLiked) {
    reels[dets.target.id].likeCount++
  reels[dets.target.id].isLiked = true
  } else {
   reels[dets.target.id].likeCount--
   reels[dets.target.id].isLiked = false
  }
} else {
if (dets.target.className = "follow") {
   if (!reels[dets.target.id].isFollowed) {
    reels[dets.target.id].isFollowed = true
  } else {
   reels[dets.target.id].isFollowed = false
  }
}
}
 console.log(dets.target.className);
 

adddata()
  console.log(reels[dets.target.id].likeCount);
  
})

//  if ()
//   if (!reels[dets.target.id].isLiked) {
//     reels[dets.target.id].likeCount++
//   reels[dets.target.id].isLiked = true
//   } else {
//    reels[dets.target.id].likeCount--
//    reels[dets.target.id].isLiked = false
//   }
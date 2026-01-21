const answers = document.querySelectorAll(".fraction")
console.log("reached");
let hasBeenSelected = false;
let filled;

function highlight(){
  this.classList.add('highlightBorder');

  if(!hasBeenSelected){
    //selectshape
    hasBeenSelected = true;
    filled = this;
    console.log("works");
    if(filled.dataset.framework === "correct"){
      //check if shape is the smallest
      filled.removeEventListener('click', highlight);
      console.log("works3");
      //score+=20;
      //console.log("Score: " + score);
    }
    else {
      //not smallest shape
      hasBeenSelected=false;
      setTimeout(() => {
        filled.classList.remove('highlightBorder');
      }, 1500);
      console.log("works4");
      //score-=5;
      //console.log("Score: " + score);
    }
  }
}
answers.forEach(fraction => fraction.addEventListener('click', highlight))
console.log("reached2");

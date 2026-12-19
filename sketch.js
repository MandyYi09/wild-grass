let space=100
function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(10)
}

function draw() {
  background(0,88,0, 150);
  for(let x=0; x<width; x+=10){
    for(let y=0; y<height; y+=10){
      let numPick=random(10)
      let r=random(0,0)
      let g=random(10,255)
      let b=random(0,0)
      noStroke()
      fill(r,g,b,150)
      if(numPick<1){
        triangle(x,y,x+space*.35,y,x,y*.85)
      }else if(numPick<2){
        triangle(x,y,x+space,y+space,x,y+space/2)
      }
    }
  }
}

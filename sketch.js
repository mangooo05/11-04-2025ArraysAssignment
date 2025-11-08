let x,y,d;
let offSet = 0;
let numCircles = 10;
let lineSize;
let spacing;
let offSetAmount;
let colorPalette = ['#2F3538','#0B3C55','#266280','#4F8CAA','#87BBD5','#265D80','#85B4D4','#02436eff','#91AED6','#264B80'];
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);
  background('#013343');
  x = width/2;
  y = height/2;

  d = width;
  spacing = d/numCircles;
  offSetAmount = spacing;
  
}

function draw() {

d = width;
offSet = 0;
spacing = d/numCircles;
offSetAmount = spacing;

for (i = 0; i < numCircles; i++)
{
  stroke(1,51,67,10);
  strokeWeight(12);
  fill(colorPalette[i]);
  ellipse(x + offSet, y, d);
  d = d - spacing;

  offSet += offSetAmount;

  if(offSet > spacing || offSet < - spacing)
  {
    offSetAmount = offSetAmount = -1;
  }
}

mySign();

function mySign()
{
textFont('Times New Roman');
textSize(20);
fill('#88C3D6');
text('miranda perez',width-125,height-70);
}

}

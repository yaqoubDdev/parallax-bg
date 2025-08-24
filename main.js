/** @type {HTMLCanvasElement} */

// width == 256
// height == 224

const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');


canvas.width = 256;
canvas.height = 224;



let gameSpeed = 5;

class Layer {
  constructor(image, speedModefier) {
    this.x = 0;
    this.y = 0;
    this.width = 256;
    this.height = 224;
    
    
    this.image = image;
    this.speedModefier = speedModefier;
    this.speed = gameSpeed * this.speedModefier;
  }
  
  update(){
    this.speed = gameSpeed * this.speedModefier;
    
    if (this.x <= -this.width){
      this.x = 0;
    }
    
    this.x = Math.floor(this.x - this.speed);
  }
  
  draw(ctx){
    ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    ctx.drawImage(this.image, this.x + this.width, this.y, this.width, this.height);
  }
}

const l_1 = new Layer(layer_1, 0.2);
const l_2 = new Layer(layer_2, 0.25);
const l_3 = new Layer(layer_3, 0.45);

let layers = [l_1, l_2, l_3];



function animate() {
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  layers.forEach(layer => {
    layer.update();
    layer.draw(ctx);
  })
  
  
  
  
  requestAnimationFrame(animate);
}

animate();
class Spider{
  constructor(x,y,z,direction){
    this.x = x;
    this.y = y;
    this.z = z;
    this.direction = direction;

    this.amt = 0.02;

    this.a = 0;
    this.da = 1;

    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("material","src: #spiderskin");
    this.obj.setAttribute("height", 5);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);
  }

  move(){
    if(this.direction == "v"){
      this.z += this.amt;
    }
    else if(this.direction == "h"){
      this.x += this.amt;
    }

    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
  }
}
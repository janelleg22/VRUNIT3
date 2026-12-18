class Coin{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;

    this.a = 0;
    this.da = 1;
    this.flag = false;


    this.obj = document.createElement("a-cylinder");
    this.obj.setAttribute("material","src: #gold");
    this.obj.setAttribute("radius",.3);
    this.obj.setAttribute("height",.3);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("rotation",{x:90,y:0,z:90});


    this.obj.setAttribute("interact","");

    this.obj.addEventListener("click",()=>{
      this.flag = true;
      score++;
      score_text.setAttribute("value",`Score: ${score}`);

    });
    scene.append(this.obj)
  }
    spin(){
    this.a += this.da;
    this.obj.setAttribute("rotation",{x:90, y:0, z:this.a});
  }
    update(){
    if( this.flag ){
      this.obj.setAttribute("opacity",0);
    }
  }
}
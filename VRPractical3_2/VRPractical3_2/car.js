class Car{
  constructor(x,z){
    this.x = x;
    this.z = z;
    this.y = 1;
    this.r = 0;
    this.dr = 0.5;
    this.flag = false;

    let car = document.querySelector("#car");
    this.obj = car.cloneNode(true);

    this.obj.setAttribute("interact","");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})

    this.obj.addEventListener("click",()=>{
      this.flag = true;
    });
    scene.append(this.obj)
  }
  update(){
    if( this.flag ){
      this.z += this.dr;
      this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    }
    
  }
}
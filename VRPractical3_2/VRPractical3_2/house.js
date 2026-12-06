class House{
  constructor(x,z){
    this.x = x;
    this.z = z;
    this.y = 0;
    this.dy = 0.5;
    this.flag = false;

    let house = document.querySelector("#house");
    this.obj = house.cloneNode(true);

    this.obj.setAttribute("interact","");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})
    this.obj.setAttribute("rotation",{x:0,y:90,z:0});

    this.obj.addEventListener("click",()=>{
      this.flag = true;
    });
    scene.append(this.obj)
  }
  update(){
    if( this.flag && this.y > -10 ){
      this.y -= this.dy;
      this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z});
    }
    
  }
}
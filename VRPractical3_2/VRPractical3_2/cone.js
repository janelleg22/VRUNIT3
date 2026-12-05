class Cone{
  constructor(x,z){
    this.x = x;
    this.z = z;
    this.a = 0;
    this.da = 1;
    this.flag = false;

    let cone = document.querySelector("#cone");
    this.obj = cone.cloneNode(true);

    this.obj.setAttribute("interact","");
    this.obj.setAttribute("position",{x:this.x,y:0,z:this.z})

    this.obj.addEventListener("click",()=>{
      this.flag = true;
    });
    scene.append(this.obj)
  }
  update(){
    if( this.flag && this.a < 90 ){
      this.a += this.da;
      this.obj.setAttribute("rotation",{x:0,y:0,z:this.a});
    }
    
  }
}
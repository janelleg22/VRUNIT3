class Snowman{
  constructor(x,z){
    this.x = x;
    this.z = z;
    this.snow = false;

    this.obj = snowmanTemplate.cloneNode(true);
    this.obj.addEventListener("click", () => {
      this.snow = true;
    });

    this.obj.setAttribute("position",{x:x,y:0,z:z});
    scene.append(this.obj);
  }
  spin(){
    this.a += this.da;
    this.obj.setAttribute("rotation",{x:0, y:this.a, z:0});
  }
}
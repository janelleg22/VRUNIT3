class Door{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;

    this.a = 0;
    this.da = 1;
    this.drop = false;


    this.obj = document.createElement("a-box");
    this.obj.setAttribute("material","src: #door");
    this.obj.setAttribute("height", 2);
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    // this.obj.setAttribute("rotation",{x:90,y:0,z:90});
    scene.append(this.obj)


  }
}
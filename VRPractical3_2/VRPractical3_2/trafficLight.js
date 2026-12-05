class TrafficLight{
  constructor(x,z){
    this.x = x;
    this.z = z;
    this.y = 0;
    this.flag = false;

    let light = document.querySelector("#trafficLight");
    this.obj = light.cloneNode(true);
    this.obj.setAttribute("interact","");

    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})

    this.obj.addEventListener("mouseenter",()=>{
      this.flag = true;

      if(this.flag){
        this.obj.querySelector("#red").setAttribute("color","grey");
        this.obj.querySelector("#green").setAttribute("color","green");
      }
    });
    
    this.obj.addEventListener("mouseleave",()=>{
      this.flag = false;

      if(this.flag){
        this.obj.querySelector("#red").setAttribute("color","grey");
        this.obj.querySelector("#green").setAttribute("color","green");
      }
    });
    scene.append(this.obj)
  }

}
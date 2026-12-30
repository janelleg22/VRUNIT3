class Spider{
  constructor(x,y,z,direction){
    this.x = x;
    this.y = y;
    this.z = z;
    this.direction = direction;
    this.amt = 0.02;

    this.obj = document.createElement("a-entity");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("scale","0.12 0.12 0.12");

     // Eyes
    let eye1 = document.createElement("a-sphere");
    eye1.setAttribute("material","src: #spidereye");
    eye1.setAttribute("position","0.5 0.25 0.85");
    eye1.setAttribute("radius",0.175);
    this.obj.append(eye1);

    let eye2 = document.createElement("a-sphere");
    eye2.setAttribute("material","src: #spidereye");
    eye2.setAttribute("position","0.2 0.25 0.85");
    eye2.setAttribute("radius",0.25);
    this.obj.append(eye2);

    let eye3 = document.createElement("a-sphere");
    eye3.setAttribute("material","src: #spidereye");
    eye3.setAttribute("position","-0.2 0.25 0.85");
    eye3.setAttribute("radius",0.25);
    this.obj.append(eye3);

    let eye4 = document.createElement("a-sphere");
    eye4.setAttribute("material","src: #spidereye");
    eye4.setAttribute("position","-0.5 0.25 0.85");
    eye4.setAttribute("radius",0.175);
    this.obj.append(eye4);

        // Body
    let body1 = document.createElement("a-sphere");
    body1.setAttribute("material","src: #spiderskin");
    body1.setAttribute("position","0 0 0");
    this.obj.append(body1);

    let body2 = document.createElement("a-sphere");
    body2.setAttribute("material","src: #spiderskin");
    body2.setAttribute("position","0 0 -1.05");
    this.obj.append(body2);



    // Legs
    let leg1 = document.createElement("a-cylinder");
    leg1.setAttribute("material","src: #spiderskin");
    leg1.setAttribute("position","-1.3 0.5 0");
    leg1.setAttribute("radius",0.25);
    leg1.setAttribute("height",2.5);
    leg1.setAttribute("rotation","0 0 45");
    this.obj.append(leg1);

    let leg2 = document.createElement("a-cylinder");
    leg2.setAttribute("material","src: #spiderskin");
    leg2.setAttribute("position","1.3 0.5 0");
    leg2.setAttribute("radius",0.25);
    leg2.setAttribute("height",2.5);
    leg2.setAttribute("rotation","0 0 -45");
    this.obj.append(leg2);

    let leg3 = document.createElement("a-cylinder");
    leg3.setAttribute("material","src: #spiderskin");
    leg3.setAttribute("position","-1.3 0.5 -1.05");
    leg3.setAttribute("radius",0.25);
    leg3.setAttribute("height",2.5);
    leg3.setAttribute("rotation","0 0 45");
    this.obj.append(leg3);

    let leg4 = document.createElement("a-cylinder");
    leg4.setAttribute("material","src: #spiderskin");
    leg4.setAttribute("position","1.3 0.5 -1.05");
    leg4.setAttribute("radius",0.25);
    leg4.setAttribute("height",2.5);
    leg4.setAttribute("rotation","0 0 -45");
    this.obj.append(leg4);




    scene.append(this.obj);


  }

  move(){
    if(this.direction == "v"){
      this.x += this.amt;
    }
    else if(this.direction == "h"){
      this.z += this.amt;
    }

    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});

    for(let w of walls){
      if(distance(w.obj, this.obj) < 1){
        this.amt = -this.amt;
      }
    }

  }
}
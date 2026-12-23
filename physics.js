// Adaptive discrete collision substeps. A conservative bound for relative surface motion
// keeps thin collision shapes from skipping one another at typical simulated speeds.
export function stepPhysics(world,dt){
  let fastest=0,second=0;
  for(const body of world.bodies){
    if(body.mass<=0 || body.sleepState===2)continue;
    const surfaceSpeed=body.velocity.length()+body.angularVelocity.length()*body.boundingRadius;
    if(!Number.isFinite(surfaceSpeed))continue;
    if(surfaceSpeed>fastest){second=fastest;fastest=surfaceSpeed;}
    else if(surfaceSpeed>second)second=surfaceSpeed;
  }
  const substeps=Math.max(1,Math.min(96,Math.ceil((fastest+second)*dt/.035)));
  const h=dt/substeps;
  for(let i=0;i<substeps;i++)world.step(h);
  return substeps;
}

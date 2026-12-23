import * as THREE from 'three';
export function makeOutdoor(scene){
  const group=new THREE.Group();group.visible=false;scene.add(group);
  // Shader sky dome: real direction-based gradient and softly layered clouds.
  const sky=new THREE.Mesh(new THREE.SphereGeometry(170,32,20),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,fog:false,
    uniforms:{},vertexShader:`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vDir;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(vDir);float y=max(0.,d.y);vec3 col=mix(vec3(.83,.91,.97),vec3(.14,.49,.82),pow(y,.55));
    vec2 p=d.xz/(max(d.y,.08)+.35)*3.8;
    float n=noise(p)*.55+noise(p*2.1)*.28+noise(p*4.4)*.13+noise(p*9.)*.04;
    float cloud=smoothstep(.54,.70,n)*smoothstep(.015,.14,d.y);
    col=mix(col,vec3(.96,.98,1.),cloud*.88);float sun=pow(max(dot(d,normalize(vec3(-.5,.7,.4))),0.),170.);col=mix(col,vec3(1.,.96,.8),sun);
    gl_FragColor=vec4(col,1.);}`
  }));sky.frustumCulled=false;sky.renderOrder=-10;group.add(sky);
  // Outdoor testing apron and surrounding lawn, kept perfectly level physically.
  const concrete=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({color:0xc2c7c8,roughness:.95}));concrete.rotation.x=-Math.PI/2;concrete.position.y=.008;concrete.receiveShadow=true;group.add(concrete);
  const seams=new THREE.GridHelper(80,8,0x929c9c,0xa8b0af);seams.position.y=.017;group.add(seams);
  // Low hills on the horizon, beyond editable area. Decorative only.
  const hillMat=new THREE.MeshStandardMaterial({color:0x7f9e75,roughness:1,flatShading:true});
  for(let i=0;i<24;i++){const a=i*Math.PI/12;const hill=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),hillMat);hill.position.set(Math.cos(a)*82,-3,Math.sin(a)*82);hill.scale.set(14+5*Math.sin(i*1.4),7+3*Math.cos(i*1.3),12);group.add(hill)}
  return group;
}

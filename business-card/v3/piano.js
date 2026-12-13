// 그랜드 피아노 선화(직접 설계). 앞-왼쪽 위에서 본 정사영.
function pianoSVG({stroke='#fff', fill='#111', sw=1.3, height=150, lid=64, yaw=28, tilt=28}={}){
  const r=Math.PI/180,cy=Math.cos(yaw*r),sy=Math.sin(yaw*r),ct=Math.cos(tilt*r),st=Math.sin(tilt*r),S=6;
  const BB=[1e9,1e9,-1e9,-1e9];
  const P=(x,y,z)=>{const d=x*sy+z*cy,X=S*(x*cy-z*sy),Y=S*(-y*ct-d*st);
    BB[0]=Math.min(BB[0],X);BB[1]=Math.min(BB[1],Y);BB[2]=Math.max(BB[2],X);BB[3]=Math.max(BB[3],Y);return [X,Y]};
  const ctrl=[[10,3.4],[9.7,6.0],[8.0,8.0],[6.0,10.0],[4.8,13.0],[3.8,15.6],[2.2,16.9],[0.6,16.8],[0,16.0]];
  const pts=[[0,0],[10,0]];
  for(let i=0;i<ctrl.length-1;i++){const p0=ctrl[Math.max(i-1,0)],p1=ctrl[i],p2=ctrl[i+1],p3=ctrl[Math.min(i+2,ctrl.length-1)];
    for(let t=0;t<1;t+=0.125){const t2=t*t,t3=t2*t;pts.push([0,1].map(k=>0.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3)))}}
  pts.push(ctrl[ctrl.length-1]);
  const th=lid*r,H=2.6,LEG=7.2;
  const path=a=>'M'+a.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join('L')+'Z';
  const line=(a,b,w=sw)=>`<path d="M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
  const s=`stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"`;
  const poly=(a)=>`<path d="${path(a)}" fill="${fill}" ${s}/>`;
  const leg=(x,z,w=0.7)=>{const a=[P(x,-H,z),P(x+w,-H,z),P(x+w,-H-LEG,z),P(x,-H-LEG,z)];return poly(a)};
  let g='';
  g+=leg(2.4,14.2);                                    // 꼬리 다리
  const top=pts.map(([x,z])=>P(x,0,z)),bot=pts.map(([x,z])=>P(x,-H,z));
  g+=poly(bot);
  for(let i=0;i<pts.length-1;i++)g+=`<path d="${path([top[i],top[i+1],bot[i+1],bot[i]])}" fill="${fill}" stroke="${fill}" stroke-width="${sw}"/>`;
  g+=poly(top);
  [[0,0],[10,0],[0,16]].forEach(([x,z])=>g+=line(P(x,0,z),P(x,-H,z)));
  // 안쪽 림 선
  g+=`<path d="${path(pts.map(([x,z])=>P(0.45+x*0.91,0,0.55+z*0.93)))}" fill="none" stroke="${stroke}" stroke-width="${sw*0.55}" opacity=".5"/>`;
  // 뚜껑 받침대
  g+=line(P(8.6,0,7.2),P(8.6*Math.cos(th)*0.92+0.2,8.6*Math.sin(th)*0.92,7.2));
  // 뚜껑(왼쪽 경첩 기준으로 들어 올림)
  g+=poly(pts.map(([x,z])=>P(x*Math.cos(th),x*Math.sin(th)+0.12,z)));
  // 건반 블록
  const ky=-1.0,kz=-2.7;
  g+=poly([P(-0.25,ky,kz),P(10.25,ky,kz),P(10.25,-H,kz),P(-0.25,-H,kz)]);
  g+=poly([P(-0.25,ky,kz),P(10.25,ky,kz),P(10.25,ky,0),P(-0.25,ky,0)]);
  const n=26,a0=0.25,a1=9.75,w=(a1-a0)/n;
  for(let i=1;i<n;i++)g+=line(P(a0+i*w,ky,kz),P(a0+i*w,ky,-0.1),sw*0.4);
  for(let i=0;i<n-1;i++){if(![0,1,3,4,5].includes(i%7))continue;const x=a0+(i+1)*w-w*0.3;
    g+=`<path d="${path([P(x,ky,-1.15),P(x+w*0.6,ky,-1.15),P(x+w*0.6,ky,-0.1),P(x,ky,-0.1)])}" fill="${stroke}"/>`}
  g+=leg(0.1,-1.6); g+=leg(9.2,-1.6);                  // 앞 다리
  const m=sw*2,vb=[BB[0]-m,BB[1]-m,BB[2]-BB[0]+2*m,BB[3]-BB[1]+2*m];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(v=>v.toFixed(1)).join(' ')}" height="${height}" width="${(height*vb[2]/vb[3]).toFixed(1)}" style="display:block">${g}</svg>`;
}

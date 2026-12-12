const TAU=Math.PI*2,{sin,cos,abs,min,max}=Math,cl=x=>max(0,min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x)),pulse=(t,a,b,r=.4)=>ease((t-a)/r)*ease((b-t)/r)
let seed=570,rand=()=>((seed=seed*16807%2147483647)/2147483647),dots=Array.from({length:650},()=>[rand(),rand(),rand(),rand()*TAU])
let i=0,time=0,run=true,music=false,last=0,hideTimer
const beats=[0,4.52,9.45,14.86,19.65,30.31],bg={},layers=[]
cv.width=960;cv.height=720
function canvas(w=960,h=720){let v=document.createElement('canvas');v.width=w;v.height=h;return v}
function disk(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function gradient(g,y,h,colors){let a=g.createLinearGradient(0,y,0,y+h);colors.forEach((v,j)=>a.addColorStop(j/(colors.length-1),v));return a}
function path(g,col,width){g.strokeStyle=col;g.lineWidth=width;g.stroke()}
function mark(g,s=342){g.translate(480,316);g.scale(s/24,s/24);g.translate(-12,-12)}
function backdrop(k){
 let v=canvas(),g=v.getContext('2d')
 if(k===0){let l=g.createRadialGradient(480,317,10,480,317,435);l.addColorStop(0,'#142444');l.addColorStop(.55,'#050a19');l.addColorStop(1,'#000');g.fillStyle=l;g.fillRect(0,0,960,720);return v}
 if(k===2)return v
 if(k===4){
  g.fillStyle='#001907';g.fillRect(0,0,960,720)
  g.strokeStyle='#164c2b'
  for(let n=0;n<12;n++){
   let x=480*(1-.89**n),y=x*310/480
   g.strokeRect(x,y,960-2*x,620-2*y)
  }
  for(let x of [0,960])for(let y of [0,620]){
   g.beginPath();g.moveTo(x,y);g.lineTo(480,310);g.stroke()
  }
  let lines=['const core = OpenAI.render(theme, depth);','OpenAI.animate(frame, time, depth);','gl.drawArrays(gl.TRIANGLES, 0, 6);','const tokens = OpenAI.stream(input);']
  g.font='11px monospace'
  for(let j=0;j<24;j++){
   let y=24+j*24
   for(let x of [0,770]){
    g.save();g.translate(x,y);g.transform(.77,(310-y)*(x?-1:1)/720,0,1,0,0);g.fillStyle='#61f9aa69';g.fillText(lines[(j+(x?1:0))%4],0,0,240);g.restore()
   }
  }
  g.fillStyle='#65d39960'
  for(let j=0;j<6;j++)for(let y of [18+17*j,601-17*j])g.fillText((lines[j%4]+'   ').repeat(4),125+j*39,y,710-78*j)
  g.fillStyle='#020c06';g.fillRect(0,619,960,101)
  g.fillStyle='#23df75';g.fillRect(0,619,960,1)
  g.font='bold 15px monospace';g.fillStyle='#83ffba'
  g.fillText('> OpenAI --wear code',18,638)
  g.fillText('> OpenAI --all',501,702)
  g.fillRect(630,690,8,14)
  g.font='12px monospace';g.fillStyle='#98c3ae'
  ;['✓ math   282 symbols packed','✓ mech   16 gears in mesh','✓ art    240 impasto strokes','✓ code   2,951 lines of its own source'].forEach((line,j)=>g.fillText(line,18,656+j*18))
  g.fillText('depth 0',885,636)
 }else g.drawImage(bg[k],0,0)
 g.beginPath();g.moveTo(260,530);g.lineTo(260,420);g.lineTo(341,251);g.lineTo(350,110);g.lineTo(610,110);g.lineTo(623,264);g.lineTo(694,412);g.lineTo(694,522);g.closePath();if(k===4){g.beginPath();g.rect(195,114,600,400)}g.clip()
 if(k===1){
 g.fillStyle=gradient(g,110,420,['#fafafa','#f4f7fa','#eef2f6']);g.fillRect(0,0,960,720)
 g.fillStyle='#8095ab15';for(let j=0;j<960;j+=26){g.fillRect(j,0,1,720);g.fillRect(0,j,960,1)}
 }else if(k===3){
 g.fillStyle=gradient(g,100,430,['#0f2152','#173478','#294e8a']);g.fillRect(0,0,960,720)
 for(let [x,y,z] of dots){g.beginPath();let u=245+x*460,w=100+y*430;g.moveTo(u,w);g.lineTo(u+35,w+14*sin(u/48+w/80));path(g,['#305593','#102963','#557fc3','#142c67'][Math.floor(z*4)],7)}
 }else{g.fillStyle='#001907';g.fillRect(0,0,960,720);g.fillStyle='#23ff76';g.font='bold 209px monospace';g.fillText('{',182,374);g.fillText('}',653,374);g.strokeStyle='#184625';for(let j=0;j<5;j++)g.strokeRect(280+j*40,120+j*40,400-j*80,400-j*80)}
 return v
}
const mask=canvas(),mc=mask.getContext('2d');mark(mc);mc.fill(logo)
const pixels=mc.getImageData(0,0,960,720).data,parts=[]
for(let y=144;y<490;y+=10)for(let x=308;x<653;x+=10)if(pixels[(y*960+x)*4+3])parts.push([x,y,rand(),rand()*TAU])
const wheelCache={}
function wheel(n,light){
 let key=n+'_'+light
 if(wheelCache[key])return wheelCache[key]
 let v=canvas(200,200),g=v.getContext('2d');g.translate(100,100)
 g.beginPath();for(let j=0;j<n*4;j++){let a=j*TAU/(n*4),r=j%4<2?97:81;g.lineTo(cos(a)*r,sin(a)*r)}
 g.closePath()
 for(let j=0;j<6;j++){let a=j*TAU/6;g.moveTo(53*cos(a)+17,53*sin(a));g.arc(53*cos(a),53*sin(a),17,0,TAU)}
 g.moveTo(12,0);g.arc(0,0,12,0,TAU)
 g.fillStyle=gradient(g,-99,198,light?['#fff','#e8f1ff','#adbad0']:['#a8b7ce','#7687a5','#394961']);g.fill('evenodd');path(g,'#1c2639',1.8)
 return wheelCache[key]=v
}
function gear(g,x,y,r,t,lit=false,n=14){g.save();g.translate(x,y);g.rotate(t);g.drawImage(wheel(n,lit),-r,-r,r*2,r*2);g.restore()}
let mechanism
function machinery(g,t){
 if(mechanism===undefined){try{mechanism=buildMechanism(pixels)}catch(e){console.warn(e);mechanism=null}}
 if(mechanism)return mechanism(g,t,pulse(t,11,12.41,.49))
 g.fillStyle=gradient(g,0,720,['#262f40','#5a6980','#212939']);g.fillRect(0,0,960,720)
 for(let j=0;j<5;j++){
 g.fillStyle=gradient(g,65+j*120,13,['#142638','#b0bfd8','#1f2c46']);g.fillRect(0,65+j*120,960,13)
 for(let u=-1;u<9;u++){let x=u*132+j%2*66,y=j*119+29;gear(g,x,y,73,t*((u+j)%2?1:-1),u%4===1,16);disk(g,x,y,13,'#c6d2e3')}
 }
 for(let j=0;j<14;j++)gear(g,j*78,618,42,t*2)
 for(let y of [540,654]){g.fillStyle='#19263a';g.fillRect(0,y,960,39);for(let j=-1;j<66;j++){g.fillStyle=gradient(g,y,13,['#536579','#cfd5df','#475266']);g.fillRect(j*16+(t*110%16),y,13,13)}}
 g.save();mark(g);g.shadowColor='#172133';g.shadowBlur=14;g.fillStyle='#35455d';g.fill(logo);g.shadowBlur=0;g.strokeStyle='#f6fafc';g.lineWidth=.28;g.stroke(logo);g.clip(logo)
 for(let u=-1;u<12;u++)for(let j=0;j<13;j++)gear(g,u*2.15+j%2,2*j,1.22,((u+j)%2?1:-1)*t*2,true,10)
 g.restore();g.save();mark(g);g.fillStyle='#ffffff51';g.fill(logo);g.restore();gear(g,480,316,52,-t,true);disk(g,480,316,23,'#4298f4');disk(g,480,316,10,'#ffc969')
}
function pieces(g,t,k){
 let a=k===1?pulse(t,5.36,7.17,.54):pulse(t,15.72,17.42,.4)
 g.save();mark(g);g.globalAlpha=cl(1-a*5);g.lineWidth=.24;g.strokeStyle=k===1?'#050914':'#ffdf31';g.stroke(logo);g.fillStyle=k===1?'#202330':'#081748';g.fill(logo);g.restore()
 g.lineCap='round';g.font='bold 10px monospace'
 parts.forEach(([x,y,z,p],j)=>{
 let b=p+t*2.8,q=sin(a*Math.PI)*(60+z*140),u,v
 if(k===1){u=480+194*cos(b);v=282+52*sin(b)*(1+cos(b))+(z-.5)*29}
 else{u=90+780*z;v=298+72*sin(z*TAU+t*3)+cos(p)*26}
 u=x+(u-x)*a+q*cos(p);v=y+(v-y)*a+q*sin(p)
 if(k===1){g.fillStyle=j%3?'#10131c':'white';g.fillRect(u-6,v-6,12,12);g.fillStyle=j%3?'white':'black';g.fillText('Σπ01fxΩ'[j%7],u-3,v+3)}
 else{let dir=(1-a)*(Math.atan2(y-316,x-480)+1.57+.32*sin(t*4+p))+a*.54*cos(z*TAU+t*3);g.beginPath();g.moveTo(u,v);g.lineTo(u+14*cos(dir),v+14*sin(dir));path(g,['#ffca04','#ffef76','#ef3437','#fffaaf','#ffce21','#396abb'][j%6],6)}
 })
 if(k===1){
 g.fillStyle='#edf2f7';g.fillRect(245,615,442,90)
 for(let j=0;j<26;j++){g.fillStyle='#bac6d0';g.fillRect(250+j*16,696,12,-15-50*abs(sin(t*4+j*.38)*cos(j*.3)))}
 g.fillStyle=gradient(g,0,1,['#4480ff','#dd3753']);let h=g.createLinearGradient(364,0,596,0);h.addColorStop(0,'#2484ff');h.addColorStop(1,'#de2c4e');g.fillStyle=h;g.beginPath();g.roundRect(364,260,232,46,9);g.fill();g.fillStyle='white';g.font='bold 20px Georgia';g.textAlign='center';g.fillText('softmax(QKᵀ / √dₖ)V',480,290)
 }}
function render(k,t){
 let v=layers[k],g=v.getContext('2d');g.save();g.drawImage(bg['base'+k],0,0)
 if(k===0){
 g.save();mark(g,344);g.fillStyle=gradient(g,0,22,['#ff7025','#f5566e','#878bea','#348eff','#1684fa']);g.shadowColor='#248cff88';g.shadowBlur=25;g.fill(logo);g.clip(logo)
 let halo=g.createRadialGradient(5+3*sin(t*2),3,0,5,4,13);halo.addColorStop(0,'#ffe42a');halo.addColorStop(.45,'#70f474bb');halo.addColorStop(1,'#29c8ff00');g.fillStyle=halo;g.fillRect(0,0,24,24);g.restore()
 if(t>2&&t<4.6||t>28&&t<29.7)for(let [x,y,z,p] of dots.slice(0,90))disk(g,480+(x-.5)*570,320+(y-.5)*400+30*sin(p+t*5),z*4,'hsl('+p*57+' 90% 64%)')
 }else if(k===2)machinery(g,t)
 else if(k===4){
 g.save();mark(g);g.strokeStyle='#25ff82';g.lineWidth=.38;g.shadowColor='#12ff66';g.shadowBlur=9;g.stroke(logo);g.shadowBlur=0;g.clip(logo);g.fillStyle='#03110c';g.fillRect(0,0,24,24);g.font='.65px monospace'
 for(let j=0;j<42;j++){g.fillStyle=['#7bff89','#f0b689','#61d9ff','#fff'][j%4];g.fillText(['const response = await openai.responses.create({','  input: stream.map(token => token.text),','  animation.render(frame, time, depth);','  return new Float32Array(matrix);'][j%4].repeat(2),-4,j*.7-(t*3%2.8))}
 g.restore();for(let j=0;j<12;j++){g.save();g.translate(480,316);g.rotate(j*TAU/12+t*3);g.fillStyle='hsl('+j*30+' 90% 62%)';g.fillRect(11,-3,19,6);g.restore()}
 g.fillStyle='#021008';g.fillRect(496,640,458,22);g.font='12px monospace';g.fillStyle='#98c3ae';g.fillText('frame '+Math.floor(t*60)+'/1818',501,636);g.fillStyle='#1ded69';for(let j=0;j<36*cl((t-19.5)/5.8);j++)g.fillRect(505+j*12,646,9,9)
 }else pieces(g,t,k)
 if(k===1||k===4)for(let [x,y,z,p] of dots.slice(0,60)){g.save();g.translate(x*960,(y*720+t*35*z)%720);g.rotate(t+p);g.strokeStyle=k===1?'#21263099':'#51ff88';g.strokeRect(0,0,z*10,z*10);g.restore()}
 if(k===3)for(let [x,y] of [[160,76],[312,60],[504,73],[683,120],[790,311],[719,460],[230,460],[120,315]]){g.beginPath();g.arc(x,y,33,t*2+x,t*2+x+3.4);path(g,'#ffe458',4)}
 g.restore();return v
}
const gl=screenCanvas.getContext('webgl',{alpha:false,antialias:false}),out=gl?null:screenCanvas.getContext('2d')
let uni
if(gl){
 const program=gl.createProgram()
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
 shader(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 uv;void main(){uv=p*vec2(.5,-.5)+.5;gl_Position=vec4(p,0.,1.);}')
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv; uniform sampler2D img;uniform vec4 fx;
 void main(){
 vec2 q=uv-.5;
 float x=q.x;
 q.y=(q.y-.28*x*fx.x)/(1.+x*.61*fx.x);
 q.x=(x+.12*fx.x)/(1.+x*.61*fx.x);
 q*=1.-.23*fx.x;
 q.x+=sin(q.y*3.14)*.033*fx.y;
 vec2 p=fract(q*fx.z+.5);
 vec3 col=texture2D(img,p).rgb;
 col*=1.-.31*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(col,1.);}`)
 gl.linkProgram(program);gl.useProgram(program);let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 let loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);uni=gl.getUniformLocation(program,'fx')
}
function present(t){
 if(gl){gl.uniform4f(uni,mechanism?0:pulse(t,10.94,12.41,.55),pulse(t,.72,4.55,.3)*sin(t*12),1+2.7*pulse(t,20.6,22.37,.78),0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.drawArrays(gl.TRIANGLES,0,3)}
 else out.drawImage(cv,0,0)
}
screenCanvas.width=960;screenCanvas.height=720;if(gl)gl.viewport(0,0,960,720)
screenCanvas.style.objectFit='contain'
const shifts=[[.71,1.27,1,1],[1.27,1.98,3,-1],[1.98,2.52,4,-1],[2.52,2.99,2,1],[2.99,3.54,4,-1],[3.54,3.85,0,1],[3.85,4.24,2,1],[4.24,4.55,1,1],[8.49,9.52,2,-1],[13.62,14.89,3,1],[18.72,19.65,4,-1]]
function film(t){
 c.fillStyle='#000';c.fillRect(0,0,960,720)
 if(t>=25.24&&t<28.34){
 let scale=1+.64*ease((t-27.18)/1.08),off=cl((t-25.82)/1.34)*2*(1-ease((t-27.11)/.34))
 for(let j=0;j<4;j++){let v=render(j+1,t)
 let row=Math.floor(j/2),col=j%2,shift=ease(off)*480*(row?1:-1),rise=ease(off-1)*360
 for(let dx of [-960,0,960])for(let dy of [-720,0,720]){
 let u=col*480+shift+dx,w=row*360+rise+dy
 if(u>=960||u<=-480||w>=720||w<=-360)continue
 c.save();c.beginPath();c.rect(u,w,479,359);c.clip();c.drawImage(v,u+240*(1-scale),w+180*(1-scale),480*scale,360*scale);c.restore()}}
 }else if(t>=28.34&&t<29.55){
 let v=render(0,t),f=ease((t-28.68)/.84)
 c.drawImage(v,0,0);for(let y=0;y<6;y++)for(let x=0;x<6;x++){let q=cl(1.35*f-.35*((x*11+y*3)%7)/6);c.fillStyle='#030610';c.fillRect(300+60*x,136+60*y,61*(1-q),61*(1-q))}
 }else{
 let k=0
 for(let [a,b,n,dir] of shifts){if(t<a)break;if(t<b){
 let z=ease((t-a)/(b-a)),u=dir*z*960
 if(a>8&&a<10)u=-960*(z+.13*sin(z*TAU))
 c.drawImage(render(k,t),u,0);c.drawImage(render(n,t),u-dir*960,0)
 let line=u+(dir<0?960:0);c.shadowBlur=22;c.fillStyle=c.shadowColor=['#459cff','#ffcb26','#ff5050','#ffe433','#1fff76'][n];c.fillRect(line-3,0,6,720);c.shadowBlur=0;return
 }k=n}
 c.drawImage(render(t>=28.34?0:k,t),0,0)
 }}
function update(){
 let j=time>=28.34?0:time>=19.23?4:time>=14.28?3:time>=9?2:time>=4.46?1:0
 i=j;document.body.classList.toggle('light',i===1);$('small').textContent='0'+(i+1)+' / 05';$('h2').textContent=names[i];[...$('nav').children].forEach((b,j)=>b.className=i===j?'on':'')
}
function go(n){time=beats[(n+5)%5]+.05;audio.currentTime=time;update();film(time);present(time);wake()}
function wake(){clearTimeout(hideTimer);document.body.classList.remove('hide');if(run)hideTimer=setTimeout(()=>document.body.classList.add('hide'),2300)}
onpointermove=wake;onpointerdown=wake;onkeydown=e=>{wake();if(e.key=='ArrowLeft')prev.click();if(e.key=='ArrowRight')next.click();if(e.code=='Space'){e.preventDefault();play.click()}}
prev.onclick=()=>go(i-1);next.onclick=()=>go(i+1)
let start;screenCanvas.onpointerdown=e=>start=e.clientX;screenCanvas.onpointerup=e=>{if(abs(e.clientX-start)>45)go(i+(start>e.clientX?1:-1))}
function ui(){play.innerHTML='<span>'+icon(run?'M9 6V18M15 6V18':'M8 5L19 12L8 19Z')+'</span>';play.title=run?'Пауза':'Продолжить';sound.title=music?'Выключить звук':'Включить звук';sound.innerHTML=icon('M3 9H7L12 5V19L7 15H3Z '+(music?'M16 8Q20 12 16 16M19 5Q26 12 19 19':'M16 10L21 15M21 10L16 15'));wake();if(run&&music){audio.currentTime=time;audio.play().catch(()=>{music=false;ui()})}else audio.pause()}
sound.onclick=()=>{music=!music;ui()};play.onclick=()=>{run=!run;ui()}
function tick(now){
 let dt=(now-last)/1000;last=now
 if(run){
 time=music&&!audio.paused?audio.currentTime:(time+dt)%30.31
 film(time);present(time)
 if(!window.prevFrame||Math.floor(time*10)!==window.prevFrame){update();window.prevFrame=Math.floor(time*10)}
 play.style.setProperty('--p',time/30.31*100+'%')
 }
 requestAnimationFrame(tick)
}
Promise.all([1,3].map(async j=>{let img=bg[j]=new Image();img.src='bg'+j+'.jpg';await img.decode()})).then(()=>{
 names.forEach((name,j)=>{layers[j]=canvas();bg['base'+j]=backdrop(j);let b=document.createElement('button');b.title=name;b.onclick=()=>go(j);$('nav').append(b);let p=canvas(124,108);p.getContext('2d').drawImage(render(j,beats[j]+.1),0,0,124,108);b.style.backgroundImage='url('+p.toDataURL()+')'})
 update();ui();last=performance.now();requestAnimationFrame(tick)
})

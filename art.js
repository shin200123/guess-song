// 像素美術：所有圖都用小畫布畫，再放大顯示
const INK='#2b1a4a';
const THEMES={
 all:{sky:['#4b2f9e','#8244c4','#d254b4','#ff7f9e','#ffc07a'],sun:'#fff0b0',far:'#6a3aa8',near:'#3a2280',win:'#ffd95a',hill:'#35b58a',hill2:'#8cf0a8',main:'#ff5f98',dark:'#c22f72',lite:'#ffa6c6',type:'city'},
 70:{sky:['#4fb7e0','#85d3e6','#ffe9b0','#ffc983','#ff9f6b'],sun:'#fff6cf',far:'#7fb0a8',near:'#4f9480',win:'#ffe9b0',hill:'#69b045',hill2:'#b9e86a',main:'#e8743b',dark:'#ab4520',lite:'#ffb07e',type:'mount'},
 80:{sky:['#2a1766','#5b2496','#a82fa6','#ff4f9a','#ff9a6b'],sun:'#ffe14d',far:'#3b1c7a',near:'#1e1050',win:'#4de8ff',hill:'#1f1457',hill2:'#ff5fd0',main:'#8a4dff',dark:'#5524c2',lite:'#c19cff',type:'retro'},
 90:{sky:['#3f8cff','#68b0ff','#9bd3ff','#cdeeff','#fff3cf'],sun:'#fff',far:'#8cb8ee',near:'#4f7fd0',win:'#fff3a0',hill:'#3dbb6a',hill2:'#a5f08a',main:'#2f7df0',dark:'#174fb0',lite:'#8fc0ff',type:'city'},
 '00':{sky:['#18a7a8','#45cdb8','#93ecc6','#d8ffd6','#fff6c0'],sun:'#fff8d0',far:'#5cc5b4',near:'#1f8d8d',win:'#fff6a8',hill:'#2f9f5c',hill2:'#b7f27c',main:'#12a594',dark:'#08706a',lite:'#83ead6',type:'sea'},
 10:{sky:['#ff8fbf','#ffabc9','#ffc9d6','#ffe3dc','#fff3e0'],sun:'#fff',far:'#f2a0c0',near:'#d0709f',win:'#fff3c8',hill:'#f78fb8',hill2:'#ffd0e2',main:'#f2629a',dark:'#b8346b',lite:'#ffb4d2',type:'sakura'},
 20:{sky:['#0c1440','#182566','#2b3c94','#4f56bd','#8f6fd8'],sun:'#f4f1ff',far:'#1f2c78',near:'#0d1548',win:'#5ff2d0',hill:'#141b58',hill2:'#4fd0ff',main:'#2b5cff',dark:'#1634a8',lite:'#8daaff',type:'night'}};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

// 背景場景
function drawScene(cv,key){
 const t=THEMES[key],P=5,W=Math.ceil(innerWidth/P),H=Math.ceil(innerHeight/P);cv.width=W;cv.height=H;
 const g=cv.getContext('2d'),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},r=rnd(77);
 const band=Math.ceil(H*.8/t.sky.length);
 t.sky.forEach((c,i)=>{R(0,i*band,W,H,c);if(i)for(let y=0;y<6;y++)for(let x=(y%2)*(y<3?1:2);x<W;x+=y<2?2:y<4?3:5)R(x,i*band-1-y,1,1,c)});
 const mid=W>160?W*.8:W*.76;
 if(t.type==='night'||t.type==='retro'||key==='all')for(let i=0;i<W*H/260;i++)R(r()*W,r()*H*.45,1,1,r()>.7?t.win:'#fff');
 const S=t.type==='retro'?17:9,sy=t.type==='retro'?H*.62:H*.13,sx=t.type==='retro'?W/2:mid;
 for(let y=-S;y<=S;y++){const w=Math.round(Math.sqrt(S*S-y*y+S));if(t.type==='retro'&&y>0&&y%4<1.5)continue;R(sx-w,sy+y,w*2,1,t.sun)}
 if(t.type==='night')for(let y=-7;y<=7;y++){const w=Math.round(Math.sqrt(49-y*y));R(sx+4-w,sy-3+y,w*2,1,t.sky[0])}
 const cloud=(x,y,s)=>{R(x,y+4*s,18*s,3*s,'#ffffffdd');R(x+3*s,y+2*s,11*s,3*s,'#ffffffdd');R(x+6*s,y,6*s,3*s,'#ffffffdd');R(x+2*s,y+7*s,14*s,s,'#ffffff77')};
 if(!['night','retro'].includes(t.type)){cloud(W*.04,H*.07,1);cloud(W*.5,H*.22,1);cloud(W*-.04,H*.36,1);cloud(W*.84,H*.42,1)}
 const gy=Math.round(H*.86);
 if(t.type==='mount'||t.type==='sakura'){for(const [c,a,f,b] of [[t.far,16,13,26],[t.near,9,8,12]])for(let x=0;x<W;x++){const h=b+a*Math.abs(Math.sin(x/f+b))+(x%3?0:1);R(x,gy-h,1,h+20,c);if(c===t.far&&h>b+a*.82)R(x,gy-h,1,3,'#fff')}}
 else if(t.type==='sea'){R(0,gy-16,W,40,'#2fb9c9');for(let i=0;i<W/2;i++)R(r()*W,gy-15+r()*14,3+r()*5,1,'#b6fff0');const x=W*.2;R(x,gy-20,22,4,'#fff');R(x+3,gy-16,16,2,t.near);R(x+10,gy-36,1,16,INK);for(let i=0;i<13;i++)R(x+12,gy-35+i,i,1,'#ff6f8f')}
 else for(const [c,hm,w0,o] of [[t.far,38,11,1],[t.near,24,9,5]]){let x=-o;while(x<W){const w=w0+r()*7,h=12+r()*hm;R(x,gy-h,w,h+20,c);if(r()>.6)R(x+w/2,gy-h-5,1,5,c);for(let yy=gy-h+3;yy<gy-4;yy+=4)for(let xx=x+2;xx<x+w-2;xx+=3)if(r()>.5)R(xx,yy,1,2,t.win);x+=w+1}}
 for(let x=0;x<W;x++){const h=Math.round(4+2.5*Math.sin(x/11+1)+1.5*Math.sin(x/4));R(x,gy-h,1,H,t.hill);R(x,gy-h,1,2,t.hill2)}
 for(let i=0;i<W*(H-gy)/50;i++)R(r()*W,gy+2+r()*(H-gy),2,1,t.hill2+'88');
 if(t.type==='retro')for(let i=0;i<7;i++)R(0,gy+i*i*.8+2,W,1,t.hill2);
 const fl=['#ff6fa5','#ffe04d','#fff','#7fe0ff'];
 if(t.type!=='retro')for(let x=3;x<W;x+=7+r()*9){const y=gy+2+r()*(H-gy-5),c=fl[r()*4|0];R(x-1,y,3,1,c);R(x,y-1,1,3,c);R(x,y,1,1,'#ff9a2e');R(x,y+2,1,2,'#1f7a4d')}
 if(t.type==='sakura')for(let i=0;i<W/3;i++)R(r()*W,r()*H*.85,2,1,'#fff');
 // 彩色燈串
 for(let x=0;x<W;x++){const y=Math.round(3+5*Math.sin((x%46)/46*Math.PI));R(x,y,1,1,INK);if(x%8===4){R(x-1,y+1,3,3,['#ffe04d','#ff6fa5','#5ff2d0','#7fb8ff'][(x/8|0)%4]);R(x-1,y+1,1,1,'#fff')}}
}

// 橘貓：只畫左半邊，右半邊鏡射
const CAT={
 body:["...kk.......","..kook......","..kopok..bbb","..kopookbbBB",".kkooooobBkk",".koooooooood",".kooooooooos",".koooooooooo","bkoooooooooo","bBoooooooooo","bBoooooooooo","bBoooooooooo","bBooooooowww","bkoooooowwww",".koooooowwww",".kdoooooowww","..kddooooooo","...kkkkkkkkk","...kooowwwww","..koookwwwww","..koookwwwww","..kddokwwwww","...kkkkddddd","......kkkkkk"],
 col:{k:INK,o:'#ffa53a',d:'#e67a1f',s:'#e67a1f',p:'#ff8fb0',w:'#fff4dc',b:'#35e0d8',B:'#149ba6'}};
function drawCat(g,ox,oy,mood){
 const P=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(ox+x,oy+y,w,h)};
 CAT.body.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.'){P(x,y,CAT.col[c]);P(23-x,y,CAT.col[c])}}));
 for(const e of [5,16]){
  if(mood==='sing'||mood==='happy'){P(e,10,INK,3);P(e-(mood==='happy'?0:0),11,INK);P(e+2,11,INK)}
  else if(mood==='sad'){P(e,9,INK,3);P(e+1,10,INK,1,2);P(e+1,13,'#7fd8ff',1,2)}
  else{P(e,8,INK,3,5);P(e+1,9,'#fff',1,2)}
 }
 P(3,13,'#ff8fb0',3,1);P(18,13,'#ff8fb0',3,1);P(11,12,'#ff6f91',2);if(mood!=='idle')P(11,13,INK,2);
 if(mood==='happy'||mood==='sing'){P(10,14,INK,4);P(11,15,'#ff6f91',2)}else if(mood==='sad')P(10,15,INK,4);else{P(10,14,INK,4);P(9,13,INK);P(14,13,INK)}
}

// 舞台：cover 畫布，mood = idle / sing / happy / sad
function stage(cv,w,h){
 cv.width=w;cv.height=h;const g=cv.getContext('2d');const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,a|0,b|0)};
 const st={mood:'idle',key:'all'};let f=0,bars=Array(24).fill(3);const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function draw(){
  const t=THEMES[st.key],cx=w/2,fl=h-17,play=st.mood==='sing';
  R(0,0,w,h,'#241447');for(let y=0;y<fl;y+=4)for(let x=(y/4%2)*4;x<w;x+=8)R(x,y,4,4,'#2c1a57');
  // 等化器
  const n=Math.floor(w/5);for(let i=0;i<n;i++){const k=i%24;if(play)bars[k]+=((6+Math.random()*(h*.55))-bars[k])*.6;else bars[k]+=((4+3*Math.sin(i*.9+f*.25))-bars[k])*.3;
   for(let y=0;y<bars[k];y+=3)R(i*5+1,fl-3-y,4,2,y>h*.38?'#ff5f98':y>h*.2?'#ffd84a':t.lite)}
  // 聚光燈
  g.globalAlpha=play?.3:.16;for(const [x0,d] of [[w*.14,1],[w*.86,-1]]){const sw=play?Math.sin(f*.5)*6:0;for(let y=0;y<fl+6;y++)R(x0+d*y*(cx-w*.14)/fl-3-y*.16+sw,y,6+y*.32,1,play?['#ffe86b','#7ff5ff','#ff9ad0'][f>>2&3]||'#fff':'#fff6c8')}g.globalAlpha=1;
  // 地板
  R(0,fl,w,h,t.dark);R(0,fl,w,2,t.lite);for(let x=-2;x<w/8+1;x++)for(let y=0;y<4;y++)if((x+y)%2)R(x*8+(y*2),fl+3+y*4,8,4,t.main);
  // 喇叭
  for(const x of [3,w-19]){const b=play&&f%2;R(x,fl-25,16,31,INK);R(x+1,fl-24,14,29,t.main);R(x+1,fl-24,14,2,t.lite);R(x+4-b,fl-19-b,8+2*b,8+2*b,INK);R(x+6,fl-17,4,4,'#ffe04d');R(x+3-b,fl-8-b,10+2*b,10+2*b,INK);R(x+6,fl-5,4,4,'#ffe04d')}
  // 影子與貓
  const hop=play?(f%4<2?-4:0):st.mood==='happy'?-Math.abs(Math.round(7*Math.sin(f*.7))):(f%12<6?0:-1);
  g.globalAlpha=.4;R(cx-11,fl+4,22,3,INK);g.globalAlpha=1;drawCat(g,cx-12|0,fl-18+hop,st.mood==='idle'&&f%26>24?'sing':st.mood);
  if(play||st.mood==='happy')for(let i=0;i<4;i++){const a=(f*2+i*17)%(h*.8|0),x=cx+(i%2?20+i*3:-25-i*2)+Math.sin((f+i*5)*.4)*3,y=fl-8-a,c=['#ffe04d','#7ff5ff','#ff9ad0','#a5f08a'][i];if(y>4){R(x,y,4,3,c);R(x+3,y-6,1,7,c);R(x+4,y-6,2,2,c)}}
  if(st.mood==='sad'){const cy=fl-35;R(cx-15,cy+3,30,5,'#8f9ad0');R(cx-10,cy,18,4,'#a9b4e6');for(let i=0;i<7;i++)R(cx-13+i*4,cy+9+(f*3+i*5)%9,1,2,'#7fd8ff')}
  // 布幕
  for(let x=0;x<w;x++){const d=3+Math.round(3*Math.abs(Math.sin(x/8*Math.PI/2)));R(x,0,1,d+3,x%4<2?t.main:t.dark);R(x,d+3,1,1,'#ffe04d')}
  f++}
 draw();if(!still)setInterval(()=>{if(!document.hidden&&cv.offsetParent&&!cv.hidden)draw()},125);
 return Object.assign(st,{draw,resize(){w=cv.width;h=cv.height;draw()}})}

// 年代圖示 16x14
function icon(key){const c=mk(18,16),g=c.getContext('2d'),t=THEMES[key],R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
 const D={
 all(){R(8,0,2,16,INK);R(1,6,16,4,INK);const y=[[8,1,2],[7,3,4],[6,5,6],[2,6,14],[3,8,12],[5,10,8],[4,12,4],[10,12,4]];y.forEach(a=>{R(a[0]-1,a[1]-1,a[2]+2,4,INK)});y.forEach(a=>R(a[0],a[1],a[2],2,'#ffd84a'));R(8,2,1,4,'#fff');R(6,8,2,2,INK);R(10,8,2,2,INK)},
 70(){R(12,0,1,5,INK);R(0,4,18,12,INK);R(1,5,16,10,'#e8743b');R(1,5,16,2,'#ffb07e');R(2,8,6,6,INK);R(3,9,4,4,'#ffe9b0');R(10,8,6,3,'#fff4dc');R(12,8,1,3,'#e0304a');R(10,12,2,2,INK);R(14,12,2,2,INK)},
 80(){R(0,2,18,13,INK);R(1,3,16,11,'#c19cff');R(2,4,14,7,'#fff4dc');R(2,4,14,2,'#ff5fd0');R(4,7,10,3,INK);R(5,7,2,2,'#fff');R(11,7,2,2,'#fff');R(5,12,8,2,'#5524c2')},
 90(){const q=[6,10,12,14,16,16,16,16,16,16,14,12,10,6];q.forEach((w,y)=>{R(9-w/2-1,y+1,w+2,1,INK);R(9-w/2,y+1,w,1,y<7?'#e6f0ff':'#a9c4f5')});R(6,0,6,1,INK);R(6,15,6,1,INK);R(4,3,3,2,'#ff9ad0');R(11,10,3,2,'#7ff5d0');R(11,3,3,2,'#ffe86b');R(6,6,6,5,INK);R(8,7,2,3,'#3f8cff')},
 '00'(){R(3,0,12,16,INK);R(4,1,10,14,'#f4fffb');R(5,2,8,5,'#12a594');R(6,3,4,1,'#d8ffd6');R(6,5,5,1,'#83ead6');R(6,8,6,6,'#b8d8d2');R(8,10,2,2,'#f4fffb')},
 10(){R(3,0,12,16,INK);R(4,1,10,14,'#f2629a');R(5,2,8,9,'#fff');R(8,4,1,5,'#b8346b');R(9,4,3,1,'#b8346b');R(6,7,3,2,'#b8346b');R(8,12,2,2,'#fff')},
 20(){R(3,1,12,2,INK);R(1,3,3,7,INK);R(14,3,3,7,INK);R(4,2,10,1,'#5ff2d0');R(0,8,6,8,INK);R(12,8,6,8,INK);R(1,9,4,6,'#4f7dff');R(13,9,4,6,'#4f7dff');R(2,10,1,3,'#c7d6ff');R(14,10,1,3,'#c7d6ff')}};
 D[key]();return c.toDataURL()}

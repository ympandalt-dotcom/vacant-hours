// ---------- The east side of the Backrooms: x 156 to 228, z 4 to 134 ----------
function backrooms(L){const s=STY,Y=[1,.9,.55],W=[1,.76,.45],P=s.hall.w,hole={...s.pit,c:s.hall.c},
 low={w:P,wm:M.plaster,f:P,fm:M.plaster,c:s.hall.c,cm:M.ceil}, // half walls: the top is painted like the sides
 trim=(x0,z0,x1,z1,y)=>{for(const h of y){for(const z of[z0+.03,z1-.03])L.box((x0+x1)/2,h,z,x1-x0,.09,.06,[.36,.31,.15]);for(const x of[x0+.03,x1-.03])L.box(x,h,(z0+z1)/2,.06,.09,z1-z0,[.36,.31,.15])}},
 lamps=(x0,z0,x1,z1,gx,gz,I,col=Y,dead=0)=>{let k=0;for(let z=z0;z<z1;z+=gz)for(let x=x0;x<x1;x+=gx)if(L.open(x,z)&&(!dead||++k%dead))L.light(x+.5,z+.5,col,I,11,'panel')},
 boxes=(x,z,n)=>{for(let k=0;k<n;k++){const w=.6+k%3*.12,y=k<3?0:k<5?.62:1.24,dx=k<3?(k-1)*.78:k<5?(k-3.5)*.8:0;L.box(x+dx,y+.31,z+(k%2)*.07,w,.6,.6,[.4,.27,.13],0,(k%3-1)*.12);L.box(x+dx,y+.615,z+(k%2)*.07,.09,.012,.6,[.55,.44,.26],0,(k%3-1)*.12)}L.solid(x-1.1,z-.4,x+1.1,z+.45,0,n>5?1.9:n>3?1.25:.62)};
 // 1. Open office: one huge low room, rows of square pillars, half walls that never quite make a room
 L.carve(158,6,200,46,s.hall,0,3.7);for(let z=11;z<44;z+=8)for(let x=164;x<198;x+=8)L.fill(x,z,x+1,z+1);
 for(const[a,b,c,d]of[[160,15,172,16],[172,15,173,22],[180,9,181,20],[181,19,190,20],[160,27,161,38],[161,37,169,38],[177,27,190,28],[189,28,190,37],[176,35,177,43],[177,42,186,43],[194,10,195,16],[194,32,195,41]])L.carve(a,b,c,d,low,1.12,3.7);
 lamps(161,8,199,46,9,8,.85,Y,7);boxes(184.5,16.6,6);boxes(163.6,35.4,4);boxes(197.4,43.6,5);prop.chair(L,186.4,0,31,2);prop.chair(L,168,0,41,1);
 for(let k=0;k<9;k++)L.box(172+k*1.02,.03,24.4+Math.sin(k*.9)*.5,1.1,.035,.035,[.02,.02,.02],0,-Math.cos(k*.9)*.42);
 // 2. Arcade room: tall yellow hall with stripes, cut by two walls of arches
 L.carve(203,6,227,46,s.hall,0,5);trim(203,6,227,46,[2.7,3.5,.12]);
 for(const z of[18,32]){L.fill(203,z,227,z+1);for(let x=204;x<226;x+=5){L.carve(x,z,x+3,z+1,s.hall,0,3.3);arch(L,'z',z,x,x+3,3.3,P,M.plaster)}for(let x=203.5;x<227;x+=5)L.box(x,4.1,z+.5,.7,1.8,1.3,P,M.plaster)}
 lamps(206,9,227,46,9,9,.95,Y,0);prop.sofa(L,225.4,0,25.5,3,[.24,.22,.13]);prop.lamp(L,225.6,27.8,0);L.sbox(208,0,40,2.6,1.1,2.6,P,M.plaster);L.sbox(208,1.1,40,1.3,.8,1.3,P,M.plaster);
 // 3. Long corridor behind both, with doors that open on plaster
 L.carve(158,48,227,51,s.hall,0,2.9);for(let x=165;x<226;x+=9)prop.door(L,x,0,50.93,'z',[.5,.44,.24]);lamps(162,49,227,50,13,9,.7,Y,4);
 // 4. The sunken carpet: steps down on every side to one chair
 L.carve(158,53,186,84,s.hall,0,6.5);for(let k=1;k<=5;k++)L.carve(161+k,56+k,183-k,81-k,s.hall,-.36*k,6.5);
 for(const[x,z]of[[169,64],[174,64],[169,72],[174,72]])L.fill(x,z,x+1,z+1);lamps(162,57,186,84,9,11,.85,Y,0);prop.chair(L,172,-1.8,69,0);L.lights.push({x:172,z:69,col:W,I:.6,r:8});
 // 5. Pillar forest: too tall, too many pillars, not enough lamps
 L.carve(189,53,227,84,s.hall,0,7.5);for(let z=56;z<82;z+=5)for(let x=192;x<225;x+=5)if((x*7+z*3)%11)L.fill(x,z,x+2,z+2);lamps(190,54,227,84,10,10,.95,Y,4);
 // 6. Low maze: tight halls under a ceiling you could touch
 halls(L,158,88,199,132,s.hall,2.5,7117,{n:6,I:.75,gap:10,dark:.3});L.carve(172,104,184,116,s.hall,0,2.5);trim(172,104,184,116,[]);boxes(174.2,114.8,5);prop.tv(L,182.6,0,114.8,2,1);L.light(178,110,W,.6,9,'panel');
 // 7. Hole room: square pits in rows, a path between them
 L.carve(202,88,227,132,s.hall,0,4.2);for(let z=93;z<128;z+=7)for(let x=205;x<224;x+=6){if((x+z)%5===0)continue;L.carve(x,z,x+3,z+3,hole,-9,4.2);for(const q of[-.05,3.05]){L.box(x+1.5,.04,z+q,3.2,.1,.12,[.82,.76,.55]);L.box(x+q,.04,z+1.5,.12,.1,3.2,[.82,.76,.55])}}lamps(204,90,227,132,10,7,.75,Y,5);
 // ways through
 for(const[a,b,c,d,h]of[[154,12,159,15,3],[154,40,159,43,3],[154,66,159,69,3],[154,94,159,97,2.5],[154,124,159,127,2.5],[199,12,204,15,3],[199,38,204,41,3],[170,45,173,49,2.9],[213,45,216,49,2.9],[164,50,167,54,2.9],[180,50,183,54,2.9],[208,50,211,54,2.9],[185,57,190,60,3],[185,78,190,81,3],[166,83,169,89,2.5],[179,83,182,89,2.5],[196,83,199,89,2.5],[212,83,215,89,3],[198,98,203,101,2.5],[198,120,203,123,2.5]])for(let z=b;z<d;z++)for(let x=a;x<c;x++)if(!L.open(x,z))L.carve(x,z,x+1,z+1,s.hall,0,h);
 // keep the mouths of the ways clear of maze walls
 for(const[x,z]of[[159,94],[159,124],[196,98],[196,120],[166,89],[179,89],[196,89]])L.carve(x,z,x+3,z+3,s.hall,0,2.5);for(const[x,z]of[[153,12],[153,40],[153,66],[153,94],[153,124]])L.carve(x,z,x+2,z+3,s.hall,0,3.6);
 L.subject('office',184.5,.9,16.6,14);L.subject('sunken',172,-1,69,18);L.subject('holes',214,0,110,16)}

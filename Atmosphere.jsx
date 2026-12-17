import React,{useEffect,useRef} from 'react'
export default function Atmosphere(){
 const ref=useRef()
 useEffect(()=>{
 const canvas=ref.current,c=canvas.getContext('2d'),host=canvas.parentNode
 let w,h,x=0,y=0,tx=0,ty=0,id
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const dust=Array.from({length:205},()=>[Math.random(),Math.random(),Math.random()+.15])
 const rocks=[[.53,.14,10],[.62,.32,5],[.93,.61,19],[.45,.75,8],[.77,.68,6],[.87,.23,11],[.55,.59,5],[.39,.21,5],[.04,.78,15],[.68,.84,12]]
 const vertices=[[0,-1.8,.15],[.8,-.1,0],[0,.42,.7],[-.52,0,.1],[0,.12,-.7],[.26,1.45,-.2]]
 const faces=[[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,2,1],[5,3,2],[5,4,3],[5,1,4]]
 function frame(ms){
 const t=ms/1000
 x+=(tx-x)*.05;y+=(ty-y)*.05
 host.style.setProperty('--x',x*12+'px');host.style.setProperty('--y',y*10+'px')
 c.clearRect(0,0,w,h)
 for(const [a,b,d] of dust){
 c.fillStyle='rgba(142,255,195,'+(.34+.29*Math.sin(t*d+a*73))+')'
 c.beginPath();c.arc(a*w+Math.sin(t*.4+b*22)*11+x*36*d,((b-t*.018*d)%1+1)%1*h+y*30*d,d*1.45,0,7);c.fill()
 }
 rocks.forEach(([a,b,size],i)=>{
 let r=t*.32+i*2,s=Math.sin(r),q=Math.cos(r),k=size*Math.min(1.4,w/1100)
 c.save();c.translate(w*a+x*size*3,h*b+Math.sin(r*1.6)*14+y*size*2);c.rotate(i+t*.09)
 const p=vertices.map(([u,v,z])=>{let depth=z*q-u*s,scale=k*5/(5-depth);return [(u*q+z*s)*scale,v*scale,depth]})
 const depth=f=>f.reduce((v,j)=>v+p[j][2],0)
 ;[...faces].sort((a,b)=>depth(a)-depth(b)).forEach(f=>{
 c.beginPath();f.forEach(j=>c.lineTo(p[j][0],p[j][1]));c.closePath()
 const l=5+Math.pow(Math.max(0,Math.cos(r+faces.indexOf(f)*1.57)),8)*23
 c.fillStyle='hsl(151 40% '+l+'%)';c.fill();c.strokeStyle='#78ffc444';c.lineWidth=.45;c.stroke()
 });c.restore()
 })
 if(!reduced.matches)id=requestAnimationFrame(frame)
 }
 function resize(){let d=Math.min(devicePixelRatio,2);w=host.clientWidth;h=host.clientHeight;canvas.width=w*d;canvas.height=h*d;c.scale(d,d);if(reduced.matches)frame(0)}
 function move(e){tx=e.clientX/w-.5;ty=e.clientY/h-.5}
 const observer=new IntersectionObserver(([e])=>{cancelAnimationFrame(id);if(e.isIntersecting)frame(performance.now())})
 resize();observer.observe(host);window.addEventListener('resize',resize);window.addEventListener('pointermove',move)
 return ()=>{observer.disconnect();cancelAnimationFrame(id);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move)}
 },[])
 return <canvas ref={ref} aria-hidden="true"/>
}

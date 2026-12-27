"use client";
import {useEffect,useReducer} from "react";
import {Minus,Plus,Play,Pause,Thermometer} from "lucide-react";

const period=600;
const clamp=(v:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,v));
const formatTemp=(v:number)=>v.toFixed(1).replace(".",",");
const clock=(s:number)=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
type Plant={setpoint:number;air:number;slab:number;integral:number;duty:number;time:number;running:boolean};
type Action={type:"tick"}|{type:"adjust";by:number}|{type:"toggle"};
function nextCycle(s:Plant,setpoint:number):Plant{
 const demand=clamp(Math.round(34*(setpoint-s.air)+s.integral),0,100);
 return {...s,setpoint,duty:demand,time:0,running:true}
}
const initial:Plant={setpoint:22,air:21.6,slab:24.2,integral:20,duty:34,time:0,running:false};
function advance(s:Plant,a:Action):Plant {
 if(a.type==="adjust")return nextCycle(s,clamp(s.setpoint+a.by,16,28));
 if(a.type==="toggle")return s.time===period?nextCycle(s,s.setpoint):{...s,running:!s.running};
 if(!s.running)return s;
 // Ten simulated seconds per tick. The output pulse can end inside this interval.
 const step=Math.min(10,period-s.time), heatSeconds=clamp(s.duty*period/100-s.time,0,step);
 const slab=s.slab+(36-s.slab)*heatSeconds/5000-(s.slab-s.air)*step/9500;
 const air=s.air+((s.slab-s.air)/11000-(s.air-16)/30000)*step;
 const integral=clamp(s.integral+.004*(s.setpoint-air)*step,0,100);
 const time=s.time+step;
 return {...s,slab,air,integral,time,running:time<period}
}
export default function HeatCycle(){
 const [s,dispatch]=useReducer(advance,initial);
 useEffect(()=>{if(!s.running)return;const id=setInterval(()=>dispatch({type:"tick"}),200);return ()=>clearInterval(id)},[s.running]);
 const open=s.time<period*s.duty/100,onSeconds=6*s.duty;
 return <div className="sg-panel heat-panel"><div className="heat-top"><span><Thermometer size={17}/> Termostat pokojowy</span><small>Symulacja ×50</small></div>
 <div className="heat-dial"><span>Nastawa</span><strong>{formatTemp(s.setpoint)}<small> °C</small></strong><div><button aria-label="Obniż temperaturę o pół stopnia" disabled={s.setpoint<=16} onClick={()=>dispatch({type:"adjust",by:-.5})}><Minus/></button><button aria-label="Podnieś temperaturę o pół stopnia" disabled={s.setpoint>=28} onClick={()=>dispatch({type:"adjust",by:.5})}><Plus/></button></div></div>
 <div className="heat-values"><span>W pokoju <b>{formatTemp(s.air)} °C</b></span><span>Posadzka <b>{formatTemp(s.slab)} °C</b></span><span>Załączenie <b>{s.duty}% cyklu</b></span></div>
 <div className="heat-track"><div style={{width:s.duty+"%"}}/><i style={{left:s.time/6+"%"}}/></div><div className="heat-scale"><span>0:00</span><strong>{clock(s.time)}</strong><span>10:00</span></div>
 <p>Grzanie przez {clock(onSeconds)} min · przerwa {clock(period-onSeconds)} min.</p>
 <div className="sg-buttons"><button onClick={()=>dispatch({type:"toggle"})}>{s.running?<Pause/>:<Play/>}{s.running?"Wstrzymaj":s.time===period?"Kolejny cykl":s.time?"Wznów cykl":"Pokaż cykl"}</button><span>{s.time===period?"Cykl zakończony":open?"Sygnał zaworu · ON":"Sygnał zaworu · OFF"}</span></div>
 </div>
}

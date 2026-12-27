"use client";
import {useRef,useState,type KeyboardEvent} from "react";
import { Armchair, AudioLines, BrickWall, CircleDot, Layers, Monitor, Projector, Speaker, Waves, X } from "lucide-react";
type Point=[number,number,number];
const info={
 screen:["Ekran akustyczny","Dźwiękoprzepuszczalne płótno pozwala umieścić lewy, centralny i prawy głośnik za obrazem. Projekt uwzględnia wytyczne THX i SMPTE dotyczące kąta widzenia. Dla obu rzędów sprawdzamy szerokość obrazu, wysokość środka ekranu i widoczność ponad oparciami."],
 bed:["9 kanałów na poziomie widza","Trzy kanały L/C/R pracują za ekranem. Kolejne pary to przednie szerokie, boczne i tylne surround. Na rzucie linie prowadzą do głównego miejsca odsłuchu."],
 bass:["4 subwoofery","Cztery źródła basu rozłożono w pomieszczeniu. Ich pozycje, opóźnienia i poziomy dobiera się pomiarowo dla obu rzędów."],
 roof:["6 kanałów sufitowych","Trzy pary nad widzami tworzą przednią, środkową i tylną warstwę górną. Ich rozmieszczenie odnosimy do głównego fotela."],
 lens:["Projektor we wnęce","Przy suficie tylnej ściany przewidziano wnękę z osią optyczną skierowaną na ekran, wentylacją i dostępem serwisowym."],
 absorb:["Panele pochłaniające","Porowate absorbery na ścianach bocznych i suficie ograniczają wczesne odbicia, pomagając wyraźniej usłyszeć dialog."],
 diffuse:["Panele rozpraszające","Relief o różnych głębokościach rozprasza odbicia. Na tylnej ścianie uzupełnia pochłanianie i pozwala zachować przestrzenność."],
 shell:["Izolacja przegród","Przekrój pokazuje beton, warstwę maty akustycznej i odsprzęgniętą zabudowę z wypełnieniem oraz okładziną. Przedścianki obejmują przód i boki, a sufit ma własną podwieszaną warstwę. Szczelność połączeń i odsprzęgnięcie ograniczają przenoszenie dźwięku do reszty domu."],
 seat:["Główne miejsce odsłuchu","Środkowy fotel pierwszego rzędu stanowi punkt odniesienia dla kierunku kanałów oraz geometrii obrazu. Drugi rząd stoi na podeście."]
} as const;
type Part=keyof typeof info;
const markers = [
 {part:"screen",x:50,y:28,icon:Monitor}, {part:"lens",x:50,y:87,icon:Projector},
 {part:"absorb",x:14,y:43,icon:Layers}, {part:"diffuse",x:80,y:46,icon:Waves},
 {part:"shell",x:93,y:30,icon:BrickWall}, {part:"roof",x:34,y:10,icon:CircleDot},
 {part:"seat",x:51,y:55,icon:Armchair}, {part:"bed",x:28,y:32,icon:AudioLines},
 {part:"bass",x:81,y:77,icon:Speaker}
] as const;
const ears:Point[]=[[1,.36,1.15],[3.2,.36,1.15],[5.4,.36,1.15],[.3,2.4,1.15],[6.1,2.4,1.15],[.3,4.7,1.15],[6.1,4.7,1.15],[1.05,7.85,1.15],[5.35,7.85,1.15]];
const subs:Point[]=[[.5,.65,.25],[5.9,.65,.25],[.5,7.5,.25],[5.9,7.5,.25]];
const heights:Point[]=[1.6,3.98,6.65].flatMap(y=>([1.65,4.75].map(x=>[x,y,2.85] as Point)));
const main:Point=[3.2,4.25,1.05];
export default function CinemaRoom(){
 const [view,setView]=useState(0),[selected,select]=useState<Part|null>(null);
 const [noteAtTop,setNoteAtTop]=useState(false);
 const opener=useRef<HTMLElement|SVGElement|null>(null);
 const stage=useRef<HTMLDivElement>(null);
 function show(part:Part, element:HTMLElement|SVGElement){
   opener.current=element;
   const bounds=stage.current?.getBoundingClientRect(), point=element.getBoundingClientRect();
   setNoteAtTop(!!bounds && point.top + point.height/2 > bounds.top + bounds.height/2);
   select(selected===part ? null : part);
 }
 function close(){ select(null); opener.current?.focus({preventScroll:true}); }
 const top=view===2;
 const project=([x,y,z]:Point)=>top?[115+x*57,30+y*42]:[52+x*60+y*15,122+y*30-x*6-z*31];
 const coords=(points:Point[])=>points.map(p=>project(p).join(",")).join(" ");
 function face(points:Point[],fill:string,stroke="#b8aa8a"){return <polygon points={coords(points)} fill={fill} stroke={stroke} strokeWidth="1.1"/>}
 function box(x:number,y:number,z:number,w:number,d:number,h:number,colors:string[]){
  return <>{face([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],colors[0])}{!top&&<>{face([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],colors[1])}{face([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],colors[2])}</>}</>
 }
 function attrs(part:Part){return {role:"button",tabIndex:0,"aria-label":info[part][0],"aria-pressed":selected===part,onClick:(e:React.MouseEvent<SVGGElement>)=>show(part,e.currentTarget),onKeyDown:(e:KeyboardEvent<SVGGElement>)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(part,e.currentTarget)}}}}
 const targets:{kind:Part;points:Point[];color:string}[]=[{kind:"bed",points:ears,color:"#9fd2b2"},{kind:"bass",points:subs,color:"#e5a678"},{kind:"roof",points:heights,color:"#a6cade"}];
 const [mx,my]=project(main);
 return <div className="sg-panel cinema-panel"><div className="cinema-tools"><span>Dolby Atmos · 9.4.6</span><div>{["Model 3D","Przekrój","Rzut z góry"].map((label,i)=><button key={label} aria-pressed={view===i} onClick={()=>{setView(i);select(null)}}>{label}</button>)}</div></div>
 <div className="cinema-stage" ref={stage} onKeyDown={e=>{if(e.key==="Escape" && selected){e.preventDefault();close()}}}>
 {view===0 ? <div className="cinema-render">
 <img loading="lazy" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/images/cinema-cutaway.webp"} alt="Sala kinowa z sześcioma fotelami. Przednie głośniki są ukryte za ekranem."/>
 <button type="button" className="screen-area" aria-label="Informacje o ekranie" onClick={e=>show("screen",e.currentTarget)}/>
 {markers.map(({part,x,y,icon:Icon})=><button type="button" className="cinema-pin" key={part} style={{left:x+"%",top:y+"%"}} aria-label={info[part][0]} title={info[part][0]} aria-expanded={selected===part} aria-controls="cinema-note" onClick={e=>show(part,e.currentTarget)}><span><Icon size={16} aria-hidden="true"/></span></button>)}
 </div> : <svg className="cinema-model" viewBox="0 0 605 405" aria-label="Model kina. Wybierz element, aby poznać jego funkcję.">
 <defs><pattern id="felt" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#746953"/><path d="M0 7l7-7" stroke="#ad9d7b" strokeWidth="2"/></pattern><marker id="sound-arrow" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="#e5d7a8"/></marker></defs>
 {face([[0,0,0],[6.4,0,0],[6.4,8.35,0],[0,8.35,0]],"#514c41")}
 <g {...attrs("shell")}>{[0,.13,.23].map((p,i)=><g key={p}>{box(p,p,0,6.4-2*p,.09,2.65,Array(3).fill(["#9a9687","#b98754","#5f675a"][i]))}{box(p,p,0,.09,8.15,.88,Array(3).fill(["#9a9687","#b98754","#5f675a"][i]))}{box(6.3-p,p,0,.09,8.15,.88,Array(3).fill(["#9a9687","#b98754","#5f675a"][i]))}{box(.24+p,.3,2.65+p,.10,7.65,.09,Array(3).fill(["#68705f","#b98754","#9a9687"][i]))}</g>)}</g>
 <g {...attrs("absorb")}>{[1.6,3.5,5.5].map(y=><g key={y}>{box(.25,y,.66,.17,.85,.85,["url(#felt)","#686953","#716f59"])}{box(5.98,y,.66,.17,.85,.85,["url(#felt)","#686953","#716f59"])}</g>)}</g>
 <g {...attrs("diffuse")}>{Array.from({length:18},(_,i)=><g key={i}>{box(.65+i*.28,8,.1,.24,.12,.32+(i*7%5)*.11,["#c2a079","#907453","#a38662"])}</g>)}</g>
 {box(.7,5.55,0,5,1.7,.22,["#6d6354","#514a3e","#665b4c"])}
 {[4.25,6.55].flatMap((y,row)=>[1.58,3.2,4.82].map(x=><g key={x+","+y} {...attrs("seat")}>{box(x-.53,y-.52,.2+row*.22,1.06,1,.43,[x===3.2&&!row?"#caa877":"#998673","#776958","#74624e"])}{box(x-.53,y+.32,.42+row*.22,1.06,.22,.52,["#c1aa89","#82715d","#958069"])}</g>))}
 {targets.map(({kind,points,color})=><g key={kind} {...attrs(kind)}>{points.map((p,i)=>{const [x,y]=project(p);return <g key={i}>{selected===kind&&<path d={`M${x} ${y} L${(x+2*mx)/3} ${(y+2*my)/3}`} stroke="#e5d7a8" strokeDasharray="4 4" opacity=".8" markerEnd="url(#sound-arrow)"/>}{kind==="bass"?<rect x={x-8} y={y-8} width="16" height="16" rx="3" fill="#463427" stroke={color}/>:<circle cx={x} cy={y} r={kind==="roof"?8:6} fill="#303a33" stroke={color} strokeWidth="2"/>}<circle cx={x} cy={y} r="2" fill={color}/><circle cx={x} cy={y} r="11" fill="transparent"/></g>})}</g>)}
 <g pointerEvents="none"><circle cx={mx} cy={my} r="5" stroke="#fff1bc" strokeWidth="2" fill="#bf985c"/><circle cx={mx} cy={my} r="10" stroke="#fff1bc" strokeDasharray="2 3" fill="none"/></g>
 <g {...attrs("screen")}>{face([[.72,.8,.58],[5.68,.8,.58],[5.68,.8,2.58],[.72,.8,2.58]],"#e8dcb84f","#f0deb4")}{top&&box(.72,.76,0,4.96,.14,.05,["#eee3c6","",""])}</g>
 <g {...attrs("lens")}>{box(2.68,7.9,2.05,1.04,.46,.53,["#665d51","#393a33","#685f4d"])}{box(2.88,7.69,2.11,.63,.36,.25,["#bbb9a9","#79867f","#77756a"])}</g>
 </svg>}
 {!selected && <p className="house-hint">{view===0?"Wybierz ikonę":"Wybierz element"}</p>}
 <div className="cinema-note" id="cinema-note" hidden={!selected} data-top={noteAtTop}>
   <div aria-live="polite" aria-atomic="true">{selected && <><strong>{info[selected][0]}</strong><p>{info[selected][1]}</p></>}</div>
   {selected==="shell" && <div className="shell-legend"><span>Beton</span><span>Mata akustyczna</span><span>Odsprzęgnięta zabudowa</span></div>}
   <button type="button" aria-label="Zamknij opis" onClick={close}><X size={18}/></button>
 </div>
 </div>
 <div className="cinema-legend"><span>● 9 wokół</span><span>■ 4 basowe</span><span>◎ 6 nad głową</span></div>
 </div>
}

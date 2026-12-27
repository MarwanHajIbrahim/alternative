"use client";
import {useState, type ReactNode} from "react";
import NightSuite from "./night-suite";
import HeatCycle from "./heat-cycle";
import CinemaRoom from "./cinema-room";
import "../app/gallery.css";

const asset = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const modes = [
  {name:"Dzień", light:[95,45,20]}, {name:"Wieczór",light:[30,75,85]},
  {name:"Noc",light:[0,12,8]}, {name:"Wyłącz",light:[0,0,0]}
];
const globes = [[432,290],[499,259],[576,263],[655,241],[485,333],[560,321],[616,344],[619,300],[677,316]];
function Keypad(){
  const [mode,setMode]=useState(1);
  const [pendant,led,floor]=modes[mode].light;
  return <div className="sg-panel">
    <div className="sg-photo">
      <img loading="lazy" src={asset+"/images/salon-scenes.webp"} alt="Salon z żyrandolem, podświetlanym gzymsem i lampą podłogową." style={{filter:"brightness("+(.52+(pendant+led+floor)/450)+")"}}/>
      <svg viewBox="0 0 1536 1024" aria-hidden="true" className="sg-optics">
        <defs><filter id="room-bloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="20"/></filter></defs>
        <g style={{opacity:pendant/100}}>{globes.map(([x,y])=><g key={x}><circle cx={x} cy={y} r="36" fill="#ffce88" filter="url(#room-bloom)"/><circle cx={x} cy={y} r="23" fill="#fff3cd"/></g>)}</g>
        <g style={{opacity:led/100}}><path d="M288 195H1334" stroke="#ffbb6e" strokeWidth="30" filter="url(#room-bloom)"/><path d="M288 195H1334" stroke="#ffe0a6" strokeWidth="5"/></g>
        <g style={{opacity:floor/100}}><ellipse cx="1378" cy="484" rx="93" ry="81" fill="#ffd690" filter="url(#room-bloom)"/><path d="M1320 422Q1375 405 1437 419L1448 505Q1383 514 1310 507Z" fill="#ffedc8" opacity=".85"/></g>
      </svg>
    </div>
    <div className="sg-keybar"><div className="sg-metal" aria-label="Klawiatura Gira 4.95">{modes.map((m,i)=><button type="button" aria-pressed={i===mode} key={m.name} onClick={()=>setMode(i)}>{m.name}<i/></button>)}</div>
    <dl className="sg-readings">{["Żyrandol","LED za gzymsem","Lampa podłogowa"].map((n,i)=><div key={n}><dt>{n}</dt><dd>{modes[mode].light[i]}%</dd></div>)}</dl></div>
  </div>
}
function Row({id,tag,title,children,visual}:{id:string;tag:string;title:string;children:ReactNode;visual:ReactNode}){
 return <section id={id} className="sg-row"><div className="studio-width sg-grid"><div className="sg-copy"><p className="studio-kicker"><span/>{tag}</p><h2>{title}</h2><p>{children}</p></div><div className="sg-visual">{visual}</div></div></section>
}
export default function SceneGallery(){
 return <div className="scene-gallery" id="sceny">
 <Row id="klawiatura" tag="Gira 4.95 · sterowanie scenami" title="Cztery klawisze, cztery nastroje." visual={<Keypad/>}>Wybierz grawer na brązowej klawiaturze. O zachodzie żyrandol przygasa, a ciepłe światło przejmują gzyms i lampa przy fotelu.</Row>
 <Row id="dobranoc" tag="Apple HomePod · sterowanie głosem" title="Dom słyszy dobranoc." visual={<NightSuite/>}>Włącz mikrofon i powiedz „Siri, Goodnight!”. W sypialni i salonie gasną lampy, telewizor i klimatyzacja przechodzą w stan wyłączenia, a przy łóżku zaczyna grać spokojna muzyka.</Row>
 <Row id="termostat" tag="Ogrzewanie podłogowe · regulator PI" title="Ciepło w swoim tempie." visual={<HeatCycle/>}>Zmień nastawę termostatu. Regulator bierze pod uwagę różnicę temperatur i jej utrzymywanie się w czasie. Na osi zobaczysz, przez jaką część dziesięciominutowego cyklu zawór otrzymuje sygnał grzania. Posadzka oddaje ciepło z opóźnieniem.</Row>
 <Row id="kino" tag="Kino domowe · Dolby Atmos" title="W samym środku dźwięku." visual={<CinemaRoom/>}>Odkryj salę dla sześciu osób. Wybierz element modelu lub przejdź do rzutu z góry i sprawdź, jak dziewięć kanałów wokół widza, cztery subwoofery i sześć kanałów nad głową otaczają główny fotel.</Row>
 </div>
}

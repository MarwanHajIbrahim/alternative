"use client";
import {useEffect,useRef,useState} from "react";
import {Mic, Moon, RotateCcw, Volume2} from "lucide-react";
type Listener={lang:string;onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:(()=>void)|null;onend:(()=>void)|null;start():void;abort():void};
type VoiceWindow=Window & {SpeechRecognition?:new()=>Listener;webkitSpeechRecognition?:new()=>Listener};
const asset=process.env.NEXT_PUBLIC_BASE_PATH??"";
export default function NightSuite(){
 const [night,setNight]=useState(false),[listening,setListening]=useState(false),[note,setNote]=useState(""),[playing,setPlaying]=useState(false);
 const player=useRef<HTMLAudioElement>(null), recognizer=useRef<Listener|null>(null);
 useEffect(()=>()=>{const r=recognizer.current;if(r){r.onend=r.onresult=r.onerror=null;r.abort()}},[]);
 function play(){const a=player.current;if(a){a.volume=.28;void a.play().catch(()=>setNote("Aby włączyć dźwięk, wybierz „Włącz muzykę”."))}}
 const started=useRef(false);
 function goodnight(){started.current=true;setNight(true);setNote("");play()}
 function listen(){
   if(listening){recognizer.current?.abort();return}
   const w=window as VoiceWindow, Engine=w.SpeechRecognition??w.webkitSpeechRecognition;
   if(!Engine){setNote("Ta przeglądarka nie obsługuje komend głosowych. Wybierz „Uruchom scenę”.");return}
   const r=new Engine();recognizer.current=r;r.lang="en-US";
   r.onresult=e=>{const phrase=e.results[0][0].transcript.toLowerCase().replace(/[^a-z]/g,"");if(/^(hey)?sirigoodnight$/.test(phrase))goodnight();else setNote("Spróbuj ponownie. Powiedz „Siri, Goodnight!”.")};
   r.onerror=()=>setNote("Mikrofon jest niedostępny lub nie rozpoznał komendy. Możesz uruchomić scenę przyciskiem.");
   r.onend=()=>setListening(false);
   try{
     const a=player.current;
     if(a){a.volume=0;void a.play().then(()=>{if(!started.current){a.pause();a.currentTime=0}}).catch(()=>{})}
     setNote("");setListening(true);r.start()
   }catch{setListening(false);setNote("Wybierz „Uruchom scenę”, aby przetestować dobranoc.")}
 }
 function reset(){started.current=false;recognizer.current?.abort();player.current?.pause();if(player.current)player.current.currentTime=0;setNight(false);setNote("")}
 return <div className="sg-panel"><div className={"sg-photo bedroom "+(night?"asleep":"")}>
 <img loading="lazy" src={asset+"/images/night-suite.webp"} alt="HomePod przy łóżku, w głębi salon z telewizorem i klimatyzatorem."/>
 <img loading="lazy" className="night-photo" src={asset+"/images/night-off.webp"} alt=""/><div className="ac-flow"/><div className={"pod-light "+(playing?"playing":"")}/>
 </div><div className="sg-controls"><p className="sg-status" aria-live="polite">{night?"Dom śpi · światła, TV i klimatyzacja wyłączone":"Dom aktywny · światła, TV i klimatyzacja włączone"}</p><div className="sg-buttons">
 {night?<><button onClick={reset}><RotateCcw/>Przywróć wieczór</button><button onClick={()=>playing?player.current?.pause():play()}><Volume2/>{playing?"Wstrzymaj muzykę":"Włącz muzykę"}</button></>:<><button aria-pressed={listening} onClick={listen}><Mic/>{listening?"Słucham…":"Włącz mikrofon"}</button><button onClick={()=>{recognizer.current?.abort();goodnight()}}><Moon/>Uruchom scenę</button></>}
 </div>{note&&<p role="status">{note}</p>}</div><audio ref={player} src={asset+"/audio/goodnight.wav"} loop preload="none" onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/></div>
}

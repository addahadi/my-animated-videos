import React from 'react';
import {Img,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';

export const expressions = ['confident','neutral','happy','surprised','skeptical','worried','angry','laughing','thinking'] as const;
export const poses = ['point','rest','wave','present','shrug','celebrate','think','thumbsUp'] as const;
export type Expression = typeof expressions[number];
export type Pose = typeof poses[number];
export type Mouth = 'closed'|'smile'|'A'|'O'|'E'|'M'|'F';
export type Cue = {from:number;to:number;mouth:Mouth};
export type PresenterProps = {
 expression?:Expression; pose?:Pose; mouth?:Mouth; cues?:readonly Cue[];
 talking?:boolean; blink?:boolean; idle?:boolean; motion?:number;
 look?:number; tilt?:number; flip?:boolean; width?:number|string;
 style?:React.CSSProperties;
};
const ink='#100b0b', skin='#ffb47f', shade='#de8252', cloth='#343438';
const head='M260 0H1070V610H837L833 582Q730 731 633 696Q581 684 522 611H410L405 592L360 583L325 501L260 454Z';
const hand='M176 449H325L357 607L441 657L431 765L321 853Q318 904 209 883L152 770Z';
const Cut=({d}:{d:string})=><Img src={staticFile('character/pointing.png')} style={{position:'absolute',inset:0,width:1254,height:1254,clipPath:'path("'+d+'")'}}/>;
const Layer=({children}:{children:React.ReactNode})=><svg width="1254" height="1254" style={{position:'absolute',inset:0,overflow:'visible'}} stroke={ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;

function Face({e,m,open,look}:{e:Expression;m?:Mouth;open:number;look:number}){
 const id=React.useId().replace(/:/g,'');
 const shock=e==='surprised', sad=e==='worried', mad=e==='angry', laugh=e==='laughing';
 const arch=e==='skeptical'||e==='confident'||e==='thinking';
 const h=shock?40:sad?29:e==='skeptical'?14:21;
 const mouth=m??(shock?'O':laugh?'A':e==='happy'||e==='confident'?'smile':'closed');
 return <Layer>
 <defs><radialGradient id={id}><stop stopColor="#ffbb89"/><stop offset="1" stopColor="#ffac76"/></radialGradient></defs>
 <path stroke="none" fill={'url(#'+id+')'} d="M459 355Q490 284 612 267Q731 220 812 298L842 434Q831 530 763 607Q680 698 575 611L484 476Z"/>
 <g transform="rotate(-12 646 413)">
 {[-1,1].map(s=>{
 const angle=mad?-s*24:sad?s*22:arch?(s===1?-18:11):shock?s*5:-s*4;
 const y=shock?-84:arch&&s===1?-68:mad?-42:-49;
 const eye=id+(s===1?'r':'l');
 const shape='M-57 3 Q-7 '+(-h*2)+' 57 1 Q0 '+(h*1.65)+' -57 3Z';
 return <g key={s} transform={'translate('+(641+s*96)+' 395)'}>
 <path transform={'translate(0 '+y+') rotate('+angle+') scale('+s+' 1)'} fill="#2c201e" strokeWidth={4} d="M-63 0Q-55 -13 -42 -13Q34 -32 60 10Q38 -1 3 3Q-50 22 -63 0Z"/>
 {laugh||open<.1?<path fill="none" strokeWidth={9} d="M-49 4Q0 -26 50 3"/>:
 <g transform={'scale(1 '+open+')'}>
 <clipPath id={eye}><path d={shape}/></clipPath>
 <path fill="#fffaf6" strokeWidth={4} d={shape}/>
 <g clipPath={'url(#'+eye+')'} stroke="none">
 <circle cx={look*21} cy="-4" r={shock?20:26} fill="#36221c"/>
 <circle cx={look*21} cy="-6" r={16} fill={ink}/><circle cx={look*21-6} cy="-11" r="5" fill="white"/>
 </g><path d={'M-58 3 Q-7 '+(-h*2)+' 57 1'} strokeWidth={9} fill="none"/>
 </g>}
 </g>})}
 <path d="M621 398Q629 430 606 461Q602 477 633 484L682 477Q698 466 680 451Q701 477 629 469Q614 467 621 450Z" fill={shade} stroke="none"/>
 <path d="M611 449Q591 480 628 480M617 470Q626 467 635 475M659 474Q671 466 678 471" fill="none" strokeWidth="4"/>
 <g transform={'translate(653 535) rotate('+(e==='confident'?-6:e==='skeptical'?9:0)+')'}>
 {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>{Array.from({length:15},(_,i)=><path key={i} stroke="#76432c" strokeWidth="2" d={'M'+(11+i*6)+' '+(-43+i*i*.109)+'l7 8'}/>)}</g>)}
 {mouth==='smile'?<>
 <path fill="#df785d" stroke="none" d="M-84 -3Q0 -29 88 -12Q0 92 -84 -3"/>
 <path fill="white" strokeWidth={8} d="M-85 -7Q0 5 87 -13Q22 72 -85 -7Z"/>
 <path fill={ink} stroke="none" d="M-85 -7Q-10 34 76 -6Q21 65 -85 -7"/>
 </>:mouth==='closed'||mouth==='M'?<path fill="none" strokeWidth="7" d={sad||mad?'M-53 10Q0 -23 52 8':e==='thinking'?'M-36 7Q0 -8 27 -2':'M-51 0Q0 6 54 -1'}/>:
 <g transform={mouth==='O'?'scale(.46 1)':mouth==='E'?'scale(1 .48)':mouth==='F'?'scale(.8 .33)':'scale(1 1)'}>
 <path fill="#391619" strokeWidth="7" d="M-69 -22Q0 -37 69 -22C66 67 -63 68 -69 -22Z"/>
 <path fill="#ed736c" stroke="none" d="M-44 20Q0 -4 42 20Q0 55 -44 20"/>
 {mouth!=='O'&&<path fill="white" stroke="none" d="M-63 -19Q0 -32 63 -19L56 -1Q0 6 -57 -2Z"/>}
 </g>}
 <path stroke="#874e35" strokeWidth="3" d="M-17 59q17 5 32 0m-19 4 2 6m6 -6 3 5"/>
 </g></g></Layer>
}

function Body(){
 return <Layer>
 <path fill="#252529" d="M452 868Q333 617 577 643L821 641Q1101 615 983 863Z"/>
 <path fill={skin} d="M604 581L609 710L724 820L832 731L827 541Z"/>
 <path fill={shade} stroke="none" d="M611 631L616 694Q712 799 821 597L818 548Z"/>
 <path fill={cloth} d="M305 1290L338 945Q358 793 474 785Q425 658 567 646L607 665L611 731L724 818L833 729L830 645Q1042 632 985 807Q1094 852 1110 998L1134 1290Z"/>
 <path fill="#1c1c20" stroke="none" d="M451 794Q495 764 669 847Q560 836 451 794M791 852Q944 748 993 805Q943 784 791 852M472 1016L449 1249L490 1160L538 1290L578 1290ZM969 1097L916 1290H990Z"/>
 <path fill="none" d="M471 793Q509 777 627 831M836 833Q931 778 985 806"/>
 {[635,799].map(x=><g key={x}><circle cx={x} cy="805" r="12"/><rect x={x-8} y="796" width="17" height="324" rx="8" fill="#252529" strokeWidth="6"/><rect x={x-7} y="1055" width="15" height="65" rx="7" fill="#87868b" strokeWidth="6"/></g>)}
 </Layer>
}
function Arm({right,p,t}:{right:boolean;p:Pose;t:number}){
 const down=p==='rest'||(right&& !['celebrate','shrug'].includes(p));
 const palm=p==='present'||p==='shrug';
 const [x,y,a]=palm?[242,895,-50]:p==='celebrate'?[148,585,-17]:p==='think'?[470,998,23]:p==='wave'?[182,784,Math.sin(t*9)*14-9]:[266,884,Math.sin(t*4)*2];
 const wrist='translate('+x+' '+y+') rotate('+a+')';
 return <div style={{position:'absolute',inset:0,transform:right?'translateX(1430px) scaleX(-1)':'',transformOrigin:'0 0'}}>
 <Layer>
 {down?<path fill={cloth} d="M439 807Q310 832 266 1290H452L470 906" />:
 <><path fill={cloth} d={'M434 812Q356 822 '+(x-95)+' '+(y+231)+'Q'+(x-77)+' '+(y+456)+' '+(x+106)+' '+(y+(p==='think'?240:327))+'L461 1064'}/>
 <path transform={p==='think'?'translate(0 299) scale(1 .7)':undefined} fill={cloth} d={'M'+(x-88)+' '+y+'q-139 361 24 390q191 32 159 -390Z'}/>
 <g transform={wrist}>
 <rect x="-100" y="-26" width="200" height="114" rx="36" fill={cloth}/>
 <path fill="#242428" stroke="none" d="M-97 98Q-23 130 87 93Q41 165 -97 98"/>
 {p==='thumbsUp'?<>
 <path fill={skin} d="M-63 0L-98 -159Q-106 -223 -34 -242L9 -339Q63 -352 51 -267L39 -221L94 -213Q127 -202 103 -165Q131 -137 98 -110Q116 -77 81 -52L62 0Q0 28 -63 0Z"/>
 <path fill="none" strokeWidth="7" d="M103 -165H5Q-18 -186 9 -212L39 -221M98 -110H0Q-22 -139 5 -165M81 -52L0 -61Q-21 -85 0 -110"/>
 </>:p!=='point'&&p!=='think'?<>
 <path fill={skin} d="M-56 0L-70 -49Q-118 -107 -118 -192L-155 -283C-164 -318 -126 -326 -111 -294L-77 -224L-99 -339C-108 -385 -63 -386 -54 -345L-29 -238L-37 -374C-39 -417 10 -412 10 -373L18 -239L42 -350C53 -393 94 -372 85 -332L66 -181L121 -243C157 -281 191 -237 163 -206Q111 -145 94 -93L56 -43L57 0Q0 26 -56 0Z"/>
 <path fill="none" stroke={shade} strokeWidth="7" d="M66 -181Q-8 -148 -6 -92M-84 -179Q-39 -204 3 -193"/>
 </>:null}
 </g></>}
 </Layer>
 {!down&&(p==='point'||p==='think')&&<div style={{position:'absolute',inset:0,transformOrigin:'266px 884px',transform:'translate('+(x-266)+'px,'+(y-884)+'px) rotate('+a+'deg)'}}><Cut d={hand}/></div>}
 </div>
}
export const Presenter:React.FC<PresenterProps>=({pose='point',expression='confident',mouth,cues,talking=false,blink=true,idle=true,motion=1,look=0,tilt=0,flip=false,width='100%',style})=>{
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps;
 const phase=(t+1.1)%3.45;
 const open=blink?Math.min(1,Math.abs(phase-2)*11):1;
 const loop:Mouth[]=['M','A','E','O','M','E','A','F'];
 const m=mouth??cues?.find(c=>frame>=c.from&&frame<c.to)?.mouth??(talking?loop[Math.floor(t*8)%loop.length]:undefined);
 const drift=idle?motion*Math.sin(t*3):0;
 return <div style={{width,aspectRatio:'1800/1390',...style}}>
 <svg viewBox="-185 -100 1800 1390" width="100%" height="100%" style={{display:'block'}}>
 <foreignObject x="-185" y="-100" width="1800" height="1390">
 <div style={{position:'relative',width:1254,height:1254,left:185,top:100,transformOrigin:'715px 1240px',transform:'scaleX('+(flip?-1:1)+') scaleY('+(1+.006*drift)+')'}}>
 <Body/>
 <div style={{position:'absolute',inset:0,transformOrigin:'706px 629px',transform:'rotate('+(tilt+drift*1.6)+'deg)'}}>
 <Cut d={head}/><Face e={expression} m={m} open={open} look={Math.max(-1,Math.min(1,look))}/>
 </div>
 <Arm right p={pose} t={t*motion}/><Arm right={false} p={pose} t={t*motion}/>
 </div></foreignObject></svg></div>
};


import type { ReactNode } from "react";
import type { articles } from "@/data/articles";

const ink = "#19191c", paper = "#fff9e9", blue = "#243bca", red = "#fb462b";

function Star({ x, y, size = 1, fill = paper }: { x: number; y: number; size?: number; fill?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} fill={fill}
    d="M0-29Q3-3 27 0Q3 3 0 29Q-3 3-27 0Q-3-3 0-29Z" />;
}

function Block({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path fill={paper} d="M-50 0 0-19 50 0 0 19Z"/>
    <path fill="#ded7c9" d="M-50 0 0 19V48L-50 29Z"/>
    <path fill={ink} d="M50 0 0 19V48L50 29Z"/>
  </g>;
}

const art: Record<string, [string, ReactNode]> = {
  "posicionamiento-de-marca": ["Bandera azul en lo alto de un podio", <>
    <path d="M62 205 171 170 268 202 154 243Z" opacity=".17"/>
    <Block x={140} y={179} size={1.35}/><Block x={140} y={153} size={.92}/>
    <path stroke={ink} strokeWidth="5" d="M140 154V52"/>
    <path fill={blue} d="M142 54C176 32 195 82 231 61L219 109C184 127 170 86 142 101Z"/>
    <circle cx="140" cy="50" r="5"/><Star x={83} y={102} size={.65}/>
  </>],
  "que-es-inteligencia-artificial": ["Una chispa dentro de un microchip", <g transform="rotate(-12 150 150)">
    {[0,90,180,270].map(angle=><g key={angle} transform={`rotate(${angle} 150 150)`}>
      {[98,124,150,176,202].map(x=><rect key={x} x={x-5} y="45" width="10" height="45" rx="4"/>)}
    </g>)}
    <rect x="76" y="82" width="158" height="158" rx="22"/>
    <rect x="68" y="68" width="158" height="158" rx="22" fill={paper}/>
    <rect x="87" y="87" width="120" height="120" rx="12" fill={blue}/>
    <Star x={147} y={147} size={1.7}/><circle cx="190" cy="105" r="6" fill={red}/>
  </g>],
  "una-interfaz-tambien-es-branding": ["Una puerta abierta dentro de una ventana de navegador", <>
    <rect x="60" y="73" width="202" height="146" rx="13"/>
    <rect x="48" y="60" width="202" height="146" rx="13" fill={paper}/>
    <path d="M48 91H250" stroke={ink} strokeWidth="3"/>
    {[65,79,93].map(x=><circle key={x} cx={x} cy="76" r="4"/>)}
    <path d="M111 206V108H190V206Z"/><Star x={168} y={148} size={.6}/>
    <path fill={blue} d="M111 108 151 130V242L111 206Z"/>
    <circle cx="140" cy="178" r="4" fill={paper}/>
    <path fill={ink} opacity=".2" d="M151 242 234 224 190 206H151Z"/>
  </>],
  "del-brand-system-al-design-system": ["Una identidad se despliega en módulos de interfaz", <>
    <path d="M150 103V201M66 200V160H234V200" stroke={ink} fill="none" strokeWidth="4"/>
    <rect x="80" y="44" width="124" height="80" rx="7" fill={paper}/>
    <rect x="88" y="52" width="124" height="80" rx="7"/>
    <rect x="96" y="60" width="124" height="80" rx="7" fill={red}/>
    <circle cx="128" cy="100" r="19" fill={paper}/>
    <path stroke={ink} strokeWidth="7" d="M159 93H205M159 107H189"/>
    {[66,150,234].map(x=><rect key={x} x={x-32} y="183" width="64" height="64" rx="9" fill={paper}/>)}
    <circle cx="66" cy="215" r="20" fill={blue}/><path d="M130 235 150 194 170 235Z"/>
    <rect x="216" y="197" width="36" height="36" fill={red}/>
  </>],
  "una-marca-digital-necesita-reglas-no-aplicaciones": ["Una regla y dos bloques modulares", <>
    <Block x={185} y={114} size={1.08}/><Block x={108} y={163} size={.83}/>
    <g transform="translate(56 238) rotate(-23)">
      <rect y="-38" width="218" height="39" rx="4"/>
      {Array.from({length:21},(_,i)=><path key={i} d={`M${9+i*10} -38v${i%5 ? 10 : 21}`} stroke={paper} strokeWidth="2"/>)}
    </g>
    <circle cx="94" cy="92" r="23" fill={blue}/><Star x={87} y={85} size={.4}/>
  </>],
  "branding-y-producto-deberian-hablar-mas": ["Dos piezas de puzle encajadas", <g transform="rotate(-16 150 150)">
    <rect x="52" y="96" width="212" height="135" rx="12"/>
    <rect x="44" y="84" width="212" height="135" rx="12" fill={paper}/>
    <path fill={blue} d="M150 84H56Q44 84 44 96V207Q44 219 56 219H150V168A26 26 0 1 0 150 135Z"/>
    <Star x={92} y={151}/><circle cx="223" cy="151" r="12" fill={red}/>
  </g>],
  "disenar-sistemas-no-pantallas": ["Un árbol conecta tres pantallas", <>
    <path d="M121 246Q131 161 66 137Q107 143 129 167L118 82L144 155L201 90L154 170L145 202L213 160L149 218L155 246Z"/>
    {[[64,131],[95,101],[57,169],[91,205],[120,66]].map(([x,y],i)=><path key={x} transform={`translate(${x} ${y}) rotate(${i*35})`} fill={i%2?paper:ink} d="M0 0Q-26 0-24-32Q4-27 0 0"/>)}
    {[57,123,189].map((y,i)=><g key={y}>
      <rect x="192" y={y+6} width="70" height="47" rx="5"/>
      <rect x="186" y={y} width="70" height="47" rx="5" fill={paper}/>
      <circle cx="204" cy={y+23} r="10" fill={i===1?red:blue}/>
      <path d={`M221 ${y+18}h25m-25 10h17`} stroke={ink} strokeWidth="4"/>
    </g>)}
  </>],
  "que-cambia-la-ia-en-el-trabajo-de-diseno": ["Unas tijeras cortan una cinta junto a una chispa", <>
    <path d="M32 151H194" stroke={blue} strokeWidth="15"/>
    <g transform="rotate(-12 150 150)">
      <path d="M88 98 220 202Q197 210 75 126ZM75 174 220 98Q201 129 86 202Z"/>
      {[103,197].map(y=><ellipse key={y} cx="76" cy={y} rx="32" ry="25" stroke={ink} strokeWidth="13" fill={paper}/>)}
      <circle cx="144" cy="150" r="6" fill={paper}/>
    </g>
    <Star x={231} y={127} size={1.15}/><Star x={252} y={91} size={.45} fill={ink}/>
  </>],
};

export function ArticleArt({ article, color }: { article: typeof articles[number]; color?: string }) {
  const drawing = art[article.slug];
  if (!drawing) return <div className="pick-art"><img src={article.coverImage} alt={article.coverAlt} /></div>;
  return (
    <div className={`article-art ${color}`}>
      <svg viewBox="0 0 300 300" fill={ink} role="img" aria-label={drawing[0]}>{drawing[1]}</svg>
    </div>
  );
}

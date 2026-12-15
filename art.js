// ジャンル別の料理イラスト（自作のSVG）。お店の実物写真ではない。
window.KG_ART=(function(){
const G={
 noodle:{name:'ラーメン・麺',c1:'#ffcf7a',c2:'#ff8a5b',pin:'#e8590c'},
 washoku:{name:'定食・和食',c1:'#d9ead3',c2:'#9cc59a',pin:'#2f9e44'},
 meat:{name:'焼肉・肉料理',c1:'#ffb199',c2:'#e5484d',pin:'#c92a2a'},
 chinese:{name:'中華',c1:'#ffd6a5',c2:'#f76707',pin:'#d9480f'},
 sea:{name:'寿司・海鮮',c1:'#c5e4f3',c2:'#5aa9e6',pin:'#1971c2'},
 izakaya:{name:'居酒屋・焼鳥',c1:'#ffe8a3',c2:'#f2a541',pin:'#b7791f'},
 yoshoku:{name:'洋食',c1:'#fff1b8',c2:'#f6c445',pin:'#e0a800'},
 ethnic:{name:'カレー・エスニック',c1:'#ffd8a8',c2:'#c76b1e',pin:'#a0522d'},
 cafe:{name:'喫茶・パン',c1:'#e9d8c8',c2:'#a47551',pin:'#7c4f2a'},
 sweets:{name:'甘味',c1:'#ffd6e7',c2:'#f497b6',pin:'#d6336c'}
};
const sh='<ellipse cx="160" cy="168" rx="104" ry="14" fill="#000" opacity=".12"/>';
const steam='<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M128 52c-8-10 8-16 0-28"/><path d="M160 46c-8-10 8-16 0-28"/><path d="M192 52c-8-10 8-16 0-28"/></g>';
const F={
 noodle:steam+sh+
  '<path d="M56 96h208c0 44-40 74-104 74S56 140 56 96z" fill="#d6336c"/>'+
  '<path d="M68 112h184" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".55"/>'+
  '<ellipse cx="160" cy="96" rx="104" ry="20" fill="#f3c26b"/>'+
  '<g fill="none" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"><path d="M80 98c10-8 20 8 30 0s20 8 30 0 20 8 30 0 20 8 30 0 20 8 30 0"/><path d="M90 90c10-6 20 6 30 0s20 6 30 0 20 6 30 0 20 6 30 0"/></g>'+
  '<circle cx="118" cy="90" r="14" fill="#fff"/><circle cx="118" cy="90" r="8" fill="none" stroke="#f06595" stroke-width="3"/>'+
  '<ellipse cx="196" cy="92" rx="18" ry="12" fill="#fff"/><circle cx="196" cy="92" r="7" fill="#ffa94d"/>'+
  '<rect x="150" y="76" width="22" height="26" rx="3" fill="#1b4332" transform="rotate(-12 161 89)"/>'+
  '<g stroke="#8d5524" stroke-width="6" stroke-linecap="round"><path d="M214 40l58 64"/><path d="M230 34l52 66"/></g>',
 washoku:sh+
  '<rect x="44" y="70" width="232" height="96" rx="14" fill="#7c4a2d"/><rect x="52" y="78" width="216" height="80" rx="10" fill="#9c6644"/>'+
  '<path d="M66 118h64c0 22-14 34-32 34s-32-12-32-34z" fill="#f8f9fa"/><ellipse cx="98" cy="116" rx="30" ry="12" fill="#fff"/><path d="M76 116c6-14 38-14 44 0" fill="#fff"/>'+
  '<path d="M140 120h64c0 20-14 32-32 32s-32-12-32-32z" fill="#7a1f1f"/><ellipse cx="172" cy="120" rx="30" ry="10" fill="#c98b4b"/><rect x="164" y="114" width="8" height="6" fill="#fff" opacity=".8"/><circle cx="182" cy="119" r="3" fill="#2b8a3e"/>'+
  '<ellipse cx="236" cy="104" rx="26" ry="14" fill="#f1f3f5"/><path d="M216 104c6-10 30-10 38-2l8-6v14l-8-6c-8 8-32 8-38 0z" fill="#adb5bd"/><circle cx="224" cy="102" r="2" fill="#212529"/>'+
  '<ellipse cx="236" cy="140" rx="18" ry="9" fill="#f1f3f5"/><rect x="226" y="134" width="20" height="8" rx="3" fill="#fab005"/>'+
  '<g stroke="#e9c46a" stroke-width="5" stroke-linecap="round"><path d="M60 84l100-6"/><path d="M60 92l100-4"/></g>',
 meat:'<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M110 46c-8-10 8-16 0-28"/><path d="M210 46c-8-10 8-16 0-28"/></g>'+sh+
  '<circle cx="160" cy="110" r="70" fill="#343a40"/><circle cx="160" cy="110" r="62" fill="#212529"/>'+
  '<g stroke="#868e96" stroke-width="3"><path d="M104 90h112M100 110h120M104 130h112"/><path d="M140 52v116M160 50v120M180 52v116"/></g>'+
  '<path d="M114 82c14-10 40-8 44 6s-24 22-40 18-14-14-4-24z" fill="#c92a2a"/><path d="M122 88c10-4 22-2 28 4" stroke="#ffc9c9" stroke-width="4" fill="none"/>'+
  '<path d="M170 112c16-8 38-4 40 10s-26 20-40 14-12-16 0-24z" fill="#b02525"/><path d="M178 118c10-4 20-2 26 4" stroke="#ffc9c9" stroke-width="4" fill="none"/>'+
  '<path d="M124 124c12-6 30-2 30 8s-18 14-28 10-10-12-2-18z" fill="#d9480f"/><circle cx="196" cy="86" r="9" fill="#2b8a3e"/><circle cx="196" cy="86" r="4" fill="#69db7c"/>',
 chinese:sh+
  '<ellipse cx="160" cy="124" rx="112" ry="42" fill="#fff"/><ellipse cx="160" cy="124" rx="100" ry="34" fill="none" stroke="#1c7ed6" stroke-width="4"/>'+
  [[100,118],[140,108],[180,110],[220,120],[124,138],[168,136],[206,140]].map(([x,y])=>'<path d="M'+(x-26)+' '+(y+6)+'c4-26 48-26 52 0z" fill="#f9e3b0" stroke="#e0b46a" stroke-width="2"/><path d="M'+(x-22)+' '+(y+6)+'h44" stroke="#c2853a" stroke-width="4"/><path d="M'+(x-12)+' '+(y-8)+'l4 6M'+x+' '+(y-12)+'v6M'+(x+12)+' '+(y-8)+'l-4 6" stroke="#e0b46a" stroke-width="2"/>').join('')+
  '<ellipse cx="262" cy="70" rx="22" ry="10" fill="#fff"/><ellipse cx="262" cy="68" rx="16" ry="6" fill="#8d4a1e"/>',
 sea:sh+
  '<rect x="40" y="110" width="240" height="40" rx="8" fill="#a9744f"/><rect x="70" y="150" width="20" height="16" fill="#7f5539"/><rect x="230" y="150" width="20" height="16" fill="#7f5539"/>'+
  [[90,'#ff8c42','#ffd8a8'],[160,'#e03131','#ffa8a8'],[230,'#ffd43b','#fff3bf']].map(([x,c,l])=>'<rect x="'+(x-30)+'" y="92" width="60" height="22" rx="10" fill="#fff"/><path d="M'+(x-34)+' 96c10-24 58-24 68 0c-20 8-48 8-68 0z" fill="'+c+'"/><path d="M'+(x-20)+' 86l10 8M'+(x-4)+' 82l10 10M'+(x+12)+' 82l10 10" stroke="'+l+'" stroke-width="3"/>').join('')+
  '<rect x="222" y="84" width="16" height="32" fill="#1b4332"/><path d="M258 60c14 0 22 10 22 20h-44c0-10 8-20 22-20z" fill="#74c0fc" opacity=".0"/>',
 izakaya:sh+
  '<path d="M206 62h52l-6 100h-40z" fill="#ffd43b"/><path d="M206 62h52v18h-52z" fill="#fff"/><path d="M200 56c8-12 56-12 64 0v10h-64z" fill="#fff"/><path d="M258 82h12a12 12 0 010 24h-12" fill="none" stroke="#ffe066" stroke-width="7"/>'+
  '<g fill="#fff" opacity=".6"><circle cx="222" cy="110" r="3"/><circle cx="238" cy="126" r="2"/><circle cx="228" cy="140" r="3"/></g>'+
  [[40,0],[48,30],[56,60]].map(([x,dy])=>'<g transform="translate(0 '+(dy-28)+') rotate(-14 120 120)"><path d="M'+x+' 120h150" stroke="#e9c46a" stroke-width="5" stroke-linecap="round"/>'+[0,1,2,3].map(i=>'<rect x="'+(x+18+i*30)+'" y="107" width="26" height="26" rx="9" fill="'+(i%2?'#8d5524':'#a0522d')+'"/><path d="M'+(x+23+i*30)+' 114h15" stroke="#e9a35b" stroke-width="3"/>').join('')+'</g>').join(''),
 yoshoku:sh+
  '<ellipse cx="160" cy="124" rx="114" ry="42" fill="#fff"/><ellipse cx="160" cy="124" rx="100" ry="34" fill="#f8f9fa"/>'+
  '<path d="M78 124c0-40 164-40 164 0c0 18-36 28-82 28s-82-10-82-28z" fill="#ffd43b"/><path d="M90 116c20-24 120-24 140 0" fill="none" stroke="#fff3bf" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M110 112c14 10 26-8 40 2s26-8 40 2 22-4 30 0" fill="none" stroke="#e03131" stroke-width="9" stroke-linecap="round"/>'+
  '<circle cx="248" cy="148" r="10" fill="#2f9e44"/><circle cx="238" cy="154" r="8" fill="#40c057"/><path d="M60 140c6-8 18-8 24 0" fill="#f76707"/>',
 ethnic:sh+
  '<ellipse cx="160" cy="124" rx="116" ry="42" fill="#fff"/><ellipse cx="160" cy="124" rx="104" ry="34" fill="#fffaf0"/>'+
  '<path d="M64 124c0-30 70-40 96-20v40c-30 10-96 10-96-20z" fill="#fff"/><path d="M70 118c10-12 50-16 80-8" stroke="#f1f3f5" stroke-width="5" fill="none"/>'+
  '<path d="M158 102c40-14 96-6 98 22s-58 32-98 22z" fill="#c76b1e"/>'+
  '<rect x="190" y="112" width="16" height="14" rx="4" fill="#ffd8a8"/><rect x="214" y="120" width="14" height="12" rx="4" fill="#ff922b"/><circle cx="236" cy="112" r="6" fill="#2b8a3e"/><circle cx="178" cy="128" r="5" fill="#f08c00"/>'+
  '<path d="M222 40c26 0 44 18 44 34s-14 22-44 22-44-6-44-22 18-34 44-34z" fill="#f4d19b" opacity="0"/>'+
  '<path d="M206 70c30-30 76-22 80 2s-30 30-60 26-38-12-20-28z" fill="#e9c08a"/><circle cx="236" cy="70" r="4" fill="#b5651d" opacity=".5"/><circle cx="258" cy="80" r="3" fill="#b5651d" opacity=".5"/><circle cx="246" cy="88" r="3" fill="#b5651d" opacity=".5"/>',
 cafe:steam.replace(/M128/g,'M110').replace(/M160/g,'M126').replace(/M192/g,'M142')+sh+
  '<ellipse cx="126" cy="150" rx="70" ry="16" fill="#fff"/><ellipse cx="126" cy="146" rx="54" ry="10" fill="#f1f3f5"/>'+
  '<path d="M80 82h92l-8 58c-2 8-10 12-18 12h-40c-8 0-16-4-18-12z" fill="#fff"/><ellipse cx="126" cy="82" rx="46" ry="10" fill="#6f4518"/><path d="M172 92h8a16 16 0 010 32h-12" fill="none" stroke="#fff" stroke-width="8"/>'+
  '<path d="M204 66h44l-6 92h-32z" fill="#8ce99a" opacity=".85"/><path d="M200 66c4-26 48-26 52 0z" fill="#fff"/><circle cx="226" cy="42" r="8" fill="#e03131"/><path d="M234 20l-8 120" stroke="#ff8787" stroke-width="4"/>'+
  '<g fill="#fff" opacity=".7"><circle cx="216" cy="110" r="3"/><circle cx="232" cy="130" r="3"/><circle cx="222" cy="146" r="2"/></g><rect x="200" y="156" width="52" height="6" rx="3" fill="#dee2e6"/>',
 sweets:sh+
  '<path d="M84 112h112l-14 50h-84z" fill="#d0ebff" opacity=".9"/><path d="M78 108h124v10H78z" fill="#a5d8ff"/>'+
  '<path d="M90 108c0-44 100-44 100 0z" fill="#fff"/><path d="M100 104c4-30 70-34 80-4c-24-6-56-8-80 4z" fill="#69db7c" opacity=".85"/><circle cx="140" cy="66" r="11" fill="#c2255c"/><path d="M134 92c8 4 18 4 26 0" stroke="#fff" stroke-width="4" fill="none"/>'+
  '<path d="M218 52l38 116" stroke="#c9a66b" stroke-width="5" stroke-linecap="round"/>'+[['#fff5f5',0],['#ffffff',1],['#b2f2bb',2]].map(([c,i])=>'<circle cx="'+(226+i*11)+'" cy="'+(78+i*32)+'" r="16" fill="'+c+'" stroke="#f1c0d0" stroke-width="2"/>').join('')+
  '<path d="M220 66c8-4 18 0 20 8" stroke="#a61e4d" stroke-width="0" fill="none"/>'
};
function svg(g,w){
  const k=G[g]?g:'washoku',d=G[k],id='kg'+k;
  return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" '+(w?'width="'+w+'" ':'')+'xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+d.name+'のイラスト"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+d.c1+'"/><stop offset="1" stop-color="'+d.c2+'"/></linearGradient></defs><rect width="320" height="200" fill="url(#'+id+')"/><circle cx="40" cy="30" r="60" fill="#fff" opacity=".18"/><circle cx="300" cy="190" r="80" fill="#fff" opacity=".12"/>'+F[k]+'</svg>';
}
return {G,svg};
})();

// SVG de cucaracha caricatura con gorro navideño y maleta
function roach({x=0,y=0,s=1,flip=false,mood='angry',hat='santa',bag=true,sit=false}){
  const f = flip? -1:1;
  const brows = mood==='angry'
    ? '<path d="M-26,-78 L-8,-70" stroke="#2a1408" stroke-width="5" stroke-linecap="round"/><path d="M26,-78 L8,-70" stroke="#2a1408" stroke-width="5" stroke-linecap="round"/>'
    : '<path d="M-26,-70 L-8,-78" stroke="#2a1408" stroke-width="5" stroke-linecap="round"/><path d="M26,-70 L8,-78" stroke="#2a1408" stroke-width="5" stroke-linecap="round"/>';
  const mouth = mood==='angry' ? '<path d="M-10,-42 Q0,-50 10,-42" stroke="#2a1408" stroke-width="4" fill="none" stroke-linecap="round"/>'
                               : '<path d="M-10,-40 Q0,-48 10,-40" stroke="#2a1408" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="16" cy="-56" r="4" fill="#7fd0ff"/>';
  const hats = {
    santa:'<path d="M-30,-96 Q0,-150 40,-128 L30,-96 Z" fill="#d62828"/><rect x="-34" y="-102" width="68" height="14" rx="7" fill="#fff"/><circle cx="42" cy="-128" r="10" fill="#fff"/>',
    elf:'<path d="M-30,-96 L50,-140 L30,-96 Z" fill="#2a9d4b"/><rect x="-34" y="-102" width="68" height="12" rx="6" fill="#d62828"/><circle cx="52" cy="-141" r="7" fill="#f4c430"/>',
    gorro:'<path d="M-30,-96 Q0,-140 30,-96 Z" fill="#1f5c2e"/><rect x="-34" y="-102" width="68" height="12" rx="6" fill="#fff"/><circle cx="0" cy="-132" r="10" fill="#fff"/>'
  };
  const legs = sit
    ? '<path d="M-20,20 L-50,40 L-60,40" /><path d="M20,20 L50,40 L60,40"/><path d="M-22,0 L-48,10"/><path d="M22,0 L48,10"/>'
    : '<path d="M-18,28 L-34,62 L-46,66"/><path d="M18,28 L30,62 L42,64"/><path d="M-24,6 L-52,20"/><path d="M24,6 L50,24"/>';
  const suitcase = bag ? `<g transform="translate(${sit?-70:58},${sit?30:30})"><rect x="-22" y="-10" width="44" height="34" rx="6" fill="#e9b949" stroke="#7a5414" stroke-width="3"/><path d="M-8,-10 L-8,-18 L8,-18 L8,-10" fill="none" stroke="#7a5414" stroke-width="4"/><rect x="-22" y="4" width="44" height="5" fill="#7a5414"/></g>`:'';
  return `<g transform="translate(${x},${y}) scale(${s*f},${s})">
    <g stroke="#2a1408" stroke-width="6" stroke-linecap="round" fill="none">${legs}</g>
    <path d="M-10,-96 Q-30,-150 -60,-160" stroke="#2a1408" stroke-width="4" fill="none"/>
    <path d="M10,-96 Q30,-150 64,-150" stroke="#2a1408" stroke-width="4" fill="none"/>
    <ellipse cx="0" cy="10" rx="40" ry="34" fill="#7a3e1a"/>
    <path d="M0,-22 L0,42" stroke="#5a2a10" stroke-width="3"/>
    <ellipse cx="-14" cy="0" rx="10" ry="16" fill="#9a5528" opacity=".7"/>
    <circle cx="0" cy="-62" r="40" fill="#8b4a22"/>
    <ellipse cx="-15" cy="-64" rx="13" ry="16" fill="#fff"/><ellipse cx="15" cy="-64" rx="13" ry="16" fill="#fff"/>
    <circle cx="-12" cy="-61" r="6" fill="#111"/><circle cx="12" cy="-61" r="6" fill="#111"/>
    ${brows}${mouth}${hats[hat]}${suitcase}
  </g>`;
}
module.exports={roach};

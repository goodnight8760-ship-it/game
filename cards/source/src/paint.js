// ===== 회화풍 배경 · 조명 · 영웅 초상 =====
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="paint" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b"/>
 <feDiffuseLighting in="b" surfaceScale="3.2" diffuseConstant="1.05" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting>
 <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.25" k2="0" k3="0" k4="0" result="lit"/>
 <feSpecularLighting in="b" surfaceScale="3.6" specularConstant=".85" specularExponent="22" lighting-color="#fff2d0" result="s"><fePointLight x="10" y="-10" z="70"/></feSpecularLighting>
 <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
 <feComposite in="lit" in2="s2" operator="arithmetic" k2="1" k3=".5" result="o"/>
 <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="n"/>
 <feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .22 0" result="n2"/>
 <feComposite in="n2" in2="SourceAlpha" operator="in" result="n3"/>
 <feBlend in="o" in2="n3" mode="overlay" result="o2"/>
 <feComposite in="o2" in2="SourceAlpha" operator="in"/>
</filter>
<filter id="soft"><feGaussianBlur stdDeviation="2.5"/></filter>
<filter id="glowf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="sCastle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a22"/><stop offset=".6" stop-color="#6a4a32"/><stop offset="1" stop-color="#2a1a10"/></linearGradient>
<pattern id="pBrick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#5a4434"/><path d="M0 .5H24M0 6.5H24M6 .5V6.5M18 6.5V12.5" stroke="#2a1c12" stroke-width="1.2"/><rect x="1" y="1.5" width="4" height="1.5" fill="#7a6048" opacity=".5"/></pattern>
<pattern id="pStone" width="22" height="14" patternUnits="userSpaceOnUse"><rect width="22" height="14" fill="#2e2a3a"/><path d="M0 .5H22M0 7.5H22M8 .5V7.5M18 7.5V14" stroke="#141220" stroke-width="1.2"/></pattern>
<linearGradient id="sForest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d8a0"/><stop offset=".35" stop-color="#7ab89a"/><stop offset=".7" stop-color="#2a5a3a"/><stop offset="1" stop-color="#1a301a"/></linearGradient>
<linearGradient id="sSwamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8c890"/><stop offset=".5" stop-color="#4a6a4a"/><stop offset="1" stop-color="#1a2a1e"/></linearGradient>
<linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a7ad0"/><stop offset=".6" stop-color="#a8d4f4"/><stop offset="1" stop-color="#f4e8d0"/></linearGradient>
<linearGradient id="sLava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0a0a"/><stop offset=".55" stop-color="#9a2a0a"/><stop offset="1" stop-color="#ffb02a"/></linearGradient>
<linearGradient id="sIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f8ff"/><stop offset=".5" stop-color="#8ad0f0"/><stop offset="1" stop-color="#2a5a8a"/></linearGradient>
<radialGradient id="sArc" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#8a6aff"/><stop offset=".45" stop-color="#3a2a8a"/><stop offset="1" stop-color="#0e0a2a"/></radialGradient>
<radialGradient id="sVoid" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#6a1a8a"/><stop offset=".5" stop-color="#2a0a3a"/><stop offset="1" stop-color="#05020a"/></radialGradient>
<radialGradient id="sCrypt" cx="50%" cy="90%" r="80%"><stop offset="0" stop-color="#5aff9a" stop-opacity=".55"/><stop offset=".4" stop-color="#2a4a3a" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="sStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2030"/><stop offset=".6" stop-color="#4a5a70"/><stop offset="1" stop-color="#1a1e28"/></linearGradient>
<radialGradient id="sHoly" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#fff8d0"/><stop offset=".4" stop-color="#f0c060"/><stop offset="1" stop-color="#6a3a10"/></radialGradient>
<linearGradient id="sCave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a120c"/><stop offset=".6" stop-color="#3a2a1c"/><stop offset="1" stop-color="#120a06"/></linearGradient>
<radialGradient id="torch" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="45%" r="65%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
<linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0f4f8"/><stop offset=".4" stop-color="#9aa4b0"/><stop offset=".7" stop-color="#5a646e"/><stop offset="1" stop-color="#c8d0d8"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#e8b040"/><stop offset="1" stop-color="#8a5a10"/></linearGradient>
<radialGradient id="gSkin" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe0c4"/><stop offset=".6" stop-color="#e0a07a"/><stop offset="1" stop-color="#9a5a3a"/></radialGradient>
<radialGradient id="gSkinF" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff0e4"/><stop offset=".6" stop-color="#f0c4a8"/><stop offset="1" stop-color="#b07a64"/></radialGradient>
<linearGradient id="gBeard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8783a"/><stop offset="1" stop-color="#6a3416"/></linearGradient>
<linearGradient id="gCape" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e04a3a"/><stop offset="1" stop-color="#5a0a0a"/></linearGradient>
<linearGradient id="gRobe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a8aff"/><stop offset=".5" stop-color="#2a4ab8"/><stop offset="1" stop-color="#0e1a5a"/></linearGradient>
<linearGradient id="gHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".5" stop-color="#b8c8ec"/><stop offset="1" stop-color="#7a88c0"/></linearGradient>
<linearGradient id="gHood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a4a6a"/><stop offset=".5" stop-color="#2a1e36"/><stop offset="1" stop-color="#0e0814"/></linearGradient>
<radialGradient id="gOrb" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#9ad8ff"/><stop offset="1" stop-color="#2a5aff"/></radialGradient>
<radialGradient id="gFel" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e8ffd0"/><stop offset=".4" stop-color="#6aff4a"/><stop offset="1" stop-color="#1a8a2a" stop-opacity="0"/></radialGradient>
<radialGradient id="gBone" cx="40%" cy="30%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#d8ccb0"/><stop offset="1" stop-color="#8a7a5a"/></radialGradient>
</defs></svg>`;
const dots=(n,seed,col,r0=.6,r1=1.4,y0=0,y1=100)=>{let s='',x=seed;for(let i=0;i<n;i++){x=(x*9301+49297)%233280;const a=x/233280;x=(x*9301+49297)%233280;const b=x/233280;x=(x*9301+49297)%233280;s+=`<circle cx="${(a*100).toFixed(1)}" cy="${(y0+b*(y1-y0)).toFixed(1)}" r="${(r0+(x/233280)*(r1-r0)).toFixed(2)}" fill="${col}"/>`}return s};
const SCENE={
 castle:()=>`<rect width="100" height="100" fill="url(#pBrick)"/><rect width="100" height="100" fill="url(#sCastle)" opacity=".55"/><path d="M38 100 L38 46 Q50 30 62 46 L62 100Z" fill="#1a0e08"/><path d="M41 100 L41 48 Q50 36 59 48 L59 100Z" fill="#f0a84a" opacity=".35"/><circle cx="12" cy="40" r="22" fill="url(#torch)"/><circle cx="88" cy="40" r="22" fill="url(#torch)"/><rect x="10" y="38" width="4" height="14" fill="#3a2414"/><rect x="86" y="38" width="4" height="14" fill="#3a2414"/><path d="M0 86 H100 V100 H0Z" fill="#2a1a10"/>`,
 forest:()=>`<rect width="100" height="100" fill="url(#sForest)"/><circle cx="70" cy="20" r="14" fill="#fff4c8" opacity=".75" filter="url(#soft)"/><path d="M0 60 Q20 44 40 56 Q60 40 80 52 Q92 46 100 50 V100 H0Z" fill="#3a6a4a" opacity=".7"/><g fill="#1e3a24"><path d="M6 72 L14 36 L22 72Z"/><path d="M18 76 L28 28 L38 76Z"/><path d="M66 74 L76 30 L86 74Z"/><path d="M82 78 L90 44 L98 78Z"/></g><path d="M0 80 Q50 72 100 80 V100 H0Z" fill="#203a1c"/>${dots(6,7,'#fff8c0',.5,1,10,60)}`,
 swamp:()=>`<rect width="100" height="100" fill="url(#sSwamp)"/><g fill="#1e3022" opacity=".8"><path d="M0 58 Q14 40 26 54 Q32 38 46 50 L46 64 H0Z"/><path d="M60 62 Q72 42 86 56 Q94 46 100 52 V64 H60Z"/></g><rect y="64" width="100" height="36" fill="#2a4038"/><path d="M8 72 H30 M44 80 H70 M76 70 H94 M14 88 H40" stroke="#8ab0a0" stroke-width="1" opacity=".6"/><g stroke="#3a5a2a" stroke-width="1.6"><path d="M6 100 V60 M10 100 V66 M90 100 V58 M94 100 V64"/></g><rect width="100" height="100" fill="#d8e8c8" opacity=".12"/>`,
 crypt:()=>`<rect width="100" height="100" fill="url(#pStone)"/><rect width="100" height="100" fill="url(#sCrypt)"/><path d="M0 0 L24 0 Q10 10 0 24Z M100 0 L76 0 Q90 10 100 24Z" fill="none" stroke="#c8c8d8" stroke-width=".6" opacity=".5"/><path d="M0 8 Q8 8 8 0 M0 16 Q16 16 16 0 M100 8 Q92 8 92 0 M100 16 Q84 16 84 0" stroke="#c8c8d8" stroke-width=".5" fill="none" opacity=".45"/><path d="M0 88 H100 V100 H0Z" fill="#14101c"/>${dots(10,3,'#8affb0',.4,1,40,95)}`,
 cave:()=>`<rect width="100" height="100" fill="url(#sCave)"/><g fill="#0e0806"><path d="M0 0 H100 V8 L92 22 L86 8 L76 30 L68 8 L56 18 L46 6 L36 26 L28 8 L18 20 L10 6 L0 16Z"/><path d="M0 100 V84 L12 76 L22 86 L36 78 L50 88 L66 76 L80 86 L92 78 L100 84 V100Z"/></g><circle cx="50" cy="60" r="34" fill="#c8a060" opacity=".12" filter="url(#soft)"/>`,
 sky:()=>`<rect width="100" height="100" fill="url(#sSky)"/><g fill="#fff" opacity=".85"><ellipse cx="18" cy="30" rx="16" ry="6"/><ellipse cx="28" cy="27" rx="10" ry="6"/><ellipse cx="80" cy="18" rx="14" ry="5"/></g><path d="M0 80 L18 56 L30 68 L48 42 L64 66 L78 50 L100 74 V100 H0Z" fill="#5a6a8a"/><path d="M48 42 L54 52 L44 52Z M18 56 L22 62 L14 62Z M78 50 L83 57 L73 57Z" fill="#fff"/><path d="M0 90 Q50 82 100 90 V100 H0Z" fill="#3a4a5a"/>`,
 lava:()=>`<rect width="100" height="100" fill="url(#sLava)"/><path d="M0 70 L20 44 L34 58 L52 30 L70 56 L86 40 L100 60 V100 H0Z" fill="#1a0a08"/><path d="M52 30 Q50 50 46 70 M86 40 Q88 56 92 70" stroke="#ff7a1a" stroke-width="1.6" fill="none" filter="url(#glowf)"/><path d="M0 88 Q30 80 60 90 Q80 94 100 86 V100 H0Z" fill="#ff8a1a" opacity=".85" filter="url(#glowf)"/>${dots(14,11,'#ffc84a',.4,1.1,10,80)}`,
 ice:()=>`<rect width="100" height="100" fill="url(#sIce)"/><g fill="#e8f8ff" opacity=".75"><path d="M0 100 L6 62 L14 100Z"/><path d="M10 100 L20 54 L30 100Z"/><path d="M74 100 L84 50 L94 100Z"/><path d="M88 100 L96 64 L100 100Z"/></g><path d="M0 92 Q50 84 100 92 V100 H0Z" fill="#f4fcff"/>${dots(16,5,'#fff',.4,1.1,0,80)}`,
 arcane:()=>`<rect width="100" height="100" fill="url(#sArc)"/><circle cx="50" cy="52" r="40" fill="none" stroke="#c8b0ff" stroke-width=".8" stroke-dasharray="3 2" opacity=".55"/><circle cx="50" cy="52" r="32" fill="none" stroke="#c8b0ff" stroke-width=".5" opacity=".45"/>${dots(22,9,'#fff',.3,1,0,100)}`,
 void:()=>`<rect width="100" height="100" fill="url(#sVoid)"/><g fill="none" stroke="#c05aff" stroke-width="1.2" opacity=".45"><path d="M50 50 m-38 0 a38 38 0 1 1 20 33"/><path d="M50 50 m-28 0 a28 28 0 1 0 16 -23"/></g>${dots(8,13,'#ff6aff',.5,1.2,0,100)}`,
 storm:()=>`<rect width="100" height="100" fill="url(#sStorm)"/><g fill="#2a3040" opacity=".9"><ellipse cx="20" cy="18" rx="26" ry="12"/><ellipse cx="70" cy="14" rx="34" ry="14"/></g><path d="M80 24 L72 44 L78 44 L70 64" stroke="#e8f0ff" stroke-width="1.4" fill="none" filter="url(#glowf)" opacity=".7"/>`,
 holy:()=>`<rect width="100" height="100" fill="url(#sHoly)"/><g fill="#fff8d0" opacity=".25"><path d="M50 0 L30 100 H42Z"/><path d="M50 0 L58 100 H70Z"/><path d="M50 0 L80 100 H94Z"/><path d="M50 0 L6 100 H18Z"/></g><g fill="#fff" opacity=".7"><ellipse cx="14" cy="88" rx="20" ry="8"/><ellipse cx="86" cy="90" rx="20" ry="8"/></g>`
};
const BIOME={knight:'castle',shield:'castle',sword:'castle',axe:'forest',bow:'forest',wolf:'forest',goblin:'forest',orc:'lava',skull:'crypt',ghost:'crypt',bat:'cave',spider:'cave',rat:'crypt',golem:'cave',dragon:'sky',fire:'lava',ice:'ice',arcane:'arcane',bolt:'storm',tree:'forest',mage:'arcane',priest:'holy',bomb:'cave',book:'arcane',potion:'castle',crown:'castle',eye:'void',fish:'swamp',elem:'swamp',hammer:'castle',drop:'crypt',banner:'castle',storm:'storm',meteor:'lava',sheep:'forest',mirror:'arcane',chest:'castle',camp:'forest',quest:'arcane',heart:'holy',coin:'castle'};
// 영웅 초상
const HERO_ART={
 W:()=>`<path d="M0 100 L0 70 Q20 56 50 60 Q80 56 100 70 V100Z" fill="url(#gCape)"/>
 <g filter="url(#paint)"><path d="M4 100 Q4 74 24 66 Q38 62 44 72 L42 100Z" fill="url(#gSteel)" stroke="#1b1410" stroke-width="1.6"/><path d="M96 100 Q96 74 76 66 Q62 62 56 72 L58 100Z" fill="url(#gSteel)" stroke="#1b1410" stroke-width="1.6"/>
 <path d="M10 76 Q24 66 40 72 M90 76 Q76 66 60 72" stroke="url(#gGold)" stroke-width="3" fill="none"/>
 <path d="M30 100 L34 76 Q50 70 66 76 L70 100Z" fill="url(#gSteel)" stroke="#1b1410" stroke-width="1.6"/><path d="M50 74 L50 100" stroke="url(#gGold)" stroke-width="3"/>
 <path d="M32 50 Q30 80 50 90 Q70 80 68 50 Q60 60 50 60 Q40 60 32 50Z" fill="url(#gBeard)" stroke="#1b1410" stroke-width="1.4"/>
 <ellipse cx="50" cy="48" rx="15" ry="16" fill="url(#gSkin)" stroke="#1b1410" stroke-width="1.4"/>
 <path d="M38 58 Q44 54 50 57 Q56 54 62 58 Q56 64 50 61 Q44 64 38 58Z" fill="#8a4a1e" stroke="#1b1410" stroke-width="1"/>
 <path d="M37 40 L46 44 M63 40 L54 44" stroke="#3a1a08" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="43" cy="46" rx="2.2" ry="1.6" fill="#1b1410"/><ellipse cx="57" cy="46" rx="2.2" ry="1.6" fill="#1b1410"/><circle cx="43.6" cy="45.6" r=".6" fill="#fff"/><circle cx="57.6" cy="45.6" r=".6" fill="#fff"/>
 <path d="M50 46 L48 53 L52 53Z" fill="#c8805a"/><path d="M60 48 L64 54" stroke="#b06a4a" stroke-width="1"/>
 <path d="M32 42 Q30 16 50 13 Q70 16 68 42 Q64 36 50 34 Q36 36 32 42Z" fill="url(#gSteel)" stroke="#1b1410" stroke-width="1.6"/><path d="M33 38 Q50 30 67 38" stroke="url(#gGold)" stroke-width="2.6" fill="none"/><rect x="48" y="34" width="4" height="15" rx="1.5" fill="url(#gSteel)" stroke="#1b1410" stroke-width="1"/>
 <path d="M34 30 Q14 28 8 6 Q22 16 36 22Z" fill="#f4ead0" stroke="#1b1410" stroke-width="1.4"/><path d="M66 30 Q86 28 92 6 Q78 16 64 22Z" fill="#f4ead0" stroke="#1b1410" stroke-width="1.4"/></g>`,
 M:()=>`<path d="M14 100 Q10 40 50 24 Q90 40 86 100Z" fill="#0e1a4a"/>
 <g filter="url(#paint)"><path d="M10 100 Q8 72 26 64 Q50 58 74 64 Q92 72 90 100Z" fill="url(#gRobe)" stroke="#1b1410" stroke-width="1.6"/><path d="M36 64 L50 86 L64 64" fill="none" stroke="url(#gGold)" stroke-width="3"/>
 <path d="M28 70 Q22 40 30 26 Q40 12 50 12 Q60 12 70 26 Q78 40 72 70 Q68 56 66 44 Q50 36 34 44 Q32 56 28 70Z" fill="url(#gHair)" stroke="#1b1410" stroke-width="1.3"/>
 <ellipse cx="50" cy="44" rx="13.5" ry="15.5" fill="url(#gSkinF)" stroke="#1b1410" stroke-width="1.3"/>
 <path d="M36 40 Q42 30 50 32 Q42 34 38 44Z M64 40 Q58 30 50 32 Q58 34 62 44Z" fill="url(#gHair)"/>
 <path d="M41 42 Q44 40 47 42 M53 42 Q56 40 59 42" stroke="#3a2a4a" stroke-width="1.3" fill="none"/><ellipse cx="44" cy="45.5" rx="2" ry="2.3" fill="#2a6aff"/><ellipse cx="56" cy="45.5" rx="2" ry="2.3" fill="#2a6aff"/><circle cx="44.6" cy="44.8" r=".7" fill="#fff"/><circle cx="56.6" cy="44.8" r=".7" fill="#fff"/>
 <path d="M47 53 Q50 55 53 53" stroke="#b04a5a" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M50 46 L49 50 L51 50" stroke="#c8907a" stroke-width=".8" fill="none"/>
 <path d="M34 33 Q50 26 66 33" stroke="url(#gGold)" stroke-width="2.4" fill="none"/><path d="M50 24 L53 30 L50 34 L47 30Z" fill="#6ad0ff" stroke="#1b1410" stroke-width=".8"/>
 <path d="M76 100 L80 58" stroke="#6a4428" stroke-width="3.4"/></g>
 <circle cx="81" cy="54" r="12" fill="#6ac8ff" opacity=".45" filter="url(#soft)"/><circle cx="81" cy="54" r="7.5" fill="url(#gOrb)" stroke="#1b1410" stroke-width="1"/><circle cx="78.5" cy="51.5" r="2" fill="#fff"/>
 ${dots(7,21,'#bfe8ff',.4,1,30,80)}`,
 D:()=>`<circle cx="50" cy="52" r="40" fill="#3aff6a" opacity=".12" filter="url(#soft)"/>
 <g filter="url(#paint)"><path d="M6 100 Q8 70 24 62 L36 58 L64 58 L76 62 Q92 70 94 100Z" fill="url(#gHood)" stroke="#1b1410" stroke-width="1.6"/>
 <path d="M14 70 L6 56 L18 64Z M86 70 L94 56 L82 64Z M22 64 L18 48 L28 60Z M78 64 L82 48 L72 60Z" fill="url(#gBone)" stroke="#1b1410" stroke-width="1.2"/>
 <path d="M22 66 Q16 30 50 10 Q84 30 78 66 Q66 56 50 56 Q34 56 22 66Z" fill="url(#gHood)" stroke="#1b1410" stroke-width="1.6"/>
 <path d="M34 60 Q32 34 50 28 Q68 34 66 60 Q58 68 50 68 Q42 68 34 60Z" fill="#0a060e"/>
 <path d="M38 50 Q38 34 50 32 Q62 34 62 50 Q62 58 56 62 L44 62 Q38 58 38 50Z" fill="url(#gBone)" stroke="#1b1410" stroke-width="1.2"/>
 <path d="M44 62 L44 68 M48 62 L48 69 M52 62 L52 69 M56 62 L56 68" stroke="#1b1410" stroke-width="1.2"/><path d="M48 52 L50 48 L52 52Z" fill="#1b1410"/>
 <ellipse cx="44" cy="46" rx="4" ry="4.6" fill="#0a060e"/><ellipse cx="56" cy="46" rx="4" ry="4.6" fill="#0a060e"/>
 <path d="M20 100 Q22 84 30 80 L36 84 Q30 90 30 100Z" fill="url(#gBone)" stroke="#1b1410" stroke-width="1.1"/></g>
 <circle cx="44" cy="46" r="2.2" fill="#9aff6a" filter="url(#glowf)"/><circle cx="56" cy="46" r="2.2" fill="#9aff6a" filter="url(#glowf)"/>
 <path d="M30 80 Q24 66 32 58 Q30 68 36 70 Q34 62 40 58 Q40 70 34 80Z" fill="url(#gFel)" filter="url(#glowf)"/>
 ${dots(9,17,'#9aff6a',.4,1.1,40,98)}`
};
function sceneOf(key){return(SCENE[BIOME[key]]||SCENE.arcane)()}
function portrait(key,col,hero){const im=hero?IMG['hero_'+hero]:IMG[key];if(im)return`<svg class="art pt" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${im}" width="100" height="100" preserveAspectRatio="xMidYMid slice"/><rect width="100" height="100" fill="url(#vig)" opacity=".6"/></svg>`;
 if(hero&&HERO_ART[hero])return`<svg class="art pt" viewBox="0 0 100 100" aria-hidden="true">${SCENE[hero==='W'?'castle':hero==='M'?'arcane':'crypt']()}${HERO_ART[hero]()}<rect width="100" height="100" fill="url(#vig)"/></svg>`;
 const f=ART[key]||ART.quest;return`<svg class="art pt" viewBox="0 0 100 100" aria-hidden="true">${sceneOf(key)}<rect width="100" height="100" fill="${col}" opacity=".16" style="mix-blend-mode:color"/><ellipse cx="50" cy="94" rx="34" ry="6" fill="#000" opacity=".35"/><g filter="url(#paint)">${f(col||'#888')}</g><rect width="100" height="100" fill="url(#vig)"/></svg>`}
document.body.insertAdjacentHTML('afterbegin',DEFS);
ART.ogre=ART.orc;ART.vampire=ART.bat;ART.imp=ART.fire;ART.cultist=ART.eye;

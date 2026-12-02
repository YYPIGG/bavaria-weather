// 每日行程的地區插畫（原創 SVG）。viewBox 1200×300，地標集中在 x 360–860，手機裁切時仍看得到。
(function(){
const tree=(x,y,h,c='#1f3d34',s='#f4f8fc')=>`<path d="M${x} ${y-h}L${x-h*.32} ${y}H${x+h*.32}Z" fill="${c}"/><path d="M${x} ${y-h}L${x-h*.13} ${y-h*.6}L${x} ${y-h*.66}L${x+h*.13} ${y-h*.6}Z" fill="${s}" opacity=".9"/>`;
const trees=(arr,c,s)=>arr.map(([x,y,h])=>tree(x,y,h,c,s)).join('');
const sky=(id,a,b)=>`<defs><linearGradient id="sk-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="300" fill="url(#sk-${id})"/>`;
const flakes=(n,seed,op=.8)=>{let o='',r=seed;for(let i=0;i<n;i++){r=(r*9301+49297)%233280;const x=r/233280*1200;r=(r*9301+49297)%233280;const y=r/233280*220;o+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1+i%3*.6).toFixed(1)}" fill="#fff" opacity="${op}"/>`}return o};
const stars=(n,seed)=>{let o='',r=seed;for(let i=0;i<n;i++){r=(r*9301+49297)%233280;const x=r/233280*1200;r=(r*9301+49297)%233280;const y=r/233280*150;o+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i%4?1:1.6}" fill="#fff" opacity="${i%3?.55:.9}"/>`}return o};
const chalet=(x,y,w,c='#8a5a3b')=>`<rect x="${x}" y="${y-w*.55}" width="${w}" height="${w*.55}" fill="${c}"/><path d="M${x-w*.12} ${y-w*.5}L${x+w/2} ${y-w*.95}L${x+w*1.12} ${y-w*.5}Z" fill="#fbfdff"/><rect x="${x+w*.18}" y="${y-w*.38}" width="${w*.18}" height="${w*.16}" fill="#ffd98a"/><rect x="${x+w*.62}" y="${y-w*.38}" width="${w*.18}" height="${w*.16}" fill="#ffd98a"/>`;
// 洋蔥頂教堂塔
const onion=(x,y,h,wall='#f3efe6',dome='#2f5f4f',w=26)=>{const t=y-h;return`<rect x="${x-w/2}" y="${t+w*1.1}" width="${w}" height="${h-w*1.1}" fill="${wall}"/><circle cx="${x}" cy="${t+w*1.6}" r="${w*.22}" fill="#c9a14a"/><path d="M${x-w*.62} ${t+w*1.12}C${x-w*.75} ${t+w*.6} ${x-w*.2} ${t+w*.45} ${x} ${t+w*.05}C${x+w*.2} ${t+w*.45} ${x+w*.75} ${t+w*.6} ${x+w*.62} ${t+w*1.12}Z" fill="${dome}"/><path d="M${x} ${t+w*.05}V${t-w*.5}M${x-w*.18} ${t-w*.3}H${x+w*.18}" stroke="#c9a14a" stroke-width="2.5"/>`};
const S={
// 12/5 加米施：清晨抵達，阿爾卑斯峰（Alpspitze）與小鎮洋蔥頂教堂
dec05:()=>sky('d5','#21406f','#f0b49c')+stars(18,7)+
 `<path d="M0 190L120 150L230 120L330 95L420 70L470 82L520 64L580 92L640 110L700 75L760 38L812 96L880 120L980 140L1080 120L1200 150V300H0Z" fill="#6c82b0"/>`+
 `<path d="M420 70L445 92L470 82L494 100L520 64L536 86L500 106L460 98L432 104Z M760 38L784 76L770 74L758 92L742 80L726 84Z M330 95L352 112L330 110L312 118Z" fill="#f6f9fd"/>`+
 `<path d="M0 230L140 196L280 210L420 180L560 205L700 178L860 200L1000 185L1200 205V300H0Z" fill="#2b4a72"/>`+
 trees([[300,236,30],[330,240,24],[930,232,30],[960,238,22],[1000,234,28]],'#1c3550','#e9f0f8')+
 `<path d="M0 250Q300 228 600 244T1200 240V300H0Z" fill="#eef3fa"/>`+
 chalet(480,262,46)+chalet(560,266,40,'#7a4c30')+onion(700,268,110,'#f3efe6','#3d6b56',28)+chalet(760,264,44)+chalet(860,262,40,'#7a4c30'),
// 12/6 米滕瓦爾德＋西菲爾德：卡溫德爾山、彩繪教堂塔、湖邊小圓教堂
dec06:()=>sky('d6','#3d79c4','#d4e6f7')+
 `<path d="M0 170L60 150L100 120L130 140L170 92L200 118L240 70L270 104L300 80L340 112L380 62L410 96L450 74L500 118L560 96L620 130L700 110L780 140L880 100L940 130L1020 90L1080 128L1200 110V300H0Z" fill="#7d8fb2"/>`+
 `<path d="M170 92L186 106L170 104L160 112Z M240 70L258 90L240 88L228 96Z M380 62L398 84L382 82L370 90Z M450 74L468 92L452 90Z M1020 90L1036 104L1020 102Z" fill="#f7fafd"/>`+
 `<path d="M0 225L160 200L320 216L480 196L640 214L800 198L1000 212L1200 196V300H0Z" fill="#355a7e"/>`+
 `<path d="M0 248Q250 230 520 246T1200 238V300H0Z" fill="#f1f5fb"/>`+
 trees([[350,250,34],[380,254,26],[560,252,30],[905,250,32],[935,254,24],[970,250,30]],'#1f3d34','#eef4f9')+
 // Mittenwald 彩繪教堂塔
 `<rect x="430" y="140" width="40" height="120" fill="#f5efe2"/><rect x="438" y="168" width="24" height="24" rx="12" fill="#e8dcc0" stroke="#7a5b2e" stroke-width="2"/><path d="M450 170V180L458 184" stroke="#3c2f1c" stroke-width="2" fill="none"/><path d="M436 205h28v30h-28z" fill="#d9c49a" opacity=".6"/>`+
 `<path d="M424 142C420 120 440 116 450 96C460 116 480 120 476 142Z" fill="#3f6a52"/><path d="M450 96V76M444 82H456" stroke="#c9a14a" stroke-width="3"/>`+
 // Seefeld 湖與 Seekirchl
 `<ellipse cx="760" cy="266" rx="110" ry="14" fill="#bfe0ef"/><ellipse cx="760" cy="266" rx="80" ry="6" fill="#e6f4fb"/>`+
 `<rect x="732" y="214" width="56" height="40" fill="#f6f1e6"/><path d="M726 216Q760 176 794 216Z" fill="#6d4a3a"/><path d="M760 186V170M754 176H766" stroke="#c9a14a" stroke-width="2.5"/><rect x="753" y="230" width="14" height="24" rx="7" fill="#6d4a3a"/>`+
 // 雪盆
 `<path d="M820 262q14 8 28 0" stroke="#d23a2c" stroke-width="6" fill="none" stroke-linecap="round"/>`+flakes(30,3,.7),
// 12/7 楚格峰：峰頂十字架、纜車、冰川平台、艾比湖
dec07:()=>sky('d7','#174a93','#a3cdee')+
 `<path d="M0 200L150 160L280 120L400 90L500 70L560 50L600 30L640 46L700 60L780 96L860 120L980 140L1100 150L1200 170V300H0Z" fill="#5f79a8"/>`+
 `<path d="M500 70L540 84L560 50L580 72L600 30L620 60L640 46L668 74L640 92L610 84L582 100L548 96L520 92Z M400 90L430 106L410 108Z" fill="#fbfdff"/>`+
 `<path d="M600 30V8M592 15H608" stroke="#e9c24f" stroke-width="3"/>`+
 // 冰川平台
 `<path d="M360 196Q420 170 520 166Q600 150 700 164Q820 160 900 178Q960 186 1000 200Q700 214 360 196Z" fill="#eaf3fb"/><path d="M520 176Q620 166 760 176" stroke="#c7dcef" stroke-width="2" fill="none"/>`+
 // 纜車
 `<path d="M300 300L598 34" stroke="#28354a" stroke-width="1.5"/><path d="M318 300L600 44" stroke="#28354a" stroke-width="1"/><rect x="440" y="160" width="26" height="18" rx="4" fill="#d23a2c"/><path d="M453 160V150" stroke="#28354a" stroke-width="2"/><rect x="445" y="164" width="16" height="6" fill="#ffe7a8"/>`+
 `<path d="M0 240L200 214L380 228L560 208L760 226L960 210L1200 230V300H0Z" fill="#2e4f74"/>`+
 // 艾比湖
 `<path d="M620 270Q760 244 900 262Q860 284 700 286Q620 284 620 270Z" fill="#2fa8a3"/><path d="M660 270Q760 258 860 266" stroke="#9fe0d8" stroke-width="2" fill="none"/>`+
 trees([[580,282,34],[610,288,26],[910,280,32],[940,286,26],[980,282,30]],'#1b3a33','#eef4f9')+
 `<path d="M0 286Q300 272 560 288H0Z M960 290Q1080 276 1200 282V300H960Z" fill="#f1f5fb"/>`,
// 12/8 慕尼黑：傍晚聖誕市集，聖母教堂雙塔、新市政廳
dec08:()=>sky('d8','#0f1f42','#3d548f')+stars(40,11)+`<circle cx="1050" cy="60" r="18" fill="#f6efd6"/>`+
 `<path d="M0 220H1200V300H0Z" fill="#1a2747"/>`+
 // 聖母教堂
 `<rect x="380" y="110" width="44" height="130" fill="#3a2f3a"/><rect x="452" y="110" width="44" height="130" fill="#3a2f3a"/><rect x="370" y="170" width="136" height="70" fill="#3a2f3a"/>`+
 `<path d="M376 112Q376 70 402 62Q428 70 428 112Z M448 112Q448 70 474 62Q500 70 500 112Z" fill="#4f8a74"/><path d="M402 62V48M474 62V48" stroke="#c9a14a" stroke-width="2.5"/>`+
 // 新市政廳
 `<rect x="700" y="90" width="34" height="150" fill="#2e3550"/><path d="M696 92L717 30L738 92Z" fill="#2e3550"/><circle cx="717" cy="120" r="8" fill="#ffd98a"/><rect x="600" y="160" width="240" height="80" fill="#2a3150"/><path d="M600 160l20-22l20 22l20-22l20 22l20-22l20 22M760 160l20-22l20 22l20-22l20 22" fill="#2a3150"/>`+
 `<g fill="#ffd98a">${[620,650,760,790,820].map(x=>`<rect x="${x}" y="180" width="8" height="12"/><rect x="${x}" y="206" width="8" height="12"/>`).join('')}</g>`+
 // 聖誕樹
 `<path d="M920 250L880 250L920 150L960 250Z" fill="#1f4a3a"/><circle cx="920" cy="146" r="6" fill="#ffd25a"/>`+
 `<g fill="#ffcf6b">${[[905,190],[930,205],[898,225],[940,232],[915,240],[925,172]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`+
 // 市集攤位
 [260,340,520,580,1000,1080].map(x=>`<rect x="${x}" y="236" width="64" height="34" fill="#6b3a2a"/><path d="M${x-6} 238L${x+32} 214L${x+70} 238Z" fill="#f4f6fb"/><rect x="${x+6}" y="244" width="52" height="10" fill="#ffcf6b" opacity=".9"/>`).join('')+
 `<path d="M240 232Q400 220 560 232T880 232T1160 232" stroke="#ffcf6b" stroke-width="1.5" fill="none" stroke-dasharray="2 8"/>`+
 `<path d="M0 270H1200V300H0Z" fill="#e7edf6"/>`+flakes(40,5,.6),
// 12/9 新天鵝堡：山脊上的城堡、森林
dec09:()=>sky('d9','#4f80c2','#e4eef9')+
 `<path d="M0 180L160 130L260 150L360 100L440 120L520 80L600 110L700 90L800 120L900 70L980 110L1080 90L1200 130V300H0Z" fill="#8a9fc4"/>`+
 `<path d="M360 100L384 118L362 116Z M520 80L546 104L522 100Z M900 70L926 94L902 90Z" fill="#f7fafd"/>`+
 // 岩石山脊
 `<path d="M420 300L470 230L560 212L640 200L760 196L840 214L900 240L960 300Z" fill="#5e6d7f"/>`+
 // 城堡
 `<g fill="#eef0f5"><rect x="600" y="120" width="120" height="84"/><rect x="560" y="150" width="44" height="56"/><rect x="716" y="140" width="56" height="66"/><rect x="650" y="70" width="22" height="60"/><rect x="594" y="104" width="16" height="50"/><rect x="760" y="110" width="16" height="44"/><rect x="694" y="96" width="14" height="30"/></g>`+
 `<g fill="#4b6a92"><path d="M596 122L650 92L700 92L724 122Z"/><path d="M646 72L661 30L676 72Z"/><path d="M590 106L602 72L614 106Z"/><path d="M756 112L768 80L780 112Z"/><path d="M690 98L701 70L712 98Z"/><path d="M556 152L582 128L608 152Z"/><path d="M712 142L744 116L776 142Z"/></g>`+
 `<g fill="#9fb4d0">${[[612,140],[632,140],[652,140],[672,140],[692,140],[612,170],[632,170],[652,170],[672,170],[692,170],[730,160],[750,160],[572,170]].map(([x,y])=>`<rect x="${x}" y="${y}" width="8" height="14" rx="4"/>`).join('')}</g>`+
 `<path d="M0 240L180 214L360 236L420 300H0Z M960 300L1020 228L1200 214V300Z" fill="#2f5848"/>`+
 trees([[60,262,36],[110,268,28],[170,258,40],[230,266,30],[300,262,34],[990,262,34],[1050,266,28],[1110,258,38],[1170,266,30]],'#234a3c','#eef4f9')+
 `<path d="M0 286Q300 274 600 288T1200 284V300H0Z" fill="#f1f5fb"/>`+flakes(24,9,.7),
// 12/10 國王湖：瓦茨曼峰、峽灣般湖面、紅洋蔥頂的聖巴多羅買禮拜堂、電動船
dec10:()=>sky('d10','#467cbf','#d9e8f6')+
 `<path d="M420 200L520 120L580 70L620 96L660 60L720 110L800 200Z" fill="#7d90b4"/><path d="M580 70L600 90L585 88L570 96Z M660 60L682 84L664 82L650 90Z" fill="#f7fafd"/>`+
 `<path d="M0 0L0 300H520L470 230L420 120L360 60L300 0Z" fill="#34496f"/><path d="M1200 0V300H700L760 230L820 130L900 50L960 0Z" fill="#2e4266"/>`+
 `<path d="M360 60L380 90L364 86Z M900 50L884 82L900 78Z" fill="#e9f0f8"/>`+
 trees([[90,250,40],[150,240,34],[210,252,30],[1000,246,36],[1070,236,40],[1130,250,32]],'#203a32','#e9f0f8')+
 // 湖
 `<path d="M470 230Q600 214 760 230L840 300H400Z" fill="#1f8a86"/><path d="M500 250H760M480 270H800" stroke="#7fd3cb" stroke-width="2" opacity=".7"/>`+
 // 聖巴多羅買
 `<path d="M630 226Q680 212 730 226Z" fill="#e9eef3"/><rect x="646" y="196" width="66" height="32" fill="#f6f1e8"/>`+
 `<path d="M640 200Q656 170 672 200Z M686 200Q702 166 718 200Z" fill="#c2402f"/><path d="M656 178V168M702 172V160" stroke="#c9a14a" stroke-width="2"/><rect x="672" y="210" width="12" height="18" rx="6" fill="#8b6a4b"/>`+
 // 電動船
 `<path d="M520 262H600L590 272H530Z" fill="#f2f4f8"/><rect x="538" y="252" width="44" height="10" rx="3" fill="#2a3a5a"/><path d="M600 268Q640 270 700 266" stroke="#bfeee8" stroke-width="1.5" fill="none"/>`,
// 12/11 慕尼黑市區：穀物市場五月柱、市場小屋、老彼得教堂
dec11:()=>sky('d11','#5f9bdc','#e6f0fb')+
 `<path d="M0 220H1200V300H0Z" fill="#c9d6e6"/>`+
 // 遠景聖母教堂
 `<rect x="250" y="140" width="22" height="90" fill="#8b98b0"/><rect x="284" y="140" width="22" height="90" fill="#8b98b0"/><path d="M248 142Q248 116 261 110Q274 116 274 142Z M282 142Q282 116 295 110Q308 116 308 142Z" fill="#7fa596"/>`+
 // 老彼得教堂
 `<rect x="800" y="110" width="40" height="130" fill="#e9e1d2"/><path d="M796 112Q796 86 812 80Q820 60 820 50Q820 60 828 80Q844 86 844 112Z" fill="#3e6d59"/><path d="M820 50V36M814 42H826" stroke="#c9a14a" stroke-width="2.5"/><rect x="812" y="150" width="16" height="16" rx="8" fill="#f3e2b6" stroke="#7a5b2e" stroke-width="1.5"/>`+
 // 五月柱（藍白螺旋）
 `<defs><pattern id="mb" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="16" height="16" fill="#fff"/><rect width="8" height="16" fill="#2a64b0"/></pattern></defs>`+
 `<rect x="584" y="30" width="12" height="226" fill="url(#mb)"/><path d="M570 34Q590 18 610 34" stroke="#2f6b3f" stroke-width="8" fill="none"/>`+
 [70,110,150,190].map((y,i)=>`<path d="M${i%2?596:584} ${y}H${i%2?636:544}" stroke="#7a5b2e" stroke-width="2"/><rect x="${i%2?620:530}" y="${y+2}" width="30" height="18" fill="#fff" stroke="#2a64b0" stroke-width="2"/>`).join('')+
 // 市場小屋
 [380,460,660,740,920,1000].map((x,i)=>`<rect x="${x}" y="226" width="64" height="40" fill="${i%2?'#9b6b45':'#86593a'}"/><path d="M${x-6} 228L${x+32} 204L${x+70} 228Z" fill="#f7f9fc"/><rect x="${x+8}" y="236" width="48" height="12" fill="#e7a83c"/>`).join('')+
 `<path d="M0 270Q600 258 1200 270V300H0Z" fill="#f1f5fb"/>`,
// 12/12 回台：清晨機場、塔台、起飛的飛機
dec12:()=>sky('d12','#22447d','#f2c4a5')+stars(14,17)+
 `<path d="M0 230L300 220L600 228L900 218L1200 226V300H0Z" fill="#40557e"/>`+
 `<path d="M0 260H1200V300H0Z" fill="#e8eef7"/><path d="M0 264H1200" stroke="#b6c3d8" stroke-width="2"/>`+
 `<g fill="#ffcf6b">${Array.from({length:24},(_,i)=>`<circle cx="${20+i*50}" cy="262" r="2.2"/>`).join('')}</g>`+
 // 塔台
 `<rect x="430" y="130" width="16" height="100" fill="#2c3b5c"/><path d="M414 130H462L456 108H420Z" fill="#2c3b5c"/><rect x="420" y="112" width="36" height="10" fill="#9fd0f0"/>`+
 // 航廈
 `<path d="M470 230V200Q560 182 650 200V230Z" fill="#33456a"/>`+
 // 飛機與航跡
 `<path d="M140 210Q450 150 700 104" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-dasharray="1 0"/>`+
 `<g transform="translate(760 92) rotate(-14)"><path d="M-70 0Q-70 -8 -50 -8H40Q60 -8 72 0Q60 8 40 8H-50Q-70 8 -70 0Z" fill="#f4f6fb"/><path d="M-10 -6L-40 -40H-26L20 -6Z M-10 6L-40 40H-26L20 6Z" fill="#dfe6f2"/><path d="M-62 -6L-74 -26H-64L-46 -6Z" fill="#1c5aa6"/><circle cx="58" cy="-1" r="3" fill="#9fd0f0"/></g>`
};
window.SCENES=S;
window.SCENE_SKY={dec05:'#21406f',dec06:'#3d79c4',dec07:'#174a93',dec08:'#0f1f42',dec09:'#4f80c2',dec10:'#467cbf',dec11:'#5f9bdc',dec12:'#22447d'};
})();

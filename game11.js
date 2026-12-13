var Vc=["shot_pistol","shot_smg","shot_shotgun","shot_rifle","shot_lmg","shot_minigun","shot_robert","shot_turret","kill_s","kill_m","kill_l","boom","boom_huge","hit1","hit2","hit3","crit","punch","whoosh","coin","combo","reload","roll","hurt","shield","wall_hit","wall_break","house_hit","herb_drop","herb_pick","revive","downed","ui_click","ui_node","grade_up","tick","settle_total","melo_hop","seka_step","wild_roar","wild_slam","luna_flap","luna_dive","jet_run","jet_bite","aspect_step","aspect_slam","aspect_cry","cleaver","swatter","ricecooker","laser","throw","brick","mortar","flame","rail","whistle","zap","mine","j_morning","j_dusk","j_clear","j_defeat"],Id={coin:6,hit1:5,hit2:5,hit3:5,shot_minigun:4,shot_smg:4,shot_lmg:4,shot_turret:4,kill_s:6,kill_m:4,melo_hop:3,seka_step:3,jet_bite:3,luna_flap:3,punch:3,tick:2},Wc=["title","day","aspect","sleep","tree","terra"],Gr=class{constructor(){this.buf={},this.voices={},this.vol={master:.9,bgm:.7,sfx:.9},this.ctx=null,this.cur=null,this.els={},this.gains={},this.lastT={}}async init(e){let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination);let i=this.ctx.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=4,i.attack.value=.003,i.release.value=.15,this.sfxBus=this.ctx.createGain(),this.sfxBus.connect(i),i.connect(this.master),this.bgmBus=this.ctx.createGain(),this.bgmBus.connect(this.master),this.applyVol();let r=0;await Promise.all(Vc.map(async s=>{try{let o=await(await fetch(`assets/a/${s}.mp3`)).arrayBuffer();this.buf[s]=await new Promise((n,l)=>this.ctx.decodeAudioData(o,n,l))}catch{}r++,e&&e(r/Vc.length)}));let a={title:"bgm_title",day:"bgm_day",aspect:"bgm_aspect",sleep:"bgm_sleep",tree:"bgm_tree",terra:"bgm_terra"};for(let s of Wc){let o=document.createElement("audio");o.src=`assets/a/${a[s]}.mp3`,s==="terra"&&(o.onerror=()=>{o.onerror=null,o.src="assets/a/bgm_aspect.mp3"}),o.loop=!0,o.preload="auto",o.crossOrigin="anonymous";let n=this.ctx.createMediaElementSource(o),l=this.ctx.createGain();l.gain.value=0,n.connect(l),l.connect(this.bgmBus),this.els[s]=o,this.gains[s]=l}}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}applyVol(){this.ctx&&(this.master.gain.value=this.vol.master,this.sfxBus.gain.value=this.vol.sfx,this.bgmBus.gain.value=this.vol.bgm)}play(e,t={}){let i=this.buf[e];if(!i||!this.ctx)return;let r=this.ctx.currentTime,a=Id[e]||8,s=this.voices[e]||(this.voices[e]=[]);for(;s.length&&s[0].end<r;)s.shift();if(s.length>=a){let h=s.shift();try{h.g.gain.setTargetAtTime(0,r,.01),h.s.stop(r+.05)}catch{}}let o=this.ctx.createBufferSource();o.buffer=i;let n=t.rate??1,l=t.vary??.06;o.playbackRate.value=n*(1+(Math.random()*2-1)*l);let u=this.ctx.createGain();u.gain.value=(t.vol??1)*(s.length?1/Math.sqrt(s.length+1):1);let c=o;if(t.pan!==void 0&&this.ctx.createStereoPanner){let h=this.ctx.createStereoPanner();h.pan.value=Math.max(-1,Math.min(1,t.pan)),c.connect(h),c=h}c.connect(u),u.connect(this.sfxBus),o.start(r+(t.delay||0)),s.push({s:o,g:u,end:r+i.duration/o.playbackRate.value})}bgm(e,t=1.5){if(!this.ctx||this.cur===e)return;let i=this.ctx.currentTime;for(let r of Wc){let a=this.gains[r].gain,s=this.els[r];a.cancelScheduledValues(i),a.setValueAtTime(a.value,i),r===e?(s.paused&&(r!=="aspect"&&(s.currentTime=0),s.play().catch(()=>{})),a.linearRampToValueAtTime(1,i+t)):(a.linearRampToValueAtTime(0,i+t),setTimeout(()=>{this.cur!==r&&s.pause()},t*1e3+100))}this.cur=e}duck(e,t=.3){if(!this.ctx)return;let i=this.bgmBus.gain,r=this.ctx.currentTime;i.cancelScheduledValues(r),i.setValueAtTime(i.value,r),i.linearRampToValueAtTime(this.vol.bgm*e,r+.05),i.linearRampToValueAtTime(this.vol.bgm,r+t+.5)}},On={melo:{name:"멜로",h:.95,hp:30,spd:3,atk:5,rate:1,gold:1,r:.6,hitY:.55,hitR:.62,herb:.01,grade:0,w:10,cap:260},seka:{name:"세카",h:2.3,hp:45,spd:3.8,atk:7,rate:1,gold:2,r:.45,hitY:1.6,hitR:.6,herb:.012,grade:1,w:6,cap:160},wild:{name:"와일드",h:2.1,hp:220,spd:2.6,atk:30,rate:2.4,gold:7,r:1.05,hitY:1.1,hitR:1.1,herb:.03,grade:2,w:1.6,cap:70},luna:{name:"루나",h:1,hp:40,spd:6,atk:8,rate:1.5,gold:4,r:.7,hitY:.55,hitR:.85,herb:.015,grade:3,w:3,cap:90,fly:2.6},jet:{name:"제트",h:1.15,hp:70,spd:10,atk:3,rate:.25,gold:6,r:.8,hitY:.6,hitR:.85,herb:.02,grade:4,w:2.5,cap:90},aspect:{name:"어스팩트",h:4.6,hp:4e3,spd:1.6,atk:150,rate:4,gold:120,r:3,hitY:2.4,hitR:3,herb:.25,grade:6,w:0,cap:8}},Vr=["melo","seka","wild","luna","jet","aspect"],Xc=[{id:"fist",name:"맨주먹",dmg:16,int:.3,melee:!0},{id:"pistol",name:"권총",dmg:14,int:.24,spread:.03,mag:12,rel:1,pose:"pistol"},{id:"smg",name:"기관단총",dmg:10,int:.085,spread:.08,mag:35,rel:1.4,pose:"rifle"},{id:"shotgun",name:"산탄총",dmg:10,int:.62,spread:.24,mag:6,rel:1.6,pellets:7,pose:"rifle"},{id:"rifle",name:"돌격소총",dmg:21,int:.105,spread:.04,mag:30,rel:1.4,pose:"rifle"},{id:"lmg",name:"경기관총",dmg:24,int:.075,spread:.06,mag:100,rel:2.4,pose:"heavy"},{id:"minigun",name:"미니건",dmg:22,int:.04,spread:.08,mag:300,rel:2.8,pose:"heavy",spin:.35}],Hs={hero:{name:"주인공",model:"hero",h:1.78,hp:100},robert:{name:"로버트박",model:"robert",h:1.8,hp:120,role:"어택커",grade:1,slot:-1.05},mandu:{name:"김만두",model:"mandu",h:1.8,hp:320,role:"탱커",grade:2,slot:.45},chunja:{name:"박춘자",model:"chunja",h:1.48,hp:120,role:"힐러·서포터",grade:3,slot:-1.75},taesik:{name:"왕태식",model:"taesik",h:1.76,hp:160,role:"중거리 딜러",grade:4,slot:1.75},alien:{name:"에일리언 깔롱쌀롱 2세",model:"alien",h:1.5,hp:100,role:"원거리 마법",grade:5,slot:1.05}},Gs=["robert","mandu","chunja","taesik","alien"],Oi=["0","I","II","III","IV","V","VI","VII","VIII","IX","X"],Vs=e=>[1,1.2,1.4,1.7,2,2.4,3][e]??3+(e-6)*.25,Ld=e=>[40,150,420,950,1900,3400][e]??Math.round(3400*Math.pow(1.9,e-5)),rl=e=>["시작","로버트박 합류 · 세카 등장","김만두 합류 · 와일드 등장","박춘자 합류 · 루나 등장","왕태식 합류 · 제트 등장","깔롱쌀롱 2세 합류","어스팩트 등장"][e]||"적이 더 많고 단단해짐";function qc(e,t){let i=Math.round(40*Math.pow(1.12,e-1)*(t>=7?1+(t-6)*.15:1)),r=Math.pow(1.06,e-1);return{n:i,scale:r,dirs:e<=2?1:e<=4?2:e<=6?3:4}}var N=(e,t,i)=>({name:e,desc:t,fx:i}),sl=[{id:"shoot",name:"사격",base:22,color:"#ff8a3d",sub:["화력","탄환 변형"],root:N("권총","맨주먹 대신 권총을 듭니다.",{weapon:1}),A:[[N("기관단총","총이 기관단총으로 바뀝니다. 연사가 아주 빨라집니다.",{weapon:2})],[N("산탄총","총이 산탄총으로 바뀝니다. 한 번에 7발이 퍼집니다.",{weapon:3}),N("묵직한 탄","총알 피해 +25%, 맞은 적이 더 크게 밀려납니다.",{dmgMul:.25,knock:.5})],[N("돌격소총","총이 돌격소총으로 바뀝니다.",{weapon:4}),N("속사","연사 속도 +25%.",{rateMul:.25}),N("약점 조준","치명타 확률 +8%.",{crit:.08})],[N("경기관총","총이 경기관총으로 바뀝니다. 탄창 100발.",{weapon:5}),N("강철 탄두","총알 피해 +30%.",{dmgMul:.3}),N("급소 파괴","치명타 피해 2배 → 3배.",{critMul:1}),N("빠른 장전","재장전 시간 절반.",{relMul:-.5})],[N("미니건","총이 미니건으로 바뀝니다. 총알 비가 쏟아집니다.",{weapon:6}),N("과열 사격","연사 속도 +30%.",{rateMul:.3}),N("철갑탄","총알 피해 +35%.",{dmgMul:.35}),N("사냥꾼의 눈","치명타 확률 +10%.",{crit:.1}),N("무한 탄띠","재장전 없이 계속 쏩니다.",{infAmmo:1})]],Bv:[[N("굵은 총알","총알이 굵고 밝아지며 피해 +20%.",{bulletSize:.5,dmgMul:.2})],[N("관통탄","총알이 적 1마리를 꿰뚫습니다.",{pierce:1}),N("연쇄 폭발","처치한 적이 터지며 주변에 피해를 줍니다.",{boom:2.2})],[N("두 갈래 탄","총알이 2갈래로 갈라집니다.",{split:1}),N("큰 폭발","연쇄 폭발 범위 +50%.",{boom:1.1}),N("이중 관통","관통 +1.",{pierce:1})],[N("세 갈래 탄","총알이 3갈래로 갈라집니다.",{split:1}),N("도탄","총알이 맞은 뒤 다음 적으로 튑니다.",{ricochet:1}),N("화염탄","맞은 적에 불이 붙습니다.",{fire:8}),N("폭발 강화","연쇄 폭발 피해 2배.",{boomDmg:1})],[N("전기탄","맞은 적 주변 3마리에게 번개가 튑니다.",{shock:3}),N("네 갈래 탄","총알이 4갈래로 갈라집니다.",{split:1}),N("이중 도탄","도탄 +1.",{ricochet:1}),N("맹렬한 불길","화염 피해 2배.",{fire:8}),N("초대형 폭발","연쇄 폭발 범위 +60%.",{boom:1.6})]],ends:[N("탄막 폭풍","스킬 버튼: 10초 동안 주인공 주변에 총알이 회오리칩니다. 하루 3번.",{barrage:1}),N("관통 빔","스킬 버튼: 일직선의 모든 적을 꿰뚫는 빔을 쏩니다. 20초마다.",{beam:1})]},{id:"surv",name:"생존",base:26,color:"#5ad17a",sub:["기동","버티기"],root:N("강철 체력","주인공 체력 +50%.",{hpMul:.5}),A:[[N("구르기 2연속","구르기를 연속 2번 할 수 있습니다.",{rollCharges:1})],[N("질주","이동 속도 +20%.",{speedMul:.2}),N("구르기 충격파","구르기가 끝날 때 주변 적을 날려 버립니다.",{rollShock:1})],[N("불꽃 발자국","달린 자리에 불꽃 길이 남아 적을 태웁니다.",{fireTrail:1}),N("가벼운 몸","구르기 대기 시간 -40%.",{rollCD:-.4}),N("바람 걸음","이동 속도 +15%.",{speedMul:.15})],[N("거대 충격파","구르기 충격파 범위 2배.",{rollShock:1}),N("지옥불 발자국","불꽃 길 피해 2배.",{fireTrail:1}),N("잔상","구르기 무적 시간 +0.3초.",{rollIframe:.3}),N("구르기 3연속","구르기 +1회.",{rollCharges:1})],[N("번개 걸음","이동 속도 +20%.",{speedMul:.2}),N("충격파 피해","충격파 피해 3배.",{rollShockDmg:2}),N("불의 고리","구르기 끝에 불꽃 고리가 퍼집니다.",{fireRing:1}),N("순간 회피","구르기 대기 시간 -30%.",{rollCD:-.3}),N("질풍","구르기 거리 +50%.",{rollDist:.5})]],Bv:[[N("보호막","20초마다 피해를 1번 막는 보호막이 몸을 감쌉니다.",{shield:1})],[N("빠른 회복","체력 회복 속도 2배.",{regenMul:1}),N("두꺼운 피부","주인공 체력 +40%.",{hpMul:.4})],[N("분노","체력이 30% 아래면 붉게 빛나며 공격 속도 2배.",{rage:1}),N("이중 보호막","보호막 2겹.",{shield:1}),N("강철 몸","주인공 체력 +40%.",{hpMul:.4})],[N("흡혈","적을 처치할 때마다 체력 2 회복.",{leech:2}),N("즉시 회복","피격 후 회복 대기 5초 → 2초.",{regenDelay:-3}),N("반사 보호막","보호막이 깨질 때 주변 적을 날립니다.",{shieldBlast:1}),N("강철 뼈","받는 피해 -20%.",{armor:.2})],[N("삼중 보호막","보호막 3겹.",{shield:1}),N("대흡혈","흡혈 3배.",{leech:4}),N("불굴","받는 피해 -20%.",{armor:.2}),N("거인의 체력","주인공 체력 +60%.",{hpMul:.6}),N("광분","분노 때 이동 속도도 +40%.",{rageSpeed:1})]],ends:[N("불사","하루 한 번, 쓰러지면 폭발과 함께 일어납니다.",{undying:1}),N("폭주","콤보 50부터 몸에 불꽃을 두르고 공격·이동이 폭주합니다.",{frenzy:1})]},{id:"ally",name:"동료",base:30,color:"#4fb6ff",sub:["협공","지원"],minGrade:1,root:N("팀워크","조력자 공격력·체력 +30%.",{allyDmg:.3,allyHp:.3}),A:[[N("표식","주인공이 맞힌 적에 표식이 붙어 조력자 피해 +40%.",{mark:1})],[N("로버트박: 관통 저격","로버트박의 총알이 적 3마리를 꿰뚫습니다.",{robPierce:1}),N("연계 사격","주인공이 처치하면 조력자들이 2초간 연사.",{allyFrenzy:1})],[N("김만두: 회전 베기","김만두가 식칼을 휘둘러 주변 전체를 벱니다.",{manduSpin:1}),N("맹공","조력자 공격력 +40%.",{allyDmg:.4}),N("로버트박: 헤드샷","로버트박 치명타 확률 40%.",{robCrit:1})],[N("박춘자: 왕파리채","박춘자의 파리채가 2배로 커집니다.",{chunjaBig:1}),N("왕태식: 철근 묶음","왕태식이 철근 묶음을 던져 3곳에 떨어집니다.",{taesikBundle:1}),N("김만두: 도발","김만두 근처 적이 김만두만 노립니다.",{manduTaunt:1}),N("총동원","조력자 공격 속도 +30%.",{allyRate:.3})],[N("깔롱쌀롱: 연쇄 레이저","레이저가 2번 더 튑니다.",{alienChain:2}),N("박춘자: 밥솥 폭탄","밥솥 회복 때 주변 적이 뜨거운 김에 데입니다.",{chunjaBomb:1}),N("왕태식: 시멘트 포대","떨어진 자리에 시멘트가 굳어 적이 느려집니다.",{taesikSlow:1}),N("로버트박: 연발","로버트박이 2발씩 쏩니다.",{robDouble:1}),N("전우애","조력자 공격력 +50%.",{allyDmg:.5})]],Bv:[[N("약초 2배","약초가 나올 확률 2배.",{herbMul:1})],[N("약초 던지기","멀리서도 약초를 던져 살릴 수 있습니다.",{herbThrow:1}),N("질긴 동료","조력자 체력 +50%.",{allyHp:.5})],[N("복수의 폭발","조력자가 쓰러진 자리에서 큰 폭발이 일어납니다.",{corpseBlast:1}),N("든든한 부활","부활 체력 50% → 100%.",{reviveFull:1}),N("약초 3배","약초 확률 +100%.",{herbMul:1})],[N("응원","조력자가 근처에 있으면 주인공 공격력 +15%.",{cheer:.15}),N("철벽 동료","조력자 받는 피해 -30%.",{allyArmor:.3}),N("빠른 부활","약초 먹이는 시간 1초 → 0.3초.",{fastRevive:1}),N("자가 회복","조력자가 천천히 체력을 회복합니다.",{allyRegen:1})],[N("보호 오라","조력자 근처에서 주인공 받는 피해 -20%.",{auraArmor:.2}),N("강철 동료","조력자 체력 +80%.",{allyHp:.8}),N("약초 4배","약초 확률 +100%.",{herbMul:1}),N("부활 무적","부활 직후 3초 무적.",{reviveInv:1}),N("함성","조력자가 부활할 때 주변 적을 날립니다.",{reviveBlast:1})]],ends:[N("총공격","스킬 버튼: 조력자 전원 10초 폭주. 하루 2번.",{allOut:1}),N("약초 정원","기지에 약초가 자라 매일 아침 1개 수확합니다.",{herbGarden:1})]},{id:"base",name:"기지",base:26,color:"#c9a36b",sub:["요새","함정"],root:N("철 방벽","방벽이 나무에서 철로 바뀌며 체력 2배.",{wallTier:1}),A:[[N("가시 방벽","방벽에 가시가 돋아 부딪힌 적이 다칩니다.",{thorns:6})],[N("강철 방벽","방벽이 강철 장갑으로 바뀌며 체력 2배.",{wallTier:1}),N("낮 수리","낮 동안 방벽이 조금씩 저절로 수리됩니다.",{wallRegen:1})],[N("재건","부서진 방벽이 10초 뒤 다시 솟습니다.",{rebuild:1}),N("긴 가시","가시 피해 3배.",{thorns:12}),N("튼튼한 집","집 체력 2배.",{houseHp:1})],[N("빠른 수리","방벽 수리 속도 3배.",{wallRegen:2}),N("강화 장갑","방벽 체력 +60%.",{wallHp:.6}),N("빠른 재건","재건 시간 10초 → 5초.",{rebuildFast:1}),N("요새 집","집 체력 2배.",{houseHp:1})],[N("합금 방벽","방벽 체력 +80%, 금빛 장갑으로 바뀝니다.",{wallHp:.8,wallGold:1}),N("가시 폭풍","가시가 찌를 때 파편이 튑니다.",{thornBurst:1}),N("철벽","방벽이 받는 피해 -30%.",{wallArmor:.3}),N("무한 수리","방벽 수리 속도 2배.",{wallRegen:3}),N("충격 흡수","와일드·어스팩트 박치기 피해 절반.",{antiRam:1})]],Bv:[[N("가시 덫","방벽 앞에 가시 덫이 깔립니다.",{spikes:1})],[N("지뢰밭","방벽 앞에 지뢰가 깔려 밟으면 터집니다. 매일 아침 다시 깔림.",{mines:8}),N("끈끈이 웅덩이","방벽 앞 웅덩이에서 적이 느려집니다.",{glue:1})],[N("지뢰 2배","지뢰 +8개.",{mines:8}),N("독 가시","가시 덫 피해 2배.",{spikes:1}),N("넓은 웅덩이","끈끈이 웅덩이 2배.",{glue:1})],[N("대형 지뢰","지뢰 폭발 범위 2배.",{mineBig:1}),N("철조망","방벽 앞 철조망이 적을 붙잡습니다.",{wire:1}),N("지뢰 3배","지뢰 +8개.",{mines:8}),N("강철 가시","가시 덫 피해 2배.",{spikes:1})],[N("연쇄 지뢰","지뢰가 터지면 옆 지뢰도 터집니다.",{mineChain:1}),N("전기 웅덩이","끈끈이 웅덩이에 전기가 흐릅니다.",{glueShock:1}),N("지뢰 4배","지뢰 +8개.",{mines:8}),N("면도날 철조망","철조망 피해 3배.",{wire:1}),N("함정 장인","모든 함정 피해 +50%.",{trapDmg:.5})]],ends:[N("요새화","방벽 위에 망루 4개가 서서 적을 쏩니다.",{towers:1}),N("번개 울타리","방벽에 번개가 흘러 닿는 적이 연쇄 감전됩니다.",{lightning:1})]},{id:"gear",name:"설비",base:40,color:"#b98cff",sub:["포탑","지원 장비"],root:N("기관총 포탑","집 앞에 기관총 포탑 1대가 섭니다.",{turrets:1}),A:[[N("포탑 2대","기관총 포탑이 2대가 됩니다.",{turrets:1})],[N("박격포 포탑","광역 폭발 박격포 포탑이 섭니다.",{mortar:1}),N("포탑 연사","포탑 연사 +40%.",{turretRate:.4})],[N("포탑 4대","기관총 포탑이 4대가 됩니다.",{turrets:2}),N("화염 포탑","불을 뿜는 화염 포탑이 섭니다.",{flame:1}),N("포탑 화력","포탑 피해 +50%.",{turretDmg:.5})],[N("박격포 2대","박격포 포탑 +1.",{mortar:1}),N("화염 포탑 2대","화염 포탑 +1.",{flame:1}),N("포탑 관통","포탑 총알이 꿰뚫습니다.",{turretPierce:1}),N("포탑 사거리","포탑 사거리 +40%.",{turretRange:.4})],[N("포탑 6대","기관총 포탑 +2.",{turrets:2}),N("집속탄","박격포가 작은 폭탄 5개로 흩어집니다.",{cluster:1}),N("푸른 불꽃","화염 피해 2배.",{flameDmg:1}),N("포탑 과부하","포탑 연사 +60%.",{turretRate:.6}),N("포탑 강철탄","포탑 피해 +80%.",{turretDmg:.8})]],Bv:[[N("탐조등","탐조등 빛에 닿은 적이 느려집니다.",{searchlight:1})],[N("보급 드론","드론이 하늘에서 회복 상자를 떨어뜨립니다.",{drone:1}),N("강한 빛","탐조등 감속 2배.",{searchlight:1})],[N("전투 드론","드론이 적에게 총을 쏩니다.",{droneGun:1}),N("드론 2대","보급 드론 +1.",{drone:1}),N("탐조등 2개","탐조등 +1.",{searchlight2:1})],[N("미사일 드론","드론이 미사일을 쏩니다.",{droneMissile:1}),N("빠른 보급","보급 간격 절반.",{droneFast:1}),N("레이저 탐조등","탐조등 빛이 적을 태웁니다.",{lightBurn:1}),N("드론 3대","전투 드론 +1.",{droneGun:1})],[N("드론 편대","전투 드론 +2.",{droneGun:2}),N("큰 보급 상자","회복 상자 회복량 2배.",{droneBig:1}),N("태양 탐조등","탐조등 빛 2배 넓게.",{lightWide:1}),N("유도 미사일","미사일 +2발.",{droneMissile:2}),N("정비 드론","드론이 방벽도 고칩니다.",{droneRepair:1})]],ends:[N("거대 포대","집 지붕 위에 레일캐논이 서서 일직선을 꿰뚫습니다.",{railcannon:1}),N("폭격 요청","30초마다 하늘에서 미사일 비가 쏟아집니다.",{airstrike:1})]},{id:"econ",name:"경제",base:24,color:"#ffd23a",sub:["수확","행운"],root:N("금화 자석","금화 흡수 범위가 화면 절반까지 넓어집니다.",{magnet:1}),A:[[N("긴 콤보","콤보 유지 시간 2배.",{comboTime:2})],[N("금화 분수","처치할 때 금화가 분수처럼 터지며 +20%.",{fountain:1,goldMul:.2}),N("콤보 보상","콤보 금화 배율 상한 +40% → +80%.",{comboCap:.4})],[N("두둑한 주머니","모든 금화 +25%.",{goldMul:.25}),N("콤보 장인","콤보 단계마다 금화 배율 +5% 더.",{comboStep:.05}),N("정산 보너스","정산 보너스 2배.",{settleMul:1})],[N("금화 비","50콤보마다 하늘에서 금화가 쏟아집니다.",{goldRain:1}),N("부자","모든 금화 +30%.",{goldMul:.3}),N("끝없는 콤보","콤보 유지 시간 +2초.",{comboTime:2}),N("보너스 사냥","큰 적 금화 2배.",{bigGold:1})],[N("황금 손","모든 금화 +40%.",{goldMul:.4}),N("콤보 왕","콤보 금화 배율 상한 +80%.",{comboCap:.8}),N("금화 폭죽","금화를 먹을 때 주변 적이 터집니다.",{coinBlast:1}),N("무사 보너스","방벽 무사 보너스 2배.",{safeMul:1}),N("대풍년","하루 완주 보너스 3배.",{clearMul:2})]],Bv:[[N("금빛 로봇","가끔 금빛 로봇이 나타납니다. 금화 10배.",{goldBot:.02})],[N("잭팟","처치할 때 1% 확률로 금화 비가 쏟아집니다.",{jackpot:.01}),N("금빛 행렬","금빛 로봇 확률 2배.",{goldBot:.02})],[N("큰 잭팟","잭팟 금화 2배.",{jackpotBig:1}),N("행운","잭팟 확률 2배.",{jackpot:.01}),N("금빛 대장","금빛 로봇 금화 20배.",{goldBotMul:1})],[N("금빛 무리","금빛 로봇 확률 +4%.",{goldBot:.04}),N("대박","잭팟 확률 +2%.",{jackpot:.02}),N("황금 약초","약초가 나올 때 금화도 50개.",{herbGold:1}),N("보물 로봇","금빛 로봇이 약초도 떨어뜨립니다.",{goldHerb:1})],[N("금빛 폭발","금빛 로봇이 터지며 주변도 금빛으로 물듭니다.",{goldSpread:1}),N("초대박","잭팟 금화 3배.",{jackpotBig:1}),N("황금 시대","금빛 로봇 확률 +5%.",{goldBot:.05}),N("행운의 여신","치명타 때 금화 +1.",{critGold:1}),N("복권","정산 때 10% 확률로 그날 금화 2배.",{lottery:1})]],ends:[N("골드 러시","하루 한 번, 30초간 모든 적이 금빛(금화 3배). 스킬 버튼.",{goldRush:1}),N("복리","정산 때 남은 금화에 10% 이자가 붙습니다.",{interest:.1})]},{id:"horde",name:"물량",base:20,color:"#ff5d73",sub:["물량","무리"],root:N("부르는 소리","적이 15% 더 많이 몰려옵니다.",{horde:.15}),A:[[N("더 많이","적이 15% 더 많이 몰려옵니다.",{horde:.15})],[N("밀물","적이 15% 더 많이 몰려옵니다.",{horde:.15}),N("한 방향 더","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1})],[N("큰 물결","30초마다 오는 큰 물결의 적 수 +40%.",{waveMul:.4}),N("떼거리","적이 20% 더 많이 몰려옵니다.",{horde:.2}),N("붐비는 전장","한꺼번에 나와 있을 수 있는 적 수 +30%.",{capMul:.3})],[N("해일","큰 물결의 적 수 +60%.",{waveMul:.6}),N("인해전술","적이 25% 더 많이 몰려옵니다.",{horde:.25}),N("사방팔방","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1}),N("만원","한꺼번에 나와 있을 수 있는 적 수 +50%.",{capMul:.5})],[N("범람","적이 30% 더 많이 몰려옵니다.",{horde:.3}),N("대해일","큰 물결의 적 수 +100%.",{waveMul:1}),N("쇄도","노을 마지막 공세의 적이 2배가 됩니다.",{duskMul:1}),N("끝없는 행렬","적이 30% 더 많이 몰려옵니다.",{horde:.3}),N("포화","한꺼번에 나와 있을 수 있는 적 수 +50%.",{capMul:.5})]],Bv:[[N("무리 짓기","적이 가끔 3~5마리씩 한 덩어리로 몰려옵니다.",{packs:.04})],[N("큰 무리","무리로 오는 일이 더 잦아집니다.",{packs:.04}),N("떼 사냥","무리로 온 적을 잡으면 금화 +50%.",{packGold:.5})],[N("멜로 떼","하루 세 번, 멜로 30마리가 한꺼번에 뛰어듭니다.",{meloRush:3}),N("잦은 무리","무리로 오는 일이 더 잦아집니다.",{packs:.05}),N("떼 보상","무리로 온 적의 금화 +50%.",{packGold:.5})],[N("대무리","무리가 6~10마리로 커집니다.",{packBig:1}),N("멜로 대행진","멜로 떼가 하루 세 번 더 옵니다.",{meloRush:3}),N("무리의 시대","무리로 오는 일이 더 잦아집니다.",{packs:.05}),N("떼 잔치","무리로 온 적의 금화 +100%.",{packGold:1})],[N("떼부자","무리로 온 적의 금화 +100%.",{packGold:1}),N("온통 무리","무리로 오는 일이 더 잦아집니다.",{packs:.06}),N("세카 떼","하루 두 번, 세카 20마리가 한꺼번에 달려옵니다.",{sekaRush:2}),N("멜로 홍수","멜로 떼가 하루 네 번 더 옵니다.",{meloRush:4}),N("거대 무리","무리가 한층 더 커집니다.",{packBig:1})]],ends:[N("대군세","적이 60% 더 많이 몰려오고, 모든 금화 +20%.",{horde:.6,goldMul:.2}),N("노을의 쇄도","노을 마지막 공세의 적이 3배가 됩니다.",{duskMul:2})]}],Dd=[[0,1,0,0],[1,2,1,1],[2,2,0,0],[3,3,1,1],[4,3,0,2],[5,4,1,2],[6,4,0,1],[0,5,1,3],[1,5,0,1],[3,5,0,4]];function Yc(){let e=[],t=r=>(r.id=e.length,e.push(r),r);sl.forEach((r,a)=>{let s=t({...r.root,br:a,lv:0,sub:-1,idx:0,req:[]}),o=[];[r.A,r.Bv].forEach((n,l)=>{let u=[s];n.forEach((c,h)=>{u=c.map((d,p)=>{let m=h===0?[s.id]:[u[Math.min(p,u.length-1)].id,u[Math.max(0,p-1)].id].filter((v,g,f)=>f.indexOf(v)===g);return t({...d,br:a,lv:h+1,sub:l,idx:p,req:m})})}),o.push(u)}),r.ends.forEach((n,l)=>t({...n,br:a,lv:6,sub:l,idx:0,req:o[l].map(u=>u.id),anyReq:!0,end:!0}))});for(let r of e){let a=sl[r.br];r.cost=a.base*Math.pow(1.7,r.lv)*(1+.3*r.idx)*(r.end?2.5:1),r.minGrade=Math.max(a.minGrade||0,[0,0,1,2,3,4,5][r.lv])}let i=(r,a,s,o)=>e.find(n=>n.br===r&&n.lv===a&&n.sub===s&&n.idx===o&&!n.end);return Dd.forEach(([r,a,s,o],n)=>{let l=n+1,u=i(r,a,s,o);t({name:`등급 ${Oi[l]}`,desc:`등급이 ${Oi[l]}로 오릅니다. ${rl(l)}. 금화 배율도 오릅니다.`,fx:{gradeTo:l},br:r,lv:a+.5,sub:s,idx:o,req:[u.id],gradeTo:l,cost:Ld(l-1),minGrade:l-1,gparent:u.id})}),e}var Qn=sl,Zc=(e,t)=>Math.max(5,Math.round(e.cost*Math.pow(CYC()===2?1.019:1.034,t)/5)*5),Jc=["로봇 회사 '인공 Co.'","어느 날, 어디서 왔는지 모를 로봇 떼가 회사를 덮쳤다.","인공 Co.는 하루아침에 고철밭이 됐다.","...진짜 개빡친다.","회사 터에 기지를 세웠다. 놈들은 또 온다. 맨주먹으로라도 막는다."],$c={robert:["자네 회사 꼴이 이게 뭔가!","내 돈이 들어간 회사를 고철 덩어리들한테 넘길 순 없지.","총은 내가 들겠네. 자네는 앞장서게."],mandu:["내 삭힌홍어만두 가게를 박살 낸 놈들이 여기 있다고?","생선 손질 30년 칼솜씨 보여 주지.","...만두 가게는 석 달 했지만."],chunja:["만두야! 가게 때려치우고 도망간 줄 알았더니!","...로봇이 부쉈다고? 그럼 얘기가 다르지.","할미 파리채 맛 좀 봐라, 이 쇳덩어리들아!"],taesik:["야, 너 어린이집 해바라기반 걔 아니냐?","저 로봇들이 우리 집 털어 갔다. 지금 반지하 산다.","벽돌이라면 지겹게 날라 봤지. 던지는 것도 자신 있다."],alien:["아누비스박 어디 있어! 로블록스 한 판 더 해!","...여기 없어? 그럼 이 로봇들이랑 놀지 뭐.","안드로메다 장난감 레이저 맛 좀 봐라! 삐융삐융!"]},Tt=e=>document.getElementById(e),ki=e=>Math.round(e).toLocaleString("ko-KR"),Wr=e=>new Promise(t=>setTimeout(t,e)),Nd={robert:"로",mandu:"만",chunja:"춘",taesik:"태",alien:"깔"},Xr=class{constructor(e){this.au=e,this.toastQ=[],this._bindClick()}_bindClick(){document.addEventListener("click",e=>{e.target.closest("button")&&this.au.play("ui_click",{vol:.5,vary:0})})}loading(e){Tt("loadBar").style.width=(e*100).toFixed(0)+"%"}hideLoading(){Tt("loading").classList.add("gone")}ask(e){let t=Tt("ask");return Tt("askT").textContent=e,t.classList.add("on"),new Promise(i=>{Tt("askY").onclick=()=>{t.classList.remove("on"),i(!0)},Tt("askN").onclick=()=>{t.classList.remove("on"),i(!1)}})}title(e){return Tt("title").classList.remove("gone"),Tt("btnCont").style.display=e?"":"none",new Promise(t=>{Tt("btnCont").onclick=()=>{Tt("title").classList.add("gone"),t("cont")},Tt("btnNew").onclick=async()=>{e&&!await this.ask("처음부터 다시 시작할까요? 지금 기록은 지워집니다.")||(Tt("title").classList.add("gone"),t("new"))}})}hudShow(e){Tt("hud").classList.toggle("gone",!e)}hud(e){let t=Math.min(1,e.t/180);Tt("sun").style.left=t*100+"%",Tt("sunArc").classList.toggle("dusk",t>.83),Tt("dayN").textContent=`${CYC()===2?"런던 ":""}${e.day}일차`,Tt("gold").textContent=ki(e.gold);let i=Tt("combo");e.combo>=2?(i.classList.add("on"),Tt("comboN").textContent=e.combo,Tt("comboBar").style.width=Math.max(0,e.comboK*100)+"%",Tt("comboM").textContent=e.comboMult>1?`금화 ×${e.comboMult.toFixed(1)}`:""):i.classList.remove("on"),Tt("hpBar").style.width=Math.max(0,e.hp*100)+"%",Tt("hpBar").classList.toggle("low",e.hp<.3),Tt("shield").textContent=e.shield>0?"◆".repeat(e.shield):"",Tt("herb").classList.toggle("on",e.herb>0),Tt("weapon").textContent=e.weapon,Tt("ammo").textContent=e.reload?"장전 중":e.ammo??"",Tt("rolls").textContent="구르기 "+"●".repeat(e.roll)+"○".repeat(Math.max(0,e.rollMax-e.roll));let r=Tt("allies"),a=e.allies.map(s=>s.id+(s.down?"d":"")).join();r.dataset.k!==a&&(r.dataset.k=a,r.innerHTML=e.allies.map(s=>`<div class="ally ${s.down?"down":""}" data-id="${s.id}"><div class="face">${Nd[s.id]}</div><div class="abar"><i></i></div><span>${s.name}</span></div>`).join("")),e.allies.forEach((s,o)=>{let n=r.children[o];n&&(n.querySelector("i").style.width=s.hp*100+"%")}),this.radar(e),Tt("vbtn").textContent=e.view==="fps"?"3인칭으로 (V)":"1인칭으로 (V)",Tt("houseBar").style.width=e.house*100+"%"}radar(e){let t=Tt("radar"),i=t.getContext("2d"),r=t.width,a=r/2,s=(a-6)/32,o=Math.sin(e.yaw),n=Math.cos(e.yaw),l=(d,p)=>{let m=d-e.hx,v=p-e.hz;return[a+(-m*n+v*o)*s,a-(m*o+v*n)*s]};i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(a,a,a-2,0,Math.PI*2),i.fillStyle="rgba(0,0,0,.5)",i.fill(),i.clip(),e.walls.forEach((d,p)=>{i.beginPath();for(let m=0;m<=8;m++){let v=(p+.06+m/8*.88)*Math.PI/4,[g,f]=l(Math.cos(v)*WR,Math.sin(v)*WR);m?i.lineTo(g,f):i.moveTo(g,f)}i.strokeStyle=d<=0?"#ff2a2a":d<.35?"#ff7a3a":d<.7?"#ffd84a":"#7fe08a",i.lineWidth=4,i.setLineDash(d<=0?[3,4]:[]),i.stroke()}),i.setLineDash([]);let[u,c]=l(0,0);i.fillStyle="#d9cbb0",i.fillRect(u-4,c-4,8,8);let h={melo:"#ffe04a",seka:"#5a9aff",wild:"#ff4a3a",luna:"#c99aff",jet:"#7ad8ff",aspect:"#ffffff",budge:"#222",megaton:"#ff7a3a",sapphire:"#3ab0ff",sinep:"#fff",kemel:"#ffb020",fusion:"#ff3aff",terra:"#b98cff"};for(let d of e.ens){let[p,m]=l(d.x,d.z);i.fillStyle=h[d.type];let v=d.type==="terra"?9:d.type==="aspect"||d.type==="fusion"?5:d.type==="wild"||d.type==="megaton"?3:2.2;i.beginPath(),i.arc(p,m,v,0,6.3),i.fill()}i.fillStyle="#fff",i.beginPath(),i.moveTo(a,a-6),i.lineTo(a-4,a+4),i.lineTo(a+4,a+4),i.fill(),i.restore()}hitMark(e){let t=Tt("hitm");t.classList.remove("on","crit"),t.offsetWidth,t.classList.add("on"),e&&t.classList.add("crit")}goldBump(){let e=Tt("goldBox");e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}comboPop(e){let t=Tt("comboPop");t.textContent=`${e} 콤보!`,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}hurtFlash(){let e=Tt("vign");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}banner(e,t){let i=Tt("banner");i.querySelector("h1").textContent=e,i.querySelector("p").textContent=t||"",i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}toast(e,t){let i=performance.now();if(this.lastToast===e&&i-this.lastToastT<2500)return;this.lastToast=e,this.lastToastT=i;let r=document.createElement("div");for(r.className="toast"+(t?" warn":""),r.textContent=e,Tt("toasts").appendChild(r),setTimeout(()=>r.classList.add("out"),2200),setTimeout(()=>r.remove(),2700);Tt("toasts").children.length>4;)Tt("toasts").firstChild.remove()}prompt(e,t){let i=Tt("prompt");if(!e){i.classList.remove("on"),Tt("tUse").classList.remove("on");return}i.querySelector("span").textContent=e,i.querySelector("b").textContent=t?"버튼":"E",i.classList.add("on"),Tt("tUse").classList.add("on")}useProg(e){Tt("useRing").style.setProperty("--k",Math.min(1,e))}skills(e){let t=Tt("skills"),i=e.map(r=>r.k+r.ready+(r.n??"")+(r.cd?Math.ceil(r.cd*20):"")).join();t.dataset.k!==i&&(t.dataset.k=i,t.innerHTML=e.map(r=>`<button class="skill ${r.ready?"":"off"}" data-k="${r.k}"><b>${r.key}</b>${r.name}${r.n!==void 0?`<small>${r.n}회</small>`:""}${r.cd?`<small>${Math.ceil(r.cd*20)}초</small>`:""}</button>`).join(""),t.querySelectorAll("button").forEach(r=>{let a=s=>{s.preventDefault(),s.stopPropagation(),this.onSkill&&this.onSkill(r.dataset.k)};r.addEventListener("touchstart",a,{passive:!1}),r.addEventListener("mousedown",a)}))}fade(e){Tt("fade").classList.toggle("on",e)}dialog(e,t,i){let r=Tt("dialog");r.classList.add("on"),r.classList.toggle("story",!!i),r.querySelector(".name").textContent=t||"";let a=r.querySelector(".text");return new Promise(async s=>{for(let o of e){a.textContent="";let n=!1,l=!1,u=new Promise(c=>{let h=d=>{if(!(d.type==="keydown"&&!["Space","Enter","KeyE"].includes(d.code))){if(d.preventDefault?.(),!l){n=!0;return}removeEventListener("keydown",h),r.removeEventListener("pointerdown",h),c()}};addEventListener("keydown",h),r.addEventListener("pointerdown",h)});for(let c=1;c<=o.length;c++){if(n){a.textContent=o;break}a.textContent=o.slice(0,c),c%2===0&&this.au.play("tick",{vol:.15,rate:t?1.2:.8}),await Wr(i?45:32)}l=!0,r.classList.add("wait"),await u,r.classList.remove("wait")}r.classList.remove("on"),s()})}async settle(e){let t=Tt("settle");t.classList.add("on"),this.fade(!1),t.querySelector("h2").textContent=e.defeat?`${e.day}일차 — 패배`:`${e.day}일차 정산`,t.querySelector(".reason").textContent=e.defeat?`${e.reason}. 같은 날을 다시 도전합니다.`:"푹 자는 동안 오늘 번 금화를 셉니다.";let i=t.querySelector(".kills");i.innerHTML=e.kills.length?e.kills.map(n=>`<span class="kc ${n.t}">${n.name} ×${n.n}</span>`).join(""):'<span class="kc">처치 없음</span>';let r=t.querySelector(".lines");r.innerHTML="";let a=t.querySelector(".total b");a.textContent="0",t.querySelector(".bank").textContent="";let s=t.querySelector("button");s.style.visibility="hidden",await Wr(500);let o=0;for(let n of e.lines){let l=document.createElement("div");l.className="line",l.innerHTML=`<span>${n.label}</span><b>0</b>`,r.appendChild(l),this.au.play("tick",{vol:.4});let u=l.querySelector("b"),c=18;for(let h=1;h<=c;h++)u.textContent="+"+ki(n.v*h/c),a.textContent=ki(o+n.v*h/c),h%3===0&&this.au.play("coin",{vol:.2,rate:1+h/c*.5}),await Wr(30);o+=n.v,await Wr(180)}a.textContent=ki(e.total),this.au.play("settle_total"),t.querySelector(".total").classList.add("pop"),t.querySelector(".bank").textContent=`가진 금화 ${ki(e.gold)}`,s.style.visibility="visible",await new Promise(n=>s.onclick=n),t.querySelector(".total").classList.remove("pop"),t.classList.remove("on")}tree(e){let t=Tt("tree");t.classList.add("on");let i=Tt("treeCv"),r=i.getContext("2d"),a=e.nodes,s=e.save,o=new Map,n=Qn.length,l=Math.max(1,n/6*1.12);for(let M of a){let A=-Math.PI/2+M.br*Math.PI*2/n,P,C;if(M.lv===0)P=150,C=A;else if(M.end)P=(140+M.lv*98)*l,C=A+(M.sub?1:-1)*.3/l;else{let I=M.lv;P=(140+M.lv*98)*l;let G=(M.sub?1:-1)*(I*31/P+.055);C=A+G+(M.idx-(I-1)/2)*62/P*(M.sub?1:-1)}M.gradeTo||o.set(M.id,{x:Math.cos(C)*P,y:Math.sin(C)*P})}for(let M of a)if(M.gradeTo){let A=o.get(M.gparent),P=Math.hypot(A.x,A.y),C=Math.atan2(A.y,A.x),I=-Math.PI/2+M.br*Math.PI*2/n,G=C-I;G=Math.atan2(Math.sin(G),Math.cos(G));let L=M.sub?1:-1,B=P+49*l,Y=C+L*46/B;o.set(M.id,{x:Math.cos(Y)*B,y:Math.sin(Y)*B})}let u={x:0,y:0,s:Math.max(.6,Math.min(innerWidth,innerHeight)/800)},c=null,h=performance.now(),d=()=>i.width/devicePixelRatio,p=()=>i.height/devicePixelRatio,m=()=>{i.width=innerWidth*devicePixelRatio,i.height=innerHeight*devicePixelRatio,i.style.width=innerWidth+"px",i.style.height=innerHeight+"px"};m(),addEventListener("resize",m);let v=M=>({x:d()/2+(M.x+u.x)*u.s,y:p()/2+(M.y+u.y)*u.s}),g=M=>e.canBuy(M),f=()=>{let M=(performance.now()-h)/1e3;r.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);let A=r.createRadialGradient(d()/2,p()/2,50,d()/2,p()/2,Math.max(d(),p()));r.clearRect(0,0,d(),p()),A.addColorStop(0,"rgba(22,32,27,0.45)"),A.addColorStop(1,"rgba(8,12,10,0.86)"),r.fillStyle=A,r.fillRect(0,0,d(),p()),r.lineCap="round";for(let C of a){let I=v(o.get(C.id)),G=Qn[C.br].color,L=C.lv===0?[{x:d()/2+u.x*u.s,y:p()/2+u.y*u.s}]:C.req.map(Y=>v(o.get(Y))),B=s.bought.includes(C.id);for(let Y of L)r.strokeStyle=B?G:"rgba(255,255,255,0.13)",r.lineWidth=(B?5:3)*Math.max(.6,u.s),r.beginPath(),r.moveTo(Y.x,Y.y),r.lineTo(I.x,I.y),r.stroke(),B&&(r.strokeStyle="rgba(255,255,255,0.5)",r.lineWidth=2,r.setLineDash([6,18]),r.lineDashOffset=-M*40,r.beginPath(),r.moveTo(Y.x,Y.y),r.lineTo(I.x,I.y),r.stroke(),r.setLineDash([]))}for(let C of a){let I=v(o.get(C.id)),G=Qn[C.br].color,L=g(C),B=19*Math.max(.55,u.s);r.beginPath(),r.arc(I.x,I.y,B,0,Math.PI*2),L==="owned"?(r.fillStyle=G,r.fill(),r.shadowBlur=0):(r.fillStyle="#18201c",r.fill(),r.lineWidth=3,r.strokeStyle=L==="ok"?G:L==="gold"?G+"99":"#3a423e",L==="ok"&&(r.globalAlpha=.6+.4*Math.sin(M*5)),r.stroke(),r.globalAlpha=1),c===C&&(r.beginPath(),r.arc(I.x,I.y,B+6,0,Math.PI*2),r.strokeStyle="#fff",r.lineWidth=2,r.stroke()),u.s>.45&&(r.fillStyle=L==="owned"?"#fff":L==="ok"||L==="gold"?"#e8efe9":"#6b756f",r.font=`${Math.round(12*Math.min(1.3,u.s))}px sans-serif`,r.textAlign="center",r.fillText(C.name,I.x,I.y+B+15*Math.min(1.3,u.s)))}Qn.forEach((C,I)=>{let G=-Math.PI/2+I*Math.PI*2/n,L=v({x:Math.cos(G)*95,y:Math.sin(G)*95});r.fillStyle=C.color,r.font=`bold ${Math.round(14*Math.max(.7,u.s))}px sans-serif`,r.textAlign="center",r.fillText(C.name,L.x,L.y+5)});let P=v({x:0,y:0});r.beginPath(),r.arc(P.x,P.y,34*Math.max(.7,u.s),0,Math.PI*2),r.fillStyle="#2a3a2f",r.fill(),r.lineWidth=4,r.strokeStyle="#6b8a73",r.stroke(),r.fillStyle="#fff",r.font=`bold ${Math.round(15*Math.max(.8,u.s))}px sans-serif`,r.textAlign="center",r.fillText("등급 "+(Oi[s.grade]||s.grade),P.x,P.y+5),t.classList.contains("on")&&requestAnimationFrame(f)},_=Tt("tPanel"),S=M=>{c=M,_.classList.add("on");let A=g(M),P=Qn[M.br].color;_.innerHTML=`<div class="br" style="color:${P}">${Qn[M.br].name}${M.sub>=0&&!M.end&&M.lv?" · "+Qn[M.br].sub[M.sub]:""}</div><h3>${M.name}</h3><p>${M.desc}</p>
        <div class="cost">💰 ${ki(e.costOf(M))}</div><div class="st">${{owned:"찍은 칸",grade:`등급 ${Oi[M.minGrade]}부터 찍을 수 있습니다`,locked:"앞 칸을 먼저 찍어야 합니다",gold:"금화가 모자랍니다",ok:""}[A]}</div>
        ${A==="ok"||A==="gold"?`<button ${A==="ok"?"":"disabled"} id="buyBtn">찍기</button>`:""}`;let C=Tt("buyBtn");C&&(C.onclick=()=>{e.buy(M)&&(this.treeTop(e),y(M),S(M),M.gradeTo&&this.banner(`등급 ${Oi[M.gradeTo]}`,(CYC()===2?rl2:rl)(M.gradeTo)))})},y=M=>{let A=v(o.get(M.id)),P=document.createElement("div");P.className="tburst",P.style.left=A.x+"px",P.style.top=A.y+"px",P.style.setProperty("--c",Qn[M.br].color),t.appendChild(P),setTimeout(()=>P.remove(),700)},b=null,E=null,x=0;return i.onpointerdown=M=>{b={x:M.clientX,y:M.clientY,vx:u.x,vy:u.y},x=0;try{i.setPointerCapture(M.pointerId)}catch{}},i.onpointermove=M=>{if(!b||E)return;let A=M.clientX-b.x,P=M.clientY-b.y;x=Math.max(x,Math.hypot(A,P)),u.x=b.vx+A/u.s,u.y=b.vy+P/u.s},i.onpointerup=M=>{if(b&&x<6){let A=null,P=30;for(let C of a){let I=v(o.get(C.id)),G=Math.hypot(I.x-M.clientX,I.y-M.clientY);G<P&&(P=G,A=C)}A?(S(A),this.au.play("ui_click",{vol:.4})):(_.classList.remove("on"),c=null)}b=null},i.onwheel=M=>{M.preventDefault();let A=Math.exp(-M.deltaY*.0012);u.s=Math.max(.3,Math.min(2.2,u.s*A))},i.ontouchstart=M=>{M.touches.length===2&&(E={d:Math.hypot(M.touches[0].clientX-M.touches[1].clientX,M.touches[0].clientY-M.touches[1].clientY),s:u.s})},i.ontouchmove=M=>{if(E&&M.touches.length===2){let A=Math.hypot(M.touches[0].clientX-M.touches[1].clientX,M.touches[0].clientY-M.touches[1].clientY);u.s=Math.max(.3,Math.min(2.2,E.s*A/E.d))}},i.ontouchend=M=>{M.touches.length<2&&(E=null)},this.treeTop(e),_.classList.remove("on"),requestAnimationFrame(f),new Promise(M=>{Tt("btnNext").onclick=()=>{t.classList.remove("on"),_.classList.remove("on"),removeEventListener("resize",m),M()}})}treeTop(e){Tt("tGold").textContent=ki(e.save.gold),Tt("tDay").textContent=`${e.save.day}일차 아침으로`,Tt("tGrade").textContent=`등급 ${Oi[e.save.grade]||e.save.grade}`}settings(e,t){let i=Tt("settings");i.classList.add("on");let r=e.save.settings,a=(o,n,l)=>{let u=Tt(o);u.value=r[n],u.oninput=()=>{r[n]=u.type==="range"?+u.value:u.value,l&&l(),e.writeSave()}},s=()=>{e.au.vol.master=r.master,e.au.vol.bgm=r.bgm,e.au.vol.sfx=r.sfx,e.au.applyVol()};a("sMaster","master",s),a("sBgm","bgm",s),a("sSfx","sfx",s),a("sShake","shake"),a("sSens","sens"),a("sQual","quality",()=>e.applyQuality()),Tt("sReset").onclick=async()=>{await this.ask("저장된 진행을 모두 지우고 1일차부터 다시 시작할까요?")&&(e.resetSave(),location.reload())},Tt("sClose").onclick=()=>{i.classList.remove("on"),t&&t()}}},qr=class{constructor(e){this.mx=0,this.mz=0,this.px=0,this.py=0,this.fire=!1,this.use=!1,this.rollPressed=!1,this.reloadPressed=!1,this.s1=this.s2=this.s3=this.s4=!1,this.touch=!1,this.ax=0,this.az=0,this.aimLen=0,this.keys={},this.onPause=null,this.lookX=0,this.lookY=0,this.viewPressed=!1,this.locked=!1,this.canvas=e,addEventListener("keydown",r=>{if(r.repeat)return;let a=r.code;this.keys[a]=!0,a==="Space"&&(this.rollPressed=!0,r.preventDefault()),a==="KeyR"&&(this.reloadPressed=!0),a==="KeyE"&&(this.use=!0),a==="Digit1"&&(this.s1=!0),a==="Digit2"&&(this.s2=!0),a==="Digit3"&&(this.s3=!0),a==="Digit4"&&(this.s4=!0),a==="KeyV"&&(this.viewPressed=!0),a==="Escape"&&this.onPause&&!this.locked&&this.onPause(),this.onKey&&this.onKey(a),this._keys()}),addEventListener("keyup",r=>{this.keys[r.code]=!1,r.code==="KeyE"&&(this.use=!1),this._keys()}),addEventListener("blur",()=>{this.keys={},this.fire=!1,this.use=!1,this._keys()}),addEventListener("mousemove",r=>{this.locked&&(this.lookX+=r.movementX,this.lookY+=r.movementY)}),e.addEventListener("mousedown",r=>{if(!this.touch){if(!this.locked){this.wantLock&&this.wantLock()&&this.lock();return}r.button===0&&(this.fire=!0),r.button===2&&(this.rollPressed=!0)}}),document.addEventListener("pointerlockchange",()=>{let r=this.locked;this.locked=document.pointerLockElement===e,r&&!this.locked&&(this.fire=!1,this.onUnlock&&this.onUnlock())}),addEventListener("mouseup",r=>{r.button===0&&(this.fire=!1)}),e.addEventListener("contextmenu",r=>r.preventDefault()),this._touch(e);let t=()=>{this.touch||(this.touch=!0,document.body.classList.add("touch"))};try{(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches)&&t()}catch{}addEventListener("touchstart",t,{capture:!0,passive:!0});let i=()=>this.fullscreen();for(let r of["pointerdown","mousedown","click","pointerup","touchend"])addEventListener(r,i,!0);addEventListener("keydown",r=>{r.code!=="Escape"&&i()},!0),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement&&!this.locked&&!this.touch&&this.wantLock&&this.wantLock()&&this.lock()})}lock(){if(this.fullscreen(),!this.touch)try{let e=this.canvas.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>this.canvas.requestPointerLock())}catch{this.canvas.requestPointerLock()}}fullscreen(){if(document.fullscreenElement||document.webkitFullscreenElement)return;let e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen;if(t)try{let i=t.call(e,{navigationUI:"hide"}),r=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}};i&&i.then?i.then(r).catch(()=>{}):r()}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}_keys(){let e=this.keys;this.mx=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),this.mz=(e.KeyS||e.ArrowDown?1:0)-(e.KeyW||e.ArrowUp?1:0)}_touch(e){let t=document.getElementById("stickL"),i=document.getElementById("stickR"),r={l:null,r:null},a=(u,c,h)=>{let d=u.querySelector(".knob");d.style.transform=`translate(${c}px,${h}px)`},s=u=>{this.touch||(this.touch=!0,document.body.classList.add("touch"));for(let c of u.changedTouches){let h=c.clientX<innerWidth*.45,d={id:c.identifier,x0:c.clientX,y0:c.clientY};h&&!r.l?(r.l=d,t.style.left=c.clientX-60+"px",t.style.top=c.clientY-60+"px",t.classList.add("on")):!h&&!r.r&&(r.r=d)}u.preventDefault()},o=u=>{for(let c of u.changedTouches)for(let h of["l","r"]){let d=r[h];if(!d||d.id!==c.identifier)continue;let p=c.clientX-d.x0,m=c.clientY-d.y0,v=Math.hypot(p,m),g=55;v>g&&(p*=g/v,m*=g/v),a(h==="l"?t:i,p,m),h==="l"?(this.mx=p/g,this.mz=m/g):(this.lookX+=(c.clientX-(d.lx??d.x0))*1.6,this.lookY+=(c.clientY-(d.ly??d.y0))*1.6,d.lx=c.clientX,d.ly=c.clientY)}u.preventDefault()},n=u=>{for(let c of u.changedTouches)for(let h of["l","r"]){let d=r[h];if(!d||d.id!==c.identifier)continue;r[h]=null;let p=h==="l"?t:i;p.classList.remove("on"),a(p,0,0),h==="l"&&(this.mx=this.mz=0)}};e.addEventListener("touchstart",s,{passive:!1}),e.addEventListener("touchmove",o,{passive:!1}),e.addEventListener("touchend",n),e.addEventListener("touchcancel",n);let l=(u,c,h)=>{let d=document.getElementById(u);d&&(d.addEventListener("touchstart",p=>{p.preventDefault(),p.stopPropagation(),c()},{passive:!1}),d.addEventListener("touchend",p=>{p.preventDefault(),h&&h()}))};l("tRoll",()=>this.rollPressed=!0),l("tFire",()=>this.fire=!0,()=>this.fire=!1),l("tView",()=>this.viewPressed=!0),l("tUse",()=>this.use=!0,()=>this.use=!1),l("tReload",()=>this.reloadPressed=!0)}},Dh=0,Ol=1,Nh=2,Er=1,Ya=2,Ds=3,Li=0,Ye=1,we=2,Zi=0,fi=1,un=2,kl=3,Hl=4,Uh=5,Ji=100,Fh=101,Bh=102,zh=103,Oh=104,kh=200,Hh=201,Gh=202,Vh=203,Gl=204,Vl=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,jh=214,va=0,Ma=1,Sa=2,gs=3,ba=4,Ea=5,wa=6,Ta=7,Wl=0,Qh=1,tu=2,Vn=0,Xl=1,ql=2,Yl=3,wr=4,Zl=5,Jl=6,$l=7,Rl="attached",eu="detached",Kl=300,$i=301,Ns=302,Za=303,Ja=304,xs=1e3,Hn=1001,Aa=1002,We=1003,nu=1004,Tr=1005,rn=1006,$a=1007,pi=1008,dn=1009,jl=1010,Ql=1011,Us=1012,Ka=1013,Un=1014,vn=1015,Fn=1016,ja=1017,Qa=1018,Ki=1020,tc=35902,ec=35899,nc=1021,ic=1022,Rn=1023,ai=1026,mi=1027,to=1028,eo=1029,Di=1030,no=1031,io=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Ir=37490,po=37491,mo=37808,go=37809,xo=37810,_o=37811,yo=37812,vo=37813,Mo=37814,So=37815,bo=37816,Eo=37817,wo=37818,To=37819,Ao=37820,Ro=37821,Co=36492,Po=36494,Io=36495,Lo=36283,Do=36284,Lr=36285,No=36286,tr=2300,Ra=2301,xa=2302,Cl=2303,Pl=2400,Il=2401,Ll=2402,iu=3200,sc=3201,Uo=0,su=1,gi="",Pe="srgb",er="srgb-linear",nr="linear",ce="srgb",_a=7680,ru=519,au=512,ou=513,lu=514,rc=515,cu=516,hu=517,ac=518,oc=519,uu=35044,Ni=35048,lc="300 es",An=2e3,_s=2001;function Ud(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Fd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ys(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function du(){let e=ys("canvas");return e.style.display="block",e}var Kc={},vs=null;function cc(...e){let t="THREE."+e.shift();vs?vs("log",t,...e):console.log(t,...e)}function fu(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Lt(...e){e=fu(e);let t="THREE."+e.shift();if(vs)vs("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Bt(...e){e=fu(e);let t="THREE."+e.shift();if(vs)vs("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Ks(...e){let t=e.join(" ");t in Kc||(Kc[t]=!0,Lt(...e))}function pu(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var mu={[va]:va,[Sa]:wa,[ba]:ba,[gs]:Ea,[Ma]:Ma,[wa]:Sa,[Ta]:Ta,[Ea]:gs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jc=1234567,js=Math.PI/180,Ms=180/Math.PI;function ji(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ke[e&255]+Ke[e>>8&255]+Ke[e>>16&255]+Ke[e>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[i&63|128]+Ke[i>>8&255]+"-"+Ke[i>>16&255]+Ke[i>>24&255]+Ke[r&255]+Ke[r>>8&255]+Ke[r>>16&255]+Ke[r>>24&255]).toLowerCase()}function ie(e,t,i){return Math.max(t,Math.min(i,e))}function hc(e,t){return(e%t+t)%t}function Bd(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function zd(e,t,i){return e!==t?(i-e)/(t-e):0}function Qs(e,t,i){return(1-i)*e+i*t}function Od(e,t,i,r){return Qs(e,t,1-Math.exp(-i*r))}function kd(e,t=1){return t-Math.abs(hc(e,t*2)-t)}function Hd(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Gd(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Vd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Wd(e,t){return e+Math.random()*(t-e)}function Xd(e){return e*(.5-Math.random())}function qd(e){e!==void 0&&(jc=e);let t=jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yd(e){return e*js}function Zd(e){return e*Ms}function Jd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function $d(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function uc(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Kd(e,t,i,r,a){let s=Math.cos,o=Math.sin,n=s(i/2),l=o(i/2),u=s((t+r)/2),c=o((t+r)/2),h=s((t-r)/2),d=o((t-r)/2),p=s((r-t)/2),m=o((r-t)/2);switch(a){case"XYX":e.set(n*c,l*h,l*d,n*u);break;case"YZY":e.set(l*d,n*c,l*h,n*u);break;case"ZXZ":e.set(l*h,l*d,n*c,n*u);break;case"XZX":e.set(n*c,l*m,l*p,n*u);break;case"YXY":e.set(l*p,n*c,l*m,n*u);break;case"ZYZ":e.set(l*m,l*p,n*c,n*u);break;default:Lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function dc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(e,t){if(t.constructor===Float32Array)return e;let i=dc(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function xu(e,t){if(t.constructor===Float32Array)return e;let i=dc(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var en={DEG2RAD:js,RAD2DEG:Ms,generateUUID:ji,clamp:ie,euclideanModulo:hc,mapLinear:Bd,inverseLerp:zd,lerp:Qs,damp:Od,pingpong:kd,smoothstep:Hd,smootherstep:Gd,randInt:Vd,randFloat:Wd,randFloatSpread:Xd,seededRandom:qd,degToRad:Yd,radToDeg:Zd,isPowerOfTwo:Jd,ceilPowerOfTwo:$d,floorPowerOfTwo:uc,setQuaternionFromProperEuler:Kd,normalize:xu,denormalize:gu},Yt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let n=i[r+0],l=i[r+1],u=i[r+2],c=i[r+3],h=a[s+0],d=a[s+1],p=a[s+2],m=a[s+3];if(c!==m||n!==h||l!==d||u!==p){let v=n*h+l*d+u*p+c*m;v<0&&(h=-h,d=-d,p=-p,m=-m,v=-v);let g=1-o;if(v<.9995){let f=Math.acos(v),_=Math.sin(f);g=Math.sin(g*f)/_,o=Math.sin(o*f)/_,n=n*g+h*o,l=l*g+d*o,u=u*g+p*o,c=c*g+m*o}else{n=n*g+h*o,l=l*g+d*o,u=u*g+p*o,c=c*g+m*o;let f=1/Math.sqrt(n*n+l*l+u*u+c*c);n*=f,l*=f,u*=f,c*=f}}e[t]=n,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],n=i[r+1],l=i[r+2],u=i[r+3],c=a[s],h=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+u*c+n*d-l*h,e[t+1]=n*p+u*h+l*c-o*d,e[t+2]=l*p+u*d+o*h-n*c,e[t+3]=u*p-o*c-n*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,n=Math.sin,l=o(i/2),u=o(r/2),c=o(a/2),h=n(i/2),d=n(r/2),p=n(a/2);switch(s){case"XYZ":this._x=h*u*c+l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c-h*d*p;break;case"YXZ":this._x=h*u*c+l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c+h*d*p;break;case"ZXY":this._x=h*u*c-l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c-h*d*p;break;case"ZYX":this._x=h*u*c-l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c+h*d*p;break;case"YZX":this._x=h*u*c+l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c-h*d*p;break;case"XZY":this._x=h*u*c-l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c+h*d*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],u=t[6],c=t[10],h=i+o+c;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-n)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(u-n)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(n+u)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(n+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ie(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,n=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*n,this._y=r*u+s*n+a*o-i*l,this._z=a*u+s*l+i*n-r*o,this._w=s*u-i*o-r*n-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let n=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);n=Math.sin(n*l)/u,t=Math.sin(t*l)/u,this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this._onChangeCallback()}else this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,n=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),c=2*(a*i-s*t);return this.x=t+n*l+s*c-o*u,this.y=i+n*u+o*l-a*c,this.z=r+n*c+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,n=t.z;return this.x=r*n-a*o,this.y=a*s-i*n,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ie(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new D,Qc=new be,Ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,n,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,n,l)}set(e,t,i,r,a,s,o,n,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=n,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],n=i[6],l=i[1],u=i[4],c=i[7],h=i[2],d=i[5],p=i[8],m=r[0],v=r[3],g=r[6],f=r[1],_=r[4],S=r[7],y=r[2],b=r[5],E=r[8];return a[0]=s*m+o*f+n*y,a[3]=s*v+o*_+n*b,a[6]=s*g+o*S+n*E,a[1]=l*m+u*f+c*y,a[4]=l*v+u*_+c*b,a[7]=l*g+u*S+c*E,a[2]=h*m+d*f+p*y,a[5]=h*v+d*_+p*b,a[8]=h*g+d*S+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],n=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*n+r*a*l-r*s*n}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],n=e[6],l=e[7],u=e[8],c=u*s-o*l,h=o*n-u*a,d=l*a-s*n,p=t*c+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=c*m,e[1]=(r*l-u*i)*m,e[2]=(o*i-r*s)*m,e[3]=h*m,e[4]=(u*t-r*n)*m,e[5]=(r*a-o*t)*m,e[6]=d*m,e[7]=(i*n-l*t)*m,e[8]=(s*t-i*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let n=Math.cos(a),l=Math.sin(a);return this.set(i*n,i*l,-i*(n*s+l*o)+s+e,-r*l,r*n,-r*(-l*s+n*o)+o+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new Ht,th=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let e={enabled:!0,workingColorSpace:er,spaces:{},convert:function(a,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ce&&(a.r=ri(a.r),a.g=ri(a.g),a.b=ri(a.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(a.r=ms(a.r),a.g=ms(a.g),a.b=ms(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===gi?nr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[er]:{primaries:t,whitePoint:r,transfer:nr,toXYZ:th,fromXYZ:eh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:r,transfer:ce,toXYZ:th,fromXYZ:eh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),e}var ne=jd();function ri(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ms(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ts,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ts===void 0&&(ts=ys("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=ri(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ll(r[s].image)):a.push(ll(r[s]))}else a=ll(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ll(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ca.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var tf=0,cl=new D,tn=class Cn extends Gn{constructor(t=Cn.DEFAULT_IMAGE,i=Cn.DEFAULT_MAPPING,r=Hn,a=Hn,s=rn,o=pi,n=Rn,l=dn,u=Cn.DEFAULT_ANISOTROPY,c=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ji(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=n,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Lt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Lt(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null,tn.DEFAULT_MAPPING=Kl,tn.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,s=e.elements,o=s[0],n=s[4],l=s[8],u=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];if(Math.abs(n-u)<.01&&Math.abs(l-d)<.01&&Math.abs(h-p)<.01){if(Math.abs(n+u)<.1&&Math.abs(l+d)<.1&&Math.abs(h+p)<.1&&Math.abs(o+c+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(o+1)/2,f=(c+1)/2,_=(m+1)/2,S=(n+u)/4,y=(l+d)/4,b=(h+p)/4;return g>f&&g>_?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=S/i,a=y/i):f>_?f<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(f),i=S/r,a=b/r):_<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(_),i=y/a,r=b/a),this.set(i,r,a,t),this}let v=Math.sqrt((p-h)*(p-h)+(l-d)*(l-d)+(u-n)*(u-n));return Math.abs(v)<.001&&(v=1),this.x=(p-h)/v,this.y=(l-d)/v,this.z=(u-n)/v,this.w=Math.acos((o+c+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ie(this.x,e.x,t.x),this.y=ie(this.y,e.y,t.y),this.z=ie(this.z,e.z,t.z),this.w=ie(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ie(this.x,e,t),this.y=ie(this.y,e,t),this.z=ie(this.z,e,t),this.w=ie(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends Gn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new oe(0,0,e,t),this.scissorTest=!1,this.viewport=new oe(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new tn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ir=class extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ia=class extends tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ot=class Uc{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,s,o,n,l,u,c,h,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,o,n,l,u,c,h,d,p,m,v,g)}set(t,i,r,a,s,o,n,l,u,c,h,d,p,m,v,g){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=s,f[5]=o,f[9]=n,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/es.setFromMatrixColumn(t,0).length(),s=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,o=Math.cos(r),n=Math.sin(r),l=Math.cos(a),u=Math.sin(a),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*c,p=o*h,m=n*c,v=n*h;i[0]=l*c,i[4]=-l*h,i[8]=u,i[1]=p+m*u,i[5]=d-v*u,i[9]=-n*l,i[2]=v-d*u,i[6]=m+p*u,i[10]=o*l}else if(t.order==="YXZ"){let d=l*c,p=l*h,m=u*c,v=u*h;i[0]=d+v*n,i[4]=m*n-p,i[8]=o*u,i[1]=o*h,i[5]=o*c,i[9]=-n,i[2]=p*n-m,i[6]=v+d*n,i[10]=o*l}else if(t.order==="ZXY"){let d=l*c,p=l*h,m=u*c,v=u*h;i[0]=d-v*n,i[4]=-o*h,i[8]=m+p*n,i[1]=p+m*n,i[5]=o*c,i[9]=v-d*n,i[2]=-o*u,i[6]=n,i[10]=o*l}else if(t.order==="ZYX"){let d=o*c,p=o*h,m=n*c,v=n*h;i[0]=l*c,i[4]=m*u-p,i[8]=d*u+v,i[1]=l*h,i[5]=v*u+d,i[9]=p*u-m,i[2]=-u,i[6]=n*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*u,m=n*l,v=n*u;i[0]=l*c,i[4]=v-d*h,i[8]=m*h+p,i[1]=h,i[5]=o*c,i[9]=-n*c,i[2]=-u*c,i[6]=p*h+m,i[10]=d-v*h}else if(t.order==="XZY"){let d=o*l,p=o*u,m=n*l,v=n*u;i[0]=l*c,i[4]=-h,i[8]=u*c,i[1]=d*h+v,i[5]=o*c,i[9]=p*h-m,i[2]=m*h-p,i[6]=n*c,i[10]=v*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,i,r){let a=this.elements;return fn.subVectors(t,i),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Si.crossVectors(r,fn),Si.lengthSq()===0&&(Math.abs(r.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Si.crossVectors(r,fn)),Si.normalize(),Yr.crossVectors(fn,Si),a[0]=Si.x,a[4]=Yr.x,a[8]=fn.x,a[1]=Si.y,a[5]=Yr.y,a[9]=fn.y,a[2]=Si.z,a[6]=Yr.z,a[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,o=r[0],n=r[4],l=r[8],u=r[12],c=r[1],h=r[5],d=r[9],p=r[13],m=r[2],v=r[6],g=r[10],f=r[14],_=r[3],S=r[7],y=r[11],b=r[15],E=a[0],x=a[4],M=a[8],A=a[12],P=a[1],C=a[5],I=a[9],G=a[13],L=a[2],B=a[6],Y=a[10],U=a[14],$=a[3],j=a[7],K=a[11],se=a[15];return s[0]=o*E+n*P+l*L+u*$,s[4]=o*x+n*C+l*B+u*j,s[8]=o*M+n*I+l*Y+u*K,s[12]=o*A+n*G+l*U+u*se,s[1]=c*E+h*P+d*L+p*$,s[5]=c*x+h*C+d*B+p*j,s[9]=c*M+h*I+d*Y+p*K,s[13]=c*A+h*G+d*U+p*se,s[2]=m*E+v*P+g*L+f*$,s[6]=m*x+v*C+g*B+f*j,s[10]=m*M+v*I+g*Y+f*K,s[14]=m*A+v*G+g*U+f*se,s[3]=_*E+S*P+y*L+b*$,s[7]=_*x+S*C+y*B+b*j,s[11]=_*M+S*I+y*Y+b*K,s[15]=_*A+S*G+y*U+b*se,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],o=t[1],n=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15],_=l*p-u*d,S=n*p-u*h,y=n*d-l*h,b=o*p-u*c,E=o*d-l*c,x=o*h-n*c;return i*(v*_-g*S+f*y)-r*(m*_-g*b+f*E)+a*(m*S-v*b+f*x)-s*(m*y-v*E+g*x)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],u=t[6],c=t[10];return i*(o*c-n*u)-r*(s*c-n*l)+a*(s*u-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],_=i*n-r*o,S=i*l-a*o,y=i*u-s*o,b=r*l-a*n,E=r*u-s*n,x=a*u-s*l,M=c*v-h*m,A=c*g-d*m,P=c*f-p*m,C=h*g-d*v,I=h*f-p*v,G=d*f-p*g,L=_*G-S*I+y*C+b*P-E*A+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(n*G-l*I+u*C)*B,t[1]=(a*I-r*G-s*C)*B,t[2]=(v*x-g*E+f*b)*B,t[3]=(d*E-h*x-p*b)*B,t[4]=(l*P-o*G-u*A)*B,t[5]=(i*G-a*P+s*A)*B,t[6]=(g*y-m*x-f*S)*B,t[7]=(c*x-d*y+p*S)*B,t[8]=(o*I-n*P+u*M)*B,t[9]=(r*P-i*I-s*M)*B,t[10]=(m*E-v*y+f*_)*B,t[11]=(h*y-c*E-p*_)*B,t[12]=(n*A-o*C-l*M)*B,t[13]=(i*C-r*A+a*M)*B,t[14]=(v*S-m*b-g*_)*B,t[15]=(c*b-h*S+d*_)*B,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,o=t.x,n=t.y,l=t.z,u=s*o,c=s*n;return this.set(u*o+r,u*n-a*l,u*l+a*n,0,u*n+a*l,c*n+r,c*l-a*o,0,u*l-a*n,c*l+a*o,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,o){return this.set(1,r,s,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,o=i._y,n=i._z,l=i._w,u=s+s,c=o+o,h=n+n,d=s*u,p=s*c,m=s*h,v=o*c,g=o*h,f=n*h,_=l*u,S=l*c,y=l*h,b=r.x,E=r.y,x=r.z;return a[0]=(1-(v+f))*b,a[1]=(p+y)*b,a[2]=(m-S)*b,a[3]=0,a[4]=(p-y)*E,a[5]=(1-(d+f))*E,a[6]=(g+_)*E,a[7]=0,a[8]=(m+S)*x,a[9]=(g-_)*x,a[10]=(1-(d+v))*x,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let o=es.set(a[0],a[1],a[2]).length(),n=es.set(a[4],a[5],a[6]).length(),l=es.set(a[8],a[9],a[10]).length();s<0&&(o=-o),In.copy(this);let u=1/o,c=1/n,h=1/l;return In.elements[0]*=u,In.elements[1]*=u,In.elements[2]*=u,In.elements[4]*=c,In.elements[5]*=c,In.elements[6]*=c,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,i.setFromRotationMatrix(In),r.x=o,r.y=n,r.z=l,this}makePerspective(t,i,r,a,s,o,n=An,l=!1){let u=this.elements,c=2*s/(i-t),h=2*s/(r-a),d=(i+t)/(i-t),p=(r+a)/(r-a),m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(n===An)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(n===_s)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,i,r,a,s,o,n=An,l=!1){let u=this.elements,c=2/(i-t),h=2/(r-a),d=-(i+t)/(i-t),p=-(r+a)/(r-a),m,v;if(l)m=1/(o-s),v=o/(o-s);else if(n===An)m=-2/(o-s),v=-(o+s)/(o-s);else if(n===_s)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},es=new D,In=new Ot,ef=new D(0,0,0),nf=new D(1,1,1),Si=new D,Yr=new D,fn=new D,nh=new Ot,ih=new be,Ue=class kc{constructor(t=0,i=0,r=0,a=kc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],o=a[4],n=a[8],l=a[1],u=a[5],c=a[9],h=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(ie(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(n,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(n,p));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(n,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sf=0,sh=new D,ns=new be,ti=new Ot,Zr=new D,Ws=new D,rf=new D,af=new be,rh=new D(1,0,0),ah=new D(0,1,0),oh=new D(0,0,1),lh={type:"added"},of={type:"removed"},is={type:"childadded",child:null},hl={type:"childremoved",child:null},Ie=class zn extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();let t=new D,i=new Ue,r=new be,a=new D(1,1,1);function s(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ht}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ns.setFromAxisAngle(t,i),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,i){return ns.setFromAxisAngle(t,i),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,i){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Zr.copy(t):Zr.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ws,Zr,this.up):ti.lookAt(Zr,Ws,this.up),this.quaternion.setFromRotationMatrix(ti),a&&(ti.extractRotation(a.matrixWorld),ns.setFromRotationMatrix(ti),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),is.child=t,this.dispatchEvent(is),is.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(of),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let o=0,n=s.length;o<n;o++)s[o].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(n=>({...n})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,u=this.material.length;l<u;l++)n.push(s(t.materials,this.material[l]));a.material=n}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let n=0;n<this.children.length;n++)a.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];a.animations.push(s(t.animations,l))}}if(i){let n=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);n.length>0&&(r.geometries=n),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),c.length>0&&(r.images=c),h.length>0&&(r.shapes=h),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),m.length>0&&(r.nodes=m)}return r.object=a,r;function o(n){let l=[];for(let u in n){let c=n[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new D(0,1,0),Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,n=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,i),g=this._getHandJoint(l,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=u.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else n!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=r!==null),n!==null&&(n.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function ul(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var vt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ne.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ne.workingColorSpace){return this.r=e,this.g=t,this.b=i,ne.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ne.workingColorSpace){if(e=hc(e,1),t=ie(t,0,1),i=ie(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=ul(s,a,e+1/3),this.g=ul(s,a,e),this.b=ul(s,a,e-1/3)}return ne.colorSpaceToWorking(this,r),this}setStyle(e,t=Pe){function i(a){a!==void 0&&parseFloat(a)<1&&Lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pe){let i=_u[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pe){return ne.workingToColorSpace(je.copy(this),e),Math.round(ie(je.r*255,0,255))*65536+Math.round(ie(je.g*255,0,255))*256+Math.round(ie(je.b*255,0,255))}getHexString(e=Pe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ne.workingColorSpace){ne.workingToColorSpace(je.copy(this),t);let i=je.r,r=je.g,a=je.b,s=Math.max(i,r,a),o=Math.min(i,r,a),n,l,u=(o+s)/2;if(o===s)n=0,l=0;else{let c=s-o;switch(l=u<=.5?c/(s+o):c/(2-s-o),s){case i:n=(r-a)/c+(r<a?6:0);break;case r:n=(a-i)/c+2;break;case a:n=(i-r)/c+4;break}n/=6}return e.h=n,e.s=l,e.l=u,e}getRGB(e,t=ne.workingColorSpace){return ne.workingToColorSpace(je.copy(this),t),e.r=je.r,e.g=je.g,e.b=je.b,e}getStyle(e=Pe){ne.workingToColorSpace(je.copy(this),e);let t=je.r,i=je.g,r=je.b;return e!==Pe?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(Jr);let i=Qs(bi.h,Jr.h,t),r=Qs(bi.s,Jr.s,t),a=Qs(bi.l,Jr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new vt;vt.NAMES=_u;var sr=class Oc{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=i,this.far=r}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new D,ei=new D,dl=new D,ni=new D,ss=new D,rs=new D,ch=new D,fl=new D,pl=new D,ml=new D,gl=new oe,xl=new oe,_l=new oe,Ai=class bn{constructor(t=new D,i=new D,r=new D){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ln.subVectors(t,i),a.cross(Ln);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Ln.subVectors(a,i),ei.subVectors(r,i),dl.subVectors(t,i);let o=Ln.dot(Ln),n=Ln.dot(ei),l=Ln.dot(dl),u=ei.dot(ei),c=ei.dot(dl),h=o*u-n*n;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-n*c)*d,m=(o*c-n*l)*d;return s.set(1-p-m,m,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,i,r,a,s,o,n,l){return this.getBarycoord(t,i,r,a,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(n,ni.z),l)}static getInterpolatedAttribute(t,i,r,a,s,o){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,i),xl.fromBufferAttribute(t,r),_l.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(gl,s.x),o.addScaledVector(xl,s.y),o.addScaledVector(_l,s.z),o}static isFrontFacing(t,i,r,a){return Ln.subVectors(r,i),ei.subVectors(t,i),Ln.cross(ei).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return bn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return bn.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,o,n;ss.subVectors(a,r),rs.subVectors(s,r),fl.subVectors(t,r);let l=ss.dot(fl),u=rs.dot(fl);if(l<=0&&u<=0)return i.copy(r);pl.subVectors(t,a);let c=ss.dot(pl),h=rs.dot(pl);if(c>=0&&h<=c)return i.copy(a);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),i.copy(r).addScaledVector(ss,o);ml.subVectors(t,s);let p=ss.dot(ml),m=rs.dot(ml);if(m>=0&&p<=m)return i.copy(s);let v=p*u-l*m;if(v<=0&&u>=0&&m<=0)return n=u/(u-m),i.copy(r).addScaledVector(rs,n);let g=c*m-p*h;if(g<=0&&h-c>=0&&p-m>=0)return ch.subVectors(s,a),n=(h-c)/(h-c+(p-m)),i.copy(a).addScaledVector(ch,n);let f=1/(g+v+d);return o=v*f,n=d*f,i.copy(r).addScaledVector(ss,o).addScaledVector(rs,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Dn):Dn.fromBufferAttribute(a,s),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Kr.subVectors(this.max,Xs),as.subVectors(e.a,Xs),os.subVectors(e.b,Xs),ls.subVectors(e.c,Xs),Ei.subVectors(os,as),wi.subVectors(ls,os),Hi.subVectors(as,ls);let t=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!yl(t,as,os,ls,Kr)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,as,os,ls,Kr))?!1:(jr.crossVectors(Ei,wi),t=[jr.x,jr.y,jr.z],yl(t,as,os,ls,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new D,new D,new D,new D,new D,new D,new D,new D],Dn=new D,$r=new xn,as=new D,os=new D,ls=new D,Ei=new D,wi=new D,Hi=new D,Xs=new D,Kr=new D,jr=new D,Gi=new D;function yl(e,t,i,r,a){for(let s=0,o=e.length-3;s<=o;s+=3){Gi.fromArray(e,s);let n=a.x*Math.abs(Gi.x)+a.y*Math.abs(Gi.y)+a.z*Math.abs(Gi.z),l=t.dot(Gi),u=i.dot(Gi),c=r.dot(Gi);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>n)return!1}return!0}var Ce=new D,Qr=new Yt,cf=0,he=class extends Gn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ce.fromBufferAttribute(this,t),Ce.applyMatrix3(e),this.setXYZ(t,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ce.fromBufferAttribute(this,t),Ce.applyMatrix4(e),this.setXYZ(t,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ce.fromBufferAttribute(this,t),Ce.applyNormalMatrix(e),this.setXYZ(t,Ce.x,Ce.y,Ce.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ce.fromBufferAttribute(this,t),Ce.transformDirection(e),this.setXYZ(t,Ce.x,Ce.y,Ce.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xu(e,this.array)}},ar=class extends he{constructor(e,t,i){super(new Uint16Array(e),t,i)}},or=class extends he{constructor(e,t,i){super(new Uint32Array(e),t,i)}},re=class extends he{constructor(e,t,i){super(new Float32Array(e),t,i)}},hf=new xn,qs=new D,vl=new D,Nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(vl)),this.expandByPoint(qs.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uf=0,Tn=new Ot,Ml=new Ie,cs=new D,pn=new xn,Ys=new xn,Ve=new D,Ee=class Fc extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new Ht().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,i,r){return Tn.makeTranslation(t,i,r),this.applyMatrix4(Tn),this}scale(t,i,r){return Tn.makeScale(t,i,r),this.applyMatrix4(Tn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let r=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let n=i[s];Ys.setFromBufferAttribute(n),this.morphTargetsRelative?(Ve.addVectors(pn.min,Ys.min),pn.expandByPoint(Ve),Ve.addVectors(pn.max,Ys.max),pn.expandByPoint(Ve)):(pn.expandByPoint(Ys.min),pn.expandByPoint(Ys.max))}pn.getCenter(r);let a=0;for(let s=0,o=t.count;s<o;s++)Ve.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(Ve));if(i)for(let s=0,o=i.length;s<o;s++){let n=i[s],l=this.morphTargetsRelative;for(let u=0,c=n.count;u<c;u++)Ve.fromBufferAttribute(n,u),l&&(cs.fromBufferAttribute(t,u),Ve.add(cs)),a=Math.max(a,r.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new he(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let n=[],l=[],u=new Uint8Array(r.count);for(let A=0;A<r.count;A++)n[A]=new D,l[A]=new D;let c=new D,h=new D,d=new D,p=new Yt,m=new Yt,v=new Yt,g=new D,f=new D;function _(A,P,C){u[A]=u[P]=u[C]=1,c.fromBufferAttribute(r,A),h.fromBufferAttribute(r,P),d.fromBufferAttribute(r,C),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,P),v.fromBufferAttribute(s,C),h.sub(c),d.sub(c),m.sub(p),v.sub(p);let I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(I),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(I),n[A].add(g),n[P].add(g),n[C].add(g),l[A].add(f),l[P].add(f),l[C].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,P=S.length;A<P;++A){let C=S[A],I=C.start,G=C.count;for(let L=I,B=I+G;L<B;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new D,b=new D,E=new D,x=new D;function M(A){E.fromBufferAttribute(a,A),x.copy(E);let P=n[A];y.copy(P),y.sub(E.multiplyScalar(E.dot(P))).normalize(),b.crossVectors(x,P);let C=b.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,P=r.count;A<P;++A)u[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new he(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new D,s=new D,o=new D,n=new D,l=new D,u=new D,c=new D,h=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,m),s.fromBufferAttribute(i,v),o.fromBufferAttribute(i,g),c.subVectors(o,s),h.subVectors(a,s),c.cross(h),n.fromBufferAttribute(r,m),l.fromBufferAttribute(r,v),u.fromBufferAttribute(r,g),n.add(c),l.add(c),u.add(c),r.setXYZ(m,n.x,n.y,n.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),c.subVectors(o,s),h.subVectors(a,s),c.cross(h),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ve.fromBufferAttribute(t,i),Ve.normalize(),t.setXYZ(i,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(n,l){let u=n.array,c=n.itemSize,h=n.normalized,d=new u.constructor(l.length*c),p=0,m=0;for(let v=0,g=l.length;v<g;v++){n.isInterleavedBufferAttribute?p=l[v]*n.data.stride+n.offset:p=l[v]*c;for(let f=0;f<c;f++)d[m++]=u[p++]}return new he(d,c,h)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Fc,r=this.index.array,a=this.attributes;for(let n in a){let l=a[n],u=t(l,r);i.setAttribute(n,u)}let s=this.morphAttributes;for(let n in s){let l=[],u=s[n];for(let c=0,h=u.length;c<h;c++){let d=u[c],p=t(d,r);l.push(p)}i.morphAttributes[n]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let n=0,l=o.length;n<l;n++){let u=o[n];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let u=r[l];t.data.attributes[l]=u.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(i))}let s=t.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(i));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sl=new D,df=new D,ff=new Ht,mn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sl.subVectors(i,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Sl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ff.getNormalMatrix(e),r=this.coplanarPoint(Sl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pf=0,oi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=fi,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Lt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let n=a[o];delete n.metadata,s.push(n)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=new D,bl=new D,ta=new D,ea=new D,Xi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(bl);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ta),o=ea.dot(this.direction),n=-ea.dot(ta),l=ea.lengthSq(),u=Math.abs(1-s*s),c,h,d,p;if(u>0)if(c=s*n-o,h=s*o-n,p=a*u,c>=0)if(h>=-p)if(h<=p){let m=1/u;c*=m,h*=m,d=c*(c+s*h+2*o)+h*(s*c+h+2*n)+l}else h=a,c=Math.max(0,-(s*h+o)),d=-c*c+h*(h+2*n)+l;else h=-a,c=Math.max(0,-(s*h+o)),d=-c*c+h*(h+2*n)+l;else h<=-p?(c=Math.max(0,-(-s*a+o)),h=c>0?-a:Math.min(Math.max(-a,-n),a),d=-c*c+h*(h+2*n)+l):h<=p?(c=0,h=Math.min(Math.max(-a,-n),a),d=h*(h+2*n)+l):(c=Math.max(0,-(s*a+o)),h=c>0?a:Math.min(Math.max(-a,-n),a),d=-c*c+h*(h+2*n)+l);else h=s>0?-a:a,c=Math.max(0,-(s*h+o)),d=-c*c+h*(h+2*n)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(bl).addScaledVector(ta,h),d}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let i=si.dot(this.direction),r=si.dot(si)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,n=i+s;return n<0?null:o<0?this.at(n,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,n,l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(o=(e.min.z-h.z)*c,n=(e.max.z-h.z)*c):(o=(e.max.z-h.z)*c,n=(e.min.z-h.z)*c),i>n||o>r)||((o>i||i!==i)&&(i=o),(n<r||r!==r)&&(r=n),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,n=o.x,l=o.y,u=o.z,c=e.x-s.x,h=e.y-s.y,d=e.z-s.z,p=t.x-s.x,m=t.y-s.y,v=t.z-s.z,g=i.x-s.x,f=i.y-s.y,_=i.z-s.z,S=Math.abs(n),y=Math.abs(l),b=Math.abs(u),E,x,M,A,P,C,I,G,L,B,Y,U;if(S>=y&&S>=b?(M=n,C=c,L=p,U=g,n>=0?(E=l,x=u,A=h,P=d,I=m,G=v,B=f,Y=_):(E=u,x=l,A=d,P=h,I=v,G=m,B=_,Y=f)):y>=b?(M=l,C=h,L=m,U=f,l>=0?(E=u,x=n,A=d,P=c,I=v,G=p,B=_,Y=g):(E=n,x=u,A=c,P=d,I=p,G=v,B=g,Y=_)):(M=u,C=d,L=v,U=_,u>=0?(E=n,x=l,A=c,P=h,I=p,G=m,B=g,Y=f):(E=l,x=n,A=h,P=c,I=m,G=p,B=f,Y=g)),M===0)return null;let $=E/M,j=x/M,K=1/M,se=A-$*C,Xe=P-j*C,Z=I-$*L,ue=G-j*L,Ge=B-$*U,et=Y-j*U,tt=Ge*ue-et*Z,Me=se*et-Xe*Ge,ot=Z*Xe-ue*se;if(r){if(tt<0||Me<0||ot<0)return null}else if((tt<0||Me<0||ot<0)&&(tt>0||Me>0||ot>0))return null;let ct=tt+Me+ot;if(ct===0)return null;let it=K*(tt*C+Me*L+ot*U);return(ct>0?it<0:it>0)?null:this.at(it/ct,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hh=new Ot,Vi=new Xi,na=new Nn,uh=new D,ia=new D,sa=new D,ra=new D,El=new D,aa=new D,dh=new D,oa=new D,_t=class extends Ie{constructor(e=new Ee,t=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){aa.set(0,0,0);for(let n=0,l=a.length;n<l;n++){let u=o[n],c=a[n];u!==0&&(El.fromBufferAttribute(c,e),s?aa.addScaledVector(El,u):aa.addScaledVector(El.sub(t),u))}t.add(aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(a),Vi.copy(e.ray).recast(e.near),!(na.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(na,uh)===null||Vi.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(hh.copy(a).invert(),Vi.copy(e.ray).applyMatrix4(hh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,n=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,h=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,m=h.length;p<m;p++){let v=h[p],g=s[v.materialIndex],f=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let S=f,y=_;S<y;S+=3){let b=o.getX(S),E=o.getX(S+1),x=o.getX(S+2);r=la(this,g,e,i,l,u,c,b,E,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let f=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);r=la(this,s,e,i,l,u,c,f,_,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(n!==void 0)if(Array.isArray(s))for(let p=0,m=h.length;p<m;p++){let v=h[p],g=s[v.materialIndex],f=Math.max(v.start,d.start),_=Math.min(n.count,Math.min(v.start+v.count,d.start+d.count));for(let S=f,y=_;S<y;S+=3){let b=S,E=S+1,x=S+2;r=la(this,g,e,i,l,u,c,b,E,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(n.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let f=v,_=v+1,S=v+2;r=la(this,s,e,i,l,u,c,f,_,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function mf(e,t,i,r,a,s,o,n){let l;if(t.side===Ye?l=r.intersectTriangle(o,s,a,!0,n):l=r.intersectTriangle(a,s,o,t.side===Li,n),l===null)return null;oa.copy(n),oa.applyMatrix4(e.matrixWorld);let u=i.ray.origin.distanceTo(oa);return u<i.near||u>i.far?null:{distance:u,point:oa.clone(),object:e}}function la(e,t,i,r,a,s,o,n,l,u){e.getVertexPosition(n,ia),e.getVertexPosition(l,sa),e.getVertexPosition(u,ra);let c=mf(e,t,i,r,ia,sa,ra,dh);if(c){let h=new D;Ai.getBarycoord(dh,ia,sa,ra,h),a&&(c.uv=Ai.getInterpolatedAttribute(a,n,l,u,h,new Yt)),s&&(c.uv1=Ai.getInterpolatedAttribute(s,n,l,u,h,new Yt)),o&&(c.normal=Ai.getInterpolatedAttribute(o,n,l,u,h,new D),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:n,b:l,c:u,normal:new D,materialIndex:0};Ai.getNormal(ia,sa,ra,d.normal),c.face=d,c.barycoord=h}return c}var Zs=new oe,fh=new oe,ph=new oe,gf=new oe,mh=new Ot,ca=new D,wl=new Nn,gh=new Ot,Tl=new Xi,lr=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rl,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ca),this.boundingSphere.expandByPoint(ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(r),e.ray.intersectsSphere(wl)!==!1&&(gh.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(gh),!(this.boundingBox!==null&&Tl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new oe,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===eu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;fh.fromBufferAttribute(r.attributes.skinIndex,e),ph.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Zs.copy(t),t.set(0,0,0,0)):(Zs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=ph.getComponent(a);if(s!==0){let o=fh.getComponent(a);mh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(gf.copy(Zs).applyMatrix4(mh),s)}}return t.isVector4&&(t.w=Zs.w),t.applyMatrix4(this.bindMatrixInverse)}},ws=class extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends tn{constructor(e=null,t=1,i=1,r,a,s,o,n,l=We,u=We,c,h){super(null,s,o,n,l,u,r,a,c,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xh=new Ot,xf=new Ot,cr=class Bc{constructor(t=[],i=[]){this.uuid=ji(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){Lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Ot;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let n=t[s]?t[s].matrixWorld:xf;xh.multiplyMatrices(n,i[s]),xh.toArray(r,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Bc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Ts(i,t,t,Rn,vn);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let s=t.bones[r],o=i[s];o===void 0&&(Lt("Skeleton: No bone found with UUID:",s),o=new ws),this.bones.push(o),this.boneInverses.push(new Ot().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,s=i.length;a<s;a++){let o=i[a];t.bones.push(o.uuid);let n=r[a];t.boneInverses.push(n.toArray())}return t}},li=class extends he{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new Ot,_h=new Ot,ha=[],yh=new xn,_f=new Ot,Js=new _t,$s=new Nn,an=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hs),yh.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hs),$s.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(i),e.ray.intersectsSphere($s)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,hs),_h.multiplyMatrices(i,hs),Js.matrixWorld=_h,Js.raycast(e,ha);for(let s=0,o=ha.length;s<o;s++){let n=ha[s];n.instanceId=a,n.object=this,t.push(n)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(r*this.count),r,this.count,to,vn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,n=r*e;return a[n]=o,a.set(i,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wi=new Nn,yf=new Yt(.5,.5),ua=new D,Ri=class{constructor(e=new mn,t=new mn,i=new mn,r=new mn,a=new mn,s=new mn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],n=a[2],l=a[3],u=a[4],c=a[5],h=a[6],d=a[7],p=a[8],m=a[9],v=a[10],g=a[11],f=a[12],_=a[13],S=a[14],y=a[15];if(r[0].setComponents(l-s,d-u,g-p,y-f).normalize(),r[1].setComponents(l+s,d+u,g+p,y+f).normalize(),r[2].setComponents(l+o,d+c,g+m,y+_).normalize(),r[3].setComponents(l-o,d-c,g-m,y-_).normalize(),i)r[4].setComponents(n,h,v,S).normalize(),r[5].setComponents(l-n,d-h,g-v,y-S).normalize();else if(r[4].setComponents(l-n,d-h,g-v,y-S).normalize(),t===An)r[5].setComponents(l+n,d+h,g+v,y+S).normalize();else if(t===_s)r[5].setComponents(n,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=yf.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=new Ot,La=class Gc{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];vh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new Ri),r[a].setFromProjectionMatrix(vh,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Ri),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Gc().copy(this)}},Da=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mh=new Ot,Dl=new Xi,da=new Nn,fa=new D,hr=class extends Ie{constructor(e=new Ee,t=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(r),da.radius+=a,e.ray.intersectsSphere(da)===!1)return;Mh.copy(r).invert(),Dl.copy(e.ray).applyMatrix4(Mh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),n=o*o,l=i.index,u=i.attributes.position;if(l!==null){let c=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let d=c,p=h;d<p;d++){let m=l.getX(d);fa.fromBufferAttribute(u,m),Sh(fa,m,n,r,e,t,this)}}else{let c=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let d=c,p=h;d<p;d++)fa.fromBufferAttribute(u,d),Sh(fa,d,n,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Sh(e,t,i,r,a,s,o){let n=Dl.distanceSqToPoint(e);if(n<i){let l=new D;Dl.closestPointToPoint(e,l),l.applyMatrix4(r);let u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;s.push({distance:u,distanceToRay:Math.sqrt(n),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ur=class extends tn{constructor(e=[],t=$i,i,r,a,s,o,n,l,u){super(e,t,i,r,a,s,o,n,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends tn{constructor(e,t,i,r,a,s,o,n,l){super(e,t,i,r,a,s,o,n,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class extends tn{constructor(e,t,i=Un,r,a,s,o=We,n=We,l,u=ai,c=1){if(u!==ai&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:c};super(h,r,a,s,o,n,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends ci{constructor(e,t=Un,i=$i,r,a,s=We,o=We,n,l=ai){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,n,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ae=class Hc extends Ee{constructor(t=1,i=1,r=1,a=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:o};let n=this;a=Math.floor(a),s=Math.floor(s),o=Math.floor(o);let l=[],u=[],c=[],h=[],d=0,p=0;m("z","y","x",-1,-1,r,i,t,o,s,0),m("z","y","x",1,-1,r,i,-t,o,s,1),m("x","z","y",1,1,t,r,i,a,o,2),m("x","z","y",1,-1,t,r,-i,a,o,3),m("x","y","z",1,-1,t,i,r,a,s,4),m("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2));function m(v,g,f,_,S,y,b,E,x,M,A){let P=y/x,C=b/M,I=y/2,G=b/2,L=E/2,B=x+1,Y=M+1,U=0,$=0,j=new D;for(let K=0;K<Y;K++){let se=K*C-G;for(let Xe=0;Xe<B;Xe++){let Z=Xe*P-I;j[v]=Z*_,j[g]=se*S,j[f]=L,u.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[f]=E>0?1:-1,c.push(j.x,j.y,j.z),h.push(Xe/x),h.push(1-K/M),U+=1}}for(let K=0;K<M;K++)for(let se=0;se<x;se++){let Xe=d+se+B*K,Z=d+se+B*(K+1),ue=d+(se+1)+B*(K+1),Ge=d+(se+1)+B*K;l.push(Xe,Z,Ge),l.push(Z,ue,Ge),$+=6}n.addGroup(p,$,A),p+=$,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qi=class Nf extends Ee{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],o=[],n=[],l=[],u=new D,c=new Yt;o.push(0,0,0),n.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=i;h++,d+=3){let p=r+h/i*a;u.x=t*Math.cos(p),u.y=t*Math.sin(p),o.push(u.x,u.y,u.z),n.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=i;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(n,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nf(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class zf extends Ee{constructor(t=1,i=1,r=1,a=32,s=1,o=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:n,thetaLength:l};let u=this;a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],p=[],m=0,v=[],g=r/2,f=0;_(),o===!1&&(t>0&&S(!0),i>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function _(){let y=new D,b=new D,E=0,x=(i-t)/r;for(let M=0;M<=s;M++){let A=[],P=M/s,C=P*(i-t)+t;for(let I=0;I<=a;I++){let G=I/a,L=G*l+n,B=Math.sin(L),Y=Math.cos(L);b.x=C*B,b.y=-P*r+g,b.z=C*Y,h.push(b.x,b.y,b.z),y.set(B,x,Y).normalize(),d.push(y.x,y.y,y.z),p.push(G,1-P),A.push(m++)}v.push(A)}for(let M=0;M<a;M++)for(let A=0;A<s;A++){let P=v[A][M],C=v[A+1][M],I=v[A+1][M+1],G=v[A][M+1];(t>0||A!==0)&&(c.push(P,C,G),E+=3),(i>0||A!==s-1)&&(c.push(C,I,G),E+=3)}u.addGroup(f,E,0),f+=E}function S(y){let b=m,E=new Yt,x=new D,M=0,A=y===!0?t:i,P=y===!0?1:-1;for(let I=1;I<=a;I++)h.push(0,g*P,0),d.push(0,P,0),p.push(.5,.5),m++;let C=m;for(let I=0;I<=a;I++){let G=I/a*l+n,L=Math.cos(G),B=Math.sin(G);x.x=A*B,x.y=g*P,x.z=A*L,h.push(x.x,x.y,x.z),d.push(0,P,0),E.x=L*.5+.5,E.y=B*.5*P+.5,p.push(E.x,E.y),m++}for(let I=0;I<a;I++){let G=b+I,L=C+I;y===!0?c.push(L,L+1,G):c.push(L+1,L,G),M+=3}u.addGroup(f,M,y===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zf(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class Uf extends xe{constructor(t=1,i=1,r=32,a=1,s=!1,o=0,n=Math.PI*2){super(0,t,i,r,a,s,o,n),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:n}}static fromJSON(t){return new Uf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class Of extends Ee{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let s=[],o=[];n(a),u(r),c(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function n(_){let S=new D,y=new D,b=new D;for(let E=0;E<i.length;E+=3)p(i[E+0],S),p(i[E+1],y),p(i[E+2],b),l(S,y,b,_)}function l(_,S,y,b){let E=b+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let A=_.clone().lerp(y,M/E),P=S.clone().lerp(y,M/E),C=E-M;for(let I=0;I<=C;I++)I===0&&M===E?x[M][I]=A:x[M][I]=A.clone().lerp(P,I/C)}for(let M=0;M<E;M++)for(let A=0;A<2*(E-M)-1;A++){let P=Math.floor(A/2);A%2===0?(d(x[M][P+1]),d(x[M+1][P]),d(x[M][P])):(d(x[M][P+1]),d(x[M+1][P+1]),d(x[M+1][P]))}}function u(_){let S=new D;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(_),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function c(){let _=new D;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let y=g(_)/2/Math.PI+.5,b=f(_)/Math.PI+.5;o.push(y,1-b)}m(),h()}function h(){for(let _=0;_<o.length;_+=6){let S=o[_+0],y=o[_+2],b=o[_+4],E=Math.max(S,y,b),x=Math.min(S,y,b);E>.9&&x<.1&&(S<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function p(_,S){let y=_*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function m(){let _=new D,S=new D,y=new D,b=new D,E=new Yt,x=new Yt,M=new Yt;for(let A=0,P=0;A<s.length;A+=9,P+=6){_.set(s[A+0],s[A+1],s[A+2]),S.set(s[A+3],s[A+4],s[A+5]),y.set(s[A+6],s[A+7],s[A+8]),E.set(o[P+0],o[P+1]),x.set(o[P+2],o[P+3]),M.set(o[P+4],o[P+5]),b.copy(_).add(S).add(y).divideScalar(3);let C=g(b);v(E,P+0,_,C),v(x,P+2,S,C),v(M,P+4,y,C)}}function v(_,S,y,b){b<0&&_.x===1&&(o[S]=_.x-1),y.x===0&&y.z===0&&(o[S]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Of(t.vertices,t.indices,t.radius,t.detail)}},Rs=class Ff extends pr{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Ff(t.radius,t.detail)}},mr=class Bf extends pr{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Bf(t.radius,t.detail)}},hi=class e1 extends Ee{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,o=i/2,n=Math.floor(r),l=Math.floor(a),u=n+1,c=l+1,h=t/n,d=i/l,p=[],m=[],v=[],g=[];for(let f=0;f<c;f++){let _=f*d-o;for(let S=0;S<u;S++){let y=S*h-s;m.push(y,-_,0),v.push(0,0,1),g.push(S/n),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<n;_++){let S=_+u*f,y=_+u*(f+1),b=_+1+u*(f+1),E=_+1+u*f;p.push(S,y,E),p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e1(t.width,t.height,t.widthSegments,t.heightSegments)}},ui=class t1 extends Ee{constructor(t=.5,i=1,r=32,a=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:o},r=Math.max(3,r),a=Math.max(1,a);let n=[],l=[],u=[],c=[],h=t,d=(i-t)/a,p=new D,m=new Yt;for(let v=0;v<=a;v++){for(let g=0;g<=r;g++){let f=s+g/r*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/i+1)/2,m.y=(p.y/i+1)/2,c.push(m.x,m.y)}h+=d}for(let v=0;v<a;v++){let g=v*(r+1);for(let f=0;f<r;f++){let _=f+g,S=_,y=_+r+1,b=_+r+2,E=_+1;n.push(S,y,E),n.push(y,b,E)}}this.setIndex(n),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new t1(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_n=class i1 extends Ee{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,o=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:o,thetaLength:n},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+n,Math.PI),u=0,c=[],h=new D,d=new D,p=[],m=[],v=[],g=[];for(let f=0;f<=r;f++){let _=[],S=f/r,y=o+S*n,b=t*Math.cos(y),E=Math.sqrt(t*t-b*b),x=0;f===0&&o===0?x=.5/i:f===r&&l===Math.PI&&(x=-.5/i);for(let M=0;M<=i;M++){let A=M/i,P=a+A*s;h.x=-E*Math.cos(P),h.y=b,h.z=E*Math.sin(P),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(A+x,1-S),_.push(u++)}c.push(_)}for(let f=0;f<r;f++)for(let _=0;_<i;_++){let S=c[f][_+1],y=c[f][_],b=c[f+1][_],E=c[f+1][_+1];(f!==0||o>0)&&p.push(S,y,E),(f!==r-1||l<Math.PI)&&p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},di=class r1 extends Ee{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2,o=0,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s,thetaStart:o,thetaLength:n},r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],h=[],d=new D,p=new D,m=new D;for(let v=0;v<=r;v++){let g=o+v/r*n;for(let f=0;f<=a;f++){let _=f/a*s;p.x=(t+i*Math.cos(g))*Math.cos(_),p.y=(t+i*Math.cos(g))*Math.sin(_),p.z=i*Math.sin(g),u.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),h.push(f/a),h.push(v/r)}}for(let v=1;v<=r;v++)for(let g=1;g<=a;g++){let f=(a+1)*v+g-1,_=(a+1)*(v-1)+g-1,S=(a+1)*(v-1)+g,y=(a+1)*v+g;l.push(f,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r1(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(bh(a))a.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(bh(a[0])){let s=[];for(let o=0,n=a.length;o<n;o++)s[o]=a[o].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function nn(e){let t={};for(let i=0;i<e.length;i++){let r=Qi(e[i]);for(let a in r)t[a]=r[a]}return t}function bh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function fc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var yu={clone:Qi,merge:nn},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cs=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function pa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ci=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let n=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===n)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Ci{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],n=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Il:a=e,o=2*t-i;break;case Ll:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(n===void 0)switch(this.getSettings_().endingEnd){case Il:s=e,n=2*i-t;break;case Ll:s=1,n=i+r[1]-r[0];break;default:s=e-1,n=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(n-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,u=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),m=p*p,v=m*p,g=-h*v+2*h*m-h*p,f=(1+h)*v+(-1.5-2*h)*m+(-.5+h)*p+1,_=(-1-d)*v+(1.5+d)*m+.5*p,S=d*v-d*m;for(let y=0;y!==o;++y)a[y]=g*s[u+y]+f*s[l+y]+_*s[n+y]+S*s[c+y];return a}},Ba=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,u=(i-t)/(r-t),c=1-u;for(let h=0;h!==o;++h)a[h]=s[l+h]*c+s[n+h]*u;return a}},za=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends Ci{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(i-t)/(r-t),m=1-p;for(let v=0;v!==o;++v)a[v]=s[l+v]*m+s[n+v]*p;return a}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let m=s[l+p],v=s[n+p],g=d*h+p*2,f=c[g],_=c[g+1],S=e*h+p*2,y=u[S],b=u[S+1],E=Ef(i,t,f,y,r);a[p]=vu(E,m,_,b,v)}return a}};function vu(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function bf(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function Ef(e,t,i,r,a){let s=(e-t)/(a-t);for(let o=0;o<8;o++){let n=vu(s,t,i,r,a)-e;if(Math.abs(n)<1e-10)break;let l=bf(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-n/l))}return s}var yn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),pa(e.settings)&&(i.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case Ra:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Cl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;pa(this.settings)&&(Eh(this.settings.inTangents,e),Eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;pa(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Bt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let n=i[o];if(typeof n=="number"&&isNaN(n)){Bt("KeyframeTrack: Time is not a valid number.",this,o,n),e=!1;break}if(s!==null&&s>n){Bt("KeyframeTrack: Out of order keys.",this,o,n,s),e=!1;break}s=n}if(r!==void 0&&Fd(r))for(let o=0,n=r.length;o!==n;++o){let l=r[o];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xa,a=e.length-1,s=1;for(let o=1;o<a;++o){let n=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)n=!0;else{let c=o*i,h=c-i,d=c+i;for(let p=0;p!==i;++p){let m=t[c+p];if(m!==t[h+p]||m!==t[d+p]){n=!0;break}}}if(n){if(o!==s){e[s]=e[o];let c=o*i,h=s*i;for(let d=0;d!==i;++d)t[h+d]=t[c+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,n=s*i,l=0;l!==i;++l)t[n+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,pa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Eh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function wh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}yn.prototype.ValueTypeName="",yn.prototype.TimeBufferType=Float32Array,yn.prototype.ValueBufferType=Float32Array,yn.prototype.DefaultInterpolation=Ra;var Pi=class extends yn{constructor(e,t,i){super(e,t,i)}};Pi.prototype.ValueTypeName="bool",Pi.prototype.ValueBufferType=Array,Pi.prototype.DefaultInterpolation=tr,Pi.prototype.InterpolantFactoryMethodLinear=void 0,Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};ka.prototype.ValueTypeName="color";var Ha=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Ha.prototype.ValueTypeName="number";var Ga=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)be.slerpFlat(a,0,s,l-o,s,l,n);return a}},gr=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion",gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends yn{constructor(e,t,i){super(e,t,i)}};Ii.prototype.ValueTypeName="string",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=tr,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Va.prototype.ValueTypeName="vector";var ya={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Th(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Th(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Th(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,n,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),n?n(u):u},this.setURLModifier=function(u){return n=u,this},this.addHandler=function(u,c){return l.push(u,c),this},this.removeHandler=function(u){let c=l.indexOf(u);return c!==-1&&l.splice(c,2),this},this.getHandler=function(u){for(let c=0,h=l.length;c<h;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new Wa,Ps=class{constructor(e){this.manager=e!==void 0?e:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,Xa=class extends Ps{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ya.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let c=ds.get(s);c===void 0&&(c=[],ds.set(s,c)),c.push({onLoad:t,onError:r})}return s}let o=ys("img");function n(){u(),t&&t(this);let c=ds.get(this)||[];for(let h=0;h<c.length;h++){let d=c[h];d.onLoad&&d.onLoad(this)}ds.delete(this),a.manager.itemEnd(e)}function l(c){u(),r&&r(c),ya.remove(`image:${e}`);let h=ds.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(c)}ds.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",n,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",n,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ya.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xr=class extends Ps{constructor(e){super(e)}load(e,t,i,r){let a=new tn,s=new Xa(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Is=class extends Ie{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_r=class extends Is{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Al=new Ot,Ah=new D,Rh=new D,yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,n=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*s,0,0,.5*s+n,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+n,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ma=new D,ga=new be,kn=new D,vr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ma,ga,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new D,Ch=new Yt,Ph=new Yt,Qe=class extends vr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,Ph),t.subVectors(Ph,Ch)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let n=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/n,t-=s.offsetY*i/l,r*=s.width/n,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nl=class extends yr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Yi=class extends Is{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Nl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mr=class extends vr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,n=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,n=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends yr{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fs=-90,ps=1,Ls=class extends Ie{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qe(fs,ps,e,t);r.layers=this.layers,this.add(r);let a=new Qe(fs,ps,e,t);a.layers=this.layers,this.add(a);let s=new Qe(fs,ps,e,t);s.layers=this.layers,this.add(s);let o=new Qe(fs,ps,e,t);o.layers=this.layers,this.add(o);let n=new Qe(fs,ps,e,t);n.layers=this.layers,this.add(n);let l=new Qe(fs,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,n]=t;for(let l of t)this.remove(l);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(e===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,n,l,u]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qa=class extends Qe{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pc="\\[\\]\\.:\\/",wf=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Tf="[^"+pc.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",mc),Rf=/(WCOD+)?/.source.replace("WCOD",Tf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),If=new RegExp("^"+Af+Rf+Cf+Pf+"$"),Lf=["material","materials","bones","map"],Fl=class{constructor(e,t,i){let r=i||_e.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_e=class Sn{constructor(t,i,r){this.path=i,this.parsedPath=r||Sn.parseTrackName(i),this.node=Sn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Sn.Composite(t,i,r):new Sn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(t){let i=If.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Lf.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let o=0;o<s.length;o++){let n=s[o];if(n.name===i||n.uuid===i)return n;let l=r(n.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=Sn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[a];if(o===void 0){let u=i.nodeName;Bt("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Fl,_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray],_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1),Ih=new Ot,br=class{constructor(e,t,i=0,r=1/0){this.ray=new Xi(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,i=[]){return Bl(e,this,i,t),i.sort(Lh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Bl(e[r],this,i,t);return i.sort(Lh),i}};function Lh(e,t){return e.distance-t.distance}function Bl(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let s=e.children;for(let o=0,n=s.length;o<n;o++)Bl(s[o],t,i,!0)}}var zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};function gc(e,t,i,r){let a=Df(r);switch(i){case nc:return e*t;case to:return e*t/a.components*a.byteLength;case eo:return e*t/a.components*a.byteLength;case Di:return e*t*2/a.components*a.byteLength;case no:return e*t*2/a.components*a.byteLength;case ic:return e*t*3/a.components*a.byteLength;case Rn:return e*t*4/a.components*a.byteLength;case io:return e*t*4/a.components*a.byteLength;case Ar:case Rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(e,16)*Math.max(t,8)/4;case so:case ao:return Math.max(e,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ho:case Ir:case po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Co:case Po:case Io:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Lo:case Do:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Lr:case No:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Df(e){switch(e){case dn:case jl:return{byteLength:1,components:1};case Us:case Ql:case Fn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case Un:case Ka:case vn:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vu(){let e=null,t=!1,i=null,r=null;function a(s,o){r=e.requestAnimationFrame(a),i(s,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function kf(e){let t=new WeakMap;function i(n,l){let u=n.array,c=n.usage,h=u.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,u,c),n.onUploadCallback();let p;if(u instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=e.HALF_FLOAT;else if(u instanceof Uint16Array)n.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=e.SHORT;else if(u instanceof Uint32Array)p=e.UNSIGNED_INT;else if(u instanceof Int32Array)p=e.INT;else if(u instanceof Int8Array)p=e.BYTE;else if(u instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:n.version,size:h}}function r(n,l,u){let c=l.array,h=l.updateRanges;if(e.bindBuffer(u,n),h.length===0)e.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],v=h[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let v=h[p];e.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)}function s(n){n.isInterleavedBufferAttribute&&(n=n.data);let l=t.get(n);l&&(e.deleteBuffer(l.buffer),t.delete(n))}function o(n,l){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let c=t.get(n);(!c||c.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let u=t.get(n);if(u===void 0)t.set(n,i(n,l));else if(u.version<n.version){if(u.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,n,l),u.version=n.version}}return{get:a,remove:s,update:o}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ep=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,up=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Op=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$p=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Um=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ym=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,r0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,o0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,m0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Hf,alphahash_pars_fragment:Gf,alphamap_fragment:Vf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:Jf,batching_vertex:$f,begin_vertex:Kf,beginnormal_vertex:jf,bsdfs:Qf,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:ap,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:dp,displacementmap_vertex:fp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:xp,envmap_fragment:_p,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Ep,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Rp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Pp,lights_pars_begin:Ip,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Fp,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:Op,lights_fragment_maps:kp,lights_fragment_end:Hp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:$p,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Em,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Fm,uv_pars_vertex:Bm,uv_vertex:zm,worldpos_vertex:Om,background_vert:km,background_frag:Hm,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distance_vert:Zm,distance_frag:Jm,equirect_vert:$m,equirect_frag:Km,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:x0,sprite_vert:_0,sprite_frag:y0},pt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Xn={basic:{uniforms:nn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:nn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:nn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:nn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:nn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:nn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:nn([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:nn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:nn([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:nn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:nn([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:nn([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:nn([pt.lights,pt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Xn.physical={uniforms:nn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Fo={r:0,b:0,g:0},v0=new Ot,Wu=new Ht;Wu.set(-1,0,0,0,1,0,0,0,1);function M0(e,t,i,r,a,s){let o=new vt(0),n=a===!0?0:1,l,u,c=null,h=0,d=null;function p(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=t.get(S,y)}return S}function m(_){let S=!1,y=p(_);y===null?g(o,n):y&&y.isColor&&(g(y,1),S=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(_,S){let y=p(S);y&&y.isCubeTexture?(u===void 0&&(u=new _t(new ae(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Qi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Wu),u.material.toneMapped=ne.getTransfer(y.colorSpace)!==ce,(c!==y||h!==y.version||d!==e.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=e.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new _t(new hi(2,2),new hn({name:"BackgroundMaterial",uniforms:Qi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,S){_.getRGB(Fo,fc(e)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,S,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),n=S,g(o,n)},getClearAlpha:function(){return n},setClearAlpha:function(_){n=_,g(o,n)},render:m,addToRenderList:v,dispose:f}}function S0(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),s=a,o=!1;function n(C,I,G,L,B){let Y=!1,U=h(C,L,G,I);s!==U&&(s=U,u(s.object)),Y=p(C,L,G,B),Y&&m(C,L,G,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(C,I,G,L),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function u(C){return e.bindVertexArray(C)}function c(C){return e.deleteVertexArray(C)}function h(C,I,G,L){let B=L.wireframe===!0,Y=r[I.id];Y===void 0&&(Y={},r[I.id]=Y);let U=C.isInstancedMesh===!0?C.id:0,$=Y[U];$===void 0&&($={},Y[U]=$);let j=$[G.id];j===void 0&&(j={},$[G.id]=j);let K=j[B];return K===void 0&&(K=d(l()),j[B]=K),K}function d(C){let I=[],G=[],L=[];for(let B=0;B<i;B++)I[B]=0,G[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,I,G,L){let B=s.attributes,Y=I.attributes,U=0,$=G.getAttributes();for(let j in $)if($[j].location>=0){let K=B[j],se=Y[j];if(se===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(se=C.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function m(C,I,G,L){let B={},Y=I.attributes,U=0,$=G.getAttributes();for(let j in $)if($[j].location>=0){let K=Y[j];K===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let se={};se.attribute=K,K&&K.data&&(se.data=K.data),B[j]=se,U++}s.attributes=B,s.attributesNum=U,s.index=L}function v(){let C=s.newAttributes;for(let I=0,G=C.length;I<G;I++)C[I]=0}function g(C){f(C,0)}function f(C,I){let G=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;G[C]=1,L[C]===0&&(e.enableVertexAttribArray(C),L[C]=1),B[C]!==I&&(e.vertexAttribDivisor(C,I),B[C]=I)}function _(){let C=s.newAttributes,I=s.enabledAttributes;for(let G=0,L=I.length;G<L;G++)I[G]!==C[G]&&(e.disableVertexAttribArray(G),I[G]=0)}function S(C,I,G,L,B,Y,U){U===!0?e.vertexAttribIPointer(C,I,G,B,Y):e.vertexAttribPointer(C,I,G,L,B,Y)}function y(C,I,G,L){v();let B=L.attributes,Y=G.getAttributes(),U=I.defaultAttributeValues;for(let $ in Y){let j=Y[$];if(j.location>=0){let K=B[$];if(K===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let se=K.normalized,Xe=K.itemSize,Z=t.get(K);if(Z===void 0)continue;let ue=Z.buffer,Ge=Z.type,et=Z.bytesPerElement,tt=Ge===e.INT||Ge===e.UNSIGNED_INT||K.gpuType===Ka;if(K.isInterleavedBufferAttribute){let Me=K.data,ot=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ct=K.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let it=0;it<j.locationSize;it++)f(j.location+it,Me.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let it=0;it<j.locationSize;it++)g(j.location+it);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let it=0;it<j.locationSize;it++)S(j.location+it,Xe/j.locationSize,Ge,se,ot*et,(ct+Xe/j.locationSize*it)*et,tt)}else{if(K.isInstancedBufferAttribute){for(let Me=0;Me<j.locationSize;Me++)f(j.location+Me,K.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<j.locationSize;Me++)g(j.location+Me);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let Me=0;Me<j.locationSize;Me++)S(j.location+Me,Xe/j.locationSize,Ge,se,Xe*et,Xe/j.locationSize*Me*et,tt)}}else if(U!==void 0){let se=U[$];if(se!==void 0)switch(se.length){case 2:e.vertexAttrib2fv(j.location,se);break;case 3:e.vertexAttrib3fv(j.location,se);break;case 4:e.vertexAttrib4fv(j.location,se);break;default:e.vertexAttrib1fv(j.location,se)}}}}_()}function b(){A();for(let C in r){let I=r[C];for(let G in I){let L=I[G];for(let B in L){let Y=L[B];for(let U in Y)c(Y[U].object),delete Y[U];delete L[B]}}delete r[C]}}function E(C){if(r[C.id]===void 0)return;let I=r[C.id];for(let G in I){let L=I[G];for(let B in L){let Y=L[B];for(let U in Y)c(Y[U].object),delete Y[U];delete L[B]}}delete r[C.id]}function x(C){for(let I in r){let G=r[I];for(let L in G){let B=G[L];if(B[C.id]===void 0)continue;let Y=B[C.id];for(let U in Y)c(Y[U].object),delete Y[U];delete B[C.id]}}}function M(C){for(let I in r){let G=r[I],L=C.isInstancedMesh===!0?C.id:0,B=G[L];if(B!==void 0){for(let Y in B){let U=B[Y];for(let $ in U)c(U[$].object),delete U[$];delete B[Y]}delete G[L],Object.keys(G).length===0&&delete r[I]}}}function A(){P(),o=!0,s!==a&&(s=a,u(s.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:n,reset:A,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function b0(e,t,i){let r;function a(l){r=l}function s(l,u){e.drawArrays(r,l,u),i.update(u,r,1)}function o(l,u,c){c!==0&&(e.drawArraysInstanced(r,l,u,c),i.update(u,r,c))}function n(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,u,0,c);let h=0;for(let d=0;d<c;d++)h+=u[d];i.update(h,r,1)}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=n}function E0(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(x){return!(x!==Rn&&r.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(x){let M=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==dn&&x!==vn&&!M&&r.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",c=l(u);c!==u&&(Lt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&h===!1;i.reversedDepthBuffer===!0&&h===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&h===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:n,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:E}}function w0(e){let t=this,i=null,r=0,a=!1,s=!1,o=new mn,n=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||r!==0||a;return a=d,r=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){i=c(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=e.get(h);if(!a||m===null||m.length===0||s&&!g)s?c(null):u();else{let _=s?0:r,S=_*4,y=f.clippingState||null;l.value=y,y=c(m,d,S,p);for(let b=0;b!==S;++b)y[b]=i[b];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(h,d,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=p+v*4,_=d.matrixWorldInverse;n.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,y=p;S!==v;++S,y+=4)o.copy(h[S]).applyMatrix4(_,n),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ur=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ur(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ae(5,5,5),a=new hn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:Zi});a.uniforms.tEquirect.value=t;let s=new _t(r,a),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=rn),new Ls(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Su=256,T0=3,A0=20,Xu=256,qu=16,R0=3,C0=new D,P0=new vt,zo=class a1{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new _t(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:o=256,position:n=C0}=s,l=this._renderer;this._setSize(o);let u=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(P0));let g=new Ls(r,a,c);return g.position.copy(n),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,i)),this._applyPMREM(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Su,uc(t))}_fromTexture(t,i){t.mapping===$i||t.mapping===Ns?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=bu(t,!1,!1),r=Math.log2(t)-T0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=bu(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,s=this._cubeCamera;a.material=r,s.renderTarget=t,s.activeMipmapLevel=i;let o=t.width>>i;t.viewport.set(0,0,o,o),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===$i||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I0(),this._integrationMaterial=L0());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/qu);for(let o=0;o<=r;o++){let n=a1.lodToRoughness(o,r);if(o>r-R0)s.roughness.value=n,this._renderCube(t,o,this._integrationMaterial);else{let l=n>0?Math.log2(i)+.5*Math.log2(6/(Xu*Math.pow(n,4)))+.5:0;a.roughness.value=n,a.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=D0());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(s,0,r)}};function bu(e,t,i){return new Ur(e,{minFilter:pi,generateMipmaps:t,type:Fn,colorSpace:er,depthBuffer:i})}function Fr(e,t,i){return new hn({name:e,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:i,side:Ye,blending:Zi,depthTest:!1,depthWrite:!1})}function I0(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L0(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function D0(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Eu(){return Fr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wu(){return Fr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N0(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Za||p===Ja)if(t.has(d)){let m=t.get(d).texture;return n(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Ur(m.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",u),n(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Za||p===Ja,v=p===$i||p===Ns;if(m||v){let g=i.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return r===null&&(r=new zo(e)),g=m?r.fromEquirectangular(d,g):r.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(r===null&&(r=new zo(e)),g=m?r.fromEquirectangular(d):r.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function n(d,p){return p===Za?d.mapping=$i:p===Ja&&(d.mapping=Ns),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=i.get(p);m!==void 0&&(i.delete(p),m.dispose())}function h(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:h}}function U0(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ks("WebGLRenderer: "+r+" extension not supported."),a}}}function F0(e,t,i,r){let a={},s=new WeakMap,o=new FinalizationRegistry(m=>delete a[m]);function n(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",n),delete a[m.id],o.unregister(m);let v=s.get(m);v&&(t.remove(v),s.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,i.memory.geometries--}function u(m,v){return a[v.id]!==void 0||(v.addEventListener("dispose",n),a[v.id]=new WeakRef(v),o.register(v,v.id,v),i.memory.geometries++),v}function c(m){let v=m.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let _=v!==null?v.array.length:g.array.length/3-1,S=g.count>=65535?or:ar,y=new S(Math.ceil(_/3)*6,1),b=y.array;if(v!==null){let x=v.array;f=v.version;for(let M=0,A=0;M<_;M+=3){let P=x[M+0],C=x[M+1],I=x[M+2];b[A++]=P,b[A++]=C,b[A++]=C,b[A++]=I,b[A++]=I,b[A++]=P}}else{f=g.version;for(let x=0,M=0;x<_;x+=3){let A=x+0,P=x+1,C=x+2;b[M++]=A,b[M++]=P,b[M++]=P,b[M++]=C,b[M++]=C,b[M++]=A}}y.version=f;let E=s.get(m);E&&t.remove(E),s.set(m,y)}function d(m){let v=s.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(let m in a){let v=a[m].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function B0(e,t,i){let r;function a(h){r=h}let s,o;function n(h){s=h.type,o=h.bytesPerElement}function l(h,d){e.drawElements(r,d,s,h*o),i.update(d,r,1)}function u(h,d,p){p!==0&&(e.drawElementsInstanced(r,d,s,h*o,p),i.update(d,r,p))}function c(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,s,h,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v];i.update(m,r,1)}this.setMode=a,this.setIndex=n,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function z0(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,o,n){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=n*(s/3);break;case e.LINES:i.lines+=n*(s/2);break;case e.LINE_STRIP:i.lines+=n*(s-1);break;case e.LINE_LOOP:i.lines+=n*s;break;case e.POINTS:i.points+=n*s;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function O0(e,t,i){let r=new WeakMap,a=new oe;function s(o,n,l){let u=o.morphTargetInfluences,c=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,h=c!==void 0?c.length:0,d=r.get(n);if(d===void 0||d.count!==h){let p=function(){M.dispose(),r.delete(n),n.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let m=n.morphAttributes.position!==void 0,v=n.morphAttributes.normal!==void 0,g=n.morphAttributes.color!==void 0,f=n.morphAttributes.position||[],_=n.morphAttributes.normal||[],S=n.morphAttributes.color||[],y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let b=n.attributes.position.count*y,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*E*4*h),M=new ir(x,b,E,h);M.type=vn,M.needsUpdate=!0;let A=y*4;for(let P=0;P<h;P++){let C=f[P],I=_[P],G=S[P],L=b*E*4*P;for(let B=0;B<C.count;B++){let Y=B*A;m===!0&&(a.fromBufferAttribute(C,B),x[L+Y+0]=a.x,x[L+Y+1]=a.y,x[L+Y+2]=a.z,x[L+Y+3]=0),v===!0&&(a.fromBufferAttribute(I,B),x[L+Y+4]=a.x,x[L+Y+5]=a.y,x[L+Y+6]=a.z,x[L+Y+7]=0),g===!0&&(a.fromBufferAttribute(G,B),x[L+Y+8]=a.x,x[L+Y+9]=a.y,x[L+Y+10]=a.z,x[L+Y+11]=G.itemSize===4?a.w:1)}}d={count:h,texture:M,size:new Yt(b,E)},r.set(n,d),n.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let p=0;for(let v=0;v<u.length;v++)p+=u[v];let m=n.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function k0(e,t,i,r,a){let s=new WeakMap;function o(u){let c=a.render.frame,h=u.geometry,d=t.get(u,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(i.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&i.update(u.instanceColor,e.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function n(){s=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:o,dispose:n}}var H0={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[wr]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[$l]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function G0(e,t,i,r,a,s){let o=new gn(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n=null,l=null,u=null,c=new Ee;c.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new re([0,2,0,0,2,0],2));let h=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new _t(c,h),p=new Mr(-1,1,1,-1,0,1),m=null,v=null,g=!1,f,_=null,S=[],y=!1;this.setSize=function(b,E){o.setSize(b,E),n!==null&&n.setSize(b,E),l!==null&&l.setSize(b,E);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let E=o.width,x=o.height;S.length>0&&n===null&&(n=new gn(E,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(E,x,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let M=a===!0&&S.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new ci(E,x),s===!0&&(u.format=mi,u.type=Ki)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<S.length;A++){let P=S[A];P.setSize&&P.setSize(E,x),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(b,E){if(g||b.toneMapping===Vn&&S.length===0)return!1;if(_=E,E!==null){let x=E.width,M=E.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=Vn,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=f,g=!0;let x=o,M=n;for(let A=0;A<S.length;A++){let P=S[A];P.enabled!==!1&&(P.render(b,M,x,E),P.needsSwap!==!1&&(x=M,M=M===n?l:n))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,h.defines={},ne.getTransfer(m)===ce&&(h.defines.SRGB_TRANSFER="");let A=H0[v];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(_),b.render(d,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),n!==null&&n.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Yu=new tn,Zu=new ci(1,1),Ju=new dr(1),$u=new ir,Ku=new Ia,ju=new ur,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Bs(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Tu[a];if(s===void 0&&(s=new Float32Array(a),Tu[a]=s),t!==0){r.toArray(s,0);for(let o=1,n=0;o!==t;++o)n+=i,e[o].toArray(s,n)}return s}function Be(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ze(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ko(e,t){let i=Au[t];i===void 0&&(i=new Int32Array(t),Au[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function V0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function W0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Be(i,t))return;e.uniform2fv(this.addr,t),ze(i,t)}}function X0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Be(i,t))return;e.uniform3fv(this.addr,t),ze(i,t)}}function q0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Be(i,t))return;e.uniform4fv(this.addr,t),ze(i,t)}}function Y0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Be(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ze(i,t)}else{if(Be(i,r))return;Pu.set(r),e.uniformMatrix2fv(this.addr,!1,Pu),ze(i,r)}}function Z0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Be(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ze(i,t)}else{if(Be(i,r))return;Cu.set(r),e.uniformMatrix3fv(this.addr,!1,Cu),ze(i,r)}}function J0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Be(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ze(i,t)}else{if(Be(i,r))return;Ru.set(r),e.uniformMatrix4fv(this.addr,!1,Ru),ze(i,r)}}function $0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function K0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Be(i,t))return;e.uniform2iv(this.addr,t),ze(i,t)}}function j0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Be(i,t))return;e.uniform3iv(this.addr,t),ze(i,t)}}function Q0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Be(i,t))return;e.uniform4iv(this.addr,t),ze(i,t)}}function tg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function eg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Be(i,t))return;e.uniform2uiv(this.addr,t),ze(i,t)}}function ng(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Be(i,t))return;e.uniform3uiv(this.addr,t),ze(i,t)}}function ig(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Be(i,t))return;e.uniform4uiv(this.addr,t),ze(i,t)}}function Ho(e){return e.version===0&&(e.compareFunction=oc,e.needsUpdate=!0),e}function sg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=Ho(Zu):s=Yu,i.setTexture2D(t||s,a)}function rg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Ku,a)}function ag(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ho(Ju):s=ju,i.setTextureCube(t||s,a)}function og(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||$u,a)}function lg(e){switch(e){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return $0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}function cg(e,t){e.uniform1fv(this.addr,t)}function hg(e,t){let i=Bs(t,this.size,2);e.uniform2fv(this.addr,i)}function ug(e,t){let i=Bs(t,this.size,3);e.uniform3fv(this.addr,i)}function dg(e,t){let i=Bs(t,this.size,4);e.uniform4fv(this.addr,i)}function fg(e,t){let i=Bs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function pg(e,t){let i=Bs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function mg(e,t){let i=Bs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function gg(e,t){e.uniform1iv(this.addr,t)}function xg(e,t){e.uniform2iv(this.addr,t)}function _g(e,t){e.uniform3iv(this.addr,t)}function yg(e,t){e.uniform4iv(this.addr,t)}function vg(e,t){e.uniform1uiv(this.addr,t)}function Mg(e,t){e.uniform2uiv(this.addr,t)}function Sg(e,t){e.uniform3uiv(this.addr,t)}function bg(e,t){e.uniform4uiv(this.addr,t)}function Eg(e,t,i){let r=this.cache,a=t.length,s=ko(i,a);Be(r,s)||(e.uniform1iv(this.addr,s),ze(r,s));let o;this.type===e.SAMPLER_2D_SHADOW?o=Ho(Zu):o=Yu;for(let n=0;n!==a;++n)i.setTexture2D(t[n]||o,s[n])}function wg(e,t,i){let r=this.cache,a=t.length,s=ko(i,a);Be(r,s)||(e.uniform1iv(this.addr,s),ze(r,s));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||Ku,s[o])}function Tg(e,t,i){let r=this.cache,a=t.length,s=ko(i,a);Be(r,s)||(e.uniform1iv(this.addr,s),ze(r,s));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Ho(Ju):o=ju;for(let n=0;n!==a;++n)i.setTextureCube(t[n]||o,s[n])}function Ag(e,t,i){let r=this.cache,a=t.length,s=ko(i,a);Be(r,s)||(e.uniform1iv(this.addr,s),ze(r,s));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||$u,s[o])}function Rg(e){switch(e){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return vg;case 36294:return Mg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}var yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lg(t.type)}},vc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rg(t.type)}},Mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Iu(e,t){e.seq.push(t),e.map[t.id]=t}function Cg(e,t,i){let r=e.name,a=r.length;for(xc.lastIndex=0;;){let s=xc.exec(r),o=xc.lastIndex,n=s[1],l=s[2]==="]",u=s[3];if(l&&(n=n|0),u===void 0||u==="["&&o+2===a){Iu(i,u===void 0?new yc(n,e,t):new vc(n,e,t));break}else{let c=i.map[n];c===void 0&&(c=new Mc(n),Iu(i,c)),i=c}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),n=e.getUniformLocation(t,o.name);Cg(o,n,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],n=i[o.id];n.needsUpdate!==!1&&o.setValue(e,n.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Lu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Pg=37297,Ig=0;function Lg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let o=a;o<s;o++){let n=o+1;r.push(`${n===t?">":" "} ${n}: ${i[o]}`)}return r.join(`
`)}var Du=new Ht;function Dg(e){ne._getMatrix(Du,ne.workingColorSpace,e);let t=`mat3( ${Du.elements.map(i=>i.toFixed(4))} )`;switch(ne.getTransfer(e)){case nr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Nu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+Lg(e.getShaderSource(t),o)}else return a}function Ng(e,t){let i=Dg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ug={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[wr]:"ACESFilmic",[Jl]:"AgX",[$l]:"Neutral",[Zl]:"Custom"};function Fg(e,t){let i=Ug[t];return i===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Bo=new D;function Bg(){ne.getLuminanceCoefficients(Bo);let e=Bo.x.toFixed(4),t=Bo.y.toFixed(4),i=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Og(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function kg(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),o=s.name,n=1;s.type===e.FLOAT_MAT2&&(n=2),s.type===e.FLOAT_MAT3&&(n=3),s.type===e.FLOAT_MAT4&&(n=4),i[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:n}}return i}function Nr(e){return e!==""}function Uu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(e){return e.replace(Hg,Gg)}function Gg(e,t){let i=Jt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(i)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(e){return e.replace(Vg,Wg)}function Wg(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function zu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Xg={[Er]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function qg(e){return Xg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yg={[Ns]:"ENVMAP_MODE_REFRACTION"};function Zg(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Yg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function $g(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[e.combine]||"ENVMAP_BLENDING_NONE"}function Kg(e,t,i,r){let a=e.getContext(),s=i.defines,o=i.vertexShader,n=i.fragmentShader,l=qg(i),u=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Zg(i),h=$g(i),d=zg(i),p=Og(s),m=a.createProgram(),v,g,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Nr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`)):(v=[zu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),g=[zu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Vn?"#define TONE_MAPPING":"",i.toneMapping!==Vn?Jt.tonemapping_pars_fragment:"",i.toneMapping!==Vn?Fg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ng("linearToOutputTexel",i.outputColorSpace),Bg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Sc(o),o=Uu(o,i),o=Fu(o,i),n=Sc(n),n=Uu(n,i),n=Fu(n,i),o=Bu(o),n=Bu(n),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",i.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+v+o,S=f+g+n,y=Lu(a,a.VERTEX_SHADER,_),b=Lu(a,a.FRAGMENT_SHADER,S);a.attachShader(m,y),a.attachShader(m,b),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function E(P){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(m)||"",I=a.getShaderInfoLog(y)||"",G=a.getShaderInfoLog(b)||"",L=C.trim(),B=I.trim(),Y=G.trim(),U=!0,$=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,y,b);else{let j=Nu(a,y,"vertex"),K=Nu(a,b,"fragment");Bt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+j+`
`+K)}else L!==""?Lt("WebGLProgram: Program Info Log:",L):(B===""||Y==="")&&($=!1);$&&(P.diagnostics={runnable:U,programLog:L,vertexShader:{log:B,prefix:v},fragmentShader:{log:Y,prefix:g}})}a.deleteShader(y),a.deleteShader(b),x=new Fs(a,m),M=kg(a,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(m,Pg)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var jg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ec(e),t.set(e,i)),i}},Ec=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function Qg(e){return e===Di||e===Ir||e===Lr}function tx(e,t,i,r,a,s){let o=new bs,n=new bc,l=new Set,u=[],c=new Map,h=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,A,P,C,I){let G=P.fog,L=C.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||B,Y),$=d[x.type],j=r.precision;x.precision!==null&&(j=r.getMaxPrecision(x.precision),j!==x.precision&&Lt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,se=K!==void 0?K.length:0,Xe=0;L.morphAttributes.position!==void 0&&(Xe=1),L.morphAttributes.normal!==void 0&&(Xe=2),L.morphAttributes.color!==void 0&&(Xe=3);let Z,ue,Ge,et;if($){let ke=Xn[$];Z=ke.vertexShader,ue=ke.fragmentShader}else{Z=x.vertexShader,ue=x.fragmentShader;let ke=n.getVertexShaderStage(x),bt=n.getFragmentShaderStage(x);n.update(x,ke,bt),Ge=ke.id,et=bt.id}let tt=e.getRenderTarget(),Me=e.state.buffers.depth.getReversed(),ot=C.isInstancedMesh===!0,ct=C.isBatchedMesh===!0,it=!!x.map,zt=!!x.matcap,Xt=!!U,Ut=Xt&&U.isPMREMTexture===!0,Et=!!x.aoMap,Qt=!!x.lightMap,Mi=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,Ft=!!x.displacementMap,vi=!!x.emissiveMap,xi=!!x.metalnessMap,zi=!!x.roughnessMap,F=x.anisotropy>0,Fi=x.clearcoat>0,mt=x.diffuseRoughness>0,Nt=x.dispersion>0,Re=x.retroreflectivity>0,xt=x.iridescence>0,rt=x.sheen>0,st=x.transmission>0,Gt=F&&!!x.anisotropyMap,R=Fi&&!!x.clearcoatMap,w=Fi&&!!x.clearcoatNormalMap,V=Fi&&!!x.clearcoatRoughnessMap,te=mt&&!!x.diffuseRoughnessMap,J=xt&&!!x.iridescenceMap,ye=xt&&!!x.iridescenceThicknessMap,me=rt&&!!x.sheenColorMap,O=rt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,De=!!x.specularColorMap,z=!!x.specularIntensityMap,q=st&&!!x.transmissionMap,ee=st&&!!x.thicknessMap,de=!!x.gradientMap,Se=!!x.alphaMap,ge=x.alphaTest>0,Je=!!x.alphaHash,le=!!x.extensions,nt=Vn;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(nt=e.toneMapping);let at=Ut?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ht={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:ue,defines:x.defines,customVertexShaderID:Ge,customFragmentShaderID:et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:ct,batchingColor:ct&&C._colorsTexture!==null,instancing:ot,instancingColor:ot&&C.instanceColor!==null,instancingMorph:ot&&C.morphTexture!==null,outputColorSpace:tt===null?e.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:it,matcap:zt,envMap:Xt,envMapMode:Xt&&U.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?at.length-1:null,envMapSize:Ut?at[0].width:null,aoMap:Et,lightMap:Qt,bumpMap:Mi,normalMap:At,displacementMap:Ft,emissiveMap:vi,normalMapObjectSpace:At&&x.normalMapType===su,normalMapTangentSpace:At&&x.normalMapType===Uo,packedNormalMap:At&&x.normalMapType===Uo&&Qg(x.normalMap.format),metalnessMap:xi,roughnessMap:zi,anisotropy:F,anisotropyMap:Gt,clearcoat:Fi,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:mt,diffuseRoughnessMap:te,dispersion:Nt,retroreflection:Re,iridescence:xt,iridescenceMap:J,iridescenceThicknessMap:ye,sheen:rt,sheenColorMap:me,sheenRoughnessMap:O,specularMap:Q,specularColorMap:De,specularIntensityMap:z,transmission:st,transmissionMap:q,thicknessMap:ee,gradientMap:de,opaque:x.transparent===!1&&x.blending===fi&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:ge,alphaHash:Je,combine:x.combine,mapUv:it&&p(x.map.channel),aoMapUv:Et&&p(x.aoMap.channel),lightMapUv:Qt&&p(x.lightMap.channel),bumpMapUv:Mi&&p(x.bumpMap.channel),normalMapUv:At&&p(x.normalMap.channel),displacementMapUv:Ft&&p(x.displacementMap.channel),emissiveMapUv:vi&&p(x.emissiveMap.channel),metalnessMapUv:xi&&p(x.metalnessMap.channel),roughnessMapUv:zi&&p(x.roughnessMap.channel),anisotropyMapUv:Gt&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:O&&p(x.sheenRoughnessMap.channel),specularMapUv:Q&&p(x.specularMap.channel),specularColorMapUv:De&&p(x.specularColorMap.channel),specularIntensityMapUv:z&&p(x.specularIntensityMap.channel),transmissionMapUv:q&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:Se&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(At||F),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(it||Se),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(ke=>ke.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:it&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===ce,decodeVideoTextureEmissive:vi&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(M,x),f(M,x),M.push(e.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function f(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let M=d[x.type],A;if(M){let P=Xn[M];A=yu.clone(P.uniforms)}else A=x.uniforms;return A}function S(x,M){let A=c.get(M);return A!==void 0?++A.usedTimes:(A=new Kg(e,M,x,a),u.push(A),c.set(M,A)),A}function y(x){if(--x.usedTimes===0){let M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function b(x){n.remove(x)}function E(){n.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:u,dispose:E}}function ex(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let n=e.get(o);return n===void 0&&(n={},e.set(o,n)),n}function r(o){e.delete(o)}function a(o,n,l){e.get(o)[n]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function nx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Ou(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ku(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function n(d,p,m,v,g,f){let _=e[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:f},e[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=f),t++,_}function l(d,p,m,v,g,f,_){_.reversedDepth===!0&&(g=-g);let S=n(d,p,m,v,g,f);m.transmission>0?r.push(S):m.transparent===!0?a.push(S):i.push(S)}function u(d,p,m,v,g,f){let _=n(d,p,m,v,g,f);m.transmission>0?r.unshift(_):m.transparent===!0?a.unshift(_):i.unshift(_)}function c(d,p){i.length>1&&i.sort(d||nx),r.length>1&&r.sort(p||Ou),a.length>1&&a.sort(p||Ou)}function h(){for(let d=t,p=e.length;d<p;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:u,finish:h,sort:c}}function ix(){let e=new WeakMap;function t(r,a){let s=e.get(r),o;return s===void 0?(o=new ku,e.set(r,[o])):a>=s.length?(o=new ku,s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function sx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new D,color:new vt};break;case"SpotLight":i={position:new D,direction:new D,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new D,color:new vt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new D,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":i={color:new vt,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=i,i}}}function rx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var ax=0;function ox(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function lx(e){let t=new sx,i=rx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new D);let a=new D,s=new Ot,o=new Ot;function n(u){let c=0,h=0,d=0;for(let I=0;I<9;I++)r.probe[I].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,_=0,S=0,y=0,b=0,E=0,x=0,M=0,A=0,P=0;u.sort(ox);for(let I=0,G=u.length;I<G;I++){let L=u[I],B=L.color,Y=L.intensity,U=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Di?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=B.r*Y,h+=B.g*Y,d+=B.b*Y;else if(L.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(L.sh.coefficients[j],Y);P++}else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,se=i.get(L);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[m]=se,r.sunShadowMap[m]=$;let Xe=K.getViewportCount();for(let Z=0;Z<Xe;Z++)r.sunShadowMatrix[v+Z]=K.getMatrix(Z),r.sunShadowCascade[v+Z]=K._cascadeData[Z];v+=Xe,m++}r.sun[p]=j,p++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,se=i.get(L);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize=K.mapSize,r.directionalShadow[g]=se,r.directionalShadowMap[g]=$,r.directionalShadowMatrix[g]=L.shadow.matrix,b++}r.directional[g]=j,g++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(B).multiplyScalar(Y),j.distance=U,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,r.spot[_]=j;let K=L.shadow;if(L.map&&(r.spotLightMap[M]=L.map,M++,K.updateMatrices(L),L.castShadow&&A++),r.spotLightMatrix[_]=K.matrix,L.castShadow){let se=i.get(L);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize=K.mapSize,r.spotShadow[_]=se,r.spotShadowMap[_]=$,x++}_++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(B).multiplyScalar(Y),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=j,S++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let K=L.shadow,se=i.get(L);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize=K.mapSize,se.shadowCameraNear=K.camera.near,se.shadowCameraFar=K.camera.far,r.pointShadow[f]=se,r.pointShadowMap[f]=$,r.pointShadowMatrix[f]=L.shadow.matrix,E++}r.point[f]=j,f++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(Y),j.groundColor.copy(L.groundColor).multiplyScalar(Y),r.hemi[y]=j,y++}}S>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pt.LTC_FLOAT_1,r.rectAreaLTC2=pt.LTC_FLOAT_2):(r.rectAreaLTC1=pt.LTC_HALF_1,r.rectAreaLTC2=pt.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=h,r.ambient[2]=d;let C=r.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==f||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==b||C.numPointShadows!==E||C.numSpotShadows!==x||C.numSpotMaps!==M||C.numLightProbes!==P)&&(r.sun.length=p,r.directional.length=g,r.spot.length=_,r.rectArea.length=S,r.point.length=f,r.hemi.length=y,r.sunShadow.length=m,r.sunShadowMap.length=m,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=E,r.pointShadowMap.length=E,r.pointShadowMatrix.length=E,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+M-A,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=P,C.sunLength=p,C.directionalLength=g,C.pointLength=f,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=b,C.numPointShadows=E,C.numSpotShadows=x,C.numSpotMaps=M,C.numLightProbes=P,r.version=ax++)}function l(u,c){let h=0,d=0,p=0,m=0,v=0,g=0,f=c.matrixWorldInverse;for(let _=0,S=u.length;_<S;_++){let y=u[_];if(y.isSunLight){let b=r.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),h++}else if(y.isDirectionalLight){let b=r.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(f),d++}else if(y.isSpotLight){let b=r.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let b=r.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=r.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let b=r.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),g++}}}return{setup:n,setupView:l,state:r}}function Hu(e){let t=new lx(e),i=[],r=[],a=[];function s(h){c.camera=h,i.length=0,r.length=0,a.length=0}function o(h){h.isLightProbeGrid?a.push(h):i.push(h)}function n(h){r.push(h)}function l(){t.setup(i),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:n}}function cx(e){let t=new WeakMap;function i(a,s=0){let o=t.get(a),n;return o===void 0?(n=new Hu(e),t.set(a,[n])):s>=o.length?(n=new Hu(e),o.push(n)):n=o[s],n}function r(){t=new WeakMap}return{get:i,dispose:r}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],fx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Gu=new Ot,Dr=new D,_c=new D;function px(e,t,i){let r=new Ri,a=new Yt,s=new Yt,o=new oe,n=new Cs,l=new Ua,u={},c=i.maxTextureSize,h={[Li]:Ye,[Ye]:Li,[we]:we},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let f=this.type;this.render=function(E,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ya&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let A=e.getRenderTarget(),P=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),I=e.state;I.setBlending(Zi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let G=f!==this.type;G&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){let Y=E[L],U=Y.shadow;if(U===void 0){Lt("WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let $=U.getFrameExtents();a.multiply($),s.copy(U.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/$.x),a.x=s.x*$.x,U.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/$.y),a.y=s.y*$.y,U.mapSize.y=s.y));let j=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=j,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ds){if(Y.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new gn(a.x,a.y,{format:Di,type:Fn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),U.map.texture.name=Y.name+".shadowMap",U.map.depthTexture=new ci(a.x,a.y,vn),U.map.depthTexture.name=Y.name+".shadowMapDepth",U.map.depthTexture.format=ai,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We}else Y.isPointLight?(U.map=new Ur(a.x),U.map.depthTexture=new dr(a.x,Un)):(U.map=new gn(a.x,a.y),U.map.depthTexture=new ci(a.x,a.y,Un)),U.map.depthTexture.name=Y.name+".shadowMap",U.map.depthTexture.format=ai,this.type===Er?(U.map.depthTexture.compareFunction=j?ac:rc,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=We,U.map.depthTexture.magFilter=We);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Y.isPointLight!==!0&&U.updateMatrices(Y,M);let se=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let Xe=0;Xe<K;Xe++){let Z=U.getCamera(Xe);if(Y.isPointLight){let ue=U.camera,Ge=U.matrix,et=Y.distance||ue.far;et!==ue.far&&(ue.far=et,ue.updateProjectionMatrix()),Dr.setFromMatrixPosition(Y.matrixWorld),ue.position.copy(Dr),_c.copy(ue.position),_c.add(dx[Xe]),ue.up.copy(fx[Xe]),ue.lookAt(_c),ue.updateMatrixWorld(),Ge.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Gu.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Gu,ue.coordinateSystem,ue.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,Xe),e.clear();else{Xe===0&&(e.setRenderTarget(U.map),e.clear());let ue=U.getViewport(Xe);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),I.viewport(o)}r=U.getFrustum(Xe),y(x,M,Z,Y,se,this.type)}U.isPointLightShadow!==!0&&this.type===Ds&&_(U,M),U.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(A,P,C)};function _(E,x){let M=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new gn(a.x,a.y,{format:Di,type:Fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(x,null,M,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(x,null,M,p,v,null)}function S(E,x,M,A){let P=null,C=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)P=C;else if(P=M.isPointLight===!0?l:n,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=P.uuid,G=x.uuid,L=u[I];L===void 0&&(L={},u[I]=L);let B=L[G];B===void 0&&(B=P.clone(),L[G]=B,x.addEventListener("dispose",b)),P=B}if(P.visible=x.visible,P.wireframe=x.wireframe,A===Ds?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=e.properties.get(P);I.light=M}return P}function y(E,x,M,A,P,C){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Ds)&&(!E.frustumCulled||E.intersectsFrustum(r))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let G=t.update(E),L=E.material;if(Array.isArray(L)){let B=G.groups;for(let Y=0,U=B.length;Y<U;Y++){let $=B[Y],j=L[$.materialIndex];if(j&&j.visible){let K=S(E,j,A,C);E.onBeforeShadow(e,E,x,M,G,K,$),e.renderBufferDirect(M,null,G,K,E,$),E.onAfterShadow(e,E,x,M,G,K,$)}}}else if(L.visible){let B=S(E,L,A,C);E.onBeforeShadow(e,E,x,M,G,B,null),e.renderBufferDirect(M,null,G,B,E,null),E.onAfterShadow(e,E,x,M,G,B,null)}}let I=E.children;for(let G=0,L=I.length;G<L;G++)y(I[G],x,M,A,P,C)}function b(E){E.target.removeEventListener("dispose",b);for(let x in u){let M=u[x],A=E.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function mx(e,t){function i(){let z=!1,q=new oe,ee=null,de=new oe(0,0,0,0);return{setMask:function(Se){ee!==Se&&!z&&(e.colorMask(Se,Se,Se,Se),ee=Se)},setLocked:function(Se){z=Se},setClear:function(Se,ge,Je,le,nt){nt===!0&&(Se*=le,ge*=le,Je*=le),q.set(Se,ge,Je,le),de.equals(q)===!1&&(e.clearColor(Se,ge,Je,le),de.copy(q))},reset:function(){z=!1,ee=null,de.set(-1,0,0,0)}}}function r(){let z=!1,q=!1,ee=null,de=null,Se=null;return{setReversed:function(ge){if(q!==ge){let Je=t.get("EXT_clip_control");ge?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),q=ge;let le=Se;Se=null,this.setClear(le)}},getReversed:function(){return q},setTest:function(ge){ge?Me(e.DEPTH_TEST):ot(e.DEPTH_TEST)},setMask:function(ge){ee!==ge&&!z&&(e.depthMask(ge),ee=ge)},setFunc:function(ge){if(q&&(ge=mu[ge]),de!==ge){switch(ge){case va:e.depthFunc(e.NEVER);break;case Ma:e.depthFunc(e.ALWAYS);break;case Sa:e.depthFunc(e.LESS);break;case gs:e.depthFunc(e.LEQUAL);break;case ba:e.depthFunc(e.EQUAL);break;case Ea:e.depthFunc(e.GEQUAL);break;case wa:e.depthFunc(e.GREATER);break;case Ta:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=ge}},setLocked:function(ge){z=ge},setClear:function(ge){Se!==ge&&(Se=ge,q&&(ge=1-ge),e.clearDepth(ge))},reset:function(){z=!1,ee=null,de=null,Se=null,q=!1}}}function a(){let z=!1,q=null,ee=null,de=null,Se=null,ge=null,Je=null,le=null,nt=null;return{setTest:function(at){z||(at?Me(e.STENCIL_TEST):ot(e.STENCIL_TEST))},setMask:function(at){q!==at&&!z&&(e.stencilMask(at),q=at)},setFunc:function(at,ht,ke){(ee!==at||de!==ht||Se!==ke)&&(e.stencilFunc(at,ht,ke),ee=at,de=ht,Se=ke)},setOp:function(at,ht,ke){(ge!==at||Je!==ht||le!==ke)&&(e.stencilOp(at,ht,ke),ge=at,Je=ht,le=ke)},setLocked:function(at){z=at},setClear:function(at){nt!==at&&(e.clearStencil(at),nt=at)},reset:function(){z=!1,q=null,ee=null,de=null,Se=null,ge=null,Je=null,le=null,nt=null}}}let s=new i,o=new r,n=new a,l={},u=new WeakMap,c={},h={},d={},p=new WeakMap,m=[],v=null,g=!1,f=null,_=null,S=null,y=null,b=null,E=null,x=null,M=new vt(0,0,0),A=0,P=!1,C=null,I=null,G=null,L=null,B=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),U=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),U=$>=2);let K=null,se={},Xe=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ue=new oe().fromArray(Xe),Ge=new oe().fromArray(Z);function et(z,q,ee,de){let Se=new Uint8Array(4),ge=e.createTexture();e.bindTexture(z,ge),e.texParameteri(z,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(z,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Je=0;Je<ee;Je++)z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?e.texImage3D(q,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(q+Je,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return ge}let tt={};tt[e.TEXTURE_2D]=et(e.TEXTURE_2D,e.TEXTURE_2D,1),tt[e.TEXTURE_CUBE_MAP]=et(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[e.TEXTURE_2D_ARRAY]=et(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),tt[e.TEXTURE_3D]=et(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),n.setClear(0),Me(e.DEPTH_TEST),o.setFunc(gs),Mi(!1),At(Ol),Me(e.CULL_FACE),Et(Zi);function Me(z){c[z]!==!0&&(e.enable(z),c[z]=!0)}function ot(z){c[z]!==!1&&(e.disable(z),c[z]=!1)}function ct(z,q){return d[z]!==q?(e.bindFramebuffer(z,q),d[z]=q,z===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=q),z===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=q),!0):!1}function it(z,q){let ee=m,de=!1;if(z){ee=p.get(q),ee===void 0&&(ee=[],p.set(q,ee));let Se=z.textures;if(ee.length!==Se.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,Je=Se.length;ge<Je;ge++)ee[ge]=e.COLOR_ATTACHMENT0+ge;ee.length=Se.length,de=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,de=!0);de&&e.drawBuffers(ee)}function zt(z){return v!==z?(e.useProgram(z),v=z,!0):!1}let Xt={[Ji]:e.FUNC_ADD,[Fh]:e.FUNC_SUBTRACT,[Bh]:e.FUNC_REVERSE_SUBTRACT};Xt[zh]=e.MIN,Xt[Oh]=e.MAX;let Ut={[kh]:e.ZERO,[Hh]:e.ONE,[Gh]:e.SRC_COLOR,[Gl]:e.SRC_ALPHA,[Zh]:e.SRC_ALPHA_SATURATE,[qh]:e.DST_COLOR,[Wh]:e.DST_ALPHA,[Vh]:e.ONE_MINUS_SRC_COLOR,[Vl]:e.ONE_MINUS_SRC_ALPHA,[Yh]:e.ONE_MINUS_DST_COLOR,[Xh]:e.ONE_MINUS_DST_ALPHA,[Jh]:e.CONSTANT_COLOR,[$h]:e.ONE_MINUS_CONSTANT_COLOR,[Kh]:e.CONSTANT_ALPHA,[jh]:e.ONE_MINUS_CONSTANT_ALPHA};function Et(z,q,ee,de,Se,ge,Je,le,nt,at){if(z===Zi){g===!0&&(ot(e.BLEND),g=!1);return}if(g===!1&&(Me(e.BLEND),g=!0),z!==Uh){if(z!==f||at!==P){if((_!==Ji||b!==Ji)&&(e.blendEquation(e.FUNC_ADD),_=Ji,b=Ji),at)switch(z){case fi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case un:e.blendFunc(e.ONE,e.ONE);break;case kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Hl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Bt("WebGLState: Invalid blending: ",z);break}else switch(z){case fi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case un:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case kl:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",z);break}S=null,y=null,E=null,x=null,M.set(0,0,0),A=0,f=z,P=at}return}Se=Se||q,ge=ge||ee,Je=Je||de,(q!==_||Se!==b)&&(e.blendEquationSeparate(Xt[q],Xt[Se]),_=q,b=Se),(ee!==S||de!==y||ge!==E||Je!==x)&&(e.blendFuncSeparate(Ut[ee],Ut[de],Ut[ge],Ut[Je]),S=ee,y=de,E=ge,x=Je),(le.equals(M)===!1||nt!==A)&&(e.blendColor(le.r,le.g,le.b,nt),M.copy(le),A=nt),f=z,P=!1}function Qt(z,q){z.side===we?ot(e.CULL_FACE):Me(e.CULL_FACE);let ee=z.side===Ye;q&&(ee=!ee),Mi(ee),z.blending===fi&&z.transparent===!1?Et(Zi):Et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let de=z.stencilWrite;n.setTest(de),de&&(n.setMask(z.stencilWriteMask),n.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),n.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),vi(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Me(e.SAMPLE_ALPHA_TO_COVERAGE):ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function Mi(z){C!==z&&(z?e.frontFace(e.CW):e.frontFace(e.CCW),C=z)}function At(z){z!==Dh?(Me(e.CULL_FACE),z!==I&&(z===Ol?e.cullFace(e.BACK):z===Nh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ot(e.CULL_FACE),I=z}function Ft(z){z!==G&&(U&&e.lineWidth(z),G=z)}function vi(z,q,ee){z?(Me(e.POLYGON_OFFSET_FILL),(L!==q||B!==ee)&&(L=q,B=ee,o.getReversed()&&(q=-q,ee=-ee),e.polygonOffset(q,ee))):ot(e.POLYGON_OFFSET_FILL)}function xi(z){z?Me(e.SCISSOR_TEST):ot(e.SCISSOR_TEST)}function zi(z){z===void 0&&(z=e.TEXTURE0+Y-1),K!==z&&(e.activeTexture(z),K=z)}function F(z,q,ee){ee===void 0&&(K===null?ee=e.TEXTURE0+Y-1:ee=K);let de=se[ee];de===void 0&&(de={type:void 0,texture:void 0},se[ee]=de),(de.type!==z||de.texture!==q)&&(K!==ee&&(e.activeTexture(ee),K=ee),e.bindTexture(z,q||tt[z]),de.type=z,de.texture=q)}function Fi(){let z=se[K];z!==void 0&&z.type!==void 0&&(e.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function mt(){try{e.compressedTexImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Nt(){try{e.compressedTexImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Re(){try{e.texSubImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function xt(){try{e.texSubImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function st(){try{e.compressedTexSubImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function Gt(){try{e.texStorage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function R(){try{e.texStorage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function w(){try{e.texImage2D(...arguments)}catch(z){Bt("WebGLState:",z)}}function V(){try{e.texImage3D(...arguments)}catch(z){Bt("WebGLState:",z)}}function te(z){return h[z]!==void 0?h[z]:e.getParameter(z)}function J(z,q){h[z]!==q&&(e.pixelStorei(z,q),h[z]=q)}function ye(z){ue.equals(z)===!1&&(e.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function me(z){Ge.equals(z)===!1&&(e.viewport(z.x,z.y,z.z,z.w),Ge.copy(z))}function O(z,q){let ee=u.get(q);ee===void 0&&(ee=new WeakMap,u.set(q,ee));let de=ee.get(z);de===void 0&&(de=e.getUniformBlockIndex(q,z.name),e.uniformBlockBinding(q,de,de),ee.set(z,de))}function Q(z,q,ee){let de=u.get(q).get(z);l[de]!==ee&&(e.bindBufferBase(e.UNIFORM_BUFFER,de,ee),l[de]=ee)}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},h={},K=null,se={},d={},l={},p=new WeakMap,m=[],v=null,g=!1,f=null,_=null,S=null,y=null,b=null,E=null,x=null,M=new vt(0,0,0),A=0,P=!1,C=null,I=null,G=null,L=null,B=null,ue.set(0,0,e.canvas.width,e.canvas.height),Ge.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),n.reset()}return{buffers:{color:s,depth:o,stencil:n},enable:Me,disable:ot,bindFramebuffer:ct,drawBuffers:it,useProgram:zt,setBlending:Et,setMaterial:Qt,setFlipSided:Mi,setCullFace:At,setLineWidth:Ft,setPolygonOffset:vi,setScissorTest:xi,activeTexture:zi,bindTexture:F,unbindTexture:Fi,compressedTexImage2D:mt,compressedTexImage3D:Nt,texImage2D:w,texImage3D:V,pixelStorei:J,getParameter:te,updateUBOMapping:O,uniformBlockBinding:Q,texStorage2D:Gt,texStorage3D:R,texSubImage2D:Re,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:st,scissor:ye,viewport:me,reset:De}}function gx(e,t,i,r,a,s,o){let n=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Yt,c=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,w){return g?new OffscreenCanvas(R,w):ys("canvas")}function _(R,w,V){let te=1,J=Gt(R);if((J.width>V||J.height>V)&&(te=V/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ye=Math.floor(te*J.width),me=Math.floor(te*J.height);d===void 0&&(d=f(ye,me));let O=w?f(ye,me):d;return O.width=ye,O.height=me,O.getContext("2d").drawImage(R,0,0,ye,me),Lt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ye+"x"+me+")."),O}else return"data"in R&&Lt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function S(R){return R.generateMipmaps}function y(R){e.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(R,w,V,te,J,ye=!1){if(R!==null){if(e[R]!==void 0)return e[R];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;te&&(me=t.get("EXT_texture_norm16"),me||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=w;if(w===e.RED&&(V===e.FLOAT&&(O=e.R32F),V===e.HALF_FLOAT&&(O=e.R16F),V===e.UNSIGNED_BYTE&&(O=e.R8),V===e.UNSIGNED_SHORT&&me&&(O=me.R16_EXT),V===e.SHORT&&me&&(O=me.R16_SNORM_EXT)),w===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.R8UI),V===e.UNSIGNED_SHORT&&(O=e.R16UI),V===e.UNSIGNED_INT&&(O=e.R32UI),V===e.BYTE&&(O=e.R8I),V===e.SHORT&&(O=e.R16I),V===e.INT&&(O=e.R32I)),w===e.RG&&(V===e.FLOAT&&(O=e.RG32F),V===e.HALF_FLOAT&&(O=e.RG16F),V===e.UNSIGNED_BYTE&&(O=e.RG8),V===e.UNSIGNED_SHORT&&me&&(O=me.RG16_EXT),V===e.SHORT&&me&&(O=me.RG16_SNORM_EXT)),w===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RG8UI),V===e.UNSIGNED_SHORT&&(O=e.RG16UI),V===e.UNSIGNED_INT&&(O=e.RG32UI),V===e.BYTE&&(O=e.RG8I),V===e.SHORT&&(O=e.RG16I),V===e.INT&&(O=e.RG32I)),w===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RGB8UI),V===e.UNSIGNED_SHORT&&(O=e.RGB16UI),V===e.UNSIGNED_INT&&(O=e.RGB32UI),V===e.BYTE&&(O=e.RGB8I),V===e.SHORT&&(O=e.RGB16I),V===e.INT&&(O=e.RGB32I)),w===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),V===e.UNSIGNED_INT&&(O=e.RGBA32UI),V===e.BYTE&&(O=e.RGBA8I),V===e.SHORT&&(O=e.RGBA16I),V===e.INT&&(O=e.RGBA32I)),w===e.RGB&&(V===e.UNSIGNED_SHORT&&me&&(O=me.RGB16_EXT),V===e.SHORT&&me&&(O=me.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),w===e.RGBA){let Q=ye?nr:ne.getTransfer(J);V===e.FLOAT&&(O=e.RGBA32F),V===e.HALF_FLOAT&&(O=e.RGBA16F),V===e.UNSIGNED_BYTE&&(O=Q===ce?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&me&&(O=me.RGBA16_EXT),V===e.SHORT&&me&&(O=me.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function x(R,w){let V;return R?w===null||w===Un||w===Ki?V=e.DEPTH24_STENCIL8:w===vn?V=e.DEPTH32F_STENCIL8:w===Us&&(V=e.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===Ki?V=e.DEPTH_COMPONENT24:w===vn?V=e.DEPTH_COMPONENT32F:w===Us&&(V=e.DEPTH_COMPONENT16),V}function M(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){let w=new WeakRef(R);r.get(R).__ref=w,m.add(w),v.register(R,w,w)}function P(R){let w=r.get(R).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function C(R){G(R.target)}function I(R){L(R.target)}function G(R){R.removeEventListener("dispose",C),P(R),Y(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&h.delete(R)}function L(R){R.removeEventListener("dispose",I),P(R),$(R)}function B(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):G(w))}m.clear(),h.clear()}function Y(R){let w=r.get(R);if(w.__webglInit===void 0)return;let V=R.source,te=p.get(V);if(te){let J=te[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&U(R),Object.keys(te).length===0&&p.delete(V)}r.remove(R)}function U(R){let w=r.get(R);e.deleteTexture(w.__webglTexture);let V=R.source,te=p.get(V);delete te[w.__cacheKey],o.memory.textures--}function $(R){let w=r.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&G(V),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ye=0;ye<w.__webglFramebuffer[J].length;ye++)e.deleteFramebuffer(w.__webglFramebuffer[J][ye]);else e.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)e.deleteFramebuffer(w.__webglFramebuffer[J]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let te=R.textures;for(let J=0,ye=te.length;J<ye;J++){let me=r.get(te[J]);me.__webglTexture&&(e.deleteTexture(me.__webglTexture),o.memory.textures--),r.remove(te[J])}r.remove(R)}let j=0;function K(){j=0}function se(){return j}function Xe(R){j=R}function Z(){let R=j;return R>=a.maxTextures&&Lt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,R}function ue(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Ge(R,w){let V=r.get(R);if(R.isVideoTexture&&rt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let te=R.image;if(te===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+w)}function et(R,w){let V=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Qt(V,R,w);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+w)}function tt(R,w){let V=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Qt(V,R,w);return}i.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+w)}function Me(R,w){let V=r.get(R);if(R.version>0&&V.__version!==R.version){Mi(V,R,w);return}i.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+w)}let ot={[xs]:e.REPEAT,[Hn]:e.CLAMP_TO_EDGE,[Aa]:e.MIRRORED_REPEAT},ct={[We]:e.NEAREST,[nu]:e.NEAREST_MIPMAP_NEAREST,[Tr]:e.NEAREST_MIPMAP_LINEAR,[rn]:e.LINEAR,[$a]:e.LINEAR_MIPMAP_NEAREST,[pi]:e.LINEAR_MIPMAP_LINEAR},it={[au]:e.NEVER,[oc]:e.ALWAYS,[ou]:e.LESS,[rc]:e.LEQUAL,[lu]:e.EQUAL,[ac]:e.GEQUAL,[cu]:e.GREATER,[hu]:e.NOTEQUAL};function zt(R,w){if(w.type===vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===$a||w.magFilter===Tr||w.magFilter===pi||w.minFilter===rn||w.minFilter===$a||w.minFilter===Tr||w.minFilter===pi)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,ot[w.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,ot[w.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,ot[w.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ct[w.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===We||w.minFilter!==Tr&&w.minFilter!==pi||w.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Xt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C),A(w));let te=w.source,J=p.get(te);J===void 0&&(J={},p.set(te,J));let ye=ue(w);if(ye!==R.__cacheKey){J[ye]===void 0&&(J[ye]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,V=!0),J[ye].usedTimes++;let me=J[R.__cacheKey];me!==void 0&&(J[R.__cacheKey].usedTimes--,me.usedTimes===0&&U(w)),R.__cacheKey=ye,R.__webglTexture=J[ye].texture}return V}function Ut(R,w,V){return Math.floor(Math.floor(R/V)/w)}function Et(R,w,V,te){let J=R.updateRanges;if(J.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,V,te,w.data);else{J.sort((De,z)=>De.start-z.start);let ye=0;for(let De=1;De<J.length;De++){let z=J[ye],q=J[De],ee=z.start+z.count,de=Ut(q.start,w.width,4),Se=Ut(z.start,w.width,4);q.start<=ee+1&&de===Se&&Ut(q.start+q.count-1,w.width,4)===de?z.count=Math.max(z.count,q.start+q.count-z.start):(++ye,J[ye]=q)}J.length=ye+1;let me=i.getParameter(e.UNPACK_ROW_LENGTH),O=i.getParameter(e.UNPACK_SKIP_PIXELS),Q=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let De=0,z=J.length;De<z;De++){let q=J[De],ee=Math.floor(q.start/4),de=Math.ceil(q.count/4),Se=ee%w.width,ge=Math.floor(ee/w.width),Je=de;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(e.UNPACK_SKIP_ROWS,ge),i.texSubImage2D(e.TEXTURE_2D,0,Se,ge,Je,1,V,te,w.data)}R.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,me),i.pixelStorei(e.UNPACK_SKIP_PIXELS,O),i.pixelStorei(e.UNPACK_SKIP_ROWS,Q)}}function Qt(R,w,V){let te=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=e.TEXTURE_3D);let J=Xt(R,w),ye=w.source;i.bindTexture(te,R.__webglTexture,e.TEXTURE0+V);let me=r.get(ye);if(ye.version!==me.__version||J===!0){if(i.activeTexture(e.TEXTURE0+V),!(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)){let le=ne.getPrimaries(ne.workingColorSpace),nt=w.colorSpace===gi?null:ne.getPrimaries(w.colorSpace),at=w.colorSpace===gi||le===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}i.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment);let O=_(w.image,!1,a.maxTextureSize);O=st(w,O);let Q=s.convert(w.format,w.colorSpace),De=s.convert(w.type),z=E(w.internalFormat,Q,De,w.normalized,w.colorSpace,w.isVideoTexture);zt(te,w);let q,ee=w.mipmaps,de=w.isVideoTexture!==!0,Se=me.__version===void 0||J===!0,ge=ye.dataReady,Je=M(w,O);if(w.isDepthTexture)z=x(w.format===mi,w.type),Se&&(de?i.texStorage2D(e.TEXTURE_2D,1,z,O.width,O.height):i.texImage2D(e.TEXTURE_2D,0,z,O.width,O.height,0,Q,De,null));else if(w.isDataTexture)if(ee.length>0){de&&Se&&i.texStorage2D(e.TEXTURE_2D,Je,z,ee[0].width,ee[0].height);for(let le=0,nt=ee.length;le<nt;le++)q=ee[le],de?ge&&i.texSubImage2D(e.TEXTURE_2D,le,0,0,q.width,q.height,Q,De,q.data):i.texImage2D(e.TEXTURE_2D,le,z,q.width,q.height,0,Q,De,q.data);w.generateMipmaps=!1}else de?(Se&&i.texStorage2D(e.TEXTURE_2D,Je,z,O.width,O.height),ge&&Et(w,O,Q,De)):i.texImage2D(e.TEXTURE_2D,0,z,O.width,O.height,0,Q,De,O.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){de&&Se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Je,z,ee[0].width,ee[0].height,O.depth);for(let le=0,nt=ee.length;le<nt;le++)if(q=ee[le],w.format!==Rn)if(Q!==null)if(de){if(ge)if(w.layerUpdates.size>0){let at=gc(q.width,q.height,w.format,w.type);for(let ht of w.layerUpdates){let ke=q.data.subarray(ht*at/q.data.BYTES_PER_ELEMENT,(ht+1)*at/q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,ht,q.width,q.height,1,Q,ke)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,q.width,q.height,O.depth,Q,q.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,z,q.width,q.height,O.depth,0,q.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ge&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,q.width,q.height,O.depth,Q,De,q.data):i.texImage3D(e.TEXTURE_2D_ARRAY,le,z,q.width,q.height,O.depth,0,Q,De,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{de&&Se&&i.texStorage2D(e.TEXTURE_2D,Je,z,ee[0].width,ee[0].height);for(let le=0,nt=ee.length;le<nt;le++)q=ee[le],w.format!==Rn?Q!==null?de?ge&&i.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,q.width,q.height,Q,q.data):i.compressedTexImage2D(e.TEXTURE_2D,le,z,q.width,q.height,0,q.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ge&&i.texSubImage2D(e.TEXTURE_2D,le,0,0,q.width,q.height,Q,De,q.data):i.texImage2D(e.TEXTURE_2D,le,z,q.width,q.height,0,Q,De,q.data)}else if(w.isDataArrayTexture)if(de){if(Se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Je,z,O.width,O.height,O.depth),ge)if(w.layerUpdates.size>0){let le=gc(O.width,O.height,w.format,w.type);for(let nt of w.layerUpdates){let at=O.data.subarray(nt*le/O.data.BYTES_PER_ELEMENT,(nt+1)*le/O.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,O.width,O.height,1,Q,De,at)}w.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,Q,De,O.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,z,O.width,O.height,O.depth,0,Q,De,O.data);else if(w.isData3DTexture)de?(Se&&i.texStorage3D(e.TEXTURE_3D,Je,z,O.width,O.height,O.depth),ge&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,Q,De,O.data)):i.texImage3D(e.TEXTURE_3D,0,z,O.width,O.height,O.depth,0,Q,De,O.data);else if(w.isFramebufferTexture){if(Se)if(de)i.texStorage2D(e.TEXTURE_2D,Je,z,O.width,O.height);else{let le=O.width,nt=O.height;for(let at=0;at<Je;at++)i.texImage2D(e.TEXTURE_2D,at,z,le,nt,0,Q,De,null),le>>=1,nt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in e){let le=e.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),O.parentNode!==le){le.appendChild(O),h.add(w),le.onpaint=nt=>{let at=nt.changedElements;for(let ht of h)at.includes(ht.image)&&(ht.needsUpdate=!0)},le.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,O);else{let nt=e.RGBA,at=e.RGBA,ht=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,nt,at,ht,O)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ee.length>0){if(de&&Se){let le=Gt(ee[0]);i.texStorage2D(e.TEXTURE_2D,Je,z,le.width,le.height)}for(let le=0,nt=ee.length;le<nt;le++)q=ee[le],de?ge&&i.texSubImage2D(e.TEXTURE_2D,le,0,0,Q,De,q):i.texImage2D(e.TEXTURE_2D,le,z,Q,De,q);w.generateMipmaps=!1}else if(de){if(Se){let le=Gt(O);i.texStorage2D(e.TEXTURE_2D,Je,z,le.width,le.height)}ge&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,De,O)}else i.texImage2D(e.TEXTURE_2D,0,z,Q,De,O);S(w)&&w.mipmapsAutoUpdate===!0&&y(te),me.__version=ye.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mi(R,w,V){if(w.image.length!==6)return;let te=Xt(R,w),J=w.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+V);let ye=r.get(J);if(J.version!==ye.__version||te===!0){i.activeTexture(e.TEXTURE0+V);let me=ne.getPrimaries(ne.workingColorSpace),O=w.colorSpace===gi?null:ne.getPrimaries(w.colorSpace),Q=w.colorSpace===gi||me===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,z=w.image[0]&&w.image[0].isDataTexture,q=[];for(let ke=0;ke<6;ke++)!De&&!z?q[ke]=_(w.image[ke],!0,a.maxCubemapSize):q[ke]=z?w.image[ke].image:w.image[ke],q[ke]=st(w,q[ke]);let ee=q[0],de=s.convert(w.format,w.colorSpace),Se=s.convert(w.type),ge=E(w.internalFormat,de,Se,w.normalized,w.colorSpace),Je=w.isVideoTexture!==!0,le=ye.__version===void 0||te===!0,nt=J.dataReady,at=M(w,ee);zt(e.TEXTURE_CUBE_MAP,w);let ht;if(w.isDepthTexture){if(ge=x(w.format===mi,w.type),le)if(Je)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ge,ee.width,ee.height);else for(let ke=0;ke<6;ke++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,ge,ee.width,ee.height,0,de,Se,null)}else if(De){Je&&le&&i.texStorage2D(e.TEXTURE_CUBE_MAP,at,ge,ee.width,ee.height);for(let ke=0;ke<6;ke++){ht=q[ke].mipmaps;for(let bt=0;bt<ht.length;bt++){let St=ht[bt];w.format!==Rn?de!==null?Je?nt&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,0,0,St.width,St.height,de,St.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,ge,St.width,St.height,0,St.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,0,0,St.width,St.height,de,Se,St.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,ge,St.width,St.height,0,de,Se,St.data)}}}else{if(ht=w.mipmaps,Je&&le){ht.length>0&&at++;let ke=Gt(q[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,at,ge,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(z){Je?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,q[ke].width,q[ke].height,de,Se,q[ke].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,ge,q[ke].width,q[ke].height,0,de,Se,q[ke].data);for(let bt=0;bt<ht.length;bt++){let St=ht[bt].image[ke].image;Je?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,0,0,St.width,St.height,de,Se,St.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,ge,St.width,St.height,0,de,Se,St.data)}}else{Je?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,de,Se,q[ke]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,ge,de,Se,q[ke]);for(let bt=0;bt<ht.length;bt++){let St=ht[bt];Je?nt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,0,0,de,Se,St.image[ke]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,ge,de,Se,St.image[ke])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ye.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function At(R,w,V,te,J,ye){let me=s.convert(V.format,V.colorSpace),O=s.convert(V.type),Q=E(V.internalFormat,me,O,V.normalized,V.colorSpace),De=r.get(w),z=r.get(V);if(z.__renderTarget=w,!De.__hasExternalTextures){let q=Math.max(1,w.width>>ye),ee=Math.max(1,w.height>>ye);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?i.texImage3D(J,ye,Q,q,ee,w.depth,0,me,O,null):i.texImage2D(J,ye,Q,q,ee,0,me,O,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),xt(w)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,J,z.__webglTexture,0,Re(w)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,te,J,z.__webglTexture,ye),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ft(R,w,V){if(e.bindRenderbuffer(e.RENDERBUFFER,R),w.depthBuffer){let te=w.depthTexture,J=te&&te.isDepthTexture?te.type:null,ye=x(w.stencilBuffer,J),me=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xt(w)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Re(w),ye,w.width,w.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,Re(w),ye,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,ye,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,R)}else{let te=w.textures;for(let J=0;J<te.length;J++){let ye=te[J],me=s.convert(ye.format,ye.colorSpace),O=s.convert(ye.type),Q=E(ye.internalFormat,me,O,ye.normalized,ye.colorSpace);xt(w)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Re(w),Q,w.width,w.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,Re(w),Q,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,Q,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vi(R,w,V){let te=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(w.depthTexture);J.__renderTarget=w;let ye=te?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),te?Me(w.depthTexture,0):Ge(w.depthTexture,0);let me=J.__webglTexture,O=Re(w),Q=te?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,De=w.depthTexture.format===mi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===ai)xt(w)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,De,Q,me,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,De,Q,me,0);else if(w.depthTexture.format===mi)xt(w)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,De,Q,me,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,De,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xi(R){let w=r.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=te}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let te=0;te<6;te++)vi(w.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?vi(w.__webglFramebuffer[0],R,0):vi(w.__webglFramebuffer,R,0);else if(V){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=e.createRenderbuffer(),Ft(w.__webglDepthbuffer[te],R,!1);else{let J=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Ft(w.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,J)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function zi(R,w,V){let te=r.get(R);w!==void 0&&At(te.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&xi(R)}function F(R){let w=R.texture,V=r.get(R),te=r.get(w);R.addEventListener("dispose",I),A(R);let J=R.textures,ye=R.isWebGLCubeRenderTarget===!0,me=J.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture()),te.__version=w.version,o.memory.textures++),ye){V.__webglFramebuffer=[];for(let O=0;O<6;O++)if(w.mipmaps.length>0){V.__webglFramebuffer[O]=[];for(let Q=0;Q<w.mipmaps.length;Q++)V.__webglFramebuffer[O][Q]=e.createFramebuffer()}else V.__webglFramebuffer[O]=e.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let O=0;O<w.mipmaps.length;O++)V.__webglFramebuffer[O]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(me)for(let O=0,Q=J.length;O<Q;O++){let De=r.get(J[O]);De.__webglTexture===void 0&&(De.__webglTexture=e.createTexture(),o.memory.textures++)}if(R.samples>0&&xt(R)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let O=0;O<J.length;O++){let Q=J[O];V.__webglColorRenderbuffer[O]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[O]);let De=s.convert(Q.format,Q.colorSpace),z=s.convert(Q.type),q=E(Q.internalFormat,De,z,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),ee=Re(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,q,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+O,e.RENDERBUFFER,V.__webglColorRenderbuffer[O])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Ft(V.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ye){i.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),zt(e.TEXTURE_CUBE_MAP,w);for(let O=0;O<6;O++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)At(V.__webglFramebuffer[O][Q],R,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,Q);else At(V.__webglFramebuffer[O],R,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);S(w)?y(e.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(me){for(let O=0,Q=J.length;O<Q;O++){let De=J[O],z=r.get(De),q=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(q,z.__webglTexture),zt(q,De),At(V.__webglFramebuffer,R,De,e.COLOR_ATTACHMENT0+O,q,0),S(De)&&y(q)}i.unbindTexture()}else{let O=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(O,te.__webglTexture),zt(O,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)At(V.__webglFramebuffer[Q],R,w,e.COLOR_ATTACHMENT0,O,Q);else At(V.__webglFramebuffer,R,w,e.COLOR_ATTACHMENT0,O,0);S(w)?y(O):w.mipmaps.length>0&&e.texParameteri(O,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}R.depthBuffer&&xi(R)}function Fi(R){let w=R.textures;for(let V=0,te=w.length;V<te;V++){let J=w[V];if(S(J)&&J.mipmapsAutoUpdate===!0){let ye=b(R),me=r.get(J).__webglTexture;i.bindTexture(ye,me),y(ye),i.unbindTexture()}}}let mt=[];function Nt(R){if(R.samples>0){if(xt(R)===!1){let w=R.textures,V=R.width,te=R.height,J=e.COLOR_BUFFER_BIT,ye=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=r.get(R),O=w.length>1;if(O)for(let Q=0;Q<w.length;Q++)i.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Q=0;Q<w.length;Q++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),O){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,me.__webglColorRenderbuffer[Q]);let De=r.get(w[Q]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,De,0)}e.blitFramebuffer(0,0,V,te,0,0,V,te,J,e.NEAREST),l===!0&&(mt.length=0,mt.push(e.COLOR_ATTACHMENT0+Q),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&mt.push(ye),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),O)for(let Q=0;Q<w.length;Q++){i.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,me.__webglColorRenderbuffer[Q]);let De=r.get(w[Q]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,De,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function Re(R){return Math.min(a.maxSamples,R.samples)}function xt(R){let w=r.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function rt(R){let w=o.render.frame;c.get(R)!==w&&(c.set(R,w),R.update())}function st(R,w){let V=R.colorSpace,te=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==er&&V!==gi&&(ne.getTransfer(V)===ce?(te!==Rn||J!==dn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",V)),w}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.getTextureUnits=se,this.setTextureUnits=Xe,this.setTexture2D=Ge,this.setTexture2DArray=et,this.setTexture3D=tt,this.setTextureCube=Me,this.rebindTextures=zi,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Fi,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=xi,this.setupFrameBufferTexture=At,this.useMultisampledRTT=xt,this.dispose=B}function xx(e,t){function i(r,a=gi){let s,o=ne.getTransfer(a);if(r===dn)return e.UNSIGNED_BYTE;if(r===ja)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Qa)return e.UNSIGNED_SHORT_5_5_5_1;if(r===tc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===ec)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===jl)return e.BYTE;if(r===Ql)return e.SHORT;if(r===Us)return e.UNSIGNED_SHORT;if(r===Ka)return e.INT;if(r===Un)return e.UNSIGNED_INT;if(r===vn)return e.FLOAT;if(r===Fn)return e.HALF_FLOAT;if(r===nc)return e.ALPHA;if(r===ic)return e.RGB;if(r===Rn)return e.RGBA;if(r===ai)return e.DEPTH_COMPONENT;if(r===mi)return e.DEPTH_STENCIL;if(r===to)return e.RED;if(r===eo)return e.RED_INTEGER;if(r===Di)return e.RG;if(r===no)return e.RG_INTEGER;if(r===io)return e.RGBA_INTEGER;if(r===Ar||r===Rr||r===Cr||r===Pr)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===Ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===Ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Rr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===so||r===ro||r===ao||r===oo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===so)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ro)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lo||r===co||r===ho||r===uo||r===fo||r===Ir||r===po)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===lo||r===co)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===ho)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===uo)return s.COMPRESSED_R11_EAC;if(r===fo)return s.COMPRESSED_SIGNED_R11_EAC;if(r===Ir)return s.COMPRESSED_RG11_EAC;if(r===po)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===mo||r===go||r===xo||r===_o||r===yo||r===vo||r===Mo||r===So||r===bo||r===Eo||r===wo||r===To||r===Ao||r===Ro)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===mo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===go)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_o)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===So)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Eo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===wo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===To)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ao)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ro)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Co||r===Po||r===Io)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===Co)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Po)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Io)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lo||r===Do||r===Lr||r===No)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===Lo)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Do)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Lr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===No)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ki?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:_x,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Gn{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",n=1,l=null,u=null,c=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",v=new wc,g={},f=t.getContextAttributes(),_=null,S=null,y=[],b=[],E=new Yt,x=null,M=null,A=new Qe;A.viewport=new oe;let P=new Qe;P.viewport=new oe;let C=[A,P],I=new qa,G=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ue=y[Z];return ue===void 0&&(ue=new Es,y[Z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Z){let ue=y[Z];return ue===void 0&&(ue=new Es,y[Z]=ue),ue.getGripSpace()},this.getHand=function(Z){let ue=y[Z];return ue===void 0&&(ue=new Es,y[Z]=ue),ue.getHandSpace()};function B(Z){let ue=b.indexOf(Z.inputSource);if(ue===-1)return;let Ge=y[ue];Ge!==void 0&&(Ge.update(Z.inputSource,Z.frame,l||s),Ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",U);for(let Z=0;Z<y.length;Z++){let ue=b[Z];ue!==null&&(b[Z]=null,y[Z].disconnect(ue))}G=null,L=null,v.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(_),d=null,h=null,c=null,r=null,S=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),M!==null){let Z=M.camera;Z.fov=M.fov,Z.zoom=M.zoom,Z.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return c===null&&m&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",U),f.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ge=null,et=null;f.depth&&(et=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=f.stencil?mi:ai,Ge=f.stencil?Ki:Un);let tt={colorFormat:t.RGBA8,depthFormat:et,scaleFactor:a};c=this.getBinding(),h=c.createProjectionLayer(tt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new gn(h.textureWidth,h.textureHeight,{format:Rn,type:dn,depthTexture:new ci(h.textureWidth,h.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new gn(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(n),l=null,s=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Z){for(let ue=0;ue<Z.removed.length;ue++){let Ge=Z.removed[ue],et=b.indexOf(Ge);et>=0&&(b[et]=null,y[et].disconnect(Ge))}for(let ue=0;ue<Z.added.length;ue++){let Ge=Z.added[ue],et=b.indexOf(Ge);if(et===-1){for(let Me=0;Me<y.length;Me++)if(Me>=b.length){b.push(Ge),et=Me;break}else if(b[Me]===null){b[Me]=Ge,et=Me;break}if(et===-1)break}let tt=y[et];tt&&tt.connect(Ge)}}function $(Z,ue){ue===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ue.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ue=Z.near,Ge=Z.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(Ge=v.depthFar)),I.near=P.near=A.near=ue,I.far=P.far=A.far=Ge,(G!==I.near||L!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,L=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let et=Z.parent,tt=I.cameras;$(I,et);for(let Me=0;Me<tt.length;Me++)$(tt[Me],et);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),M===null&&Z.isPerspectiveCamera&&(M={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,et)};function j(Z,ue,Ge){Ge===null?Z.matrix.copy(ue.matrixWorld):(Z.matrix.copy(Ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ue.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ms*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return n},this.setFoveation=function(Z){n=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let K=null;function se(Z,ue){if(u=ue.getViewerPose(l||s),p=ue,u!==null){let Ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let et=!1;Ge.length!==I.cameras.length&&(I.cameras.length=0,et=!0);for(let Me=0;Me<Ge.length;Me++){let ot=Ge[Me],ct=null;if(d!==null)ct=d.getViewport(ot);else{let zt=c.getViewSubImage(h,ot);ct=zt.viewport,Me===0&&(e.setRenderTargetTextures(S,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(S))}let it=C[Me];it===void 0&&(it=new Qe,it.layers.enable(Me),it.viewport=new oe,C[Me]=it),it.matrix.fromArray(ot.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ot.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ct.x,ct.y,ct.width,ct.height),Me===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),et===!0&&I.cameras.push(it)}let tt=r.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){c=i.getBinding();let Me=c.getDepthInformation(Ge[0]);Me&&Me.isValid&&Me.texture&&v.init(Me,r.renderState)}if(tt&&tt.includes("camera-access")&&m){e.state.unbindTexture(),c=i.getBinding();for(let Me=0;Me<Ge.length;Me++){let ot=Ge[Me].camera;if(ot){let ct=g[ot];ct||(ct=new fr,g[ot]=ct);let it=c.getCameraImage(ot);ct.sourceTexture=it}}}}for(let Ge=0;Ge<y.length;Ge++){let et=b[Ge],tt=y[Ge];et!==null&&tt!==void 0&&tt.update(et,ue,l||s)}K&&K(Z,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Xe=new Vu;Xe.setAnimationLoop(se),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},vx=new Ot,Qu=new Ht;Qu.set(-1,0,0,0,1,0,0,0,1);function Mx(e,t){function i(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function r(g,f){f.color.getRGB(g.fogColor.value,fc(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,_,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&n(g,f)):f.isPointsMaterial?l(g,f,_,S):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,i(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ye&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,i(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ye&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,i(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,i(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=t.get(f),S=_.envMap,y=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform))}function n(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=S*.5,f.map&&(g.map.value=f.map,i(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Sx(e,t,i,r){let a={},s={};function o(_,S){let y=S.program;r.uniformBlockBinding(_,y,a[_.id])}function n(_,S){let y=a[_.id];y===void 0&&(m(_),y=l(_),a[_.id]=y,_.addEventListener("dispose",g));let b=S.program;r.updateUBOMapping(_,b);let E=t.render.frame;s[_.id]!==E&&(u(_),s[_.id]=E)}function l(_){let S=e.createBuffer(),y=_.__size,b=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,y,b),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function u(_){let S=a[_.id],y=_.uniforms,b=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let E=0,x=y.length;E<x;E++){let M=y[E];if(Array.isArray(M))for(let A=0,P=M.length;A<P;A++)c(M[A],E,A,b);else c(M,E,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(_,S,y,b){if(d(_,S,y,b)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let P=x[A],C=v(P,!0);h(P,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,_.__data)}}function h(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,b){let E=_.value,x=S+"_"+y;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);let M=b[x],A=!1;for(let P=0;P<E.length;P++)p(E[P],M,P)===!0&&(A=!0);return A}return p(E,b,x)}function p(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let b=S[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let S=_.uniforms,y=0,b=16;for(let x=0,M=S.length;x<M;x++){let A=Array.isArray(S[x])?S[x]:[S[x]];for(let P=0,C=A.length;P<C;P++){let I=A[P],G=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(S[x])||Array.isArray(I.value),B=y;for(let U=0,$=G.length;U<$;U++){let j=G[U],K=v(j,L),se=y%b,Xe=se%K.boundary,Z=se+Xe;y+=Xe,Z!==0&&b-Z<K.storage&&(y+=b-Z),U===0&&(B=y),y+=K.storage}let Y=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Y((y-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let E=y%b;return E>0&&(y+=b-E),_.__size=y,_.__cache={},this}function v(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let S=_.target;S.removeEventListener("dispose",g),e.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function f(){for(let _ in a)e.deleteBuffer(a[_]);a={},s={}}return{bind:o,update:n,dispose:f}}var bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function Ex(){return Wn===null&&(Wn=new Ts(bx,16,16,Di,Fn),Wn.name="DFG_LUT",Wn.minFilter=rn,Wn.magFilter=rn,Wn.wrapS=Hn,Wn.wrapT=Hn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var Oo=class{constructor(e={}){let{canvas:t=du(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:h=!1,outputBufferType:d=dn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=d,v=new Set([io,no,eo]),g=new Set([dn,Un,Us,Ki,ja,Qa]),f=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},y=null,b=null,E=[],x=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,C=null,I=null,G=null,L=null;this._outputColorSpace=Pe;let B=0,Y=0,U=null,$=-1,j=null,K=new oe,se=new oe,Xe=null,Z=new vt(0),ue=0,Ge=t.width,et=t.height,tt=1,Me=null,ot=null,ct=new oe(0,0,Ge,et),it=new oe(0,0,Ge,et),zt=!1,Xt=new Ri,Ut=new La,Et=!1,Qt=!1,Mi=new Ot,At=new D,Ft=new oe,vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function zi(){return U===null?tt:1}let F=i;function Fi(T,k){return t.getContext(T,k)}let mt,Nt,Re,xt,rt,st,Gt,R,w,V,te,J,ye,me,O,Q,De,z,q,ee,de,Se,ge;try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:n,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",ht,!1),F===null){let k="webgl2";if(F=Fi(k,T),F===null)throw Fi(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),Bt("WebGLRenderer: "+T.message),T}function Je(){mt=new U0(F),mt.init(),de=new xx(F,mt),Nt=new E0(F,mt,e,de),Re=new mx(F,mt),Nt.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),I=F.createFramebuffer(),G=F.createFramebuffer(),L=F.createFramebuffer(),xt=new z0(F),rt=new ex,st=new gx(F,mt,Re,rt,Nt,de,xt),Gt=new N0(A),R=new kf(F),Se=new S0(F,R),w=new F0(F,R,xt,Se),V=new k0(F,w,R,Se,xt),z=new O0(F,Nt,st),O=new w0(rt),te=new tx(A,Gt,mt,Nt,Se,O),J=new Mx(A,rt),ye=new ix,me=new cx(mt),De=new M0(A,Gt,Re,V,p,n),Q=new px(A,V,Nt),ge=new Sx(F,xt,Nt,Re),q=new b0(F,mt,xt),ee=new B0(F,mt,xt),xt.programs=te.programs,A.capabilities=Nt,A.extensions=mt,A.properties=rt,A.renderLists=ye,A.shadowMap=Q,A.state=Re,A.info=xt}m!==dn&&(M=new G0(m,t.width,t.height,o,r,a));let le=new Tc(A,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T!==void 0&&(tt=T,this.setSize(Ge,et,!1))},this.getSize=function(T){return T.set(Ge,et)},this.setSize=function(T,k,X=!0){if(le.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=T,et=k,t.width=Math.floor(T*tt),t.height=Math.floor(k*tt),X===!0&&(t.style.width=T+"px",t.style.height=k+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Ge*tt,et*tt).floor()},this.setDrawingBufferSize=function(T,k,X){Ge=T,et=k,tt=X,t.width=Math.floor(T*X),t.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(m===dn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,k,X,W){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,k,X,W),Re.viewport(K.copy(ct).multiplyScalar(zi()).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,k,X,W){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,k,X,W),Re.scissor(se.copy(it).multiplyScalar(zi()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){Re.setScissorTest(zt=T)},this.setOpaqueSort=function(T){Me=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,X=!0){let W=0;if(T){let H=!1;if(U!==null){let pe=U.texture.format;H=v.has(pe)}if(H){let pe=U.texture.type,Ae=g.has(pe),ve=De.getClearColor(),Ne=De.getClearAlpha(),$e=ve.r,lt=ve.g,ut=ve.b;Ae?(f[0]=$e,f[1]=lt,f[2]=ut,f[3]=Ne,F.clearBufferuiv(F.COLOR,0,f)):(_[0]=$e,_[1]=lt,_[2]=ut,_[3]=Ne,F.clearBufferiv(F.COLOR,0,_))}else W|=F.COLOR_BUFFER_BIT}k&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),De.dispose(),ye.dispose(),me.dispose(),st.dispose(),rt.dispose(),Gt.dispose(),V.dispose(),w.dispose(),Se.dispose(),ge.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",nl),le.removeEventListener("sessionend",Td),Hr.stop()};function nt(T){T.preventDefault(),cc("WebGLRenderer: Context Lost."),P=!0}function at(){cc("WebGLRenderer: Context Restored."),P=!1;let T=xt.autoReset,k=Q.enabled,X=Q.autoUpdate,W=Q.needsUpdate,H=Q.type;Je(),xt.autoReset=T,Q.enabled=k,Q.autoUpdate=X,Q.needsUpdate=W,Q.type=H}function ht(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){let k=T.target;k.removeEventListener("dispose",ke),bt(k)}function bt(T){St(T),rt.remove(T)}function St(T){let k=rt.get(T).programs;k!==void 0&&(k.forEach(function(X){te.releaseProgram(X)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,W,H,pe){k===null&&(k=vi);let Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,ve=o1(T,k,X,W,H);Re.setMaterial(W,Ae);let Ne=X.index,$e=1;if(W.wireframe===!0){if(Ne=w.getWireframeAttribute(X),Ne===void 0)return;$e=2}let lt=X.drawRange,ut=X.attributes.position,He=lt.start*$e,ft=(lt.start+lt.count)*$e;pe!==null&&(He=Math.max(He,pe.start*$e),ft=Math.min(ft,(pe.start+pe.count)*$e)),Ne!==null?(He=Math.max(He,0),ft=Math.min(ft,Ne.count)):ut!=null&&(He=Math.max(He,0),ft=Math.min(ft,ut.count));let Pt=ft-He;if(Pt<0||Pt===1/0)return;Se.setup(H,W,ve,X,Ne);let gt,Mt=q;if(Ne!==null&&(gt=R.get(Ne),Mt=ee,Mt.setIndex(gt)),H.isMesh)W.wireframe===!0?(Re.setLineWidth(W.wireframeLinewidth*zi()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(H.isLine){let wt=W.linewidth;wt===void 0&&(wt=1),Re.setLineWidth(wt*zi()),H.isLineSegments?Mt.setMode(F.LINES):H.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else H.isPoints?Mt.setMode(F.POINTS):H.isSprite&&Mt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let wt=H._multiDrawStarts,qe=H._multiDrawCounts,qt=H._multiDrawCount,ks=Ne?R.get(Ne).bytesPerElement:1,sn=rt.get(W).currentProgram.getUniforms();for(let Wt=0;Wt<qt;Wt++)sn.setValue(F,"_gl_DrawID",Wt),Mt.render(wt[Wt]/ks,qe[Wt])}else if(H.isInstancedMesh)Mt.renderInstances(He,Pt,H.count);else if(X.isInstancedBufferGeometry){let wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,qe=Math.min(X.instanceCount,wt);Mt.renderInstances(He,Pt,qe)}else Mt.render(He,Pt)};function il(T,k,X,W){C!==null&&T.isNodeMaterial&&C.setObject(W,T),Et===!0&&O.setState(T,X,!1),T.transparent===!0&&T.side===we&&T.forceSinglePass===!1?(T.side=Ye,T.needsUpdate=!0,wn(T,k,W),T.side=Li,T.needsUpdate=!0,wn(T,k,W),T.side=we):wn(T,k,W)}this.compile=function(T,k,X=null){X===null&&(X=T),C!==null&&C.renderStart(T,k,X),b=me.get(X),b.init(k),x.push(b),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),Qt=this.localClippingEnabled,Et=O.init(this.clippingPlanes,Qt),Et===!0&&O.setGlobalState(this.clippingPlanes,k),C!==null&&Q.render(b.state.shadowsArray,X,k);let W=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let ve=pe[Ae];il(ve,X,k,H),W.add(ve)}else il(pe,X,k,H),W.add(pe)}),b=x.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(T,k,X=null){let W=this.compile(T,k,X);return new Promise(H=>{function pe(){if(W.forEach(function(Ae){let ve=rt.get(Ae).currentProgram;(ve===void 0||ve.isReady())&&W.delete(Ae)}),W.size===0){H(T);return}setTimeout(pe,10)}mt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let jn=null;function s1(T){jn&&jn(T)}function nl(){Hr.stop()}function Td(){Hr.start()}let Hr=new Vu;Hr.setAnimationLoop(s1),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(T){jn=T,le.setAnimationLoop(T),T===null?Hr.stop():Hr.start()},le.addEventListener("sessionstart",nl),le.addEventListener("sessionend",Td),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(T,k);let X=le.enabled===!0&&le.isPresenting===!0,W=M!==null&&(U===null||X)&&M.begin(A,U);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,U),b=me.get(T,x.length),b.init(k),b.state.textureUnits=st.getTextureUnits(),x.push(b),Mi.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ut.setFromArrayCamera(k):Xt.setFromProjectionMatrix(Mi,An,k.reversedDepth),Qt=this.localClippingEnabled,Et=O.init(this.clippingPlanes,Qt),y=ye.get(T,E.length),y.init(),E.push(y),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let pe=A.xr.getDepthSensingMesh();pe!==null&&Qo(pe,k,-1/0,A.sortObjects)}Qo(T,k,0,A.sortObjects),y.finish(),C!==null&&C.updateLights(b.state.lightsArray),A.sortObjects===!0&&y.sort(Me,ot),xi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,xi&&De.addToRenderList(y,T),this.info.autoReset===!0&&this.info.reset(),Et===!0&&O.beginShadows();let H=b.state.shadowsArray;if(Q.render(H,T,k),Et===!0&&O.endShadows(),(W&&M.hasRenderPass())===!1){let pe=y.opaque,Ae=y.transmissive;if(b.setupLights(),k.isArrayCamera){let ve=k.cameras;if(Ae.length>0)for(let Ne=0,$e=ve.length;Ne<$e;Ne++){let lt=ve[Ne];Rd(pe,Ae,T,lt)}xi&&De.render(T);for(let Ne=0,$e=ve.length;Ne<$e;Ne++){let lt=ve[Ne];Ad(y,T,lt,lt.viewport)}}else Ae.length>0&&Rd(pe,Ae,T,k),xi&&De.render(T),Ad(y,T,k)}U!==null&&Y===0&&(st.updateMultisampleRenderTarget(U),st.updateRenderTargetMipmap(U)),W&&M.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),Se.resetDefaultState(),$=-1,j=null,x.pop(),x.length>0?(b=x[x.length-1],st.setTextureUnits(b.state.textureUnits),Et===!0&&O.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,C!==null&&C.renderEnd()};function Qo(T,k,X,W){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let pe=k.isArrayCamera?Ut:Xt;if(!T.frustumCulled||T.intersectsFrustum(pe)){W&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mi);let Ae=V.update(T),ve=T.material;ve.visible&&y.push(T,Ae,ve,X,Ft.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let pe=k.isArrayCamera?Ut:Xt;if(!T.frustumCulled||T.intersectsFrustum(pe)){let Ae=V.update(T),ve=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ft.copy(Ae.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(Mi)),Array.isArray(ve)){let Ne=Ae.groups;for(let $e=0,lt=Ne.length;$e<lt;$e++){let ut=Ne[$e],He=ve[ut.materialIndex];He&&He.visible&&y.push(T,Ae,He,X,Ft.z,ut,k)}}else ve.visible&&y.push(T,Ae,ve,X,Ft.z,null,k)}}}let H=T.children;for(let pe=0,Ae=H.length;pe<Ae;pe++)Qo(H[pe],k,X,W)}function Ad(T,k,X,W){let{opaque:H,transmissive:pe,transparent:Ae}=T;b.setupLightsView(X),Et===!0&&O.setGlobalState(A.clippingPlanes,X),W&&Re.viewport(K.copy(W)),H.length>0&&En(H,k,X),pe.length>0&&En(pe,k,X),Ae.length>0&&En(Ae,k,X),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Rd(T,k,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let ut=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new gn(1,1,{generateMipmaps:!0,type:ut?Fn:dn,minFilter:pi,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let H=b.state.transmissionRenderTarget[W.id],pe=W.viewport||K;H.setSize(pe.z*A.transmissionResolutionScale,pe.w*A.transmissionResolutionScale);let Ae=A.getRenderTarget(),ve=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(H),A.getClearColor(Z),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),xi&&De.render(X);let $e=A.toneMapping;A.toneMapping=Vn;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),Et===!0&&O.setGlobalState(A.clippingPlanes,W),En(T,X,W),st.updateMultisampleRenderTarget(H),st.updateRenderTargetMipmap(H),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let He=0,ft=k.length;He<ft;He++){let Pt=k[He],{object:gt,geometry:Mt,material:wt,group:qe}=Pt;if(wt.side===we&&gt.layers.test(W.layers)){let qt=wt.side;wt.side=Ye,wt.needsUpdate=!0,Pd(gt,X,W,Mt,wt,qe),wt.side=qt,wt.needsUpdate=!0,ut=!0}}ut===!0&&(st.updateMultisampleRenderTarget(H),st.updateRenderTargetMipmap(H))}A.setRenderTarget(Ae,ve,Ne),A.setClearColor(Z,ue),lt!==void 0&&(W.viewport=lt),A.toneMapping=$e}function En(T,k,X){let W=k.isScene===!0?k.overrideMaterial:null;for(let H=0,pe=T.length;H<pe;H++){let Ae=T[H],{object:ve,geometry:Ne,group:$e}=Ae,lt=Ae.material;lt.allowOverride===!0&&W!==null&&(lt=W),ve.layers.test(X.layers)&&Pd(ve,k,X,Ne,lt,$e)}}function Pd(T,k,X,W,H,pe){C!==null&&H.isNodeMaterial&&C.setObject(T,H),T.onBeforeRender(A,k,X,W,H,pe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(A,k,X,W,T,pe),H.transparent===!0&&H.side===we&&H.forceSinglePass===!1?(H.side=Ye,H.needsUpdate=!0,A.renderBufferDirect(X,k,W,H,T,pe),H.side=Li,H.needsUpdate=!0,A.renderBufferDirect(X,k,W,H,T,pe),H.side=we):A.renderBufferDirect(X,k,W,H,T,pe),T.onAfterRender(A,k,X,W,H,pe)}function Cd(T){let k=0;for(let X of T)X.texture!==null&&k++;return k}function wn(T,k,X){k.isScene!==!0&&(k=vi);let W=rt.get(T),H=b.state.lights,pe=b.state.shadowsArray,Ae=H.state.version,ve=te.getParameters(T,H.state,pe,k,X,b.state.lightProbeGridArray),Ne=te.getProgramCacheKey(ve),$e=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let lt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=Gt.get(T.envMap||W.environment,lt),W.envMapRotation=W.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",ke),$e=new Map,W.programs=$e,W.programVariants=new Map);let ut=$e.get(Ne);if(ut!==void 0){if(W.currentProgram===ut&&W.lightsStateVersion===Ae)return Dc(T,ve),ut}else ve.uniforms=te.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,X,ve),T.onBeforeCompile(ve,A),ut=te.acquireProgram(ve,Ne),$e.set(Ne,ut),W.uniforms=ve.uniforms;let He=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=O.uniform),Dc(T,ve),W.needsLights=h1(T),W.lightsStateVersion=Ae,W.needsLights&&(He.ambientLightColor.value=H.state.ambient,He.lightProbe.value=H.state.probe,He.sunLights.value=H.state.sun,He.sunLightShadows.value=H.state.sunShadow,He.directionalLights.value=H.state.directional,He.directionalLightShadows.value=H.state.directionalShadow,He.spotLights.value=H.state.spot,He.spotLightShadows.value=H.state.spotShadow,He.rectAreaLights.value=H.state.rectArea,He.ltc_1.value=H.state.rectAreaLTC1,He.ltc_2.value=H.state.rectAreaLTC2,He.pointLights.value=H.state.point,He.pointLightShadows.value=H.state.pointShadow,He.hemisphereLights.value=H.state.hemi,He.sunShadowMatrix.value=H.state.sunShadowMatrix,He.sunShadowCascade.value=H.state.sunShadowCascade,He.directionalShadowMatrix.value=H.state.directionalShadowMatrix,He.spotLightMatrix.value=H.state.spotLightMatrix,He.spotLightMap.value=H.state.spotLightMap,He.pointShadowMatrix.value=H.state.pointShadowMatrix),W.numLightProbeGrids=Cd(b.state.lightProbeGridArray),W.currentProgram=ut,W.uniformsList=null,ut}function n1(T,k,X,W,H){let pe=rt.get(T),Ae=pe.currentProgram.id+","+W+","+H,ve=pe.programVariants.get(Ae);return ve===void 0?(ve=wn(T,k,X),pe.programVariants.set(Ae,ve)):(pe.currentProgram=ve,pe.uniformsList=null,pe.outputColorSpace=W,pe.toneMapping=H),ve}function Lc(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Fs.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Dc(T,k){let X=rt.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function o1(T,k,X,W,H){k.isScene!==!0&&(k=vi),st.resetTextureUnits();let pe=k.fog,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,ve=U===null?A.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ne.workingColorSpace,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,$e=Gt.get(W.envMap||Ae,Ne),lt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),He=!!X.morphAttributes.position,ft=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,gt=Vn;W.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(gt=A.toneMapping);let Mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=Mt!==void 0?Mt.length:0,qe=rt.get(W),qt=b.state.lights;if(Et===!0&&(Qt===!0||T!==j)){let yt=T===j&&W.id===$;O.setState(W,T,yt)}let ks=!1,sn=!1;W.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==qt.state.version||H.isBatchedMesh&&qe.batching===!1||!H.isBatchedMesh&&qe.batching===!0||H.isBatchedMesh&&qe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&qe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&qe.instancing===!1||!H.isInstancedMesh&&qe.instancing===!0||H.isSkinnedMesh&&qe.skinning===!1||!H.isSkinnedMesh&&qe.skinning===!0||H.isInstancedMesh&&qe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&qe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&qe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&qe.instancingMorph===!1&&H.morphTexture!==null||qe.envMap!==$e||W.fog===!0&&qe.fog!==pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==O.numPlanes||qe.numIntersection!==O.numIntersection)||qe.vertexAlphas!==lt||qe.vertexTangents!==ut||qe.morphTargets!==He||qe.morphNormals!==ft||qe.morphColors!==Pt||qe.morphTargetsCount!==wt||qe.numLightProbeGrids!==Cd(b.state.lightProbeGridArray)?ks=!0:(qe.outputColorSpace!==ve||qe.toneMapping!==gt)&&(sn=!0):(ks=!0,qe.__version=W.version);let Wt=qe.currentProgram;(ks===!0||sn===!0)&&(Wt=sn===!0?n1(W,k,H,ve,gt):wn(W,k,H),C&&W.isNodeMaterial&&C.onUpdateProgram(W,Wt,qe));let Pn=!1,Or=!1,ln=!1,dt=Wt.getUniforms(),kt=qe.uniforms;if(Re.useProgram(Wt.program)&&(Pn=!0,Or=!0,ln=!0),W.id!==$&&($=W.id,Or=!0),Pn||j!==T){Re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",T.projectionMatrix),dt.setValue(F,"viewMatrix",T.matrixWorldInverse);let yt=dt.map.cameraPosition;yt!==void 0&&yt.setValue(F,At.setFromMatrixPosition(T.matrixWorld)),Nt.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Or=!0,ln=!0)}if(qe.needsLights&&(qt.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",qt.state.sunShadowMap,st),qt.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",qt.state.directionalShadowMap,st),qt.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",qt.state.spotShadowMap,st),qt.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",qt.state.pointShadowMap,st)),H.isSkinnedMesh){dt.setOptional(F,H,"bindMatrix"),dt.setOptional(F,H,"bindMatrixInverse");let yt=H.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),dt.setValue(F,"boneTexture",yt.boneTexture,st))}H.isBatchedMesh&&(dt.setOptional(F,H,"batchingTexture"),dt.setValue(F,"batchingTexture",H._matricesTexture,st),dt.setOptional(F,H,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",H._indirectTexture,st),dt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",H._colorsTexture,st));let Bi=X.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&z.update(H,X,Wt),(Or||qe.receiveShadow!==H.receiveShadow)&&(qe.receiveShadow=H.receiveShadow,dt.setValue(F,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(kt.envMapIntensity.value=k.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Ex()),Or){if(dt.setValue(F,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&l1(kt,ln),pe&&W.fog===!0&&J.refreshFogUniforms(kt,pe),J.refreshMaterialUniforms(kt,W,tt,et,b.state.transmissionRenderTarget[T.id]),qe.needsLights&&qe.numLightProbeGrids>0){let yt=S,Zt=0;for(let kr of b.state.lightProbeGridArray)kr.texture!==null&&(yt.textures[Zt]=kr.texture,yt.min[Zt]=kr.boundingBox.min,yt.max[Zt]=kr.boundingBox.max,yt.resolution[Zt]=kr.resolution,Zt++);for(let kr in yt)yt[kr].length=Zt;kt.probesSH.value=yt.textures,kt.probesMin.value=yt.min,kt.probesMax.value=yt.max,kt.probesResolution.value=yt.resolution}Fs.upload(F,Lc(qe),kt,st)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fs.upload(F,Lc(qe),kt,st),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(F,"center",H.center),dt.setValue(F,"modelViewMatrix",H.modelViewMatrix),dt.setValue(F,"normalMatrix",H.normalMatrix),dt.setValue(F,"modelMatrix",H.matrixWorld),W.uniformsGroups!==void 0){let yt=W.uniformsGroups;for(let Zt=0,kr=yt.length;Zt<kr;Zt++){let zc=yt[Zt];ge.update(zc,Wt),ge.bind(zc,Wt)}}return Wt}function l1(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function h1(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,k,X){let W=rt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=k,rt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let X=rt.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,X=0){U=T,B=k,Y=X;let W=null,H=!1,pe=!1;if(T){let Ae=rt.get(T);if(Ae.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(F.FRAMEBUFFER,Ae.__webglFramebuffer),K.copy(T.viewport),se.copy(T.scissor),Xe=T.scissorTest,Re.viewport(K),Re.scissor(se),Re.setScissorTest(Xe),$=-1;return}else if(Ae.__webglFramebuffer===void 0)st.setupRenderTarget(T);else if(Ae.__hasExternalTextures)st.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(Ae.__boundDepthTexture!==$e){if($e!==null&&rt.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);let Ne=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?W=Ne[k][X]:W=Ne[k],H=!0):T.samples>0&&st.useMultisampledRTT(T)===!1?W=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[X]:W=Ne,K.copy(T.viewport),se.copy(T.scissor),Xe=T.scissorTest}else K.copy(ct).multiplyScalar(tt).floor(),se.copy(it).multiplyScalar(tt).floor(),Xe=zt;if(X!==0&&(W=I),Re.bindFramebuffer(F.FRAMEBUFFER,W)&&Re.drawBuffers(T,W),Re.viewport(K),Re.scissor(se),Re.setScissorTest(Xe),H){let Ae=rt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,X)}else if(pe){let Ae=k;for(let ve=0;ve<T.textures.length;ve++){let Ne=rt.get(T.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,Ne.__webglTexture,X,Ae)}}else if(T!==null&&X!==0){let Ae=rt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,X)}$=-1};function Nc(T){let k=rt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Nt.textureFormatReadable(T.format),k.__typeReadable=Nt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,X,W,H,pe,Ae,ve=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Re.bindFramebuffer(F.FRAMEBUFFER,Ne);try{let $e=T.textures[ve],lt=$e.format,ut=$e.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve);let He=Nc($e);if(He.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-W&&X>=0&&X<=T.height-H&&F.readPixels(k,X,W,H,de.convert(lt),de.convert(ut),pe)}finally{let $e=U!==null?rt.get(U).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,W,H,pe,Ae,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ne=Ne[Ae],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(k>=0&&k<=T.width-W&&X>=0&&X<=T.height-H){Re.bindFramebuffer(F.FRAMEBUFFER,Ne);let $e=T.textures[ve],lt=$e.format,ut=$e.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve);let He=Nc($e);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(k,X,W,H,de.convert(lt),de.convert(ut),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Pt=U!==null?rt.get(U).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,Pt);let gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pu(F,gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ft),F.deleteSync(gt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,X=0){let W=Math.pow(2,-X),H=Math.floor(T.image.width*W),pe=Math.floor(T.image.height*W),Ae=k!==null?k.x:0,ve=k!==null?k.y:0;st.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Ae,ve,H,pe),Re.unbindTexture()},this.copyTextureToTexture=function(T,k,X=null,W=null,H=0,pe=0){let Ae,ve,Ne,$e,lt,ut,He,ft,Pt,gt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(X!==null)Ae=X.max.x-X.min.x,ve=X.max.y-X.min.y,Ne=X.isBox3?X.max.z-X.min.z:1,$e=X.min.x,lt=X.min.y,ut=X.isBox3?X.min.z:0;else{let dt=Math.pow(2,-H);Ae=Math.floor(gt.width*dt),ve=Math.floor(gt.height*dt),T.isDataArrayTexture?Ne=gt.depth:T.isData3DTexture?Ne=Math.floor(gt.depth*dt):Ne=1,$e=0,lt=0,ut=0}W!==null?(He=W.x,ft=W.y,Pt=W.z):(He=0,ft=0,Pt=0);let Mt=de.convert(k.format),wt=de.convert(k.type),qe;k.isData3DTexture?(st.setTexture3D(k,0),qe=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(st.setTexture2DArray(k,0),qe=F.TEXTURE_2D_ARRAY):(st.setTexture2D(k,0),qe=F.TEXTURE_2D),Re.activeTexture(F.TEXTURE0),Re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),Re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Re.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let qt=Re.getParameter(F.UNPACK_ROW_LENGTH),ks=Re.getParameter(F.UNPACK_IMAGE_HEIGHT),sn=Re.getParameter(F.UNPACK_SKIP_PIXELS),Wt=Re.getParameter(F.UNPACK_SKIP_ROWS),Pn=Re.getParameter(F.UNPACK_SKIP_IMAGES);Re.pixelStorei(F.UNPACK_ROW_LENGTH,gt.width),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt.height),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),Re.pixelStorei(F.UNPACK_SKIP_ROWS,lt),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,ut);let Or=T.isDataArrayTexture||T.isData3DTexture,ln=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let dt=rt.get(T),kt=rt.get(k),Bi=rt.get(dt.__renderTarget),yt=rt.get(kt.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,Bi.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Zt=0;Zt<Ne;Zt++)Or&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,H,ut+Zt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rt.get(k).__webglTexture,pe,Pt+Zt)),F.blitFramebuffer($e,lt,$e+Ae,lt+ve,He,ft,He+Ae,ft+ve,F.DEPTH_BUFFER_BIT,F.NEAREST);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||rt.has(T)){let dt=rt.get(T),kt=rt.get(k);Re.bindFramebuffer(F.READ_FRAMEBUFFER,G),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let Bi=0;Bi<Ne;Bi++)Or?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,H,ut+Bi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,H),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,pe,Pt+Bi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,pe),H!==0?F.blitFramebuffer($e,lt,$e+Ae,lt+ve,He,ft,He+Ae,ft+ve,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D(qe,pe,He,ft,Pt+Bi,$e,lt,Ae,ve):F.copyTexSubImage2D(qe,pe,He,ft,$e,lt,Ae,ve);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(qe,pe,He,ft,Pt,Ae,ve,Ne,Mt,wt,gt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,pe,He,ft,Pt,Ae,ve,Ne,Mt,gt.data):F.texSubImage3D(qe,pe,He,ft,Pt,Ae,ve,Ne,Mt,wt,gt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,He,ft,Ae,ve,Mt,wt,gt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,He,ft,gt.width,gt.height,Mt,gt.data):F.texSubImage2D(F.TEXTURE_2D,pe,He,ft,Ae,ve,Mt,wt,gt);Re.pixelStorei(F.UNPACK_ROW_LENGTH,qt),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ks),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,sn),Re.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,Pn),pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(qe),Re.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&st.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?st.setTextureCube(T,0):T.isData3DTexture?st.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?st.setTexture2DArray(T,0):st.setTexture2D(T,0),Re.unbindTexture()},this.resetState=function(){B=0,Y=0,U=null,Re.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(e),t.unpackColorSpace=ne._getUnpackColorSpace()}},td=new xr,Ac={};async function ed(e,t){if(Ac[e])return Ac[e];let i=await(await fetch(`assets/m/${e}.json`)).json(),r=atob(i.b64),a=new Uint8Array(r.length);for(let S=0;S<r.length;S++)a[S]=r.charCodeAt(S);let s=a.buffer,o=new Uint32Array(s,0,4),n=o[0],l=o[1],u=o[2]===1,c=16,h=new Float32Array(s,c,n*3);c+=n*12;let d=new Float32Array(s,c,n*3);c+=n*12;let p=new Float32Array(s,c,n*2);c+=n*8;let m=u?new Uint32Array(s,c,l):new Uint16Array(s,c,l),v=new Ee;v.setAttribute("position",new he(h.slice(),3)),v.setAttribute("normal",new he(d.slice(),3)),v.setAttribute("uv",new he(p.slice(),2)),v.setIndex(new he(m.slice(),1));let[g,f]=await Promise.all([td.loadAsync(`assets/m/${e}.webp`),td.loadAsync(`assets/m/${e}_n.webp`).catch(()=>null)]);g.colorSpace=Pe,g.anisotropy=4;let _={geo:v,map:g,nmap:f};return Ac[e]=_,t&&t(e),_}function Go(e,t,i=0){e.computeBoundingBox();let r=e.boundingBox,a=new D;r.getCenter(a),e.translate(-a.x,-r.min.y,-a.z),i&&e.rotateY(i),e.computeBoundingBox(),r=e.boundingBox;let s=t/(r.max.y-r.min.y);return e.scale(s,s,s),e.computeBoundingBox(),e.computeBoundingSphere(),e}var Vo=["hips","spine","chest","neck","head","clavL","uarmL","farmL","handL","clavR","uarmR","farmR","handR","ulegL","llegL","footL","ulegR","llegR","footR"],wx={spine:"hips",chest:"spine",neck:"chest",head:"neck",clavL:"chest",uarmL:"clavL",farmL:"uarmL",handL:"farmL",clavR:"chest",uarmR:"clavR",farmR:"uarmR",handR:"farmR",ulegL:"hips",llegL:"ulegL",footL:"llegL",ulegR:"hips",llegR:"ulegR",footR:"llegR"},Tx=Object.fromEntries(Vo.map((e,t)=>[e,t])),Mn=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)};function nd(e){let t=e.attributes.position.array,i=t.length/3;e.computeBoundingBox();let r=e.boundingBox.max.y,a=0;for(let f=0;f<i;f++)a=Math.max(a,Math.abs(t[f*3]));let s=0,o=0;for(let f=0;f<i;f++)Math.abs(t[f*3])>a*.55&&(s+=t[f*3+1],o++);let n=s/o,l=[];for(let f=0;f<i;f++){let _=t[f*3+1];_>n-.17*r&&_<n-.08*r&&l.push(Math.abs(t[f*3]))}l.sort((f,_)=>f-_);let u=Math.min(l[Math.floor(l.length*.92)]||.12*r,.13*r),c=0,h=0;for(let f=0;f<i;f++){let _=t[f*3+1];_>.22*r&&_<.32*r&&(c+=Math.abs(t[f*3]),h++)}let d=Math.max(.045*r,Math.min(.09*r,c/h)),p=Math.min(.52*r,n*.68),m=u*1.02,v=a-.085*r,g=(m+v)/2;return{H:r,armY:n,torso:u,maxX:a,legX:d,j:{hips:[0,p,0],spine:[0,p+(n-p)*.35,0],chest:[0,p+(n-p)*.7,0],neck:[0,n+.035*r,0],head:[0,n+.075*r,0],clavL:[u*.25,n,0],uarmL:[m,n,0],farmL:[g,n,0],handL:[v,n,0],clavR:[-u*.25,n,0],uarmR:[-m,n,0],farmR:[-g,n,0],handR:[-v,n,0],ulegL:[d,p-.03*r,0],llegL:[d,.28*r,0],footL:[d,.055*r,0],ulegR:[-d,p-.03*r,0],llegR:[-d,.28*r,0],footR:[-d,.055*r,0]}}}function id(e,t){let{j:i,H:r,armY:a,torso:s}=t,o=e.attributes.position.array,n=o.length/3,l=new Uint16Array(n*4),u=new Float32Array(n*4),c=i.hips[1];for(let h=0;h<n;h++){let d=o[h*3],p=o[h*3+1],m=Math.abs(d),v=d>=0?"L":"R",g={},f=(M,A)=>{A>.001&&(g[M]=(g[M]||0)+A)},_=Math.max(1-Mn(.07*r,.13*r,Math.abs(p-a)),(p<a?1-Mn(.2*r,.3*r,a-p):0)*Mn(s*1.3,s*1.6,m)),S=Mn(s*.85,s*1.25,m),y=_*S;if(y>0){let M=i["uarm"+v][0]*(d>=0?1:-1),A=Math.abs(i["farm"+v][0]),P=Math.abs(i["hand"+v][0]),C=Mn(A-.035*r,A+.035*r,m),I=Mn(P-.02*r,P+.02*r,m),G=Mn(Math.abs(M)-.02*r,Math.abs(M)+.06*r,m);f("chest",y*(1-G)*.5),f("clav"+v,y*(1-G)*.5),f("uarm"+v,y*G*(1-C)),f("farm"+v,y*C*(1-I)),f("hand"+v,y*I)}let b=1-y;if(b>0){let M=1-Mn(c-.06*r,c+.02*r,p);if(M>0){let P=i["lleg"+v][1],C=i["foot"+v][1],I=1-Mn(P-.04*r,P+.04*r,p),G=1-Mn(C-.01*r,C+.04*r,p),L=1-Mn(0,.025*r,m),B=v==="L"?"R":"L",Y=b*M*(1-I),U=b*M*I*(1-G),$=b*M*G;f("uleg"+v,Y*(1-L*.5)),f("uleg"+B,Y*L*.5),f("lleg"+v,U),f("foot"+v,$)}let A=b*(1-M);if(A>0){let P=i.spine[1],C=i.chest[1],I=i.neck[1],G=i.head[1],L=Mn(c,P,p),B=Mn(P,C,p),Y=Mn(I-.015*r,I+.01*r,p),U=Mn(I+.01*r,G+.01*r,p);f("hips",A*(1-L)),f("spine",A*L*(1-B)),f("chest",A*B*(1-Y)),f("neck",A*Y*(1-U)),f("head",A*U)}}let E=Object.entries(g).sort((M,A)=>A[1]-M[1]).slice(0,4),x=E.reduce((M,A)=>M+A[1],0)||1;E.length||E.push(["hips",1]),E.forEach(([M,A],P)=>{l[h*4+P]=Tx[M],u[h*4+P]=A/x})}e.setAttribute("skinIndex",new he(l,4)),e.setAttribute("skinWeight",new he(u,4))}function sd(e){let t={};for(let r of Vo){let a=new ws;a.name=r,t[r]=a}for(let r of Vo){let a=new D(...e.j[r]),s=wx[r];s&&(a.sub(new D(...e.j[s])),t[s].add(t[r])),t[r].position.copy(a)}let i=Vo.map(r=>t[r]);return{bones:t,skeleton:new cr(i),root:t.hips}}var It=(e,t,i)=>new D(e,t,i).normalize(),Te=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)},_i=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r)),rd={L:new D(1,0,0),R:new D(-1,0,0)},Rc=new be,ad=new be,Zv=new D,zs={relax:{L:[It(.18,-1,.02),It(.08,-1,.12)],R:[It(-.18,-1,.02),It(-.08,-1,.12)]},guard:{L:[It(.38,-.72,.42),It(-.32,.62,.72)],R:[It(-.38,-.72,.42),It(.32,.62,.72)]},rifle:{L:[It(.3,-.55,.78),It(-.62,.05,.78)],R:[It(-.42,-.72,.36),It(.12,.02,1)]},pistol:{L:[It(.2,-1,.05),It(.1,-1,.15)],R:[It(-.12,-.08,1),It(-.02,0,1)]},carry:{L:[It(.3,-.85,.35),It(-.2,.1,1)],R:[It(-.3,-.85,.35),It(.2,.1,1)]},heavy:{L:[It(.35,-.7,.55),It(-.55,-.15,.82)],R:[It(-.4,-.8,.25),It(.15,-.25,1)]}},Wo=class{constructor(e,t,i={}){let r=e.geo.clone();Go(r,t),this.H=t;let a=nd(r);id(r,a);let{bones:s,skeleton:o,root:n}=sd(a);this.b=s,this.info=a;let l=new Rt({map:e.map,normalMap:e.nmap||null,roughness:.72,metalness:.05});this.mat=l;let u=new lr(r,l);u.add(n),u.bind(o),u.castShadow=!0,u.frustumCulled=!1,this.mesh=u,this.group=new $t,this.tilt=new $t,this.group.add(this.tilt),this.tilt.add(u),this.hipY=s.hips.position.y,this.vel=new D,this.yaw=0,this.pose=i.pose||"relax",this.phase=Math.random()*6,this.run=0,this.t=Math.random()*10,this.legYaw=0,this.legDir=1,this.act=null,this.actT=0,this.actDur=.4,this.actSide=1,this.recoil=0,this.hit=0,this.down=0,this.downTgt=0,this.roll=-1,this.eat=0,this.arm={L:[zs.relax.L[0].clone(),zs.relax.L[1].clone()],R:[zs.relax.R[0].clone(),zs.relax.R[1].clone()]},this.flash=0,l.onBeforeCompile=c=>{c.uniforms.uFlash={value:0},this._u=c.uniforms,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlash;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.35,0.3), uFlash);`)}}attach(e,t="handR"){return this.b[t].add(e),e}play(e,t,i){this.act=e,this.actT=0,this.actDur=t,i!==void 0&&(this.actSide=i)}doRoll(){this.roll=0}hurt(){this.hit=1,this.flash=.8}update(e){this.t+=e;let t=this.b,i=this.H,r=this.vel.length(),a=Math.min(1,r/(3.2*i/1.75));this.run=_i(this.run,this.down>.2?0:a,9,e),this.down=_i(this.down,this.downTgt,this.downTgt>this.down?7:3.5,e),this.hit=_i(this.hit,0,7,e),this.recoil=_i(this.recoil,0,14,e),this.flash=_i(this.flash,0,10,e),this._u&&(this._u.uFlash.value=this.flash),this.act&&(this.actT+=e/this.actDur,this.actT>=1&&(this.act=null));let s=this.act?this.actT:0,o=1,n=0;if(r>.05){let b=Math.atan2(this.vel.x,this.vel.z)-this.yaw;b=Math.atan2(Math.sin(b),Math.cos(b));let E=Math.abs(b)>Math.PI*.6,x=E?Math.atan2(Math.sin(b+Math.PI),Math.cos(b+Math.PI)):b;this.legYaw=_i(this.legYaw,en.clamp(x,-1,1),8,e),this.legDir=_i(this.legDir,E?-1:1,8,e)}else this.legYaw=_i(this.legYaw,0,5,e),this.legDir=_i(this.legDir,1,5,e);let l=1.35*i/1.75;this.phase+=e*(r/l)*Math.PI*(r>.05?1:0)*this.legDir;let u=this.phase,c=this.run,h=Math.sin(this.t*1.7),d=.62*c,p=1.15*c,m=(b,E)=>{let x=Math.sin(u+E),M=Math.cos(u+E),A=t["uleg"+b],P=t["lleg"+b],C=t["foot"+b];A.rotation.set(-d*x-.05*c,0,(b==="L"?1:-1)*.03),P.rotation.set(.08+p*Math.pow(Math.max(0,M*this.legDir),1.4)+.12*c,0,0),C.rotation.set(-(A.rotation.x+P.rotation.x)*.55,0,0)};m("L",0),m("R",Math.PI);let v=(Math.abs(Math.cos(u))-.6)*.07*i*c;t.hips.position.y=this.hipY+v-.012*i*(1-c)*(1+h)*.5,t.hips.rotation.set(0,this.legYaw,.05*Math.sin(u)*c+.015*Math.sin(this.t*.6)*(1-c));let g=.16*c*this.legDir;t.spine.rotation.set(g*.5+.02*h*(1-c),-this.legYaw*.5,-.03*Math.sin(u)*c),t.chest.rotation.set(g*.5-this.hit*.3+.015*h,-this.legYaw*.5,0),t.neck.rotation.set(-g*.6,0,0),t.head.rotation.set(.04*Math.sin(u*2)*c,.06*Math.sin(this.t*.4)*(1-c),0);let f=zs[this.pose]||zs.relax,_={L:[f.L[0].clone(),f.L[1].clone()],R:[f.R[0].clone(),f.R[1].clone()]};if(this.pose==="staff"){let b=Math.sin(u)*.55*c,E=.04*Math.sin(this.t*1.3)*(1-c);_.L[0].set(.18,-1,b+E).normalize(),_.L[1].set(.08,-.9,b+E+.3*c+.12).normalize(),_.R[0].set(-.3,-.9,.32-b*.35+E).normalize()}if(this.pose==="relax"){let b=Math.sin(u)*.55*c;_.L[0].set(.18,-1,b).normalize(),_.L[1].set(.08,-.9,b+.3*c).normalize(),_.R[0].set(-.18,-1,-b).normalize(),_.R[1].set(-.08,-.9,-b+.3*c).normalize()}let S=12,y=this.act;if(y==="punch"){let b=this.actSide>0?"L":"R",E=this.actSide,x=s<.3?Te(0,.3,s):1-Te(.45,1,s);_[b][0].lerp(It(.05*E,-.02,1),x).normalize(),_[b][1].lerp(It(-.02*E,.02,1),x).normalize(),t.chest.rotation.y+=-.45*E*x,t.spine.rotation.x+=.12*x,S=30}else if(y==="chop"){let b=Te(0,.32,s)*(1-Te(.32,.5,s)),E=Te(.32,.5,s)*(1-Te(.7,1,s));_.R[0].lerp(It(-.3,.92,-.15),b).lerp(It(-.15,-.35,.92),E).normalize(),_.R[1].lerp(It(-.1,.5,-.85),b).lerp(It(.05,-.75,.65),E).normalize(),t.chest.rotation.x+=-.2*b+.35*E,t.chest.rotation.y+=.25*b-.3*E,S=26}else if(y==="slam"){let b=Te(0,.4,s)*(1-Te(.4,.55,s)),E=Te(.4,.55,s)*(1-Te(.75,1,s));for(let x of["L","R"]){let M=x==="L"?1:-1;_[x][0].lerp(It(.18*M,.95,-.25),b).lerp(It(.12*M,-.35,.93),E).normalize(),_[x][1].lerp(It(-.12*M,.8,-.55),b).lerp(It(-.15*M,-.3,.95),E).normalize()}t.spine.rotation.x+=-.22*b+.5*E,S=24}else if(y==="cook"){let b=Te(0,.2,s)*(1-Te(.8,1,s));_.L[0].lerp(It(.3,-.45,.85),b).normalize(),_.L[1].lerp(It(-.35,.35,.87),b).normalize(),_.R[0].lerp(It(-.3,-.45,.85),b).normalize(),_.R[1].lerp(It(.35,.35,.87),b).normalize(),t.chest.rotation.x+=.08*b}else if(y==="throw"){let b=Te(0,.35,s)*(1-Te(.35,.5,s)),E=Te(.35,.5,s)*(1-Te(.7,1,s));_.R[0].lerp(It(-.45,.45,-.77),b).lerp(It(-.15,.3,.94),E).normalize(),_.R[1].lerp(It(-.15,.95,-.25),b).lerp(It(0,-.2,1),E).normalize(),_.L[0].lerp(It(.3,.1,.95),b).lerp(It(.3,-.9,-.2),E).normalize(),t.chest.rotation.y+=.55*b-.5*E,t.spine.rotation.x+=-.1*b+.2*E,S=24}else if(y==="eat"){let b=Te(0,.25,s)*(1-Te(.8,1,s));_.R[0].lerp(It(-.35,-.6,.72),b).normalize(),_.R[1].lerp(It(.55,.8,.2),b).normalize(),t.head.rotation.x+=.15*Math.sin(s*30)*b}else if(y==="wave"){let b=Te(0,.15,s)*(1-Te(.85,1,s));_.R[0].lerp(It(-.6,.6,.3),b).normalize(),_.R[1].lerp(It(-.1+.5*Math.sin(s*22),1,.1),b).normalize()}else if(y==="cheer"){let b=Te(0,.15,s)*(1-Te(.85,1,s));_.R[0].lerp(It(-.35,.9,.2),b).normalize(),_.R[1].lerp(It(-.1,1,.1),b).normalize(),_.L[0].lerp(It(.35,.9,.2),b).normalize(),_.L[1].lerp(It(.1,1,.1),b).normalize()}if(this.recoil>.01){for(let b of["L","R"])_[b][1].y+=this.recoil*.45,_[b][1].z-=this.recoil*.25,_[b][1].normalize(),_[b][0].y+=this.recoil*.15,_[b][0].normalize();t.chest.rotation.x-=this.recoil*.18}if(this.down>.01){let b=this.down;for(let E of["L","R"]){let x=E==="L"?1:-1;_[E][0].lerp(It(.9*x,.2,-.3),b).normalize(),_[E][1].lerp(It(.9*x,.35,-.2),b).normalize()}t.ulegL.rotation.x-=.2*b,t.ulegR.rotation.x-=.35*b,t.ulegL.rotation.z+=.18*b,t.ulegR.rotation.z-=.12*b,t.llegL.rotation.x+=.35*b,t.llegR.rotation.x+=.15*b,t.head.rotation.y+=.5*b}for(let b of["L","R"])for(let E=0;E<2;E++)this.arm[b][E].lerp(_[b][E],1-Math.exp(-S*e)).normalize();if(this._arms(),this.roll>=0){this.roll+=e/.45;let b=Math.min(1,this.roll),E=b*b*(3-2*b);this.tilt.position.set(0,i*.42,0),this.mesh.position.set(0,-i*.42,0),this.tilt.rotation.x=E*Math.PI*2;let x=Math.sin(b*Math.PI);t.ulegL.rotation.x-=1.4*x,t.ulegR.rotation.x-=1.4*x,t.llegL.rotation.x+=2*x,t.llegR.rotation.x+=2*x,t.spine.rotation.x+=.7*x,this.roll>=1&&(this.roll=-1,this.tilt.rotation.x=0,this.tilt.position.set(0,0,0),this.mesh.position.set(0,0,0))}else{let b=this.down;this.tilt.rotation.x=-1.48*b*b*(3-2*b),this.tilt.position.set(0,.05*i*b,-.12*i*b)}}_arms(){let e=this.b;for(let t of["L","R"]){let i=e["clav"+t],r=e["uarm"+t],a=e["farm"+t];i.rotation.set(0,0,0),Rc.setFromUnitVectors(rd[t],this.arm[t][0]),r.quaternion.copy(Rc),ad.setFromUnitVectors(rd[t],this.arm[t][1]),a.quaternion.copy(Rc).invert().multiply(ad),e["hand"+t].rotation.set(0,0,0)}}muzzle(e,t){return(t||this.b.handR).getWorldPosition(e),e}},qn=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)},Br=12;function Ax(e,t){let i=t.attributes.position.array,r=i.length/3,a=t.boundingBox.max.y,s=new Float32Array(r),o=new Float32Array(r),n=[null],l={},u=(d,p,m)=>{l[p]||(l[p]=[]),l[p].push(d),s[d]=p,o[d]=m},c=d=>{let p=0,m=0,v=0;for(let g of d)p+=i[g*3],m+=i[g*3+1],v+=i[g*3+2];return[p/d.length,m/d.length,v/d.length]},h=d=>{for(let[p,m]of Object.entries(d))n[p]=m(l[p]?c(l[p]):[0,0,0])};if(e==="melo"){let d=.44*a;for(let m=0;m<r;m++){let v=i[m*3],g=i[m*3+1],f=i[m*3+2],_=1-qn(d-.06*a,d+.04*a,g);_>0&&u(m,1+(v>0?0:1)+(f>0?0:2),_)}let p=m=>v=>[[v[0],d,v[2]],[1,0,0],-.55,m,.06,1,.5,.05];h({1:p(0),2:p(.5),3:p(Math.PI),4:p(Math.PI+.5)})}else if(e==="seka"){let d=.6*a;for(let m=0;m<r;m++){let v=i[m*3],g=i[m*3+1],f=1-qn(d-.05*a,d+.03*a,g);f>0&&u(m,v>0?1:2,f)}let p=m=>v=>[[v[0],d,v[2]],[1,0,0],-.5,m,.12,1,.3,.04];h({1:p(0),2:p(Math.PI)})}else if(e==="wild"){let d=A=>{let P=[];for(let C=0;C<r;C++)A(i[C*3],i[C*3+1],i[C*3+2])&&P.push(C);return c(P)},p=d((A,P)=>P<.16*a&&A>.3*a),m=d((A,P)=>P<.16*a&&A<-.3*a),v=d((A,P)=>P<.12*a&&A>.05*a&&A<.27*a),g=d((A,P)=>P<.12*a&&A<-.05*a&&A>-.27*a),f=[.33*a,.76*a,p[2]*.3],_=[-.33*a,.76*a,m[2]*.3],S=[.15*a,.4*a,v[2]],y=[-.15*a,.4*a,g[2]],b=[[f,p,.17*a,1],[_,m,.17*a,2],[S,v,.12*a,3],[y,g,.12*a,4],[[0,.42*a,0],[0,.95*a,0],.3*a,0]],E=(A,P,C,I,G)=>{let L=G[0]-I[0],B=G[1]-I[1],Y=G[2]-I[2],U=((A-I[0])*L+(P-I[1])*B+(C-I[2])*Y)/(L*L+B*B+Y*Y),$=Math.max(0,Math.min(1,U));return[Math.hypot(A-I[0]-L*$,P-I[1]-B*$,C-I[2]-Y*$),U]};for(let A=0;A<r;A++){let P=i[A*3],C=i[A*3+1],I=i[A*3+2],G=9,L=0,B=0;for(let[Y,U,$,j]of b){let[K,se]=E(P,C,I,Y,U),Xe=K/$;Xe<G&&(G=Xe,L=j,B=se)}L>0&&u(A,L,L<=2?qn(-.02,.1,B):qn(-.05,.15,B))}let x=(A,P)=>()=>[P,[1,0,0],-.35,A,.06,1,-.5,.05],M=(A,P)=>()=>[P,[1,0,0],-.38,A,.07,1,.15,.03];h({1:x(0,f),2:x(.35,_),3:M(Math.PI,S),4:M(Math.PI+.35,y)})}else if(e==="luna"){for(let p=0;p<r;p++){let m=i[p*3],v=i[p*3+1],g=qn(.13*a,.22*a,Math.abs(m))*qn(.3*a,.42*a,v);g>.01&&u(p,m>0?1:2,g)}let d=p=>()=>[[.15*a*p,.52*a,.15*a],[0,0,1],.75*p,0,0,1,-.9*p,.35*p];h({1:d(1),2:d(-1)})}else if(e==="jet"){let d=0;for(let m=0;m<r;m++)d+=i[m*3+2];d/=r;for(let m=0;m<r;m++){let v=i[m*3],g=i[m*3+1],f=i[m*3+2]-d,_=(1-qn(.3*a,.4*a,g))*qn(-.68*a,-.58*a,f)*(1-qn(.95*a,1.05*a,f));_>.01&&u(m,1+(v>0?0:1)+(f>0?0:2),_)}let p=m=>v=>[[v[0],.38*a,v[2]],[1,0,0],-.75,m,.1,1,.15,.05];h({1:p(0),2:p(.6),3:p(Math.PI),4:p(Math.PI+.6)})}else if(e==="aspect"){let d=t.index.array,p=new Int32Array(r);for(let S=0;S<r;S++)p[S]=S;let m=S=>{for(;p[S]!==S;)p[S]=p[p[S]],S=p[S];return S},v=new Float32Array(r);for(let S=0;S<r;S++)v[S]=Math.hypot(i[S*3],i[S*3+2]);let g=.2*a;for(let S=0;S<d.length;S+=3)for(let y=0;y<3;y++){let b=d[S+y],E=d[S+(y+1)%3];if(v[b]>g&&v[E]>g){let x=m(b),M=m(E);x!==M&&(p[x]=M)}}let f={};for(let S=0;S<r;S++)if(v[S]>g){let y=m(S);(f[y]||(f[y]=[])).push(S)}for(let S of Object.values(f)){let y=S.slice().sort((M,A)=>v[M]-v[A]).slice(0,Math.max(3,S.length*.1|0)),b=0,E=0;for(let M of y)b+=i[M*3],E+=i[M*3+2];let x=Math.floor((Math.atan2(E,b)+Math.PI)/(Math.PI*2)*8+.5)%8;for(let M of S)u(M,1+x,qn(g,.27*a,v[M]))}let _={};for(let S=0;S<8;S++){let y=S/8*Math.PI*2-Math.PI;_[1+S]=()=>[[Math.cos(y)*.2*a,.55*a,Math.sin(y)*.2*a],[0,1,0],.22,S%2*Math.PI+(S<4?0:Math.PI),.18*a,1,.08,.03]}h(_)}return t.setAttribute("aPart",new he(s,1)),t.setAttribute("aW",new he(o,1)),n}function od(e,t,i){let r=[],a=[],s=[],o=[];for(let n=0;n<Br;n++){let l=t[n];r.push(new D(...l?l[0]:[0,0,0])),a.push(new D(...l?l[1]:[1,0,0]).normalize()),s.push(new oe(l?l[2]:0,l?l[3]:0,l?l[4]:0,l?l[5]:1)),o.push(new oe(l?l[6]:0,l?l[7]:0,0,0))}e.onBeforeCompile=n=>{Object.assign(n.uniforms,{uPiv:{value:r},uAx:{value:a},uPrm:{value:s},uPrm2:{value:o},uTime:e.userData.time}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aPart; attribute float aW; attribute vec4 iA; attribute vec4 iB;
uniform vec3 uPiv[${Br}]; uniform vec3 uAx[${Br}]; uniform vec4 uPrm[${Br}]; uniform vec4 uPrm2[${Br}]; uniform float uTime;
varying vec4 vIA; varying vec4 vIB;
vec3 rotA(vec3 v, vec3 a, float t){ float c=cos(t), s=sin(t); return v*c + cross(a,v)*s + a*dot(a,v)*(1.0-c); }
void enAnim(out int pi, out float ang, out float lift){
  pi = int(aPart + 0.5); ang = 0.0; lift = 0.0;
  if (pi > 0) { vec4 P = uPrm[pi]; vec4 P2 = uPrm2[pi]; float ph = iA.x * P.w + P.y;
    ang = (P.x * sin(ph) * iA.y + P2.x * iA.z + P2.y * sin(uTime * 2.3 + P.y + iB.z * 6.0) * (1.0 - iA.y)) * aW;
    lift = P.z * max(0.0, cos(ph)) * iA.y * aW; }
}
`).replace("#include <beginnormal_vertex>",`
int pn; float an; float ln; enAnim(pn, an, ln);
vec3 objectNormal = pn > 0 ? rotA(normal, uAx[pn], an) : normal;
#ifdef USE_TANGENT
vec3 objectTangent = vec3( tangent.xyz );
#endif`).replace("#include <begin_vertex>",`
int pi; float ang; float lift; enAnim(pi, ang, lift); vIA = iA; vIB = iB;
vec3 transformed = pi > 0 ? uPiv[pi] + rotA(position - uPiv[pi], uAx[pi], ang) + vec3(0.0, lift, 0.0) : position;`),i||(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vIA; varying vec4 vIB; uniform float uTime;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,0.78,0.22) * (0.75 + 0.5*luminance(diffuseColor.rgb)), vIB.x);`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), vIA.w);
gl_FragColor.rgb += vec3(1.0,0.75,0.2) * vIB.x * 0.25 * (0.6 + 0.4*sin(uTime*6.0 + vIB.z*20.0));`))},e.customProgramCacheKey=()=>"en"+(i?"d":"c")+e.userData.key}var Xo=class{constructor(e,t,i,r,a){let s=t.geo.clone();Go(s,i.h,i.yaw||0),this.type=e,this.def=i,this.cap=r,this.J=Ax(e,s);let o=new li(new Float32Array(r*4),4),n=new li(new Float32Array(r*4),4);o.setUsage(Ni),n.setUsage(Ni),s.setAttribute("iA",o),s.setAttribute("iB",n),this.iA=o,this.iB=n;let l=new Rt({map:t.map,normalMap:t.nmap||null,roughness:.45,metalness:.35});l.userData.time=a,l.userData.key=e,od(l,this.J,!1);let u=new Cs({depthPacking:sc});u.userData.time=a,u.userData.key=e,od(u,this.J,!0);let c=new an(s,l,r);c.instanceMatrix.setUsage(Ni),c.customDepthMaterial=u,c.castShadow=!0,c.receiveShadow=!1,c.frustumCulled=!1,c.count=0,this.mesh=c,this.list=[],this.geoH=s.boundingBox.max.y}},ld=new Ot,cd=new be,hd=new Ue(0,0,0,"YXZ"),ud=new D,dd=new D;function fd(e){let t=e.list,i=e.iA.array,r=e.iB.array,a=Math.min(t.length,e.cap);for(let s=0;s<a;s++){let o=t[s];hd.set(o.pitch,o.yaw,o.roll),cd.setFromEuler(hd),ud.set(o.x,o.y+o.bob,o.z);let n=o.scale*o.grow;dd.set(n*(1+o.squash*.25),n*(1-o.squash),n*(1+o.squash*.25)),ld.compose(ud,cd,dd),e.mesh.setMatrixAt(s,ld),i[s*4]=o.phase,i[s*4+1]=o.run,i[s*4+2]=o.atk,i[s*4+3]=o.flash,r[s*4]=o.gold?1:0,r[s*4+1]=0,r[s*4+2]=o.seed,r[s*4+3]=0}e.mesh.count=a,e.mesh.instanceMatrix.needsUpdate=!0,e.iA.needsUpdate=!0,e.iB.needsUpdate=!0}function qo(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),s={},o={},n=e[0].morphTargetsRelative,l=new Ee;l.morphTargetsRelative=n;let u=0;for(let c=0;c<e.length;++c){let h=e[c],d=0,p=0;if(i!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(n!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(i)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(i){let c=0,h=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=e[d].attributes.position.count}l.setIndex(h)}for(let c in s){let h=pd(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let p=[];for(let v=0;v<o[c].length;++v)p.push(o[c][v][d]);let m=pd(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function pd(e){let t,i,r,a=-1,s=0;for(let u=0;u<e.length;++u){let c=e[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*i}let o=new t(s),n=new he(o,i,r),l=0;for(let u=0;u<e.length;++u){let c=e[u];if(c.isInterleavedBufferAttribute){let h=l/i;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<i;m++){let v=c.getComponent(d,m);n.setComponent(d+h,m,v)}}else o.set(c.array,l);l+=c.count*i}return a!==void 0&&(n.gpuType=a),n}var Kt=(e,t)=>e+Math.random()*(t-e);function Cc(e,t,i=1){let r=document.createElement("canvas");r.width=r.height=e;let a=r.getContext("2d"),s=a.createImageData(e,e);for(let n=0;n<e;n++)for(let l=0;l<e;l++){let[u,c,h]=t(l/e,n/e),d=(n*e+l)*4;s.data[d]=u,s.data[d+1]=c,s.data[d+2]=h,s.data[d+3]=255}a.putImageData(s,0,0);let o=new As(r);return o.wrapS=o.wrapT=xs,o.repeat.set(i,i),o.colorSpace=Pe,o.anisotropy=8,o}function md(e){let t=new Float32Array(4096),i=e;for(let a=0;a<t.length;a++)i=i*16807%2147483647,t[a]=i/2147483647;let r=(a,s)=>t[(s%64+64)%64*64+(a%64+64)%64];return(a,s,o)=>{let n=a*o,l=s*o,u=Math.floor(n),c=Math.floor(l),h=n-u,d=l-c,p=h*h*(3-2*h),m=d*d*(3-2*d),v=r(u,c),g=r(u+1,c),f=r(u,c+1),_=r(u+1,c+1);return v+(g-v)*p+(f-v)*m+(v-g-f+_)*p*m}}var Yo=class{constructor(e){this.r=e;let t=this.scene=new rr;t.fog=new sr(12572904,45,110),this.hemi=new _r(13625087,5925690,1.1),t.add(this.hemi);let i=this.sun=new Sr(16773590,2.4);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let r=i.shadow.camera;r.left=-34,r.right=34,r.top=34,r.bottom=-34,r.near=1,r.far=140,i.shadow.bias=-6e-4,i.shadow.normalBias=.03,t.add(i),t.add(i.target),this.houseLight=new Yi(16756832,0,14,1.6),this.houseLight.position.set(0,2.2,2.8+.6),t.add(this.houseLight),this._sky(),this._ground(),this._forest(),this._props(),this.walls=[],this._walls(),this._house(),this.gear=new $t,t.add(this.gear)}_sky(){let e=new _n(300,32,16);this.skyU={top:{value:new vt(5941224)},bot:{value:new vt(14479359)},sunDir:{value:new D(0,1,0)},sunCol:{value:new vt(16773312)}};let t=new hn({side:Ye,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sunDir; uniform vec3 sunCol; varying vec3 vP;
        void main(){ float h = max(vP.y,0.0); vec3 c = mix(bot, top, pow(h,0.55)); float d = max(dot(vP, sunDir),0.0);
        c += sunCol * (pow(d, 400.0)*2.0 + pow(d, 8.0)*0.35); gl_FragColor = vec4(c,1.0); }`});this.sky=new _t(e,t),this.scene.add(this.sky)}_ground(){let e=md(7),t=md(31),i=Cc(512,(v,g)=>{let f=e(v,g,8)*.6+e(v,g,32)*.4,_=t(v,g,64);return[52+f*40+_*18,96+f*50+_*22,38+f*22]},30),r=Cc(512,(v,g)=>{let f=e(v,g,16)*.5+t(v,g,48)*.5;return[118+f*50,96+f*40,70+f*30]},14),a=new hi(240,240,160,160);a.rotateX(-Math.PI/2);let s=a.attributes.position,o=new Float32Array(s.count);for(let v=0;v<s.count;v++){let g=s.getX(v),f=s.getZ(v),_=Math.hypot(g,f),S=1-en.smoothstep(_,13,16),y=Math.atan2(f,g);for(let b=0;b<4;b++){let E=Math.abs(Math.atan2(Math.sin(y-b*Math.PI/2),Math.cos(y-b*Math.PI/2)))*_;_>12&&_<70&&(S=Math.max(S,(1-en.smoothstep(E,1.6,3.4))*.85))}S=Math.min(1,S+(e(g/60+2,f/60,4)-.6)*.5*(_<30?1:0)),o[v]=Math.max(0,Math.min(1,S)),_>34&&s.setY(v,(t(g/80+5,f/80,3)-.5)*2.5*en.smoothstep(_,34,60))}a.setAttribute("aDirt",new he(o,1)),a.computeVertexNormals();let n=new Rt({map:i,roughness:.95});n.onBeforeCompile=v=>{v.uniforms.dirtMap={value:r},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute float aDirt; varying float vDirt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDirt = aDirt;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D dirtMap; varying float vDirt;`).replace("#include <map_fragment>",`#include <map_fragment>
vec4 dc = texture2D(dirtMap, vMapUv*0.47); diffuseColor.rgb = mix(diffuseColor.rgb, dc.rgb, vDirt);`)};let l=new _t(a,n);l.receiveShadow=!0,this.scene.add(l),this.ground=l;let u=new cn(.12,.45,4,1,!0);u.translate(0,.22,0);let c=new Rt({color:6131516,roughness:1,side:we}),h=2600,d=new an(u,c,h),p=new Ot,m=0;for(;m<h;){let v=Kt(15,44),g=Kt(0,Math.PI*2),f=!1;for(let _=0;_<4;_++)Math.abs(Math.atan2(Math.sin(g-_*Math.PI/2),Math.cos(g-_*Math.PI/2)))*v<3.5&&(f=!0);f||(p.compose(new D(Math.cos(g)*v,0,Math.sin(g)*v),new be().setFromEuler(new Ue(Kt(-.2,.2),Kt(0,6),Kt(-.2,.2))),new D(1,Kt(.6,1.5),1)),d.setMatrixAt(m++,p))}this.scene.add(d)}_forest(){let e=new xe(.18,.28,2.4,6);e.translate(0,1.2,0);let t=new cn(1.9,3.6,7);t.translate(0,3.4,0);let i=new cn(1.45,2.8,7);i.translate(0,4.9,0);let r=new cn(.95,2,7);r.translate(0,6.2,0);let a=qo([t,i,r]),s=new Rt({color:5914672,roughness:1}),o=new Rt({color:3107642,roughness:.9,flatShading:!0}),n=new mr(2.1,1);n.translate(0,3.8,0);let l=new Rt({color:5212730,roughness:.9,flatShading:!0}),u=420,c=new an(e,s,u),h=new an(a,o,u),d=new an(n,l,u),p=0,m=0,v=new Ot,g=new vt;for(let y=0;y<u;y++){let b,E,x=!1;for(let A=0;A<30&&!x;A++){b=36+Math.pow(Math.random(),.7)*60,E=Kt(0,Math.PI*2),x=!0;for(let P=0;P<4;P++)Math.abs(Math.atan2(Math.sin(E-P*Math.PI/2),Math.cos(E-P*Math.PI/2)))*b<5+b*.05&&(x=!1)}let M=Kt(.8,1.5);v.compose(new D(Math.cos(E)*b,-.2,Math.sin(E)*b),new be().setFromEuler(new Ue(0,Kt(0,6),0)),new D(M,M*Kt(.85,1.25),M)),c.setMatrixAt(y,v),Math.random()<.65?(h.setMatrixAt(p,v),g.setHSL(Kt(.28,.36),Kt(.35,.55),Kt(.22,.32)),h.setColorAt(p++,g)):(d.setMatrixAt(m,v),g.setHSL(Kt(.2,.3),Kt(.4,.6),Kt(.28,.4)),d.setColorAt(m++,g))}h.count=p,d.count=m;for(let y of[c,h,d])y.castShadow=!0,y.receiveShadow=!0,this.scene.add(y);let f=new Rs(1,0),_=new Rt({color:9079428,roughness:.9,flatShading:!0}),S=new an(f,_,60);for(let y=0;y<60;y++){let b=Kt(20,60),E=Kt(0,6.28),x=Kt(.3,1.2);v.compose(new D(Math.cos(E)*b,x*.2,Math.sin(E)*b),new be().setFromEuler(new Ue(Kt(0,3),Kt(0,3),0)),new D(x*1.3,x*.7,x)),S.setMatrixAt(y,v)}S.castShadow=S.receiveShadow=!0,this.scene.add(S)}_props(){let e=new $t,t=document.createElement("canvas");t.width=512,t.height=160;let i=t.getContext("2d");i.fillStyle="#e8e4da",i.fillRect(0,0,512,160),i.fillStyle="#2b3a55",i.font="bold 84px sans-serif",i.textAlign="center",i.fillText("인공 Co.",256,110),i.strokeStyle="rgba(40,30,20,0.55)",i.lineWidth=6,i.beginPath(),i.moveTo(340,0),i.lineTo(300,70),i.lineTo(360,160),i.stroke();let r=new As(t);r.colorSpace=Pe;let a=new _t(new ae(3.2,1,.12),[0,0,0,0,new Rt({map:r}),new Rt({color:5592405})].map(l=>l||new Rt({color:7829367})));a.position.set(-5.2,1.7,-6.6),a.rotation.set(.05,.55,-.22),a.castShadow=!0,e.add(a);for(let l of[-1,1]){let u=new _t(new xe(.06,.06,1.8),new Rt({color:6710886,metalness:.6}));u.position.set(-5.2+l*1.2*Math.cos(.55),.8,-6.6-l*1.2*Math.sin(.55)),u.rotation.z=l*.12,u.castShadow=!0,e.add(u)}let s=new Rt({color:8093574,metalness:.7,roughness:.45}),o=new Rt({color:10187591,roughness:.85}),n=[[6.5,-5.5],[7.5,4.8],[-7.8,3.5],[-3,8],[4,8.5],[-8.5,-3.5]];for(let[l,u]of n)for(let c=0;c<5;c++){let h=Math.random()<.45,d=new _t(h?new ae(.8,.8,.8):new ae(Kt(.3,1.1),Kt(.15,.5),Kt(.3,.9)),h?o:s);d.position.set(l+Kt(-1,1),h?.4:Kt(.1,.5),u+Kt(-1,1)),d.rotation.set(h?0:Kt(-.5,.5),Kt(0,3),h?0:Kt(-.4,.4)),d.castShadow=d.receiveShadow=!0,e.add(d)}this.scene.add(e)}_walls(){let e=s=>{let o=[],n=Math.PI*2/8,l=9;for(let u=0;u<l;u++){let c=-n/2+(u+.5)*n/l,h;if(s===0){h=new xe(.17,.2,Kt(1.4,1.75),6),h.translate(0,.75,0);let d=new cn(.17,.35,6);d.translate(0,1.6,0),h=qo([h.toNonIndexed(),d.toNonIndexed()])}else h=new ae(.32,s===1?1.5:1.75,WR*n/l+.05,1,1,1),h.translate(0,s===1?.75:.875,0),h=h.toNonIndexed();if(h.rotateY(-c),h.translate(Math.cos(c)*WR,0,Math.sin(c)*WR),o.push(h),s===0&&u%3===1){let d=new ae(.12,.14,WR*n*.36);d.translate(.18,1.05,0),d.rotateY(-c),d.translate(Math.cos(c)*WR,0,Math.sin(c)*WR),o.push(d.toNonIndexed())}if(s>=1&&u%2===0){let d=new ae(.42,s===1?1.6:1.9,.16);d.translate(0,s===1?.8:.95,0),d.rotateY(-c),d.translate(Math.cos(c)*(WR+.02),0,Math.sin(c)*(WR+.02)),o.push(d.toNonIndexed())}}return qo(o)};this.wallGeo=[e(0),e(1),e(2),e(2)];let t=Cc(256,(s,o)=>{let n=.5+.5*Math.sin(o*90+Math.sin(s*9)*3);return[120+n*40,84+n*28,52+n*18]},2);this.wallMat=[new Rt({map:t,roughness:.9}),new Rt({color:9278620,metalness:.7,roughness:.45}),new Rt({color:6055536,metalness:.85,roughness:.3}),new Rt({color:14725184,metalness:.95,roughness:.25,emissive:3810304})];let i=new Rs(.35,0);this.rubbleMat=new Rt({color:7035464,roughness:1,flatShading:!0});let r=new cn(.07,.6,4);r.rotateZ(-Math.PI/2),r.translate(.3,0,0);let a=new Rt({color:10133670,metalness:.8,roughness:.3});for(let s=0;s<8;s++){let o=(s+.5)*Math.PI/4,n=new $t;n.rotation.y=-o,this.scene.add(n);let l=new _t(this.wallGeo[0],this.wallMat[0]);l.castShadow=l.receiveShadow=!0,n.add(l);let u=new $t;for(let h=0;h<9;h++){let d=new _t(i,this.rubbleMat),p=Kt(-.35,.35);d.position.set(Math.cos(p)*WR+Kt(-.6,.6),.1,Math.sin(p)*WR),d.scale.setScalar(Kt(.6,1.4)),d.rotation.set(Kt(0,3),Kt(0,3),0),d.castShadow=!0,u.add(d)}u.visible=!1,n.add(u);let c=new $t;for(let h=0;h<14;h++){let d=-.36+h*.055,p=new _t(r,a);p.position.set(Math.cos(d)*(WR+.12),.5+h%2*.5,Math.sin(d)*(WR+.12)),p.rotation.y=-d,p.rotation.z=Kt(-.15,.15),c.add(p)}c.visible=!1,n.add(c),this.walls.push({i:s,a:o,pivot:n,mesh:l,rubble:u,spikes:c,hp:1,max:1,shake:0,rebuild:0})}}setWallTier(e,t){for(let i of this.walls)i.mesh.geometry=this.wallGeo[Math.min(2,e)],i.mesh.material=t?this.wallMat[3]:this.wallMat[Math.min(2,e)]}_house(){let e=new $t,t=new Rt({color:14273456,roughness:.9}),i=new Rt({color:10238766,roughness:.7}),r=new _t(new ae(4.6,2.6,4.2),t);r.position.y=1.3,e.add(r);let a=new _t(new cn(3.7,1.8,4),i);a.position.y=3.5,a.rotation.y=Math.PI/4,a.scale.set(1,1,.92),e.add(a);let s=new _t(new ae(1,1.8,.1),new Rt({color:7029801}));s.position.set(0,.9,2.11),e.add(s);let o=this.winMat=new Rt({color:3359829,emissive:16752704,emissiveIntensity:0});for(let[u,c,h]of[[-1.5,2.11,0],[1.5,2.11,0],[2.31,0,Math.PI/2],[-2.31,0,Math.PI/2]]){let d=new _t(new ae(.8,.7,.08),o);d.position.set(u,1.6,c),d.rotation.y=h,e.add(d)}let n=new _t(new _n(.12),new Rt({color:16772812,emissive:16755285,emissiveIntensity:0}));n.scale.set(.75,1,.75),n.position.set(.82,2,2.3),e.add(n),this.lamp=n;{let u=new Rt({color:2236962,roughness:.5,metalness:.6}),c=new _t(new cn(.13,.1,6),u),h=new _t(new ae(.05,.05,.2),u),d=new _t(new ae(.12,.2,.03),u);c.position.set(.82,2.14,2.3),h.position.set(.82,2.2,2.2),d.position.set(.82,2.2,2.115),e.add(c,h,d);let p=new Rt({color:13020730,roughness:.3,metalness:.85}),m=new _t(new _n(.055,12,10),p),v=new _t(new xe(.022,.022,.07,8),p),g=new _t(new ae(.09,.2,.02),p);v.rotation.x=Math.PI/2,g.position.set(.36,.95,2.165),v.position.set(.36,.95,2.2),m.position.set(.36,.95,2.245),e.add(g,v,m)}let l=new _t(new ae(.5,1.4,.5),new Rt({color:8022618}));l.position.set(1.2,3.9,-.8),e.add(l),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.house=e,this.scene.add(e),this.doorRing=new _t(new ui(.7,.95,40),new Fe({color:16765024,transparent:!0,opacity:0,depthWrite:!1})),this.doorRing.rotation.x=-Math.PI/2,this.doorRing.position.set(0,.04,2.8+1.2),this.scene.add(this.doorRing)}setTime(e,t,i=0){let r=en.lerp(-.25,Math.PI+.25,en.clamp(e,0,1)),a=new D(Math.cos(r)*.75,Math.max(.18,Math.sin(r))*.95,-.45).normalize();this.sunDir=a;let s=en.smoothstep(e,.8,1),o=1-en.smoothstep(e,0,.15),n=new vt(16774108).lerp(new vt(16763024),o*.6).lerp(new vt(16742970),s).lerp(new vt(6981320),t);this.sun.color.copy(n),this.sun.intensity=en.lerp(2.5,1.6,s)*(1-t*.78);let l=new vt(5218022).lerp(new vt(6979536),o*.4).lerp(new vt(3882886),s).lerp(new vt(461602),t),u=new vt(14085375).lerp(new vt(16767408),o*.6).lerp(new vt(16747082),s).lerp(new vt(1712192),t);this.skyU.top.value.copy(l),this.skyU.bot.value.copy(u),this.skyU.sunCol.value.copy(n).multiplyScalar(1-t),this.skyU.sunDir.value.copy(a),this.scene.fog.color.copy(u).lerp(l,.25),this.hemi.color.copy(new vt(13625087).lerp(new vt(16757642),s*.6).lerp(new vt(4872848),t)),this.hemi.groundColor.copy(new vt(5925690).lerp(new vt(1843248),t)),this.hemi.intensity=en.lerp(1.15,.55,t),this.r.toneMappingExposure=en.lerp(1,.85,t);let c=en.smoothstep(i,0,1);this.houseLight.intensity=c*30,this.winMat.emissiveIntensity=c*2.2,this.lamp.material.emissiveIntensity=c*3}follow(e){this.sun.position.set(e.x+this.sunDir.x*60,this.sunDir.y*60,e.z+this.sunDir.z*60),this.sun.target.position.set(e.x,0,e.z)}},Ct=(e,t)=>e+Math.random()*(t-e),gd=new Ot,xd=new be,_d=new D,yd=new D,vd=new Ue(0,0,0,"YXZ"),Zo=class{constructor(e,t,i){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.age=new Float32Array(t),this.c0=new Float32Array(t*4),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t);let r=new Ee;this.aPos=new he(this.pos,3),this.aCol=new he(this.col,4),this.aSize=new he(this.size,1);for(let s of[this.aPos,this.aCol,this.aSize])s.setUsage(Ni);r.setAttribute("position",this.aPos),r.setAttribute("color",this.aCol),r.setAttribute("size",this.aSize);let a=new hn({transparent:!0,depthWrite:!1,blending:i?un:fi,uniforms:{scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:i?"varying vec4 vC; void main(){ vec2 d = gl_PointCoord-0.5; float r = length(d)*2.0; float a = smoothstep(1.0,0.0,r); a*=a; gl_FragColor = vec4(vC.rgb*a*vC.a, 1.0); }":"varying vec4 vC; void main(){ vec2 d = gl_PointCoord-0.5; float r = length(d)*2.0; float a = smoothstep(1.0,0.55,r); gl_FragColor = vec4(vC.rgb, vC.a*a); }"});this.mat=a,this.obj=new hr(r,a),this.obj.frustumCulled=!1,e.add(this.obj)}add(e,t,i,r,a,s,o,n,l,u,c,h,d,p=0,m=0){if(this.n>=this.max)return;let v=this.n++;this.pos.set([e,t,i],v*3),this.vel.set([r,a,s],v*3),this.life[v]=o,this.age[v]=0,this.c0.set([n,l,u,c],v*4),this.s0[v]=h,this.s1[v]=d,this.grav[v]=p,this.drag[v]=m}update(e){let t=0;for(let i=0;i<this.n;i++){let r=this.age[i]+e;if(r>=this.life[i])continue;let a=r/this.life[i];t!==i&&(this.pos.copyWithin(t*3,i*3,i*3+3),this.vel.copyWithin(t*3,i*3,i*3+3),this.c0.copyWithin(t*4,i*4,i*4+4),this.life[t]=this.life[i],this.s0[t]=this.s0[i],this.s1[t]=this.s1[i],this.grav[t]=this.grav[i],this.drag[t]=this.drag[i]),this.age[t]=r;let s=Math.exp(-this.drag[t]*e);this.vel[t*3]*=s,this.vel[t*3+1]=this.vel[t*3+1]*s-this.grav[t]*e,this.vel[t*3+2]*=s,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.pos[t*3+1]<.02&&(this.pos[t*3+1]=.02,this.vel[t*3+1]*=-.3),this.size[t]=this.s0[t]+(this.s1[t]-this.s0[t])*a;let o=1-a*a;this.col[t*4]=this.c0[t*4],this.col[t*4+1]=this.c0[t*4+1],this.col[t*4+2]=this.c0[t*4+2],this.col[t*4+3]=this.c0[t*4+3]*o,t++}this.n=t,this.obj.geometry.setDrawRange(0,t),this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=!0}},zr=class{constructor(e,t,i,r,a){this.mesh=new an(t,i,r),this.mesh.instanceMatrix.setUsage(Ni),this.mesh.castShadow=!!a,this.mesh.frustumCulled=!1,this.mesh.count=0,this.list=[],this.max=r,e.add(this.mesh),this.col=new vt}add(e){return this.list.length>=this.max&&this.list.shift(),this.list.push(e),e}write(){let e=this.list;for(let t=0;t<e.length;t++){let i=e[t];vd.set(i.rx,i.ry,i.rz),xd.setFromEuler(vd),_d.set(i.x,i.y,i.z);let r=i.s*(i.fade??1);yd.set(r*(i.sx||1),r*(i.sy||1),r*(i.sz||1)),gd.compose(_d,xd,yd),this.mesh.setMatrixAt(t,gd),i.color!==void 0&&this.mesh.instanceColor!==void 0&&(this.col.setHex(i.color),this.mesh.setColorAt(t,this.col))}this.mesh.count=e.length,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Jo=class{constructor(e,t){this.scene=e,this.cam=t,this.add=new Zo(e,6e3,!0),this.smoke=new Zo(e,2500,!1);let i=new ae(1,1,1),r=new Rt({roughness:.5,metalness:.5});this.debris=new zr(e,i,r,900,!0),this.debris.mesh.setColorAt(0,new vt(1,1,1));let a=new xe(.16,.16,.05,14);a.rotateX(Math.PI/2);let s=new Rt({color:16762938,metalness:1,roughness:.25,emissive:5912576,emissiveIntensity:.8});this.coins=new zr(e,a,s,700,!1);let o=new ae(1,1,1);this.bulletMat=new Fe({color:16777215,transparent:!0,blending:un,depthWrite:!1}),this.bullets=new zr(e,o,this.bulletMat,900,!1),this.bullets.mesh.setColorAt(0,new vt(1,1,1)),this.beams=[],this.beamGeo=new xe(1,1,1,10,1,!0),this.beamGeo.rotateX(Math.PI/2),this.beamGeo.translate(0,0,.5),this.rings=[],this.ringGeo=new ui(.82,1,56),this.ringGeo.rotateX(-Math.PI/2),this.discGeo=new qi(1,48),this.discGeo.rotateX(-Math.PI/2),this.nums=[],this.numLayer=document.getElementById("nums"),this.shake=0,this.stop=0,this.lights=[];for(let n=0;n<6;n++){let l=new Yi(16755285,0,10,2);e.add(l),this.lights.push({l,t:0,d:.1,i0:0})}}flashLight(e,t,i,r,a,s,o=10){let n=this.lights[0];for(let l of this.lights)if(l.t<=0){n=l;break}else l.t<n.t&&(n=l);n.l.position.set(e,t,i),n.l.color.setHex(r),n.l.distance=o,n.t=s,n.d=s,n.i0=a}muzzle(e,t,i=16760928,r=1){this.add.add(e.x,e.y,e.z,t.x*2,0,t.z*2,.06,1,.85,.5,1,.9*r,.3*r);for(let a=0;a<4;a++)this.add.add(e.x,e.y,e.z,t.x*Ct(4,9)+Ct(-2,2),Ct(0,2),t.z*Ct(4,9)+Ct(-2,2),.12,1,.75,.35,1,.18*r,.02);this.flashLight(e.x,e.y,e.z,i,6*r,.06,7)}sparks(e,t,i=[1,.8,.4],r=7,a=.16){for(let s=0;s<t;s++){let o=Ct(0,6.28),n=Ct(-.2,1);this.add.add(e.x,e.y,e.z,Math.cos(o)*r*Ct(.3,1),n*r*.8,Math.sin(o)*r*Ct(.3,1),Ct(.15,.4),i[0],i[1],i[2],1,a,.02,14,2)}}explode(e,t=1,i=[1,.6,.2]){let r=t;this.add.add(e.x,e.y+.3,e.z,0,.5,0,.18,1,.95,.75,1,2.5*r,4.5*r);for(let a=0;a<14*r;a++){let s=Ct(0,6.28),o=Ct(2,7)*r;this.add.add(e.x,e.y+.3,e.z,Math.cos(s)*o,Ct(1,5)*r,Math.sin(s)*o,Ct(.25,.5),i[0],i[1]*Ct(.7,1),i[2],1,Ct(.8,1.5)*r,.2,2,3)}for(let a=0;a<10*r;a++){let s=Ct(0,6.28),o=Ct(1,3)*r;this.smoke.add(e.x,e.y+.4,e.z,Math.cos(s)*o,Ct(.8,2.5),Math.sin(s)*o,Ct(.7,1.4),.25,.23,.22,.55,Ct(.8,1.4)*r,Ct(2,3.5)*r,-.5,1.8)}this.sparks(e,Math.round(18*r),[1,.8,.35],11*Math.sqrt(r),.15),this.ring(e.x,e.z,.3,3.2*r,.35,16756816,.8),this.flashLight(e.x,e.y+1,e.z,16751168,30*r,.25,9*r+4)}dust(e,t=6,i=1){for(let r=0;r<t;r++){let a=Ct(0,6.28);this.smoke.add(e.x,.15,e.z,Math.cos(a)*Ct(1,3)*i,Ct(.3,1.2),Math.sin(a)*Ct(1,3)*i,Ct(.5,.9),.55,.48,.38,.5,.6*i,1.8*i,-.2,2.5)}}debrisBurst(e,t,i,r=.2,a=6){for(let s=0;s<t;s++){let o=Ct(0,6.28),n=Ct(.3,1);this.debris.add({x:e.x+Ct(-.3,.3),y:e.y+Ct(0,.5),z:e.z+Ct(-.3,.3),vx:Math.cos(o)*a*Ct(.3,1),vy:n*a*1.1,vz:Math.sin(o)*a*Ct(.3,1),rx:Ct(0,6),ry:Ct(0,6),rz:Ct(0,6),wx:Ct(-12,12),wz:Ct(-12,12),s:r*Ct(.5,1.4),sx:Ct(.6,1.6),sy:Ct(.4,1),sz:Ct(.6,1.4),life:Ct(1.6,2.6),age:0,color:i,fade:1})}}coinBurst(e,t,i,r){let a=[];for(let s=0;s<t;s++){let o=Ct(0,6.28),n=Ct(1.5,r?6:3.5);a.push(this.coins.add({x:e.x,y:e.y+.6,z:e.z,vx:Math.cos(o)*n,vy:Ct(5,r?11:8),vz:Math.sin(o)*n,rx:Ct(0,6),ry:Ct(0,6),rz:0,s:1,value:i/t,age:0,pull:!1,spin:Ct(8,16)}))}return a}bullet(e){return e.s=1,e.rx=e.rx||0,e.ry=e.ry||0,e.rz=e.rz||0,this.bullets.add(e)}beam(e,t,i,r,a,s=1){let o=new Fe({color:r,transparent:!0,opacity:s,blending:un,depthWrite:!1}),n=new _t(this.beamGeo,o);n.position.copy(e),n.lookAt(t);let l=e.distanceTo(t);n.scale.set(i,i,l),this.scene.add(n),this.beams.push({mesh:n,t:a,d:a,w:i,o:s})}zap(e,t,i=10476799,r=.06){let a=e.clone(),s=6;for(let o=1;o<=s;o++){let n=o/s,l=e.clone().lerp(t,n);o<s&&(l.x+=Ct(-.5,.5),l.y+=Ct(-.3,.3),l.z+=Ct(-.5,.5)),this.beam(a,l,r,i,.14),a=l}this.flashLight(t.x,t.y,t.z,i,8,.1,6)}ring(e,t,i,r,a,s,o=.9,n=!1,l=.06){let u=new Fe({color:s,transparent:!0,opacity:o,depthWrite:!1,blending:n?fi:un,side:we}),c=new _t(n?this.discGeo:this.ringGeo,u);c.position.set(e,l,t),c.scale.setScalar(i),this.scene.add(c);let h={mesh:c,t:a,d:a,r0:i,r1:r,op:o,fill:n};return this.rings.push(h),h}num(e,t,i){this.nums.length>60&&this.nums.shift().el.remove();let r=document.createElement("div");r.className="dn "+(i||""),r.textContent=t,this.numLayer.appendChild(r),this.nums.push({el:r,p:e.clone().add(new D(Ct(-.3,.3),0,Ct(-.3,.3))),t:0,vy:i==="crit"?3.2:2.4})}kick(e){this.shake=Math.min(1.2,this.shake+e)}hitstop(e){this.stopCD>0&&e<.1||(e=Math.min(e,.12),this.stop=Math.max(this.stop,e),this.stopCD=e+.4)}update(e,t,i){this.add.update(e),this.smoke.update(e);let r=this.debris.list;for(let s=r.length-1;s>=0;s--){let o=r[s];o.age+=e,o.vy-=22*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.rx+=o.wx*e,o.rz+=o.wz*e,o.y<o.s*.3&&(o.y=o.s*.3,o.vy*=-.35,o.vx*=.6,o.vz*=.6,o.wx*=.6,o.wz*=.6),o.fade=o.age>o.life-.5?Math.max(0,(o.life-o.age)/.5):1,o.age>o.life&&r.splice(s,1)}this.debris.write();for(let s of this.beams){s.t-=e;let o=Math.max(0,s.t/s.d);s.mesh.material.opacity=s.o*o,s.mesh.scale.x=s.mesh.scale.y=s.w*(.4+.6*o)}this.beams=this.beams.filter(s=>s.t<=0?(this.scene.remove(s.mesh),s.mesh.material.dispose(),!1):!0);for(let s of this.rings){s.t-=e;let o=1-Math.max(0,s.t/s.d);s.r1!==s.r0&&s.mesh.scale.setScalar(s.r0+(s.r1-s.r0)*(1-(1-o)*(1-o))),s.hold||(s.mesh.material.opacity=s.op*(1-o))}this.rings=this.rings.filter(s=>s.t<=0&&!s.hold?(this.scene.remove(s.mesh),s.mesh.material.dispose(),!1):!0);for(let s of this.lights)s.t>0?(s.t-=e,s.l.intensity=s.i0*Math.max(0,s.t/s.d)):s.l.intensity=0;let a=new D;this.nums=this.nums.filter(s=>{if(s.t+=e,s.t>.85)return s.el.remove(),!1;s.p.y+=s.vy*e,s.vy-=4*e,a.copy(s.p).project(this.cam);let o=(a.x*.5+.5)*t,n=(-a.y*.5+.5)*i,l=s.t<.1?.6+s.t*6:1.2-Math.min(.35,s.t*.3);return s.el.style.transform=`translate(${o}px,${n}px) translate(-50%,-50%) scale(${l})`,s.el.style.opacity=s.t>.6?(.85-s.t)/.25:1,!0})}clearAll(){this.add.n=0,this.smoke.n=0,this.debris.list.length=0,this.coins.list.length=0,this.bullets.list.length=0;for(let e of this.beams)this.scene.remove(e.mesh);this.beams=[];for(let e of this.rings)this.scene.remove(e.mesh);this.rings=[];for(let e of this.nums)e.el.remove();this.nums=[]}},Vt={gun:new Rt({color:2764083,metalness:.8,roughness:.35}),gun2:new Rt({color:4869976,metalness:.7,roughness:.4}),wood:new Rt({color:8014374,roughness:.6}),brass:new Rt({color:13214026,metalness:.9,roughness:.3}),steel:new Rt({color:14212578,metalness:1,roughness:.15}),red:new Rt({color:14169130,roughness:.5}),green:new Rt({color:3920234,roughness:.4,emissive:670228}),pink:new Rt({color:16740277,roughness:.35}),cyan:new Rt({color:4251903,roughness:.2,emissive:37056,emissiveIntensity:.8}),white:new Rt({color:15921902,roughness:.4}),brick:new Rt({color:11817774,roughness:.9}),mesh:new Rt({color:2857546,roughness:.7,transparent:!0,opacity:.92,side:we})},fe=(e,t,i,r,a=0,s=0,o=0)=>{let n=new _t(new ae(e,t,i),r);return n.position.set(a,s,o),n.castShadow=!0,n},Bn=(e,t,i,r=0,a=0,s=0,o=10)=>{let n=new _t(new xe(e,e,t,o),i);return n.rotation.x=Math.PI/2,n.position.set(r,a,s),n.castShadow=!0,n};function Yn(e,t,i=0){let r=new $t;e.position.z=-i,r.add(e),r.rotation.y=-Math.PI/2;let a=new Ie;a.position.set(0,.03,t-i),r.add(a),r.userData.muzzle=a;let s=new $t;return s.add(r),s.position.set(-.07,-.02,0),s.userData.muzzle=a,s}function yi(e){let t=new $t;if(e==="pistol")return t.add(fe(.045,.06,.22,Vt.gun,0,.04,.06),fe(.04,.11,.05,Vt.gun2,0,-.03,-.02)),Yn(t,.18);if(e==="smg")return t.add(fe(.06,.08,.36,Vt.gun,0,.03,.1),fe(.04,.16,.04,Vt.gun2,0,-.06,.12),fe(.04,.1,.05,Vt.gun2,0,-.03,-.03),Bn(.015,.12,Vt.gun,0,.04,.33)),Yn(t,.4);if(e==="shotgun")return t.add(fe(.06,.07,.42,Vt.gun,0,.04,.16),Bn(.024,.55,Vt.gun2,0,.06,.3),fe(.07,.06,.18,Vt.wood,0,.01,.28),fe(.05,.1,.26,Vt.wood,0,-.02,-.14)),Yn(t,.58);if(e==="rifle")return t.add(fe(.06,.09,.5,Vt.gun,0,.03,.12),fe(.05,.15,.06,Vt.gun2,0,-.07,.15),fe(.05,.1,.22,Vt.gun,0,0,-.18),Bn(.016,.22,Vt.gun,0,.04,.45),fe(.03,.04,.1,Vt.gun2,0,.1,.1)),Yn(t,.56);if(e==="lmg")return t.add(fe(.08,.11,.62,Vt.gun,0,.03,.15),fe(.12,.12,.12,Vt.gun2,.06,-.05,.1),Bn(.024,.35,Vt.gun2,0,.04,.6),fe(.06,.1,.22,Vt.gun,0,0,-.2)),Yn(t,.78);if(e==="minigun"){let i=new $t;for(let a=0;a<6;a++){let s=a/6*Math.PI*2;i.add(Bn(.017,.6,Vt.gun2,Math.cos(s)*.045,Math.sin(s)*.045,0))}i.position.set(0,.04,.45),t.add(i,fe(.15,.15,.3,Vt.gun,0,.03,.05),fe(.1,.12,.12,Vt.red,.1,-.05,0)),t.userData.spin=i;let r=Yn(t,.78);return r.userData.spin=i,r}if(e==="robert")return t.add(fe(.05,.07,.75,Vt.wood,0,0,.12),Bn(.018,.7,Vt.gun,0,.04,.55),fe(.03,.05,.2,Vt.brass,0,.07,.15),Bn(.025,.22,Vt.gun2,0,.11,.18)),Yn(t,.9,.05);if(e==="cleaver")return t.add(fe(.035,.035,.14,Vt.wood,0,0,0),fe(.012,.16,.26,Vt.steel,0,.05,.19)),Yn(t,.3);if(e==="swatter"){let i=Bn(.016,1.1,Vt.red,0,0,.5),r=new _t(new hi(.7,.55),Vt.mesh);r.position.set(0,0,1.3),r.rotation.y=Math.PI/2,r.castShadow=!0;let a=new _t(new di(.33,.015,6,24),Vt.red);a.scale.set(1,.82,1),a.position.copy(r.position),a.rotation.y=Math.PI/2,t.add(i,r,a);let s=Yn(t,1.3);return s.userData.head=r,s}if(e==="cooker"){let i=new $t,r=new _t(new xe(.2,.19,.24,20),Vt.white),a=new _t(new _n(.2,20,8,0,Math.PI*2,0,Math.PI/2),Vt.white);a.position.y=.12,a.scale.y=.45;let s=fe(.06,.03,.04,Vt.red,0,0,.19);return i.add(r,a,s),i.position.set(-.05,.12,.25),i.traverse(o=>o.castShadow=!0),i}if(e==="toy"){t.add(fe(.07,.09,.26,Vt.pink,0,.03,.06),fe(.05,.12,.06,Vt.cyan,0,-.05,-.01),Bn(.03,.1,Vt.cyan,0,.04,.24,12));let i=new _t(new di(.05,.012,6,16),Vt.green);return i.position.set(0,.04,.16),t.add(i),Yn(t,.3)}if(e==="brick"){let i=fe(.2,.08,.1,Vt.brick);return i.position.set(-.08,0,.04),i}return t}var Os={brick:()=>fe(.3,.12,.15,Vt.brick),pipe:()=>Bn(.05,.9,Vt.gun2),cement:()=>fe(.4,.15,.28,Vt.white),shell:()=>{let e=new _t(new _n(.15,8,6),Vt.gun);return e.castShadow=!0,e},missile:()=>{let e=new $t;return e.add(Bn(.06,.5,Vt.white),fe(.18,.02,.1,Vt.red,0,0,-.2)),e}},Oe=(e,t)=>e+Math.random()*(t-e),$o=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),Zn=(e,t={})=>new Rt(Object.assign({color:e,metalness:.6,roughness:.4},t)),on={dark:Zn(3356735),mid:Zn(6976124),red:Zn(12597547),yel:Zn(15844367,{metalness:.3}),glow:new Fe({color:16732208})},Ko=e=>(e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),e),jo=class{constructor(e){this.g=e,this.root=e.world.gear,this.glues=[]}clear(){for(;this.root.children.length;)this.root.remove(this.root.children[0])}setup(e){this.clear(),this.S=e;let t=this.g;this.turrets=[],this.mortars=[],this.flames=[],this.lights=[],this.drones=[],this.towers=[],this.mines=[],this.glues=[];let i=(o,n,l)=>{let u=new $t;u.position.set(o,0,n),u.add(new _t(new xe(.55,.7,.5,10),on.dark)),u.children[0].position.y=.25;let c=new $t;if(c.position.y=.75,u.add(c),c.add(new _t(new ae(.7,.45,.7),l==="flame"?on.red:l==="mortar"?on.mid:on.yel)),l==="mg")for(let h of[-.14,.14]){let d=new _t(new xe(.05,.05,.9,8),on.dark);d.rotation.x=Math.PI/2,d.position.set(h,.02,.6),c.add(d)}if(l==="flame"){let h=new _t(new xe(.1,.16,.7,10),on.dark);h.rotation.x=Math.PI/2,h.position.set(0,0,.6),c.add(h)}if(l==="mortar"){let h=new _t(new xe(.16,.18,.9,12),on.dark);h.rotation.x=-.9,h.position.set(0,.25,.2),c.add(h)}return this.root.add(Ko(u)),{base:u,head:c,x:o,z:n,cd:Oe(0,1),yaw:0,kind:l,recoil:0}},r=(o,n,l=0)=>Array.from({length:o},(u,c)=>{let h=l+c/o*Math.PI*2;return[Math.cos(h)*n,Math.sin(h)*n]});if(r(e.turrets,4.6,.4).forEach(([o,n])=>this.turrets.push(i(o,n,"mg"))),r(e.mortar,3.6,3.6).forEach(([o,n])=>this.mortars.push(i(o,n,"mortar"))),r(e.flame,8.2,.785).forEach(([o,n])=>this.flames.push(i(o,n,"flame"))),e.towers&&r(4,WR+.2,0).forEach(([o,n])=>{let l=new $t;l.position.set(o,0,n);for(let[h,d]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]]){let p=new _t(new ae(.18,3.2,.18),Zn(8018490,{metalness:0}));p.position.set(h,1.6,d),l.add(p)}let u=new _t(new ae(1.7,.2,1.7),Zn(9071178,{metalness:0}));u.position.y=3.2,l.add(u);let c=new _t(new cn(1.4,.9,4),on.red);c.position.y=4.4,c.rotation.y=Math.PI/4,l.add(c),this.root.add(Ko(l)),this.towers.push({x:o,z:n,cd:Oe(0,1),top:new D(o,3.6,n)})}),e.railcannon){let o=new $t;o.position.set(0,4.3,0);let n=new _t(new ae(.6,.5,.6),on.dark);o.add(n);let l=new _t(new ae(.25,.25,2.4),on.mid);l.position.z=1.2;let u=new _t(new di(.22,.05,6,12),new Fe({color:6344959}));u.position.z=1.6;let c=new $t;c.add(l,u),c.position.y=.3,o.add(c),this.root.add(Ko(o)),this.rail={r:o,head:c,cd:3,yaw:0,coil:u}}else this.rail=null;this.airT=15;let a=e.searchlight?1+(e.searchlight2?1:0):0;for(let o=0;o<a;o++){let n=e.lightWide?.32:.18,l=26,u=new Ee;u.setAttribute("position",new re([0,0,0,Math.sin(-n)*l,0,Math.cos(-n)*l,Math.sin(n)*l,0,Math.cos(n)*l],3));let c=new _t(u,new Fe({color:16774592,transparent:!0,opacity:.22,blending:un,depthWrite:!1,side:we}));c.position.set(0,.07,0),this.root.add(c);let h=new _t(new xe(.25,.35,.5,10),on.dark);h.position.set(o?-1:1,4.1,0),this.root.add(h),this.lights.push({m:c,a:o*Math.PI,w:n,len:l})}let s=e.drone+e.droneGun+(e.droneMissile?1:0);for(let o=0;o<s;o++){let n=new $t;n.add(new _t(new ae(.5,.15,.5),o<e.drone?on.yel:on.dark));for(let[l,u]of[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]]){let c=new _t(new xe(.18,.18,.02,10),new Fe({color:13421772,transparent:!0,opacity:.5}));c.position.set(l,.1,u),n.add(c)}this.root.add(Ko(n)),this.drones.push({o:n,kind:o<e.drone?"supply":e.droneMissile&&o===s-1?"missile":"gun",a:o/s*Math.PI*2,cd:Oe(2,5),x:0,z:0})}if(e.mines){let o=new xe(.28,.32,.12,10),n=Zn(4872762);for(let l=0;l<e.mines;l++){let u=Oe(0,Math.PI*2),c=Oe(WR+2,WR+8),h=new _t(o,n);h.position.set(Math.cos(u)*c,.06,Math.sin(u)*c);let d=new _t(new _n(.05),on.glow);d.position.y=.08,h.add(d),this.root.add(h),this.mines.push({m:h,x:h.position.x,z:h.position.z,led:d})}}if(this.spikeDps=e.spikes?10*e.spikes*e.trapDmg:0,e.spikes){let o=new cn(.06,.35,4),n=700,l=new an(o,Zn(10133670,{metalness:.9}),n),u=new Ot;for(let c=0;c<n;c++){let h=Oe(0,Math.PI*2),d=Oe(WR+1,WR+3.5);u.compose(new D(Math.cos(h)*d,.12,Math.sin(h)*d),new be().setFromEuler(new Ue(Oe(-.3,.3),0,Oe(-.3,.3))),new D(1,Oe(.7,1.3),1)),l.setMatrixAt(c,u)}this.root.add(l)}if(e.glue)for(let o=0;o<4;o++){let n=o*Math.PI/2;this.addGlue(Math.cos(n)*(WR+5),Math.sin(n)*(WR+5),2.6*Math.sqrt(e.glue),1e9,!0)}if(e.wire){let o=new _t(new di(WR+1.4,.06,4,120),Zn(8947848));o.rotation.x=Math.PI/2,o.position.y=.5,this.root.add(o);let n=o.clone();n.position.y=.9,this.root.add(n)}this.lightningT=1.5}addGlue(e,t,i,r,a){let s=new _t(new qi(i,28),new Rt({color:a&&this.S?.glueShock?6979536:12560480,roughness:.2,metalness:.1,transparent:!0,opacity:.75}));s.rotation.x=-Math.PI/2,s.position.set(e,.03,t),this.root.add(s),this.glues.push({m:s,x:e,z:t,r:i,life:r,t:0})}glueAt(e){if(e.def.fly)return!1;for(let t of this.glues)if((e.x-t.x)**2+(e.z-t.z)**2<t.r*t.r)return!0;if(this.S.wire){let t=Math.hypot(e.x,e.z);if(Math.abs(t-(WR+1.4))<.8)return!0}return!1}update(e){let t=this.g,i=this.S;if(!i||t.state!=="day"&&t.state!=="clear"){this._idle(e);return}let r=15*i.turretRange,a=(o,n,l)=>{let u=Math.atan2(n.x-o.x,n.z-o.z);return o.yaw+=$o(u,o.yaw)*(1-Math.exp(-l*e)),o.head&&(o.head.rotation.y=o.yaw),Math.abs($o(u,o.yaw))<.25};for(let o of this.turrets){o.cd-=e,o.recoil*=Math.exp(-12*e),o.head.position.y=.75,o.head.children[0].position.z=-o.recoil*.15;let n=t.nearest(o.x,o.z,r);if(n&&a(o,n,10)&&o.cd<=0){o.cd=.22/i.turretRate,o.recoil=1;let l=Math.sin(o.yaw),u=Math.cos(o.yaw);t.bullet(o.x+l*.9,o.z+u*.9,l,u,9*i.turretDmg,{from:"gear",color:16769152,pierce:i.turretPierce?2:0,y:.8,gear:!0}),t.fx.muzzle(new D(o.x+l,.8,o.z+u),new D(l,0,u),16765040,.6),t.au.play("shot_turret",{vol:.3})}}for(let o of this.mortars){if(o.cd-=e,o.cd>0)continue;let n=t.ens.filter(c=>Math.hypot(c.x,c.z)<30&&Math.hypot(c.x,c.z)>6);if(!n.length)continue;let l=n[Math.random()*n.length|0];o.cd=3,o.yaw=Math.atan2(l.x-o.x,l.z-o.z),o.head.rotation.y=o.yaw,t.au.play("mortar",{vol:.5}),t.fx.smoke.add(o.x,1.2,o.z,0,2,0,.8,.6,.6,.6,.6,.5,1.5);let u={x:l.x+l.vx*1.2,z:l.z+l.vz*1.2};t.lob(Os.shell(),new D(o.x,1.2,o.z),u,1.2,9,c=>{if(i.cluster)for(let h=0;h<5;h++)setTimeout(()=>t.blast(c.x1+Oe(-3,3),c.z1+Oe(-3,3),2,35*i.turretDmg,"gear"),h*70);else t.blast(c.x1,c.z1,3,60*i.turretDmg,"gear")},3)}for(let o of this.flames){let n=t.nearest(o.x,o.z,7);if(!n)continue;a(o,n,6),o.cd-=e;let l=Math.sin(o.yaw),u=Math.cos(o.yaw);for(let c=0;c<3;c++)t.fx.add.add(o.x+l*.9,.8,o.z+u*.9,l*Oe(7,11)+Oe(-1.5,1.5),Oe(-.5,1),u*Oe(7,11)+Oe(-1.5,1.5),Oe(.4,.6),1,Oe(.4,.7),i.flameDmg>1?1:.15,1,.3,1.4,-1,2);if(o.cd<=0){o.cd=.25,Math.random()<.3&&t.au.play("flame",{vol:.25});for(let c of t.near(o.x+l*3.5,o.z+u*3.5,3.5))t.hurt(c,40*.25*i.flameDmg*i.turretDmg,{from:"gear",noNum:!0,quiet:!0,fire:6})}}for(let o of this.towers){o.cd-=e;let n=t.nearest(o.x,o.z,18);if(!n||o.cd>0)continue;o.cd=.5;let l=n.x-o.x,u=n.z-o.z,c=Math.hypot(l,u)||1;t.bullet(o.x,o.z,l/c,u/c,22,{from:"gear",y:3.4,color:16765056,gear:!0}),t.au.play("shot_turret",{vol:.25,rate:.8})}if(this.rail){let o=this.rail;o.cd-=e;let n=t.nearest(0,0,32);if(n&&(o.yaw+=$o(Math.atan2(n.x,n.z),o.yaw)*(1-Math.exp(-3*e)),o.head.rotation.y=o.yaw),o.coil.material.color.setHSL(.55,1,.4+.3*Math.max(0,1-o.cd/6)),o.cd<=0&&n){o.cd=6;let l=Math.sin(o.yaw),u=Math.cos(o.yaw),c=new D(l*2.5,4.6,u*2.5),h=new D(l*45,1,u*45);t.fx.beam(c,h,.45,6344959,.45),t.fx.beam(c,h,.15,16777215,.45),t.au.play("rail",{vol:.8}),t.fx.kick(.3);for(let d of[...t.ens]){let p=d.x*l+d.z*u;p<2||p>45||Math.abs(d.x*u-d.z*l)<d.def.hitR+.5&&t.hurt(d,220*i.turretDmg,{from:"gear",kx:l,kz:u,kb:5})}}}if(i.airstrike&&t.state==="day"&&(this.airT-=e,this.airT<=0)){this.airT=30,t.au.play("whistle",{vol:.8}),t.ui.toast("폭격 요청!");for(let o=0;o<8;o++){let n=t.ens[Math.random()*t.ens.length|0];if(!n)break;let l=n.x,u=n.z;t.lob(Os.missile(),new D(l+20,30,u-10),{x:l,y:0,z:u},.9+o*.12,0,c=>t.blast(c.x1,c.z1,3.2,120,"gear"),0,!0)}}if(i.lightning&&(this.lightningT-=e,this.lightningT<=0)){this.lightningT=1.5;let o=0;for(let n of[...t.ens])if(!(n.inside||n.def.fly)&&Math.hypot(n.x,n.z)<WR+n.r+.4&&o<10){o++;let l=Math.atan2(n.z,n.x);t.fx.zap(new D(Math.cos(l)*WR,1.6,Math.sin(l)*WR),new D(n.x,.8,n.z)),t.hurt(n,40,{from:"gear",quiet:!0,shock:2})}o&&t.au.play("zap",{vol:.5})}for(let o of this.lights){o.a+=e*.35,o.m.rotation.y=o.a;for(let n of t.ens){let l=Math.atan2(n.x,n.z);Math.hypot(n.x,n.z)<o.len&&Math.abs($o(l,o.a))<o.w&&(n.slow=Math.min(n.slow,i.searchlight>1?.35:.6),n.slowT=.2,i.lightBurn&&Math.random()<e*4&&t.hurt(n,8,{from:"gear",noNum:!0,quiet:!0}))}}let s=t.hero;this.drones.forEach((o,n)=>{o.a+=e*.8;let l=s.x+Math.cos(o.a)*3,u=s.z+Math.sin(o.a)*3;if(o.x+=(l-o.x)*(1-Math.exp(-3*e)),o.z+=(u-o.z)*(1-Math.exp(-3*e)),o.o.position.set(o.x,5+Math.sin(t.timeU.value*2+n)*.2,o.z),o.o.rotation.y+=e*2,o.cd-=e,o.kind==="supply"&&o.cd<=0){o.cd=i.droneFast?10:20;let c=new _t(new ae(.5,.4,.5),Zn(16777215,{metalness:0})),h=new _t(new ae(.52,.12,.2),on.red);if(c.add(h),c.position.set(o.x,3,o.z),t.scene.add(c),t.pickups.push({mesh:c,x:o.x,z:o.z,t:0,heal:35*(i.droneBig?2:1)}),i.droneRepair)for(let d of t.world.walls)d.hp>0&&(d.hp=Math.min(d.max,d.hp+d.max*.08))}if(o.kind==="gun"&&o.cd<=0){let c=t.nearest(o.x,o.z,12);if(c){o.cd=.3;let h=c.x-o.x,d=c.z-o.z,p=Math.hypot(h,d)||1;t.bullet(o.x,o.z,h/p,d/p,12,{from:"gear",y:2.6,color:10477823,gear:!0}),t.au.play("shot_turret",{vol:.15,rate:1.4})}}if(o.kind==="missile"&&o.cd<=0){let c=1+(i.droneMissile>1?2:0);for(let h=0;h<c;h++){let d=t.ens[Math.random()*t.ens.length|0];if(!d)break;o.cd=4,t.lob(Os.missile(),new D(o.x,3,o.z),{x:d.x,z:d.z},.8,3,p=>t.blast(p.x1,p.z1,2.4,70,"gear"),0,!0)}}});for(let o of this.mines)if(!o.dead){o.led.visible=Math.sin(t.timeU.value*8+o.x)>0;for(let n of t.near(o.x,o.z,.9))if(!n.def.fly){this.mineBoom(o);break}}if(this.spikeDps&&(this.spT=(this.spT||0)-e,this.spT<=0)){this.spT=.3;for(let o of t.ens){if(o.def.fly)continue;let n=Math.hypot(o.x,o.z);n>WR+1&&n<WR+3.5&&t.hurt(o,this.spikeDps*.3,{from:"gear",noNum:!0,quiet:!0})}}if(i.wire&&(this.wT=(this.wT||0)-e,this.wT<=0)){this.wT=.4;for(let o of t.ens){let n=Math.hypot(o.x,o.z);!o.def.fly&&Math.abs(n-(WR+1.4))<.8&&t.hurt(o,4*i.wire*i.trapDmg,{from:"gear",noNum:!0,quiet:!0})}}if(i.glueShock&&(this.gT=(this.gT||0)-e,this.gT<=0)){this.gT=.8;for(let o of this.glues)for(let n of t.near(o.x,o.z,o.r))Math.random()<.3&&t.fx.zap(new D(o.x,.2,o.z),new D(n.x,.6,n.z),10476799,.03),t.hurt(n,10*i.trapDmg,{from:"gear",noNum:!0,quiet:!0})}for(let o of this.glues)o.t+=e,o.t>o.life&&(o.dead=!0,this.root.remove(o.m));this.glues=this.glues.filter(o=>!o.dead)}mineBoom(e){let t=this.g,i=this.S;if(!e.dead&&(e.dead=!0,this.root.remove(e.m),t.au.play("mine",{vol:.7}),t.blast(e.x,e.z,i.mineBig?5:2.6,120*i.trapDmg,"gear"),i.mineChain))for(let r of this.mines)!r.dead&&Math.hypot(r.x-e.x,r.z-e.z)<6&&setTimeout(()=>this.mineBoom(r),120)}_idle(e){for(let t of this.lights||[])t.a+=e*.2,t.m.rotation.y=t.a}},Dt=(e,t)=>e+Math.random()*(t-e),tl=(e,t,i)=>Math.max(t,Math.min(i,e)),jt=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r)),Ui=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),Cx={melo:15253536,seka:3829680,wild:13115422,luna:8077247,jet:4763872,aspect:2236966},Md="smash_em_all_v1";function Pc(){return{day:1,gold:0,grade:0,gradeNodes:0,bought:[],joined:[],downed:[],pendingJoin:[],storySeen:!1,bestCombo:0,totalKills:0,garden:0,settings:{master:.9,bgm:.7,sfx:.9,shake:1,quality:"auto",sens:1}}}var el=class{constructor(e,t,i,r){this.ui=t,this.au=i,this.inp=r;let a=this.r=new Oo({canvas:e,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(2,window.devicePixelRatio)),a.shadowMap.enabled=!0,a.shadowMap.type=Ya,a.toneMapping=wr,a.outputColorSpace=Pe,this.cam=new Qe(60,1,.06,400),this.world=new Yo(a),this.scene=this.world.scene,this.fx=new Jo(this.scene,this.cam),this.timeU={value:0},this.state="load",this.save=this.loadSave(),setCycleGlobals(this.save.cycle||1,this.save),this.nodes=treeFor(this.save.cycle||1);for(let s of this.nodes)s.gradeTo&&s.gradeTo<=this.save.grade&&!this.save.bought.includes(s.id)&&this.save.bought.push(s.id);this.ray=new br,this.plane=new mn(new D(0,1,0),-1),this.camPos=new D(0,20,18),this.camLook=new D,this.camYaw=0,this.camPitch=.12,this.aim=new D(0,1,6),this.slow=1,window.addEventListener("resize",()=>this.resize()),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.W=e,this.H=t,this.r.setSize(e,t),this.cam.aspect=e/t,this.cam.fov=e/t<1.5?66:60,this.cam.updateProjectionMatrix()}loadSave(){try{let e=JSON.parse(localStorage.getItem(Md));if(e&&e.day)return Object.assign(Pc(),e)}catch{}return Pc()}writeSave(){try{localStorage.setItem(Md,JSON.stringify(this.save))}catch{}}resetSave(){let e=this.save.settings;try{localStorage.setItem(Md+"_before_reset",JSON.stringify(this.save))}catch{}this.save=Pc(),this.save.settings=e,this.writeSave()}async load(e){let t=["hero","robert","mandu","chunja","taesik","alien",...Vr],i=0,r={};await Promise.all(t.map(async s=>{r[s]=await ed(s),i++,e(i/t.length)})),this.kinds={};for(let s of Vr){let o=new Xo(s,r[s],On[s],Math.ceil(On[s].cap*2.4),this.timeU);this.kinds[s]=o,this.scene.add(o.mesh)}this.humans={};for(let s of["hero",...Gs1]){let o=Hs[s],n=new Wo(r[o.model],o.h,{pose:s==="hero"?"guard":"relax"});this.humans[s]=n,n.group.visible=!1,this.scene.add(n.group)}let a=this.humans;this.props={robert:a.robert.attach(yi("robert")),mandu:a.mandu.attach(yi("cleaver")),chunja:a.chunja.attach(yi("swatter")),cooker:a.chunja.attach(yi("cooker"),"chest"),alien:a.alien.attach(yi("toy")),brick:a.taesik.attach(yi("brick"))},this.props.cooker.visible=!1,a.robert.pose="rifle",a.alien.pose="pistol",this.gear=new jo(this),this.scene.add(this.cam),this.applyQuality(),this.r.compile(this.scene,this.cam)}applyQuality(){let e=this.save.settings.quality,t=e==="low"||e==="auto"&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent);this.r.shadowMap.enabled=e!=="low",this.world.sun.shadow.mapSize.set(t?1024:2048,t?1024:2048),this.r.setPixelRatio(Math.min(t?1.25:e==="high"?2:1.6,window.devicePixelRatio)),this.resize()}stats(){let e={weapon:0,dmgMul:1,rateMul:1,crit:.05,critMul:2,knock:1,relMul:1,infAmmo:0,bulletSize:1,pierce:0,split:1,boom:0,boomDmg:1,ricochet:0,fire:0,shock:0,barrage:0,beam:0,hpMul:1,rollCharges:1,speedMul:1,rollShock:0,rollShockDmg:1,fireTrail:0,rollCD:1.5,rollIframe:.3,fireRing:0,rollDist:1,shield:0,regenMul:1,rage:0,leech:0,regenDelay:5,shieldBlast:0,armor:0,rageSpeed:0,undying:0,frenzy:0,allyDmg:1,allyHp:1,allyRate:1,mark:0,robPierce:0,allyFrenzy:0,manduSpin:0,robCrit:0,chunjaBig:0,taesikBundle:0,manduTaunt:0,alienChain:0,chunjaBomb:0,taesikSlow:0,robDouble:0,herbMul:1,herbThrow:0,corpseBlast:0,reviveFull:0,cheer:0,allyArmor:0,fastRevive:0,allyRegen:0,auraArmor:0,reviveInv:0,reviveBlast:0,allOut:0,herbGarden:0,wallTier:0,thorns:0,wallRegen:0,rebuild:0,houseHp:1,wallHp:1,rebuildFast:0,wallGold:0,thornBurst:0,wallArmor:0,antiRam:0,spikes:0,mines:0,glue:0,mineBig:0,wire:0,mineChain:0,glueShock:0,trapDmg:1,towers:0,lightning:0,turrets:0,mortar:0,turretRate:1,flame:0,turretDmg:1,turretPierce:0,turretRange:1,cluster:0,flameDmg:1,searchlight:0,drone:0,droneGun:0,searchlight2:0,droneMissile:0,droneFast:0,lightBurn:0,droneBig:0,lightWide:0,droneRepair:0,railcannon:0,airstrike:0,magnet:0,comboTime:2,fountain:0,goldMul:1,comboCap:.4,comboStep:0,settleMul:1,goldRain:0,bigGold:0,coinBlast:0,safeMul:1,clearMul:1,goldBot:0,jackpot:0,jackpotBig:0,goldBotMul:1,herbGold:0,goldHerb:0,goldSpread:0,critGold:0,lottery:0,goldRush:0,interest:0};for(let t of this.save.bought){let i=this.nodes[t];if(i)for(let[r,a]of Object.entries(i.fx))r==="weapon"?e.weapon=Math.max(e.weapon,a):r==="rollCD"||r==="regenDelay"||r==="relMul"?e[r]=r==="rollCD"?e[r]*(1+a):e[r]+a:e[r]=(e[r]??0)+a}return e.rollCD=Math.max(.35,e.rollCD),e.relMul=Math.max(.3,e.relMul),e}startDay(){let e=this.save;this.S=this.stats();let t=this.S;this.fx.clearAll();for(let n of this.herbs||[])this.scene.remove(n.g);for(let n of this.pickups||[])this.scene.remove(n.mesh);this.ens=[],this.proj=[],this.herbs=[],this.fires=[],this.pickups=[];for(let n of Object.values(this.kinds))n.list=[],n.mesh.count=0;this.slow=1,this.defT=0,this.defDone=!1,this.t=0,this.spawnI=0,this.dayGold=0,this.kills={},this.combo=0,this.comboT=0,this.maxCombo=0,this.wallLost=!1,this.herbPity=0,this.dusk=!1,this.aspectOn=!1,this.coinChain=0,this.coinChainT=0,this.skillUse={barrage:3,allOut:2,goldRush:1},this.beamCD=0,this.barrageT=0,this.allOutT=0,this.goldRushT=0;let i=this.plan=qc(e.day,e.grade);this.schedule=this.makeSchedule(i);let r=t.wallTier;this.world.setWallTier(r,t.wallGold);let a=500*Math.pow(2,Math.min(2,r))*t.wallHp;for(let n of this.world.walls)n.max=a,n.hp=a,n.mesh.visible=!0,n.rubble.visible=!1,n.spikes.visible=t.thorns>0,n.rebuild=0,n.mesh.scale.set(1,1,1);this.houseMax=900*Math.pow(2,t.houseHp-1)*1,this.houseHp=this.houseMax,this.gear.setup(t);let s=this.humans,o=this.hero={id:"hero",h:s.hero,x:0,z:2.8+3,yaw:0,vx:0,vz:0,max:100*t.hpMul,hp:100*t.hpMul,rollN:t.rollCharges,rollT:0,rollCDT:0,inv:0,shield:t.shield,shieldT:0,regenT:0,ammo:0,relT:0,fireT:0,spin:0,side:1,herb:0,undyUsed:!1,down:!1,trailT:0};this.setWeapon(t.weapon),s.hero.group.visible=!0,s.hero.downTgt=0,s.hero.down=0,this.allies=[];for(let n of Gs){let l=s[n];if(l.group.visible=!1,!e.joined.includes(n))continue;let u=Hs[n],c=u.hp*t.allyHp,h=e.downed.includes(n),d={id:n,d:u,h:l,x:Math.cos(u.slot)*4,z:2.8+3+Math.sin(u.slot)*3,yaw:0,vx:0,vz:0,hp:h?0:c,max:c,down:h,cd:Dt(0,1),tgt:null,tgtT:0,hist:[],delay:Dt(.2,.5),wob:Dt(0,6),frenzy:0,inv:0,healT:6,reviveT:0};if(h){let p=Gs.indexOf(n);d.x=-3.6+p*1.8,d.z=-2.8-1.6,d.yaw=Math.PI,l.down=1,l.downTgt=1}else l.down=0,l.downTgt=0;l.group.visible=!0,this.allies.push(d)}t.herbGarden&&(e.garden=(e.garden||0)+1),e.garden>0&&this.allies.some(n=>n.down)&&(this.spawnHerb(1.5,2.8+2.5),e.garden--),this.camYaw=0,this.camPitch=.12,this.view=this.save.settings.view||"tps",this.syncHuman(o,0);for(let n of this.allies)this.syncHuman(n,0);this.world.setTime(0,0,0),this.state="intro",this.introT=0,this.ui.hudShow(!0),this.ui.prompt(null),this.au.bgm(null),this.au.play("j_morning",{vol:.8,vary:0}),this.ui.banner(`${e.day}일차`,e.day===1&&!e.storySeen?"":`등급 ${["0","I","II","III","IV","V","VI","VII","VIII","IX","X"][e.grade]||e.grade}`),this.skillsHud()}setWeapon(e){let t=this.hero,i=this.wpn=Xc[e];this.heroGun&&(this.heroGun.parent.remove(this.heroGun),this.heroGun=null),i.melee||(this.heroGun=this.humans.hero.attach(yi(i.id))),this.humans.hero.pose=i.melee?"guard":i.pose,t.ammo=i.mag||0,this.buildViewModel()}buildViewModel(){this.vm&&this.cam.remove(this.vm);let e=this.wpn,t=new $t,i=new Rt({color:2829875,roughness:.8}),r=new Rt({color:14198920,roughness:.7}),a=s=>{let o=new $t,n=new _t(new xe(.032,.04,.34,10),i);n.rotation.x=Math.PI/2-.35,n.position.set(0,-.055,.16);let l=new _t(new ae(.065,.06,.075),r);return l.position.z=-.01,o.add(n,l),o.userData.side=s,o};if(e.melee){let s=a(1),o=a(-1);t.add(s,o),t.userData.fists=[s,o]}else{let s=yi(e.id);s.rotation.set(0,-Math.PI/2,0),s.position.set(0,0,0);let o=new $t;o.add(s);let n=a(-1);if(n.position.set(.02,-.07,.06),o.add(n),e.pose!=="pistol"){let h=a(1);h.rotation.y=.5,h.position.set(-.08,-.07,-.22),o.add(h)}let l=new xn().setFromObject(s),u=Math.max(.2,l.max.z-l.min.z),c=Math.min(.62,.4/u);o.position.set(.16,-.15-(u>.7?.03:0),-.4),o.scale.setScalar(c),o.rotation.y=.04,t.add(o),t.userData.holder=o,t.userData.muzzle=s.userData.muzzle,t.userData.spin=s.userData.spin}t.traverse(s=>{s.isMesh&&(s.castShadow=!1,s.renderOrder=5,!e.melee&&s.material&&s.material.color&&s.material.color.getHex()===14169130&&(s.visible=!1))}),this.vm=t,this.cam.add(t),t.visible=this.view==="fps"}setView(e){this.view=e,this.save.settings.view=e,this.writeSave(),this.vm&&(this.vm.visible=e==="fps"&&this.state!=="join"),this.ui.toast(e==="fps"?"1인칭 시점":"3인칭 시점")}updViewModel(e){let t=this.vm;if(!t)return;let i=this.view==="fps"&&(this.state==="day"||this.state==="clear");t.visible=i,this.humans.hero.mesh.visible=!i||this.state==="defeat";{let n=this.cam.position,l=new D;this.cam.getWorldDirection(l);for(let u of this.allies){let c=u.h.mat,h=1;if(i){let p=u.x-n.x,m=u.z-n.z,v=Math.hypot(p,m),g=(p*l.x+m*l.z)/(v||1);v<3.2&&g>.5&&(h=.25+.75*Math.max(0,(v-1.2)/2))}u.op=jt(u.op??1,h,10,e);let d=u.op<.98;c.transparent!==d&&(c.transparent=d,c.needsUpdate=!0),c.opacity=u.op,c.depthWrite=!d}}if(!i)return;let r=this.hero,a=Math.hypot(r.vx,r.vz),s=this.timeU.value;this.vmKick=(this.vmKick||0)*Math.exp(-14*e);let o=Math.min(1,a/5);if(t.position.set(Math.sin(s*7)*.012*o,Math.abs(Math.cos(s*7))*-.014*o-(r.rollT>0?.25:0),this.vmKick*.06),t.rotation.set(this.vmKick*.08,0,Math.sin(s*3.5)*.01*o),t.userData.spin&&r.spin&&(t.userData.spin.rotation.z+=e*40*r.spin),t.userData.fists){let n=this.vmPunch;for(let l of t.userData.fists){let u=n&&n.side===l.userData.side?Math.sin(Math.min(1,n.t/.22)*Math.PI):0;l.position.z=-.5-u*.28,l.position.x=l.userData.side*-.17+l.userData.side*u*.13,l.position.y=-.2+u*.1+Math.sin(s*2+l.userData.side)*.006}n&&(n.t+=e)}}makeSchedule(e){let t=this.save.grade,i=this.save.day,r=Vr.filter(_=>On[_].grade<=t&&_!=="aspect"),a=r.reduce((_,S)=>On[S].grade>On[_].grade?S:_,"melo"),s=!this.save.seen||!this.save.seen.includes(a),o=r.reduce((_,S)=>_+On[S].w,0),n=()=>{if(s&&a!=="melo"&&Math.random()<.4)return a;let _=Math.random()*o;for(let S of r)if(_-=On[S].w,_<=0)return S;return"melo"},l=[],u=[2,0,4,6];for(let _=0;_<Math.min(4,e.dirs+(this.S&&this.S.hordeDir||0));_++)l.push(u[_]);let c=[],h=[.1,.12,.13,.15,.18,.22],d=this.S||{},p=Math.round(e.n*(1+(d.horde||0))),m=Math.round(p*.72),v=p-m,g=()=>l[Math.floor(Math.random()*l.length)];h.forEach((_,S)=>{let y=Math.round(m*_/.9*(1+(d.waveMul||0))*(S===5?1+(d.duskMul||0):1));for(let b=0;b<y;b++)c.push({t:S*30+1+Dt(0,5),type:n(),dir:g()})});for(let _=0;_<v;_++)c.push({t:Dt(4,176),type:n(),dir:g()});if(d.packs){let _=c.length;for(let S=0;S<_;S++)if(Math.random()<d.packs){let y=c[S];y.pack=!0;let b=(d.packBig?5+d.packBig*2:2)+Math.floor(Math.random()*3);for(let E=0;E<b;E++)c.push({t:y.t+Dt(0,.8),type:y.type,dir:y.dir,pack:!0})}}let f=(_,S,y)=>{for(let b=0;b<S;b++){let E=15+140*(b+.5)/S+Dt(-4,4),x=g();for(let M=0;M<y;M++)c.push({t:E+Dt(0,1.5),type:_,dir:x,pack:!0})}};if(d.meloRush&&f("melo",d.meloRush,30),d.sekaRush&&r.includes("seka")&&f("seka",d.sekaRush,20),t>=6){let _=this.save.aspectDay||(this.save.aspectDay=i),S=1+Math.floor((i-_)/3);for(let y=0;y<S;y++)c.push({t:140+y*8,type:"aspect",dir:l[y%l.length]})}return this.save.seen=Array.from(new Set([...this.save.seen||[],...r])),c.sort((_,S)=>_.t-S.t)}spawn(e,t,i){let r=On[e],a=this.kinds[e];if(this.ens.filter(c=>c.type===e).length>=Math.min(a.cap,r.cap*(1+(this.S.capMul||0))))return null;let s=t*Math.PI/4+Dt(-.2,.2),o=i?i.r:50+Dt(-3,4),n=this.plan.scale,l=e!=="aspect"&&Math.random()<this.S.goldBot||this.goldRushT>0,u={type:e,k:a,def:r,x:i?i.x:Math.cos(s)*o,z:i?i.z:Math.sin(s)*o,y:0,yaw:s+Math.PI,vx:0,vz:0,kbx:0,kbz:0,hp:r.hp*n,max:r.hp*n,spd:r.spd*Dt(.92,1.08),r:r.r,phase:Dt(0,6),run:0,atk:0,flash:0,gold:l,seed:Math.random(),scale:Dt(.93,1.07),grow:0,squash:0,bob:0,pitch:0,roll:0,inside:!1,cd:Dt(.3,1),st:"move",stT:0,tgt:null,slow:1,burn:0,mark:0,sndT:Dt(0,2),id:Math.random(),age:0,beh:r.beh||e};return r.fly&&(u.y=r.fly),this.ens.push(u),e==="aspect"&&(this.au.play("aspect_cry",{vol:1}),this.aspectOn||CYC()===2||(this.aspectOn=!0,this.au.bgm("aspect",1.5)),this.fx.kick(.4)),u}update(e){let t=Math.min(.05,e);this.timeU.value+=t,this.fx.stopCD>0&&(this.fx.stopCD-=t),this.fx.stop>0&&(this.fx.stop-=t,t*=.05),t*=this.slow;let i=this.state;i==="intro"&&this.updIntro(t),(i==="day"||i==="clear"||i==="intro"||i==="join")&&this.updPlay(t),i==="defeat"&&(this.defT+=e,this.slow=Math.max(.15,1-this.defT),this.defT>2.6&&!this.defDone?(this.defDone=!0,this.endDay(!0)):(()=>{try{this.updPlay(t)}catch(r){window.__showErr&&__showErr(r)}})()),i!=="settle"?(this.fx.update(t,this.W,this.H),this.render(e)):this.renderInterior(e)}updIntro(e){if(this.introT+=e,this.introT>2.6&&this.state==="intro"){let t=this.save;if(!t.storySeen){this.inp.unlock(),this.state="story",this.ui.dialog(Jc,"",!0).then(()=>{t.storySeen=!0,this.writeSave(),this.beginFight()});return}if(t.pendingJoin.length){this.startJoin(t.pendingJoin.shift());return}this.beginFight()}}beginFight(){this.inp.lock(),this.state="day",this.au.bgm("day",2),this.ui.toast(this.plan.dirs>1?`오늘은 ${this.plan.dirs}방향에서 몰려옵니다`:"숲에서 로봇들이 몰려옵니다")}startJoin(e){let t=this.humans[e],i=Hs[e];this.state="join",this.inp.unlock(),this.save.joined.push(e),this.writeSave();let r=i.hp*this.S.allyHp,a={id:e,d:i,h:t,x:0,z:30,yaw:Math.PI,vx:0,vz:0,hp:r,max:r,down:!1,cd:1,tgt:null,tgtT:0,hist:[],delay:Dt(.2,.5),wob:Dt(0,6),frenzy:0,inv:0,healT:6,reviveT:0,joining:!0};t.down=0,t.downTgt=0,t.group.visible=!0,this.allies.push(a),this.joinA=a,this.joinT=0,this.au.bgm("title",1),this.ui.toast(`${i.name} (${i.role})`)}updPlay(e){let t=this.S,i=this.hero;(this.state==="day"||this.state==="clear")&&(this.t+=e);let r=tl(this.t/180,0,1);if(this.state==="day"&&!this.dusk&&this.t>150&&(this.dusk=!0,this.au.play("j_dusk",{vol:.7,vary:0}),this.ui.toast("해가 집니다. 마지막 공세!")),this.nightK=jt(this.nightK||0,this.state==="clear"?1:0,.8,e),this.world.setTime(this.state==="intro"?.03:r,this.nightK*.75,this.nightK),this.state==="day"){for(;this.spawnI<this.schedule.length&&this.schedule[this.spawnI].t<=this.t;){let a=this.schedule[this.spawnI++],s=this.spawn(a.type,a.dir);s&&a.pack&&(s.pack=!0)}this.t>=180&&this.spawnI>=this.schedule.length&&this.ens.length===0&&this.dayClear()}this.beamCD=Math.max(0,this.beamCD-e),this.barrageT=Math.max(0,this.barrageT-e),this.allOutT=Math.max(0,this.allOutT-e),this.goldRushT>0&&(this.goldRushT-=e),this.comboT-=e,this.comboT<=0&&this.combo>0&&(this.combo=0),this.coinChainT-=e,this.coinChainT<=0&&(this.coinChain=0),this.buildGrid(),this.state==="join"?this.updJoin(e):this.state!=="defeat"&&this.updHero(e),this.updAllies(e),this.updEnemies(e),this.updProj(e),this.updPickups(e),this.updFires(e),this.gear.update(e),this.updWalls(e);for(let a of Object.values(this.kinds))a.list.length=0;for(let a of this.ens)a.k.list.push(a);for(let a of Object.values(this.kinds))fd(a);this.updExtra(e),this.updCoins(e),this.updViewModel(e),this.hudTick(e)}buildGrid(){let e=this.grid=new Map;for(let t of this.ens){let i=(Math.floor(t.x/4)+64)*256+(Math.floor(t.z/4)+64),r=e.get(i);r||e.set(i,r=[]),r.push(t)}}near(e,t,i,r=[]){r.length=0;let a=Math.floor((e-i)/4),s=Math.floor((e+i)/4),o=Math.floor((t-i)/4),n=Math.floor((t+i)/4);for(let l=a;l<=s;l++)for(let u=o;u<=n;u++){let c=this.grid.get(((l|0)+64)*256+((u|0)+64));if(c){for(let h of c)if(h.hp>0){let d=h.x-e,p=h.z-t;d*d+p*p<(i+h.def.hitR)*(i+h.def.hitR)&&r.push(h)}}}return r}nearest(e,t,i,r){let a=null,s=i*i;for(let o of this.ens){if(o.hp<=0||r&&!r(o))continue;let n=(o.x-e)**2+(o.z-t)**2;n<s&&(s=n,a=o)}return a}updHero(e){let t=this.hero,i=this.S,r=this.inp,a=this.humans.hero;if(t.down)return;let s=.0024*(this.save.settings.sens||1);r.viewPressed&&(r.viewPressed=!1,this.setView(this.view==="fps"?"tps":"fps"));let o=this.view==="fps";if(this.camYaw-=r.lookX*s,this.camPitch=tl(this.camPitch+r.lookY*s,o?-1.2:-.5,o?1.2:.75),r.lookX=r.lookY=0,this.updAim(),r.touch&&r.fire&&this.aimEnemy){let x=Math.atan2(this.aimEnemy.x-t.x,this.aimEnemy.z-t.z);this.camYaw+=Ui(x,this.camYaw)*(1-Math.exp(-4*e))}let n=this.aim.x-t.x,l=this.aim.z-t.z,u=i.rage&&t.hp<t.max*.3,c=i.frenzy&&this.combo>=50,h=5.2*i.speedMul*(u&&i.rageSpeed?1.4:1)*(c?1.3:1),d=this.camYaw,p=Math.sin(d),m=Math.cos(d),v=-Math.cos(d),g=Math.sin(d),f=v*r.mx-p*r.mz,_=g*r.mx-m*r.mz,S=Math.hypot(f,_);if(S>1&&(f/=S,_/=S),t.rollCDT-=e,t.rollCDT<=0&&t.rollN<i.rollCharges&&(t.rollN++,t.rollCDT=i.rollCD),r.rollPressed&&t.rollN>0&&t.rollT<=0){t.rollN--,t.rollCDT<=0&&(t.rollCDT=i.rollCD),t.rollT=.42,t.inv=Math.max(t.inv,i.rollIframe+.12);let x=S>.1?Math.atan2(f,_):t.yaw;t.rdx=Math.sin(x),t.rdz=Math.cos(x),a.doRoll(),this.au.play("roll",{vol:.7}),this.fx.dust({x:t.x,z:t.z},6,.8)}if(r.rollPressed=!1,t.rollT>0){t.rollT-=e;let x=11*i.rollDist;t.vx=t.rdx*x,t.vz=t.rdz*x,t.rollT<=0&&(i.rollShock&&this.shock(t.x,t.z,3*i.rollShock,25*i.rollShockDmg),i.fireRing&&this.addFire(t.x,t.z,3.2,2.5,30))}else t.vx=jt(t.vx,f*h,14,e),t.vz=jt(t.vz,_*h,14,e);t.x+=t.vx*e,t.z+=t.vz*e,this.collideHuman(t),t.yaw+=Ui(this.camYaw,t.yaw)*(1-Math.exp(-25*e)),i.fireTrail&&Math.hypot(t.vx,t.vz)>2&&(t.trailT-=e,t.trailT<=0&&(t.trailT=.12,this.addFire(t.x,t.z,.9,2.2,12*i.fireTrail))),t.regenT-=e,t.regenT<=0&&t.hp<t.max&&(t.hp=Math.min(t.max,t.hp+8*i.regenMul*e)),t.inv-=e,i.shield&&t.shield<i.shield&&(t.shieldT+=e,t.shieldT>20&&(t.shieldT=0,t.shield++,this.au.play("shield",{vol:.4,rate:1.4})));let y=this.wpn;t.fireT-=e;let b=r.fire&&t.rollT<=0,E=i.rateMul*(u?2:1)*(c?1.4:1);y.spin&&(t.spin=jt(t.spin,b?1:0,b?3:2,e),this.heroGun?.userData.spin&&(this.heroGun.userData.spin.rotation.z+=e*40*t.spin)),t.relT>0&&(t.relT-=e,t.relT<=0&&(t.ammo=y.mag)),r.reloadPressed&&!y.melee&&t.ammo<y.mag&&t.relT<=0&&(t.relT=y.rel*i.relMul,this.au.play("reload")),r.reloadPressed=!1,b&&t.fireT<=0&&t.relT<=0&&(!y.spin||t.spin>.8)&&(t.fireT=y.int/E,y.melee?this.punch(t):this.shoot(t)),this.interact(e);for(let x of["s1","s2","s3","s4"])r[x]&&(r[x]=!1,this.useSkill(x));if(this.barrageT>0&&(this.bT=(this.bT||0)-e,this.bT<=0)){this.bT=.03;let x=this.timeU.value*9;for(let M=0;M<2;M++){let A=x+M*Math.PI;this.bullet(t.x,t.z,Math.sin(A),Math.cos(A),30*i.dmgMul,{color:16751165,pierce:2})}this.au.play("shot_smg",{vol:.35})}this.syncHuman(t,e),a.pose=y.melee?"guard":y.pose,u&&(a.flash=Math.max(a.flash,.25+.15*Math.sin(this.timeU.value*10))),c&&Math.random()<e*30&&this.fx.add.add(t.x+Dt(-.4,.4),Dt(.3,1.6),t.z+Dt(-.4,.4),0,Dt(2,4),0,.4,1,.5,.15,1,.5,.1)}syncHuman(e,t){let i=e.h;i.group.position.set(e.x,e.fy||0,e.z),i.group.rotation.y=e.yaw,i.yaw=e.yaw,i.vel.set(e.vx,0,e.vz),t&&i.update(t)}collideHuman(e){let t=Math.hypot(e.x,e.z);t>WR+15&&(e.x*=(WR+15)/t,e.z*=(WR+15)/t);let i=2.6,r=2.4;if(Math.abs(e.x)<i&&Math.abs(e.z)<r){let a=i-Math.abs(e.x),s=r-Math.abs(e.z);a<s?e.x=Math.sign(e.x||1)*i:e.z=Math.sign(e.z||1)*r}}punch(e){let t=this.humans.hero,i=this.S;e.side=-e.side,t.play("punch",.28,e.side),this.vmPunch={side:e.side,t:0},this.au.play("whoosh",{vol:.35,rate:1.4});let r=Math.sin(this.camYaw),a=Math.cos(this.camYaw),s=e.x+r*1.1,o=e.z+a*1.1,n=0;for(let l of this.near(s,o,1.1)){if(l.def.fly)continue;let u=Math.random()<i.crit;this.hurt(l,this.wpn.dmg*i.dmgMul*(u?i.critMul:1)*this.cheerMul(),{crit:u,from:"hero",kx:r,kz:a,kb:7*i.knock}),n++}n&&(this.au.play("punch",{vol:.9}),this.fx.kick(.12),this.fx.hitstop(.035),this.fx.sparks({x:s,y:.8,z:o},8,[1,.9,.6],6))}cheerMul(){let e=this.S;if(!e.cheer)return 1;let t=this.hero;return this.allies.some(i=>!i.down&&Math.hypot(i.x-t.x,i.z-t.z)<6)?1+e.cheer:1}shoot(e){let t=this.wpn,i=this.S,r=this.humans.hero;if(e.ammo<=0&&!i.infAmmo){e.relT=t.rel*i.relMul,this.au.play("reload");return}i.infAmmo||e.ammo--;let a=new D;((this.view==="fps"?this.vm?.userData.muzzle:null)||this.heroGun?.userData.muzzle||r.b.handR).getWorldPosition(a),this.view==="fps"&&(this.vmKick=1);let s=this.aim3||this.aim,o=s.x-a.x,n=(this.aim3?s.y:a.y)-a.y,l=s.z-a.z,u=Math.hypot(o,l);u<.6&&(o=Math.sin(this.camYaw),l=Math.cos(this.camYaw),n=-Math.tan(this.camPitch),u=1);let c=Math.atan2(o,l),h=Math.atan2(n,u),d=i.split,p=t.pellets||1,m=t.dmg*i.dmgMul*this.cheerMul();for(let g=0;g<d;g++){let f=d>1?(g/(d-1)-.5)*.32*(d-1)/2:0;for(let _=0;_<p;_++){let S=t.spread*(p>1?1:1+e.spin*.3),y=c+f+(Math.random()-.5)*S,b=h+(Math.random()-.5)*S*.6,E=Math.random()<i.crit;this.bullet(a.x,a.z,Math.sin(y)*Math.cos(b),Math.cos(y)*Math.cos(b),m*(E?i.critMul:1),{crit:E,pierce:i.pierce+(t.pierce||0),blast:t.blast,splash:t.splash,homing:i.homing,shatter:i.shatter,freeze:i.freeze,curse:i.curse,color:t.color,ric:i.ricochet,fire:i.fire,shock:i.shock,from:"hero",size:i.bulletSize,y:a.y,dy:Math.sin(b),h3:!0})}}r.recoil=Math.min(1,r.recoil+(t.id==="shotgun"?.9:t.id==="minigun"?.12:t.id==="pistol"?.45:.3));let v=new D(Math.sin(c),0,Math.cos(c));this.fx.muzzle(a,v,16760928,t.id==="shotgun"?1.5:t.id==="minigun"?.8:1),this.fx.kick(t.id==="shotgun"?.16:t.id==="pistol"?.05:.035),Math.random()<.7&&this.fx.debris.add({x:a.x-v.x*.3,y:a.y,z:a.z-v.z*.3,vx:v.z*Dt(2,4)+Dt(-1,1),vy:Dt(2,4),vz:-v.x*Dt(2,4),rx:0,ry:0,rz:0,wx:Dt(-20,20),wz:Dt(-20,20),s:.05,sx:.6,sy:.6,sz:1.6,life:1.2,age:0,color:14198842,fade:1}),this.au.play(t.snd||"shot_"+t.id,{vol:t.id==="minigun"?.55:.8})}bullet(e,t,i,r,a,s={}){let o=s.spd||72,n=this.fx.bullet({x:e,y:s.y||1.15,z:t,vx:i*o,vy:(s.dy||0)*o,vz:r*o,h3:s.h3,dmg:a,life:s.life||.42,ry:Math.atan2(i,r),sx:.07*(s.size||1),sy:.07*(s.size||1),sz:1.4,color:s.color||(s.crit?16773232:16756816),pierce:s.pierce||0,blast:s.blast,splash:s.splash,homing:s.homing,shatter:s.shatter,freeze:s.freeze,curse:s.curse,ric:s.ric||0,fire:s.fire||0,shock:s.shock||0,from:s.from||"hero",crit:s.crit,hit:[],gear:s.gear,slowHit:s.slowHit});return s.dy&&(n.rx=-Math.asin(tl(s.dy,-1,1))),n}hurt(e,t,i={}){if(!(e.hp<=0)){if(i.from!=="hero"&&e.mark>0&&(t*=1.4),i.from==="hero"&&this.S.mark&&(e.mark=3),e.curseT>0&&(t*=1+(e.curseK||.25)),e.type==="terra"&&e.st==="die"&&(t=0),e.hp-=t,e.flash=1,i.kb){let r=i.kb*(e.def.kbr??(e.beh==="aspect"?.05:e.beh==="wild"?.35:1));e.kbx+=(i.kx||0)*r,e.kbz+=(i.kz||0)*r}if(i.fire&&(e.burn=Math.max(e.burn,3),e.burnD=i.fire),!i.noNum&&i.from!=="gear"&&this.fx.num(new D(e.x,(e.def.fly||0)+e.def.hitY+.8,e.z),Math.round(t),i.crit?"crit":i.from==="hero"?"":"ally"),i.from==="hero"&&this.ui.hitMark(i.crit),i.crit?(this.au.play("crit",{vol:.6}),this.fx.hitstop(.02),this.S.critGold&&this.dropCoins(e,1,1)):i.quiet||this.au.play("hit"+(1+(Math.random()*3|0)),{vol:.35}),i.quiet||this.fx.sparks({x:e.x,y:(e.def.fly||0)+e.def.hitY,z:e.z},i.crit?10:4,i.crit?[1,1,.5]:[1,.75,.35],6),i.shock){let r=i.shock,a=new D(e.x,1,e.z);for(let s of this.near(e.x,e.z,4))s===e||r<=0||(r--,this.fx.zap(a,new D(s.x,1,s.z)),this.hurt(s,t*.5,{from:i.from,quiet:!0}));i.shock&&this.au.play("zap",{vol:.3})}e.hp<=0&&this.kill(e,i)}}kill(e,t={}){if(e.type==="terra"){e.st!=="die"&&(e.hp=1e-9,e.st="die",e.stT=0,e.warn&&(e.warn.hold=!1,e.warn.t=0),this.au.play("terra_death",{vol:1,vary:0}),this.fx.kick(1.5));return}this.onKill2(e,t);let i=this.S,r=e.def;e.hp=0;let a=this.ens.indexOf(e);a>=0&&this.ens.splice(a,1),this.kills[e.type]=(this.kills[e.type]||0)+1,this.save.totalKills++;let s=e.def.ks!==void 0?e.def.ks:e.type==="aspect"?3:e.type==="wild"?1.6:e.type==="jet"||e.type==="seka"?1.1:.85,o={x:e.x,y:(r.fly||0)+r.hitY*.8,z:e.z};this.fx.explode(o,s*.75,e.gold?[1,.85,.3]:[1,.6,.2]),this.fx.debrisBurst(o,Math.round(8*s+4),e.gold?16762938:Cx[e.type],.16*Math.sqrt(s),6*Math.sqrt(s)),this.au.play(s>=3?"boom_huge":s>=1.5?"kill_l":s>=1?"kill_m":"kill_s",{vol:s>=1.5?1:.6}),s>=1.5&&(this.fx.kick(s>=3?1:.3),this.fx.hitstop(s>=3?.18:.045)),this.combo++,this.comboT=i.comboTime+2*(i.comboTime>2,0),this.maxCombo=Math.max(this.maxCombo,this.combo),[10,25,50,100,150,200].includes(this.combo)&&(this.au.play("combo",{vol:.6}),this.ui.comboPop(this.combo),i.goldRain&&this.combo%50===0&&this.goldRain());let n=r.gold*this.plan.scale*Vs(this.save.grade)*i.goldMul*this.comboMult()*this.killGoldMul(e,t);e.gold&&(n*=10*i.goldBotMul),e.pack&&i.packGold&&(n*=1+i.packGold),i.bigGold&&(e.type==="wild"||e.type==="aspect")&&(n*=2),this.goldRushT>0&&(n*=3);let l=Math.min(12,Math.max(1,Math.round(Math.sqrt(n)*1.2)));if(this.fx.coinBurst(o,i.fountain?l+3:l,n,i.fountain),i.jackpot&&Math.random()<i.jackpot&&this.jackpot(e),t.from==="hero"||t.from==="ally"||t.from==="gear"){if(i.boom&&t.from==="hero"&&!t.chain){let u=i.boom;this.fx.ring(e.x,e.z,.3,u,.3,16752704,.9);for(let c of this.near(e.x,e.z,u))this.hurt(c,18*i.boomDmg*i.dmgMul,{from:"hero",chain:!0,quiet:!0,kx:c.x-e.x,kz:c.z-e.z,kb:3})}if(i.leech&&t.from==="hero"&&(this.hero.hp=Math.min(this.hero.max,this.hero.hp+i.leech)),i.allyFrenzy&&t.from==="hero")for(let u of this.allies)u.frenzy=2}if(e.gold&&i.goldSpread)for(let u of this.near(e.x,e.z,4))u.type!=="aspect"&&(u.gold=!0);if(e.gold&&i.goldHerb&&this.allies.some(u=>u.down)&&this.spawnHerb(e.x,e.z),this.allies.some(u=>u.down)){let u=r.herb*i.herbMul+this.herbPity;this.herbs.length>0||this.hero.herb>0||(Math.random()<u?(this.herbPity=0,this.spawnHerb(e.x,e.z),i.herbGold&&this.fx.coinBurst(o,8,50,!0)):this.herbPity+=r.herb*.3)}}comboMult(){let e=this.combo,t=this.S,i=0;for(let r of[10,25,50,100])e>=r&&i++;return 1+Math.min(t.comboCap,i*(.1+t.comboStep))}dropCoins(e,t,i){this.fx.coinBurst({x:e.x,y:.5,z:e.z},t,i,!1)}jackpot(e){let t=this.S,i=30*Vs(this.save.grade)*(1+t.jackpotBig)*this.plan.scale;this.fx.coinBurst({x:e.x,y:1,z:e.z},24,i,!0),this.ui.toast("잭팟!"),this.au.play("combo",{rate:1.3})}goldRain(){let e=this.hero;for(let t=0;t<30;t++)this.fx.coins.add({x:e.x+Dt(-8,8),y:Dt(8,14),z:e.z+Dt(-8,8),vx:0,vy:0,vz:0,rx:Dt(0,6),ry:0,rz:0,s:1,value:2*Vs(this.save.grade),age:0,pull:!1,spin:10});this.ui.toast("금화 비!")}shock(e,t,i,r){this.fx.ring(e,t,.3,i,.35,10475775,1),this.fx.dust({x:e,z:t},10,i/2),this.au.play("wild_slam",{vol:.5,rate:1.4});for(let a of this.near(e,t,i)){let s=Math.hypot(a.x-e,a.z-t)||1;this.hurt(a,r*this.S.dmgMul,{from:"hero",kx:(a.x-e)/s,kz:(a.z-t)/s,kb:14,quiet:!0})}}addFire(e,t,i,r,a){this.fires.push({x:e,z:t,r:i,life:r,t:0,dps:a,tick:0})}updFires(e){for(let t of this.fires){if(t.t+=e,t.tick-=e,Math.random()<e*30*t.r){let i=Dt(0,6.28),r=Dt(0,t.r);this.fx.add.add(t.x+Math.cos(i)*r,.1,t.z+Math.sin(i)*r,0,Dt(1.5,3),0,Dt(.3,.6),1,Dt(.35,.6),.1,1,Dt(.4,.7),.05)}if(t.tick<=0){t.tick=.25;for(let i of this.near(t.x,t.z,t.r))i.def.fly||this.hurt(i,t.dps*.25*this.S.dmgMul,{from:"hero",noNum:!0,quiet:!0})}}this.fires=this.fires.filter(t=>t.t<t.life)}updProj(e){let t=this.fx.bullets.list;for(let i=t.length-1;i>=0;i--){let r=t[i];r.life-=e,r.homing&&r.from==="hero"&&this.homing(r,e);let a=r.x+r.vx*e,s=r.z+r.vz*e,o=r.y+(r.vy||0)*e,n=r.life<=0;if(r.h3&&o<.03){let l=(r.y-.03)/Math.max(1e-4,r.y-o);this.fx.sparks({x:r.x+(a-r.x)*l,y:.05,z:r.z+(s-r.z)*l},3,[1,.85,.5],3),n=!0}if(!n&&r.from!=="enemy"){let l=(r.x+a)/2,u=(r.z+s)/2,c=Math.hypot(a-r.x,s-r.z);for(let h of this.near(l,u,c/2+.5)){if(r.hit.includes(h))continue;let d=h.x-r.x,p=h.z-r.z,m=a-r.x,v=s-r.z,g=m*m+v*v||1,f=tl((d*m+p*v)/g,0,1),_=r.x+m*f-h.x,S=r.z+v*f-h.z;if(_*_+S*S>h.def.hitR*h.def.hitR)continue;if(r.h3){let b=r.y+(o-r.y)*f,E=h.def.fly?h.y:0;if(b<E-.25||b>E+Math.max(h.def.h,h.def.hitY*2)+.3)continue}r.hit.push(h),this.bulletFx(r,h);let y=Math.hypot(r.vx,r.vz);if(this.hurt(h,r.dmg,{crit:r.crit,from:r.from,kx:r.vx/y,kz:r.vz/y,kb:r.from==="hero"?2.2*this.S.knock:1,fire:r.fire,shock:r.shock,quiet:r.gear}),r.slowHit&&(h.slow=Math.min(h.slow,.5)),r.pierce>0){r.pierce--;continue}if(r.ric>0){r.ric--;let b=this.nearest(h.x,h.z,9,E=>!r.hit.includes(E));if(b){let E=Math.hypot(b.x-h.x,b.z-h.z)||1;r.x=h.x,r.z=h.z,r.vx=(b.x-h.x)/E*y,r.vz=(b.z-h.z)/E*y,r.vy=0,r.rx=0,r.y=(b.def.fly?b.y:0)+b.def.hitY,r.ry=Math.atan2(r.vx,r.vz),r.life=.3,this.fx.sparks({x:h.x,y:1,z:h.z},5,[1,1,.6],5),n=!1;break}}n=!0;break}}if(n){t.splice(i,1);continue}r.x=a,r.z=s,r.vy&&(r.y=o)}this.fx.bullets.write();for(let i of this.proj){i.t+=e;let r=Math.min(1,i.t/i.dur);i.mesh.position.set(i.x0+(i.x1-i.x0)*r,i.y0+(i.y1-i.y0)*r+i.arc*4*r*(1-r),i.z0+(i.z1-i.z0)*r),i.mesh.rotation.x+=e*(i.spin||0),i.mesh.rotation.z+=e*(i.spin||0)*.6,i.missile&&Math.random()<.8&&this.fx.smoke.add(i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,0,.3,0,.6,.8,.8,.8,.6,.3,.9),r>=1&&(i.done=!0,this.scene.remove(i.mesh),i.hit(i))}this.proj=this.proj.filter(i=>!i.done)}lob(e,t,i,r,a,s,o=8,n){e.position.copy(t),this.scene.add(e),this.proj.push({mesh:e,x0:t.x,y0:t.y,z0:t.z,x1:i.x,y1:i.y||.2,z1:i.z,dur:r,arc:a,hit:s,t:0,spin:o,missile:n})}blast(e,t,i,r,a,s={}){this.fx.explode({x:e,y:.3,z:t},i/2.4,s.color),this.au.play(i>3?"boom":"kill_m",{vol:.7}),this.fx.kick(Math.min(.4,i*.06));for(let o of this.near(e,t,i)){if(o.def.fly&&!s.air)continue;let n=Math.hypot(o.x-e,o.z-t)||1;this.hurt(o,r*(1+(this.S.boomAll||0))*(this.S.boomBig&&o.def.h>2.5?2:1),{from:a,kx:(o.x-e)/n,kz:(o.z-t)/n,kb:s.kb?14:6,quiet:!0,boom:s.boom}),s.boom&&this.S.boomSlow&&(o.slow=Math.min(o.slow,.5),o.slowT=2),s.slow&&(o.slow=Math.min(o.slow,.45),o.slowT=s.slow)}}updEnemies(e){let t=this.hero,i=this.S,r=this.world.walls,a=[t,...this.allies].filter(o=>!o.down&&!o.joining),s=this.timeU.value;this.sndThrottle=(this.sndThrottle||0)-e;for(let o=this.ens.length-1;o>=0;o--){let n=this.ens[o];if(n.hp<=0)continue;let l=n.def;if(n.age+=e,n.grow=Math.min(1,n.grow+e*3),n.squash=jt(n.squash,0,10,e),n.flash=jt(n.flash,0,14,e),n.mark-=e,n.cd-=e,n.stT+=e,n.slowT>0?n.slowT-=e:n.slow=jt(n.slow,1,3,e),n.burn>0&&(n.burn-=e,n.burnTick=(n.burnTick||0)-e,n.burnTick<=0&&(n.burnTick=.33,this.hurt(n,n.burnD*.33*i.dmgMul,{from:"hero",noNum:!0,quiet:!0}),Math.random()<.6&&this.fx.add.add(n.x,l.hitY,n.z,0,2,0,.4,1,.5,.1,1,.6,.1),n.hp<=0)))continue;if(l.cust){this.custEnemy(n,e,a);continue}if(n.stunT>0){n.atk=jt(n.atk,0,6,e),n.vx*=.8,n.vz*=.8;continue}let u=Math.hypot(n.x,n.z),c=Math.atan2(n.z,n.x),h=Math.floor((c+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8,d=r[h],p=0,m=0,v=null,g=null,f=null,_=1e9;for(let U of a){let $=Math.hypot(U.x-n.x,U.z-n.z);$<_&&(_=$,f=U)}if(i.manduTaunt){let U=this.allies.find($=>$.id==="mandu"&&!$.down);U&&Math.hypot(U.x-n.x,U.z-n.z)<6&&(f=U,_=Math.hypot(U.x-n.x,U.z-n.z))}if(n.beh==="luna")v="human",g=f;else if(f&&_<n.r+2.6&&(n.inside||u>WR||f.x*f.x+f.z*f.z>WR*WR))v="human",g=f;else if(n.beh==="aspect"){let U=d.hp>0&&!n.inside?u-WR:1e9,$=Math.max(0,u-2.8-2);f&&_<Math.min(U,$)+2?(v="human",g=f):U<1e9?v="wall":v="house"}else if(n.inside)f&&_<9?(v="human",g=f):v="house";else{let U=d;if(n.beh==="jet")for(let $ of[-1,1]){let j=r[(h+$+8)%8];j.hp<=0&&(U=j)}v=U.hp>0?"wall":"gap",g=U}if(v==="human")p=g.x,m=g.z;else if(v==="wall")p=Math.cos(c)*(WR+n.r*.7),m=Math.sin(c)*(WR+n.r*.7);else if(v==="gap"){let U=g.a+Ui(c,g.a)*.4;p=Math.cos(U)*(WR-3),m=Math.sin(U)*(WR-3)}else p=0,m=0;n.beh==="budge"&&v==="wall"&&(p=Math.cos(c)*(WR-3),m=Math.sin(c)*(WR-3)),n.fearT>0&&(n.fearT-=e,p=n.x*3,m=n.z*3,v=null);let S=p-n.x,y=m-n.z,b=Math.hypot(S,y)||1,E=v==="human"?n.r+.9:v==="wall"?.35:v==="house"?2.8+n.r+.6:0;n.beh==="aspect"&&(E+=1.5);let x=n.spd*n.slow*(this.gear.glueAt(n)?.5:1),M=S/b,A=y/b,P=1;if(n.beh==="luna"){let U=2.6+Math.sin(s*3+n.seed*9)*.3;if(n.st==="move")n.y=jt(n.y,U,4,e),g&&b<7&&n.cd<=0&&(n.st="dive",n.stT=0,n.dx0=g.x,n.dz0=g.z,this.sndThrottle<=0&&(this.au.play("luna_dive",{vol:.5}),this.sndThrottle=.3));else if(n.st==="dive"){P=2.2,M=n.dx0-n.x,A=n.dz0-n.z;let $=Math.hypot(M,A)||1;M/=$,A/=$,n.y=jt(n.y,.9,7,e),n.atk=jt(n.atk,1,10,e),n.pitch=jt(n.pitch,.5,8,e),($<1||n.stT>1.4)&&(g&&Math.hypot(g.x-n.x,g.z-n.z)<1.5&&this.hitHuman(g,l.atk*this.plan.scale**.5,n),n.st="rise",n.stT=0,n.cd=l.rate)}else n.st==="rise"&&(P=.8,M=-M,A=-A,n.y=jt(n.y,U,3,e),n.atk=jt(n.atk,0,6,e),n.pitch=jt(n.pitch,-.2,5,e),n.stT>.7&&(n.st="move"));n.st==="move"&&(n.pitch=jt(n.pitch,.1,4,e),n.atk=jt(n.atk,0,6,e),b<4&&(P=.5)),n.run=1,n.phase+=e*(n.st==="dive"?4:11),Math.random()<e*.5&&this.sndThrottle<=0&&(this.au.play("luna_flap",{vol:.25}),this.sndThrottle=.15)}else if(n.st==="windup")P=0,n.atk=n.beh==="wild"?Math.sin(n.stT*22)*.9:jt(n.atk,-1,6,e),n.beh==="aspect"&&(n.pitch=jt(n.pitch,-.25,4,e)),n.stT>(n.beh==="aspect"?1.2:.6)&&(n.st="charge",n.stT=0,n.beh==="wild"&&(n.cx=M,n.cz=A));else if(n.st==="charge")n.beh==="wild"?(P=2.6,M=n.cx,A=n.cz,n.atk=-.6,n.pitch=jt(n.pitch,.25,8,e),(b<E+.4||n.stT>1.2)&&(this.slam(n,v,g,2.4,l.atk*this.plan.scale**.5),n.st="move",n.cd=l.rate,n.atk=.8)):(P=0,n.pitch=jt(n.pitch,.35,18,e),n.stT>.18&&(this.slam(n,v,g,3.6,l.atk*this.plan.scale**.5),n.st="move",n.cd=l.rate,n.warn&&(n.warn.t=0,n.warn.hold=!1,n.warn=null)));else if(n.pitch=jt(n.pitch,n.beh==="jet"?.06:0,5,e),b<=E+.05){if(P=0,n.beh==="wild"&&n.cd<=0)n.st="windup",n.stT=0,this.au.play("wild_roar",{vol:.6});else if(n.beh==="aspect"&&n.cd<=0){n.st="windup",n.stT=0;let U=n.x+M*3,$=n.z+A*3;n.warn=this.fx.ring(U,$,3.6,3.6,1.4,16719904,.35,!0),n.warn.hold=!0}else if(n.cd<=0&&n.beh!=="wild"&&n.beh!=="aspect"){n.cd=l.rate*Dt(.85,1.15);let U=l.atk*this.plan.scale**.5;v==="human"?this.hitHuman(g,U,n):v==="wall"?this.hitWall(g,U,n):v==="house"&&this.hitHouse(U,n),n.squash=.12,n.atkPulse=1,n.beh==="jet"&&this.sndThrottle<=0&&(this.au.play("jet_bite",{vol:.35}),this.sndThrottle=.08)}n.atkPulse=jt(n.atkPulse||0,0,8,e),n.beh==="melo"?n.atk=Math.sin(s*14+n.seed*9)*.7:n.beh==="seka"?n.pitch=jt(n.pitch,.25*n.atkPulse,12,e):n.beh==="jet"?(n.atk=Math.sin(s*28)*.3,n.pitch=.1+Math.sin(s*30)*.06,n.roll=Math.sin(s*25)*.18):n.atk=jt(n.atk,0,6,e)}else n.atk=jt(n.atk,0,6,e),n.roll=jt(n.roll,0,6,e);let C=0,I=0;for(let U of this.near(n.x,n.z,n.r+.6)){if(U===n||(U.def.fly?1:0)!=(l.fly?1:0))continue;let $=n.x-U.x,j=n.z-U.z,K=Math.hypot($,j)||.01,se=n.r+U.r-K;if(se>0){let Xe=U.type==="aspect"?2:n.beh==="aspect"?.1:1;C+=$/K*se*Xe,I+=j/K*se*Xe}}let G=M*x*P,L=A*x*P;n.vx=jt(n.vx,G,n.beh==="jet"?5:8,e),n.vz=jt(n.vz,L,n.beh==="jet"?5:8,e),n.x+=(n.vx+n.kbx)*e+C*6*e,n.z+=(n.vz+n.kbz)*e+I*6*e,n.kbx=jt(n.kbx,0,7,e),n.kbz=jt(n.kbz,0,7,e);let B=Math.hypot(n.x,n.z);if(!l.fly){let U=Math.atan2(n.z,n.x),$=Math.floor((U+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;if(n.inside)B>WR+.5&&(n.inside=!1);else if(B<WR+n.r*.7&&r[$].hp>0&&!(n.beh==="budge"&&this.climb(n,e,B))){let j=(WR+n.r*.7)/B;n.x*=j,n.z*=j}else B<WR-.6&&(n.inside=!0);if(Math.abs(n.x)<2.3+n.r&&Math.abs(n.z)<2.1+n.r){let j=2.3+n.r-Math.abs(n.x),K=2.1+n.r-Math.abs(n.z);j<K?n.x=Math.sign(n.x)*(2.3+n.r):n.z=Math.sign(n.z)*(2.1+n.r)}}let Y=Math.hypot(n.vx,n.vz);if(n.beh!=="luna"){n.run=jt(n.run,Math.min(1,Y/(n.spd*.5)),8,e);let U={melo:1,seka:1.8,wild:2,jet:2.4,aspect:3.2}[n.beh]||l.h;n.phase+=e*Y/U*Math.PI*2*(n.beh==="melo"?.7:.5)}if(Y>.3||n.st==="charge"||n.beh==="luna"){let U=Math.atan2(n.vx,n.vz);n.yaw+=Ui(U,n.yaw)*(1-Math.exp(-(n.beh==="aspect"?2:9)*e))}else if(v){let U=Math.atan2(p-n.x,m-n.z);n.yaw+=Ui(U,n.yaw)*(1-Math.exp(-6*e))}if(n.beh==="melo"){let U=Math.abs(Math.sin(n.phase*.5));n.bob=U*.38*n.run,n.pitch=-Math.cos(n.phase*.5)*.18*n.run*Math.sign(Math.sin(n.phase*.5)),n.run>.5&&U<.08&&!n.landed&&(n.landed=!0,n.squash=.18,this.sndThrottle<=0&&Math.random()<.3&&(this.au.play("melo_hop",{vol:.2}),this.sndThrottle=.05)),U>.3&&(n.landed=!1)}else n.beh==="seka"?(n.bob=Math.abs(Math.cos(n.phase))*.12*n.run,n.roll=Math.sin(n.phase)*.06*n.run):n.beh==="wild"?(n.bob=Math.abs(Math.sin(n.phase))*.1*n.run,n.roll=Math.sin(n.phase)*.05*n.run):n.beh==="jet"?(n.bob=Math.abs(Math.sin(n.phase))*.08*n.run,n.st!=="charge"&&n.run>.5&&(n.pitch=.06+Math.sin(n.phase*2)*.05)):n.beh==="aspect"?(n.bob=Math.abs(Math.sin(n.phase*2))*.12*n.run,n.sndT-=e,n.run>.4&&n.sndT<=0&&(n.sndT=.55,this.au.play("aspect_step",{vol:.5}),this.fx.kick(.04))):n.beh==="luna"&&(n.bob=0);l.fly===void 0&&!n.climbing&&(n.y=0)}}slam(e,t,i,r,a){let s=e.x+Math.sin(e.yaw)*(e.beh==="aspect"?3:1.4),o=e.z+Math.cos(e.yaw)*(e.beh==="aspect"?3:1.4);this.au.play(e.beh==="aspect"?"aspect_slam":"wild_slam",{vol:.9}),this.fx.kick(e.beh==="aspect"?.9:.35),this.fx.dust({x:s,z:o},14,e.beh==="aspect"?2.2:1.2),this.fx.ring(s,o,.5,r,.4,16765088,.7),t==="wall"||t==="gap"?this.hitWall(i||this.world.walls[0],a*(this.S.antiRam?.5:1)*2,e):t==="house"&&this.hitHouse(a*(this.S.antiRam?.5:1),e);for(let n of[this.hero,...this.allies]){if(n.down||n.joining)continue;let l=Math.hypot(n.x-s,n.z-o);l<r&&(this.hitHuman(n,a,e),n.vx+=(n.x-s)/(l||1)*10,n.vz+=(n.z-o)/(l||1)*10)}if(e.beh==="aspect"){let n=Math.atan2(o,s),l=Math.floor((n+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;Math.hypot(s,o)<WR+3.5&&Math.hypot(s,o)>WR-3.5&&this.hitWall(this.world.walls[l],a*2*(this.S.antiRam?.5:1),e)}}hitHuman(e,t,i){if(i&&i.weakT>0&&(t*=.6),e===this.hero&&!e.down&&e.rollT<=0&&e.inv<=0){let a=this.S;if(a.dodge&&Math.random()<a.dodge){this.fx.num(new D(e.x,2.2,e.z),"회피","heal");return}a.thornsBody&&i&&i.hp>0&&this.hurt(i,30*a.dmgMul,{from:"hero",quiet:!0}),a.secondWind&&!e.swUsed&&e.hp-t<e.max*.2&&e.hp-t>0&&(e.swUsed=!0,setTimeout(()=>{e.hp=Math.max(e.hp,e.max*.5),this.ui.toast("기사회생!"),this.fx.ring(e.x,e.z,.3,3,.6,8257456,1)},0))}let r=this.S;if(!(e.down||e.inv>0))if(e===this.hero){if(e.rollT>0)return;if(e.shield>0){e.shield--,e.inv=.4,this.au.play("shield"),this.fx.ring(e.x,e.z,.5,2.5,.35,8442111,1),r.shieldBlast&&this.shock(e.x,e.z,3.5,30);return}let a=1-r.armor;r.auraArmor&&this.allies.some(s=>!s.down&&Math.hypot(s.x-e.x,s.z-e.z)<6)&&(a-=r.auraArmor),e.hp-=t*Math.max(.2,a),e.regenT=r.regenDelay,e.inv=.25,this.humans.hero.hurt(),this.au.play("hurt",{vol:.8}),this.fx.kick(.25),this.ui.hurtFlash(),e.hp<=0&&(r.undying&&!e.undyUsed?(e.undyUsed=!0,e.hp=e.max*.5,e.inv=2,this.shock(e.x,e.z,6,120),this.ui.toast("불사!"),this.fx.explode({x:e.x,y:1,z:e.z},2,[1,.8,.3])):this.defeat("주인공이 쓰러졌습니다"))}else e.hp-=t*(1-r.allyArmor),e.h.hurt(),e.hp<=0&&this.downAlly(e)}downAlly(e){e.down=!0,e.hp=0,e.h.downTgt=1,e.tgt=null,this.au.play("downed",{vol:.8}),this.ui.toast(`${e.d.name}이(가) 쓰러졌습니다 — 약초를 찾아 주세요`),this.S.corpseBlast&&this.blast(e.x,e.z,4,150*this.S.allyDmg,"ally")}hitWall(e,t,i){if(i&&i.weakT>0&&(t*=.6),e.hp<=0)return;let r=this.S;if(e.hp-=t*(1-r.wallArmor),e.shake=1,this.wallLost=this.wallLost||!1,r.thorns&&i&&(this.hurt(i,r.thorns*r.trapDmg,{from:"gear",noNum:!0,quiet:!0}),r.thornBurst&&Math.random()<.3&&this.fx.sparks({x:i.x,y:.8,z:i.z},5,[.8,.8,.8],5)),(this.sndW===void 0||this.timeU.value-this.sndW>.12)&&(this.sndW=this.timeU.value,this.au.play("wall_hit",{vol:.35})),i&&Math.random()<.3&&this.fx.debrisBurst({x:i.x*.95,y:.8,z:i.z*.95},2,r.wallTier?9080984:9069632,.1,3),e.hp<=0){e.hp=0,this.wallLost=!0,e.mesh.visible=!1,e.rubble.visible=!0,e.spikes.visible=!1,this.au.play("wall_break",{vol:1}),this.fx.kick(.5);let a=Math.cos(e.a)*WR,s=Math.sin(e.a)*WR;this.fx.debrisBurst({x:a,y:1,z:s},30,r.wallTier?9080984:9069632,.25,7),this.fx.dust({x:a,z:s},16,2),this.ui.toast("방벽이 뚫렸습니다!",!0),r.rebuild&&(e.rebuild=r.rebuildFast?5:10)}}hitHouse(e){this.S.houseShock&&this.timeU.value-(this.hsT||0)>3&&(this.hsT=this.timeU.value,this.shock(0,0,8,150)),this.houseHp-=e,this.houseShake=1,(!this.sndH||this.timeU.value-this.sndH>.2)&&(this.sndH=this.timeU.value,this.au.play("house_hit",{vol:.6}),this.ui.toast("집이 공격당하고 있습니다!",!0)),this.houseHp<=0&&(this.houseHp=0,this.defeat("집이 무너졌습니다"))}updWalls(e){let t=this.S;for(let i of this.world.walls){i.shake=jt(i.shake,0,10,e);let r=i.hp/i.max;if(i.mesh.position.set(Math.sin(this.timeU.value*60)*.04*i.shake,0,0),i.mesh.visible&&(i.mesh.scale.y=.75+.25*Math.max(.2,r)),this.state==="day"&&t.wallRegen&&i.hp>0&&(i.hp=Math.min(i.max,i.hp+i.max*.002*t.wallRegen*e)),i.hp<=0&&i.rebuild>0&&(i.rebuild-=e,i.rebuild<=0)){i.hp=i.max*.6,i.mesh.visible=!0,i.rubble.visible=!1,i.spikes.visible=t.thorns>0,this.fx.dust({x:Math.cos(i.a)*WR,z:Math.sin(i.a)*WR},12,2),this.au.play("seka_step",{rate:.6});for(let a of this.ens){if(!a.inside&&!a.def.fly)continue;let s=Math.hypot(a.x,a.z);if(s>WR-1&&s<WR+1){let o=(WR+a.r+.2)/s;a.x*=o,a.z*=o,a.inside=!1}}}}this.houseShake=jt(this.houseShake||0,0,10,e),this.world.house.position.x=Math.sin(this.timeU.value*70)*.05*this.houseShake}defeat(e){this.state!=="defeat"&&(this.state="defeat",this.defT=0,this.defDone=!1,this.defReason=e,this.humans.hero.downTgt=this.hero.hp<=0?1:0,this.hero.down=this.hero.hp<=0,this.au.bgm(null,.8),this.au.play("j_defeat",{vary:0}),this.ui.banner("패배",e))}dayClear(){this.state="clear",this.au.bgm(null,2),this.au.play("j_clear",{vary:0}),this.ui.banner("오늘 하루 완료!","집으로 들어가 잠을 자세요");for(let e of this.fx.coins.list)e.pull=!0;this.world.doorRing.material.opacity=.9}updAllies(e){let t=this.hero,i=this.S,r=this.timeU.value,a=this.inp.fire?{x:this.aim.x,z:this.aim.z}:{x:t.x+Math.sin(t.yaw)*6,z:t.z+Math.cos(t.yaw)*6};this.allyAim=a;for(let s of this.allies){let o=s.h,n=s.d;if(s.joining){this.syncHuman(s,e);continue}if(s.inv-=e,s.frenzy-=e,s.down){s.vx=s.vz=0,this.syncHuman(s,e);continue}for(i.allyRegen&&(s.hp=Math.min(s.max,s.hp+s.max*.015*e)),s.hist.push({t:r,x:t.x,z:t.z});s.hist.length>2&&s.hist[1].t<r-s.delay;)s.hist.shift();let l=s.hist[0];if(s.tgtT-=e,!(P=>P&&P.hp>0&&Math.hypot(P.x-a.x,P.z-a.z)<10)(s.tgt)||s.tgtT<=0){let P=null,C=1e9;for(let I of this.near(a.x,a.z,10)){let G=Math.hypot(I.x-a.x,I.z-a.z);if(G>10)continue;let L=G;I.st==="dive"||I.type!=="wild"&&Math.hypot(I.x-t.x,I.z-t.z)<I.r+3?L-=100:Math.hypot(I.x,I.z)<WR+I.r+.6&&(L-=50),L<C&&(C=L,P=I)}P!==s.tgt?(s.tgt=P,s.tgtT=.8):s.tgtT=.3}let u=Math.hypot(s.x-t.x,s.z-t.z),c=Math.PI/2-t.yaw+n.slot+Math.sin(r*.37+s.wob)*.3,h=l.x+Math.cos(c)*5,d=l.z+Math.sin(c)*5,p={robert:16,mandu:1.7,chunja:2.4,taesik:11,alien:12}[s.id]??Hs[s.id].range;if(s.tgt){let P=Math.hypot(s.tgt.x-s.x,s.tgt.z-s.z);P>p?(h=s.tgt.x-(s.tgt.x-s.x)/P*p*.8,d=s.tgt.z-(s.tgt.z-s.z)/P*p*.8):p>5&&(h=s.x,d=s.z)}let m=h-t.x,v=d-t.z,g=Math.hypot(m,v)||1;g>8.5&&(h=t.x+m/g*8.5,d=t.z+v/g*8.5),g<3&&(h=t.x+m/g*3,d=t.z+v/g*3),u>14&&(h=t.x,d=t.z,s.tgt=null);for(let P of this.allies)if(P!==s&&!P.down){let C=s.x-P.x,I=s.z-P.z,G=Math.hypot(C,I);G<2&&G>.01&&(h+=C/G*(2-G)*2,d+=I/G*(2-G)*2)}let f=h-s.x,_=d-s.z,S=Math.hypot(f,_),y=5.2*i.speedMul*1.4,b=u>9?Math.max(8,y*1.5):Math.max(5.6,y*1.08),E=S>.6?Math.min(b,S*3):0;s.vx=jt(s.vx,S>.01?f/S*E:0,10,e),s.vz=jt(s.vz,S>.01?_/S*E:0,10,e),s.x+=s.vx*e,s.z+=s.vz*e,this.collideHuman(s);let x=s.tgt?Math.atan2(s.tgt.x-s.x,s.tgt.z-s.z):Math.hypot(s.vx,s.vz)>.5?Math.atan2(s.vx,s.vz):t.yaw;s.yaw+=Ui(x,s.yaw)*(1-Math.exp(-10*e)),s.cd-=e*(s.frenzy>0||this.allOutT>0?2:1)*i.allyRate,s.tgt&&s.cd<=0&&u<=14&&this.allyAttack(s),s.id==="chunja"&&(s.healT-=e,s.healT<=0&&[t,...this.allies].some(P=>!P.down&&P.hp<P.max*.8)&&(s.healT=12,this.cook(s))),this.allOutT>0&&Math.random()<e*20&&this.fx.add.add(s.x,Dt(.2,1.5),s.z,0,2,0,.4,.3,.7,1,1,.4,.1),this.syncHuman(s,e);let M=Math.hypot(s.x-this.cam.position.x,s.z-this.cam.position.z),A=Math.min(1,Math.max(.25,(M-1.2)/2));s.h.mat.transparent=A<1,s.h.mat.opacity=A,s.h.mat.depthWrite=A>=1}}allyAttack(e){if(Gs2.includes(e.id))return this.allyAttack2(e);let t=this.S,i=e.tgt,r=e.h,a=t.allyDmg*(this.allOutT>0?1.6:1),s=Math.hypot(i.x-e.x,i.z-e.z),o=(i.x-e.x)/(s||1),n=(i.z-e.z)/(s||1);if(e.id==="robert"){if(s>16)return;e.cd=1.3;let l=t.robDouble?2:1;for(let u=0;u<l;u++)setTimeout(()=>{if(e.down)return;let c=new D;this.props.robert.userData.muzzle.getWorldPosition(c);let h=Math.random()<(t.robCrit?.4:.1),d=this.bullet(c.x,c.z,o,n,24*a*(h?2:1),{from:"ally",crit:h,pierce:t.robPierce?3:0,spd:95,life:.3,color:16773296,size:1.3,y:c.y});r.recoil=1,this.fx.muzzle(c,new D(o,0,n),16773296,1.2),this.au.play("shot_robert",{vol:.55})},u*140)}else if(e.id==="mandu"){if(s>2.4)return;e.cd=.85,r.play("chop",.45),setTimeout(()=>{if(e.down)return;this.au.play("cleaver",{vol:.7});let l=e.x+Math.sin(e.yaw)*1.2,u=e.z+Math.cos(e.yaw)*1.2,c=t.manduSpin?2.6:1.4;t.manduSpin&&this.fx.ring(e.x,e.z,.5,2.6,.25,16777215,.6);for(let h of this.near(t.manduSpin?e.x:l,t.manduSpin?e.z:u,c))h.def.fly||this.hurt(h,20*a,{from:"ally",kx:h.x-e.x,kz:h.z-e.z,kb:2});this.fx.sparks({x:l,y:.9,z:u},6,[1,1,1],5)},200)}else if(e.id==="chunja"){if(s>3.2)return;e.cd=2.4,r.play("slam",.75),setTimeout(()=>{if(e.down)return;let l=t.chunjaBig?2:1,u=e.x+Math.sin(e.yaw)*2.2*Math.sqrt(l),c=e.z+Math.cos(e.yaw)*2.2*Math.sqrt(l);this.au.play("swatter",{vol:.9}),this.fx.kick(.15),this.fx.dust({x:u,z:c},10,1.2*l),this.fx.ring(u,c,.4,2.4*l,.3,9437087,.7);for(let h of this.near(u,c,2.4*l))this.hurt(h,45*a,{from:"ally",quiet:!0}),h.squash=.4,h.slow=.3,h.slowT=.6},330),this.props.chunja.userData.head&&this.props.chunja.scale.setScalar(t.chunjaBig?1.6:1)}else if(e.id==="taesik"){if(s>12)return;e.cd=1.2,r.play("throw",.55),setTimeout(()=>{if(e.down)return;this.au.play("throw",{vol:.6});let l=t.taesikBundle?3:1;for(let u=0;u<l;u++){let c=["brick","pipe","cement"][Math.random()*3|0],h=Os[c](),d={x:i.x+(u?Dt(-2,2):0)+i.vx*.5,y:.2,z:i.z+(u?Dt(-2,2):0)+i.vz*.5};this.lob(h,new D(e.x,1.8,e.z),d,.55+s*.02,2.5,p=>{this.au.play("brick",{vol:.6}),this.fx.debrisBurst({x:p.x1,y:.3,z:p.z1},6,c==="cement"?15263968:c==="pipe"?6711920:11817774,.12,4),this.fx.dust({x:p.x1,z:p.z1},5,.8);for(let m of this.near(p.x1,p.z1,1.7))this.hurt(m,40*a,{from:"ally",kx:m.x-p.x1,kz:m.z-p.z1,kb:3,quiet:!0});t.taesikSlow&&this.gear.addGlue(p.x1,p.z1,1.6,4)})}},260),this.props.brick.visible=!0,setTimeout(()=>this.props.brick.visible=!0,900)}else if(e.id==="alien"){if(s>12)return;e.cd=.5,r.recoil=.6;let l=new D;this.props.alien.userData.muzzle.getWorldPosition(l),this.au.play("laser",{vol:.45});let u=l.clone(),c=i,h=[],d=3+t.alienChain,p=22*a;for(let m=0;m<d&&c;m++){let v=new D(c.x,(c.def.fly||0)+c.def.hitY,c.z);this.fx.beam(u,v,.07,[8257434,16740312,6349055][m%3],.18),this.fx.sparks(v,6,[.6,1,.8],4,.18),this.hurt(c,p,{from:"ally",quiet:m>0}),h.push(c),p*=.7,u=v,c=this.nearest(c.x,c.z,6,g=>!h.includes(g)),m>=0&&m<2&&t.alienChain}}}cook(e){let t=this.S;e.h.play("cook",1.6),this.props.cooker.visible=!0,this.props.chunja.visible=!1,this.au.play("ricecooker",{vol:.8}),setTimeout(()=>{if(this.props.cooker.visible=!1,this.props.chunja.visible=!0,!e.down){for(let i of[this.hero,...this.allies])if(!(i.down||Math.hypot(i.x-e.x,i.z-e.z)>9)){i.hp=Math.min(i.max,i.hp+i.max*.3),this.fx.ring(i.x,i.z,.3,1.6,.6,8257456,.9);for(let r=0;r<10;r++)this.fx.add.add(i.x+Dt(-.5,.5),Dt(.2,1.6),i.z+Dt(-.5,.5),0,Dt(1,2.5),0,.8,.5,1,.6,1,.3,.05)}if(this.fx.num(new D(e.x,2.3,e.z),"밥 먹고 힘내!","heal"),t.chunjaBomb)for(let i of this.near(e.x,e.z,4))this.hurt(i,50*t.allyDmg,{from:"ally"});for(let i=0;i<16;i++)this.fx.smoke.add(e.x,1.2,e.z,Dt(-1,1),Dt(1,3),Dt(-1,1),1.2,.95,.95,.95,.5,.4,1.6,-.3,1)}},1100)}spawnHerb(e,t){if(this.herbs.length>0)return;{let s=Math.hypot(e,t)||1,o=WR+15-2.5;s>o&&(e*=o/s,t*=o/s);let n=Math.hypot(e,t);if(n<2.8+2){let l=4.8/(n||1);e=(e||1)*l,t*=l}}let i=new $t,r=new Rt({color:4776048,emissive:1739322,emissiveIntensity:1.2});for(let s=0;s<5;s++){let o=new _t(new _n(.16,8,6),r);o.scale.set(.5,.15,1.2);let n=s/5*Math.PI*2;o.position.set(Math.cos(n)*.15,.25+s*.03,Math.sin(n)*.15),o.rotation.y=-n,o.rotation.z=.5,i.add(o)}let a=new _t(new xe(.3,.45,6,16,1,!0),new Fe({color:7208858,transparent:!0,opacity:.25,blending:un,depthWrite:!1,side:we}));a.position.y=3,i.add(a),i.position.set(e,0,t),this.scene.add(i),this.herbs.push({g:i,x:e,z:t,t:0,beam:a}),this.au.play("herb_drop",{vol:.9}),this.ui.toast("약초가 떨어졌습니다!")}updPickups(e){let t=this.hero;for(let i of this.herbs)i.t+=e,i.g.rotation.y+=e*1.5,i.g.position.y=.1+Math.sin(i.t*3)*.08,i.beam.material.opacity=.18+Math.sin(i.t*4)*.08,t.herb<1&&!t.down&&Math.hypot(i.x-t.x,i.z-t.z)<1.9&&(t.herb=1,i.dead=!0,this.scene.remove(i.g),this.au.play("herb_pick"),this.ui.toast("약초를 주웠습니다. 쓰러진 동료에게 가져가세요"));this.herbs=this.herbs.filter(i=>!i.dead),this.downMarks||(this.downMarks={});for(let i of this.allies){let r=this.downMarks[i.id];if(!r&&i.down){r=new $t;let a=new _t(new xe(.35,.6,14,16,1,!0),new Fe({color:16743004,transparent:!0,opacity:.3,blending:un,depthWrite:!1,side:we}));a.position.y=7;let s=new _t(new ui(.7,.95,32),new Fe({color:16752768,transparent:!0,opacity:.7,blending:un,depthWrite:!1,side:we}));s.rotation.x=-Math.PI/2,s.position.y=.06,r.add(a,s),r.userData={pil:a,ring:s},this.scene.add(r),this.downMarks[i.id]=r}if(r&&(r.visible=i.down,i.down)){let a=this.timeU.value;r.position.set(i.x,0,i.z),r.userData.pil.material.opacity=.22+Math.sin(a*3)*.08;let s=1+a*.8%1*.8;r.userData.ring.scale.setScalar(s),r.userData.ring.material.opacity=.8*(1-a*.8%1)}}for(let i in this.downMarks)this.allies.some(r=>r.id===i&&r.down)||(this.downMarks[i].visible=!1);for(let i of this.pickups)i.t+=e,i.mesh.position.y=Math.max(.3,i.mesh.position.y-e*4),i.mesh.rotation.y+=e,!t.down&&Math.hypot(i.x-t.x,i.z-t.z)<1.4&&(i.dead=!0,this.scene.remove(i.mesh),t.hp=Math.min(t.max,t.hp+i.heal),this.au.play("herb_pick",{rate:.8}),this.fx.ring(t.x,t.z,.3,1.5,.5,8257456),this.fx.num(new D(t.x,2.2,t.z),"+"+Math.round(i.heal),"heal")),i.t>20&&(i.dead=!0,this.scene.remove(i.mesh));this.pickups=this.pickups.filter(i=>!i.dead)}interact(e){let t=this.hero,i=this.S,r=this.inp,a=null,s=null;if(t.herb>0){let o=null,n=i.herbThrow?8:1.9;for(let l of this.allies)if(l.down){let u=Math.hypot(l.x-t.x,l.z-t.z);u<n&&(n=u,o=l)}o&&(a=`${o.d.name}에게 약초 먹이기`,s=()=>this.revive(o))}if(!s&&this.state==="clear"&&Math.hypot(t.x,t.z-(2.8+1.2))<1.8&&(a="집에 들어가 잠자기",s=()=>this.sleep()),this.ui.prompt(a,r.touch),s&&r.use){this.useT=(this.useT||0)+e;let o=a.startsWith("집")?.15:i.fastRevive?.3:1;this.ui.useProg(this.useT/o),this.useT>=o&&(this.useT=0,r.use=!1,s())}else this.useT=0,this.ui.useProg(0)}revive(e){let t=this.S;this.hero.herb=0,e.down=!1,e.hp=e.max*(t.reviveFull?1:.5),e.h.downTgt=0,e.h.play("eat",.8),e.inv=t.reviveInv?3:.5,this.au.play("revive"),this.fx.ring(e.x,e.z,.3,2.5,.8,8257456,1);for(let i=0;i<20;i++)this.fx.add.add(e.x+Dt(-.6,.6),Dt(.2,1.8),e.z+Dt(-.6,.6),0,Dt(1,3),0,1,.5,1,.6,1,.35,.05);this.fx.num(new D(e.x,2.3,e.z),"부활!","heal"),this.save.downed=this.save.downed.filter(i=>i!==e.id),t.reviveBlast&&this.shock(e.x,e.z,4,40)}updCoins(e){let t=this.hero,i=this.S,r=this.fx.coins.list,a=i.magnet?16:5;for(let s=r.length-1;s>=0;s--){let o=r[s];if(o.age+=e,o.ry+=o.spin*e,!o.pull)o.vy-=24*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.y<.1&&(o.y=.1,o.vy*=-.4,o.vx*=.6,o.vz*=.6,o.spin*=.7),o.age>.35&&Math.hypot(o.x-t.x,o.z-t.z)<a&&(o.pull=!0);else{let n=t.x-o.x,l=1.1-o.y,u=t.z-o.z,c=Math.hypot(n,l,u)||1,h=8+Math.min(2.5,o.pt=(o.pt||0)+e)*14,d=Math.min(c,h*e);if(o.x+=n/c*d,o.y+=l/c*d,o.z+=u/c*d,c<.6||d>=c-.001){if(r.splice(s,1),this.dayGold+=o.value,this.coinChain++,this.coinChainT=.6,this.au.play("coin",{vol:.35,rate:1+Math.min(.9,this.coinChain*.025),vary:.02}),this.ui.goldBump(),i.coinBlast&&Math.random()<.15){let p=this.nearest(t.x,t.z,6);p&&this.blast(p.x,p.z,1.6,25,"hero")}continue}}}this.fx.coins.write()}skillList(){let e=this.S,t=[];return e.barrage&&t.push({k:"s1",name:"탄막 폭풍",key:"1",n:this.skillUse.barrage,ready:this.skillUse.barrage>0&&this.barrageT<=0}),e.beam&&t.push({k:"s2",name:"관통 빔",key:"2",cd:this.beamCD/20,ready:this.beamCD<=0}),e.allOut&&this.allies.length&&t.push({k:"s3",name:"총공격",key:"3",n:this.skillUse.allOut,ready:this.skillUse.allOut>0&&this.allOutT<=0}),e.goldRush&&t.push({k:"s4",name:"골드 러시",key:"4",n:this.skillUse.goldRush,ready:this.skillUse.goldRush>0&&this.goldRushT<=0}),t}skillsHud(){this.ui.skills(this.skillList())}useSkill(e){let t=this.S,i=this.hero;if(!(this.state!=="day"&&this.state!=="clear")){if(e==="s1"&&t.barrage&&this.skillUse.barrage>0&&this.barrageT<=0)this.skillUse.barrage--,this.barrageT=10,this.ui.toast("탄막 폭풍!"),this.au.play("combo");else if(e==="s2"&&t.beam&&this.beamCD<=0){this.beamCD=20;let r=this.camYaw,a=Math.sin(r),s=Math.cos(r),o=new D(i.x+a,1.2,i.z+s),n=new D(i.x+a*40,1.2,i.z+s*40);this.fx.beam(o,n,.6,16765056,.5),this.fx.beam(o,n,.25,16777215,.5),this.au.play("rail"),this.fx.kick(.6),this.fx.hitstop(.06);for(let l of[...this.ens]){let u=l.x-i.x,c=l.z-i.z,h=u*a+c*s;h<0||h>40||Math.abs(u*s-c*a)<l.def.hitR+.6&&this.hurt(l,300*t.dmgMul,{from:"hero",crit:!0,kx:a,kz:s,kb:8})}}else if(e==="s3"&&t.allOut&&this.skillUse.allOut>0&&this.allOutT<=0){this.skillUse.allOut--,this.allOutT=10,this.ui.toast("총공격!"),this.au.play("grade_up",{vol:.6});for(let r of this.allies)r.down||r.h.play("cheer",.6)}else if(e==="s4"&&t.goldRush&&this.skillUse.goldRush>0&&this.goldRushT<=0){this.skillUse.goldRush--,this.goldRushT=30;for(let r of this.ens)r.type!=="aspect"&&(r.gold=!0);this.ui.toast("골드 러시! 30초간 금화 3배"),this.au.play("combo",{rate:.8})}this.skillsHud()}}updJoin(e){let t=this.joinA,i=this.hero;this.joinT+=e;let r=i.x+1.6,a=i.z+2.2,s=r-t.x,o=a-t.z,n=Math.hypot(s,o);n>.5?(t.vx=s/n*3.2,t.vz=o/n*3.2,t.yaw=Math.atan2(s,o)):(t.vx=t.vz=0,t.yaw+=Ui(Math.atan2(i.x-t.x,i.z-t.z),t.yaw)*.1),t.x+=t.vx*e,t.z+=t.vz*e,i.yaw+=Ui(Math.atan2(t.x-i.x,t.z-i.z),i.yaw)*.08,i.vx=i.vz=0,this.syncHuman(i,e),n<=.5&&!this.joinTalk&&(this.joinTalk=!0,t.h.play("wave",1.2),this.ui.dialog($c[t.id],t.d.name).then(()=>{t.joining=!1,this.joinTalk=!1,this.au.play("grade_up",{vol:.6}),this.ui.toast(`${t.d.name} 합류!`),this.save.pendingJoin.length?this.startJoin(this.save.pendingJoin.shift()):this.beginFight()}))}sleep(){this.state==="clear"&&(this.state="sleep",this.ui.fade(!0),setTimeout(()=>this.endDay(!1),900))}endDay(e){let t=this.S,i=this.save;this.state="settle",this.inp.unlock();for(let o of this.fx.coins.list)this.dayGold+=o.value;this.fx.coins.list.length=0;let r=[],a=Object.entries(this.kills).map(([o,n])=>({t:o,name:On[o].name,n})),s=Math.round(this.dayGold);if(r.push({label:"처치 금화",v:s}),e)r[0].v=Math.round(s*.5),r[0].label="처치 금화 (패배 50%)",s=r[0].v;else{let o=Math.round(this.maxCombo*.6*Vs(i.grade)*t.settleMul);if(o&&r.push({label:`최고 콤보 ${this.maxCombo}`,v:o}),!this.wallLost){let u=Math.round(s*.15*t.safeMul*t.settleMul);r.push({label:"방벽 무사 보너스",v:u})}let n=Math.round(i.day*5*(CYC()===2?CYC2_GOLD:1)*t.clearMul*t.settleMul);r.push({label:"하루 완주 보너스",v:n});let l=r.reduce((u,c)=>u+c.v,0);t.lottery&&Math.random()<.1&&(r.push({label:"복권 당첨! ×2",v:l}),l*=2),t.interest&&i.gold>0&&r.push({label:"복리 이자 10%",v:Math.round(i.gold*t.interest)}),s=r.reduce((u,c)=>u+c.v,0)}i.gold+=s,i.bestCombo=Math.max(i.bestCombo,this.maxCombo),i.downed=this.allies.filter(o=>o.down).map(o=>o.id),e||i.day++,this.writeSave();for(let o of this.allies)o.h.group.visible=!1;this.ui.hudShow(!1),this.ui.prompt(null),this.au.bgm("sleep",1.5),this.ui.settle({day:e?i.day:i.day-1,defeat:e,reason:this.defReason,kills:a,lines:r,total:s,gold:i.gold}).then(()=>this.openTree())}openTree(){this.au.bgm("tree",1.2),this.ui.fade(!1),this.ui.tree(this).then(()=>{this.writeSave(),this.ui.fade(!0),setTimeout(()=>{this.ui.fade(!1),this.startDay()},600)})}canBuy(e){let t=this.save;return t.bought.includes(e.id)?"owned":t.grade<e.minGrade?"grade":e.req.length===0||(e.anyReq?e.req.some(i=>t.bought.includes(i)):e.req.some(i=>t.bought.includes(i)))?t.gold<this.costOf(e)?"gold":"ok":"locked"}costOf(e){return e.gradeTo?Math.round(e.cost):Zc(e,this.save.bought.filter(t=>!(this.nodes[t]&&this.nodes[t].gradeTo)).length)}buy(e){if(this.canBuy(e)!=="ok")return!1;let t=this.save;if(t.gold-=this.costOf(e),t.bought.push(e.id),e.gradeTo&&t.grade<e.gradeTo){t.grade=e.gradeTo;let i=Gs.find(r=>Hs[r].grade===t.grade);i&&!t.joined.includes(i)&&!t.pendingJoin.includes(i)&&t.pendingJoin.push(i),this.au.play("grade_up")}return this.writeSave(),this.au.play("ui_node"),!0}hudTick(e){if(this.hudT=(this.hudT||0)-e,this.hudT>0)return;this.hudT=.05;let t=this.hero;this.ui.hud({t:this.t,day:this.save.day,gold:this.dayGold,combo:this.combo,comboK:this.comboT/this.S.comboTime,comboMult:this.comboMult(),hp:t.hp/t.max,shield:t.shield,herb:t.herb,ammo:this.wpn.melee?null:this.S.infAmmo?"∞":`${t.ammo}/${this.wpn.mag}`,reload:t.relT>0,weapon:this.wpn.name,roll:t.rollN,rollMax:this.S.rollCharges,allies:this.allies.filter(i=>!i.joining).map(i=>({id:i.id,name:i.d.name,hp:i.hp/i.max,down:i.down})),walls:this.world.walls.map(i=>i.hp/i.max),house:this.houseHp/this.houseMax,state:this.state,yaw:this.camYaw,hx:t.x,hz:t.z,ens:this.ens,view:this.view}),this.skillsHud()}tpsPose(e,t){let i=this.hero,r=this.camYaw,a=this.camPitch,s=4.4;if(this.view==="fps"){let p=new D(Math.sin(r)*Math.cos(a),-Math.sin(a),Math.cos(r)*Math.cos(a)),m=this.humans.hero,v=m.H*.93+(m.b.hips.position.y-m.hipY)-(i.rollT>0?.6:0);e.set(i.x+Math.sin(r)*.12,v,i.z+Math.cos(r)*.12),t.copy(e).addScaledVector(p,10);return}let o=Math.sin(r),n=Math.cos(r),l=-Math.cos(r),u=Math.sin(r),c=new D(i.x+l*.72,1.72,i.z+u*.72),h=new D(o*Math.cos(a),-Math.sin(a),n*Math.cos(a)),d=s;for(let p=1;p<=12;p++){let m=s*p/12,v=c.x-h.x*m,g=c.y-h.y*m,f=c.z-h.z*m;if(Math.abs(v)<2.6&&Math.abs(f)<2.4&&g<4.6||g<.35){d=Math.max(.8,m-.4);break}}e.copy(c).addScaledVector(h,-d),t.copy(c).addScaledVector(h,10)}updAim(){let e=this.cam.position,t=new D;this.cam.getWorldDirection(t);let i=null,r=60;for(let s of this.ens){let o=(s.def.fly?s.y:0)+s.def.hitY,n=s.def.hitR+.25,l=s.x-e.x,u=o-e.y,c=s.z-e.z,h=l*t.x+u*t.y+c*t.z;if(h<2||h>r)continue;let d=l-t.x*h,p=u-t.y*h,m=c-t.z*h;d*d+p*p+m*m<n*n&&(r=h,i=s)}if(this.aimEnemy=i,this.aim3||(this.aim3=new D),i){this.aim.set(i.x,1,i.z),this.aim3.copy(e).addScaledVector(t,r);return}let a=t.y<-.01?-e.y/t.y:60;if((a<0||a>60)&&(a=60),this.aim3.copy(e).addScaledVector(t,a),a<60){let s=t.y<-.01?(.9-e.y)/t.y:40;this.aim.set(e.x+t.x*s,1,e.z+t.z*s)}else this.aim.set(e.x+t.x*40,1,e.z+t.z*40);Math.hypot(this.aim.x-this.hero.x,this.aim.z-this.hero.z)<3&&this.aim.set(this.hero.x+Math.sin(this.camYaw)*8,1,this.hero.z+Math.cos(this.camYaw)*8)}render(e){let t=this.hero||{x:0,z:0},i=this.state==="day"||this.state==="clear"||this.state==="defeat",r=new D,a=new D,s,o,n=6;if(this.hero&&(i||this.state==="intro"))if(this.tpsPose(r,a),this.state==="intro"){let h=Math.min(1,(this.introT||0)/2.6),d=h*h*(3-2*h),p=new D(Math.sin((1-d)*2.2)*26,24,26),m=new D(0,0,0);s=p.lerp(r,d),o=m.lerp(a,d),n=30}else s=r,o=a,n=this.view==="fps"?1e3:30,this.terraCam>0&&(n=this.terraShot(s,o,e));else if(this.state==="join"&&this.joinA)[s,o,n]=this.joinCam();else{let h=this.timeU.value*.05;o=new D(0,1,0),s=new D(Math.sin(h)*30,16,Math.cos(h)*30),n=4}let l=1-Math.exp(-n*e);this.camPos.lerp(s,l),this.camLook.lerp(o,l);let u=this.fx.shake*this.fx.shake*(this.save.settings.shake??1);this.fx.shake=jt(this.fx.shake,0,5,e);let c=this.timeU.value;this.cam.position.set(this.camPos.x+Math.sin(c*47)*u*.6,this.camPos.y+Math.sin(c*39)*u*.4,this.camPos.z+Math.cos(c*43)*u*.6),this.cam.lookAt(this.camLook),this.world.follow(this.hero&&i?new D(t.x,0,t.z):new D(0,0,0)),this.world.sky.position.copy(this.cam.position),this.r.render(this.scene,this.cam)}},WR=12,CUR_CYC=1,CYC=()=>CUR_CYC;(()=>{for(let e of sl){let t=[e.root,...e.A.flat(),...e.Bv.flat(),...e.ends];for(let i of t){let r=i.fx;e.id==="horde"&&(r.horde&&(r.horde=+(r.horde*.5).toFixed(3),i.desc=i.desc.replace(/\d+% 더 많이/,Math.round(r.horde*100)+"% 더 많이")),r.waveMul&&(r.waveMul=+(r.waveMul*.5).toFixed(2),i.desc=i.desc.replace(/\+\d+%/,"+"+Math.round(r.waveMul*100)+"%")),r.capMul&&(r.capMul=+(r.capMul*.5).toFixed(2),i.desc=i.desc.replace(/\+\d+%/,"+"+Math.round(r.capMul*100)+"%")),r.duskMul===1&&(r.duskMul=.5,i.desc="노을 마지막 공세의 적이 1.5배가 됩니다."),r.duskMul===2&&(r.duskMul=1,i.desc="노을 마지막 공세의 적이 2배가 됩니다."),r.goldMul&&r.horde&&(i.desc=`적이 ${Math.round(r.horde*100)}% 더 많이 몰려오고, 모든 금화 +20%.`)),e.id==="base"&&(i.name==="강화 장갑"&&(r.wallHp=.35,i.desc="방벽 체력 +35%."),i.name==="합금 방벽"&&(r.wallHp=.4,i.desc="방벽 체력 +40%, 금빛 장갑으로 바뀝니다."),i.name==="철벽"&&(r.wallArmor=.15,i.desc="방벽이 받는 피해 -15%."))}}})();var _qc1=qc;qc=function(e,t){if(CYC()===2){let a=Math.round(44*Math.pow(1.11,e-1)*(1+t*.035)),s=Math.pow(1.06,e-1)*1.15,o=e<=2?2:e<=4?3:4;return{n:a,scale:s,dirs:o}}let i=Math.round(40*Math.pow(1.12,e-1)*(t>=7?1+(t-6)*.08:1)),r=Math.pow(1.06,e-1);return{n:i,scale:r,dirs:e<=2?1:e<=4?2:e<=6?3:4}},(()=>{let e=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"];for(let t of e)Oi.push(t)})(),Object.assign(On,{budge:{name:"벗지",h:.95,hp:70,spd:7.2,atk:9,rate:.7,gold:6,r:.6,hitY:.5,hitR:.7,herb:.015,grade:5,w:3,cap:110,beh:"budge",cyc:2,ks:.9},megaton:{name:"메간톤",h:3.1,hp:900,spd:2.9,atk:55,rate:2.2,gold:22,r:1.5,hitY:1.6,hitR:1.55,herb:.05,grade:8,w:1.2,cap:36,beh:"wild",cyc:2,ks:2.2,kbr:.2},sapphire:{name:"사파이어",h:1.3,hp:260,spd:5.2,atk:26,rate:3.2,gold:16,r:1.4,hitY:.6,hitR:1.5,herb:.03,grade:10,w:1,cap:22,fly:6,beh:"sapphire",cyc:2,cust:1,ks:1.8},sinep:{name:"시네프",h:2.4,hp:110,spd:4.6,atk:4,rate:1.7,gold:7,r:.6,hitY:1.6,hitR:.75,herb:.02,grade:6,w:3,cap:70,beh:"seka",gun:1,cyc:2,ks:1.1},kemel:{name:"케멜",h:2,hp:380,spd:2.4,atk:30,rate:1.4,gold:12,r:1.25,hitY:1,hitR:1.3,herb:.03,grade:4,w:2,cap:50,beh:"melo",cyc:2,ks:1.6,kbr:.4},fusion:{name:"융합체",h:7,hp:9e3,spd:2.05,atk:190,rate:4.2,gold:260,r:3.2,hitY:3.4,hitR:3.2,herb:.3,grade:12,w:0,cap:4,beh:"aspect",limp:1,cyc:2,ks:3.5,kbr:.05},terra:{name:"테라",h:35.2,hp:2e5,spd:.8,atk:99999,rate:7,gold:8e3,r:5,hitY:16,hitR:5.5,herb:0,grade:99,w:0,cap:1,beh:"terra",cyc:2,cust:1,kbr:0,ks:0}});var Vr2=["melo","seka","wild","luna","jet","aspect","kemel","budge","sinep","megaton","sapphire","fusion"],G2={melo:0,seka:0,wild:1,luna:2,jet:3,kemel:4,budge:5,sinep:6,aspect:7,megaton:8,sapphire:10,fusion:12},W2={melo:10,seka:7,wild:2,luna:3,jet:2.5,kemel:2.2,budge:3,sinep:3,aspect:0,megaton:1.1,sapphire:.9,fusion:0};Object.assign(Cx,{budge:1710618,megaton:9055838,sapphire:2978047,sinep:15132390,kemel:14705688,fusion:5911098,terra:3355443}),Object.assign(Hs,{napoleon:{name:"안드로 존슨 마르크 나폴레옹",short:"나폴레옹",model:"napoleon",h:1.8,hp:140,role:"흑마법사",grade:0,slot:-1.05,range:11},hakchun:{name:"유학춘",model:"hakchun",h:1.72,hp:130,role:"빛 마법 교수",grade:2,slot:1.05,range:9},dojeok:{name:"김도적",model:"dojeok",h:1.76,hp:150,role:"관통 표창",grade:5,slot:-1.75,range:12},gul:{name:"링강굴",model:"gul",h:1.95,hp:360,role:"단검 탱커",grade:8,slot:.45,range:2.2},tiglers:{name:"티글러스",model:"tiglers",h:1.92,hp:220,role:"활공 창술사",grade:15,slot:1.75,range:6}});var Gs1=["robert","mandu","chunja","taesik","alien"],Gs2=["napoleon","hakchun","dojeok","gul","tiglers"];Object.assign(Nd,{napoleon:"마",hakchun:"학",dojeok:"도",gul:"굴",tiglers:"티"}),Xc.push({id:"plasma",snd:"laser",name:"플라즈마 소총",dmg:34,int:.09,spread:.025,mag:60,rel:1.5,pose:"rifle",pierce:2,color:6346751,splash:1.3}),Xc.push({id:"rocket",snd:"shot_lmg",name:"로켓 미니건",dmg:30,int:.075,spread:.07,mag:200,rel:2.6,pose:"heavy",spin:.3,blast:2.2,color:16747586}),Object.assign($c,{napoleon:["실례하오. 안드로 존슨 마르크 나폴레옹이라 하오.","당신 회사가 하룻밤 새 무너졌다는 소문을 듣고 이상하다 싶었지.","조사해 보니 원흉은 이 로봇 놈들의 본진이더군. 영국 런던 근처에 있소.","솔직히 말하겠소. 지금 이 작은 기지만으로는 당신이 당한 적 로봇 전체에 복수할 수 없소.","본진 가까이로 기지를 옮겨 함께 뿌리를 뽑읍시다."],hakchun:["허허, 나폴레옹. 제자가 이런 데서 싸우고 있었구먼.","나는 런던에서 마법학교를 하는 유학춘일세.","...춘자 그 사람이랑은 학교 일 때문에 따로 산 지 오래지. 아들놈 얼굴도 못 본 지 한참이고.","이 안경으로 쏘는 빛 맛 좀 보여 주지. 쇳덩어리들은 빛에 약하거든."],dojeok:["스승님! 유학춘 스승님이 여기 계시다고 해서 왔습니다.","김도적입니다. 예전엔 프랑스 은행 금고를 털려다... 그 자리에서 자수했죠.","새 출발하려고 모은 돈으로 산 집을, 저 로봇들이 눈앞에서 잿더미로 만들었습니다.","스승님 마법 덕분에 정신 차렸습니다. 표창 솜씨는 아직 녹슬지 않았어요."],gul:["도적아! 편지 한 장 남기고 사라지면 어떡해!","링강굴이다. 성이 링강, 이름이 굴. 도적이랑은 군대 짱친이지.","자수할 때 혼자 튀어서 미안했다... 그래서 보석금은 내가 냈잖아.","런던을 다 뒤졌다. 이 단검으로 고철들 다 썰어 주마."],tiglers:["...도와주시오. 나는 티글러스.","사이버 코퍼레이션. 놈들의 공장에서 생체실험을 당해 몸 대부분이 기계가 됐소.","들으시오. 놈들 사이엔 최종병기가 있소. 거대한 개체, '테라'.","연구소에서 연구하던 개체들이 테라 몸속 에너지가 폭주하면서 시설이 무너졌고, 그 틈에 놈들이 탈출한 거요. 그게 모든 일의 전말이오.","곧 대재앙이 올 거요. 끝없는 물량이 밀려오고, 마지막엔 테라가 나타날 거요.","나는 이곳을 지키겠소. 함께 싸웁시다."]});var NAP_ASK="나폴레옹과 함께 런던의 적 본진 근처로 기지를 옮길까요?",PRESTIGE_CONFIRM="정말 프레스티지를 하시겠습니까? 그동안의 모든 것이 초기화되지만 새로운 적과 동료들이 추가로 등장합니다",PRESTIGE_STORY=["이탈리아, 인공 Co. 터의 작은 기지.","로버트박, 김만두, 박춘자, 왕태식, 깔롱쌀롱 2세에게 이탈리아 기지를 맡겼다.","그리고 나폴레옹과 단둘이 영국으로 건너왔다.","런던. 적 로봇 본진이 코앞인 곳에 새 기지를 세운다.","맨주먹부터 다시. 이번엔 뿌리를 뽑는다."],TERRA_DAY_TALK=[["티글러스","오늘이오. 땅이 울리는 게 느껴지오. 놈이 온다."],["나폴레옹","끝없이 몰려올 거요. 그래도 여기서 물러서면 런던 전체가 끝이오."],["유학춘","허허, 늙은이 마지막 수업이라 치지. 다들 내 빛 뒤에 서게."],["김도적","이번엔 도망 안 칩니다. 끝까지 던질 겁니다."],["링강굴","도적이가 안 튄다는데 내가 튀냐. 썰어 버리자고."],["주인공","...좋아. 오늘 전부 끝낸다."]],TERRA_END=["테라가 무너졌다.","놈의 몸속 에너지 폭주가 멎자, 런던 하늘을 덮던 먹구름이 걷히기 시작했다.","적 로봇 본진은 이제 우두머리를 잃었다.","인공 Co.의 복수는, 여기서 끝났다."],sl2=[{id:"shoot2",name:"사격",base:34,color:"#ff8a3d",sub:["총기","탄환"],root:N("권총","맨주먹 대신 권총을 듭니다.",{weapon:1}),A:[[N("기관단총","총이 기관단총으로 바뀝니다.",{weapon:2})],[N("산탄총","총이 산탄총으로 바뀝니다. 한 번에 7발.",{weapon:3}),N("묵직한 탄","총알 피해 +25%, 맞은 적이 크게 밀려납니다.",{dmgMul:.25,knock:.5})],[N("돌격소총","총이 돌격소총으로 바뀝니다.",{weapon:4}),N("속사","연사 속도 +25%.",{rateMul:.25}),N("약점 조준","치명타 확률 +8%.",{crit:.08})],[N("경기관총","총이 경기관총으로 바뀝니다.",{weapon:5}),N("강철 탄두","총알 피해 +30%.",{dmgMul:.3}),N("급소 파괴","치명타 피해 2배 → 3배.",{critMul:1}),N("빠른 장전","재장전 시간 절반.",{relMul:-.5})],[N("미니건","총이 미니건으로 바뀝니다.",{weapon:6}),N("과열 사격","연사 속도 +30%.",{rateMul:.3}),N("철갑탄","총알 피해 +35%.",{dmgMul:.35}),N("사냥꾼의 눈","치명타 확률 +10%.",{crit:.1}),N("무한 탄띠","재장전 없이 계속 쏩니다.",{infAmmo:1})]],Bv:[[N("굵은 총알","총알이 굵고 밝아지며 피해 +20%.",{bulletSize:.5,dmgMul:.2})],[N("유도탄","총알이 가까운 적 쪽으로 휘어 날아갑니다.",{homing:1}),N("관통탄","총알이 적 1마리를 꿰뚫습니다.",{pierce:1})],[N("분열탄","총알이 맞은 자리에서 작은 탄 3개로 쪼개집니다.",{shatter:1}),N("얼음탄","맞은 적이 얼어붙어 40% 느려집니다.",{freeze:1}),N("두 갈래 탄","총알이 2갈래로 갈라집니다.",{split:1})],[N("강한 유도","유도탄이 훨씬 세게 꺾입니다.",{homing:1}),N("세 갈래 탄","총알이 3갈래로 갈라집니다.",{split:1}),N("도탄","총알이 맞은 뒤 다음 적으로 튑니다.",{ricochet:1}),N("전기탄","맞은 적 주변 3마리에게 번개가 튑니다.",{shock:3})],[N("대분열","분열탄이 5개로 쪼개집니다.",{shatter:1}),N("빙결 폭발","얼어붙은 적이 죽으면 얼음 파편이 터집니다.",{freezeBurst:1}),N("네 갈래 탄","총알이 4갈래로 갈라집니다.",{split:1}),N("이중 도탄","도탄 +1.",{ricochet:1}),N("화염탄","맞은 적에 불이 붙습니다.",{fire:10})]],ends:[N("플라즈마 소총","총이 플라즈마 소총으로 바뀝니다. 탄이 2마리를 꿰뚫고 맞은 자리가 터집니다.",{weapon:7}),N("관통 빔","스킬 버튼: 일직선의 모든 적을 꿰뚫는 빔. 20초마다.",{beam:1})]},{id:"boom",name:"폭발",base:38,color:"#ff5a2a",sub:["투척","폭파"],root:N("수류탄","8초마다 적이 가장 몰린 곳에 수류탄을 자동으로 던집니다.",{grenade:1}),A:[[N("빠른 투척","수류탄 간격 8초 → 5초.",{grenadeFast:1})],[N("집속 수류탄","수류탄이 작은 폭탄 4개로 흩어집니다.",{grenadeCluster:1}),N("두 개씩","수류탄을 2개씩 던집니다.",{grenadeN:1})],[N("소이 수류탄","터진 자리에 불바다가 남습니다.",{napalm:1}),N("큰 수류탄","수류탄 폭발 범위 +50%.",{grenadeBig:1}),N("연속 투척","수류탄 간격 -30%.",{grenadeFast:1})],[N("세 개씩","수류탄을 3개씩 던집니다.",{grenadeN:1}),N("충격 수류탄","수류탄이 적을 멀리 날려 버립니다.",{grenadeKb:1}),N("지옥불","불바다 피해 2배.",{napalm:1}),N("고폭약","수류탄 피해 2배.",{grenadeDmg:1})],[N("수류탄 비","수류탄을 5개씩 던집니다.",{grenadeN:2}),N("연쇄 집속","집속탄이 한 번 더 흩어집니다.",{grenadeCluster:1}),N("초고폭약","수류탄 피해 +100%.",{grenadeDmg:1}),N("거대 수류탄","폭발 범위 +50%.",{grenadeBig:1}),N("폭탄광","모든 폭발 피해 +30%.",{boomAll:.3})]],Bv:[[N("연쇄 폭발","처치한 적이 터지며 주변에 피해를 줍니다.",{boom:2.2})],[N("큰 폭발","연쇄 폭발 범위 +50%.",{boom:1.1}),N("폭발 강화","연쇄 폭발 피해 2배.",{boomDmg:1})],[N("화약 냄새","폭발에 맞은 적이 2초간 느려집니다.",{boomSlow:1}),N("초대형 폭발","연쇄 폭발 범위 +60%.",{boom:1.6}),N("폭발 강화 II","연쇄 폭발 피해 +100%.",{boomDmg:1})],[N("C4","방벽 앞에 C4가 깔려 적이 몰리면 터집니다. 하루 6번.",{c4:6}),N("파편","폭발이 파편 8개를 흩뿌립니다.",{shrapnel:1}),N("폭풍","폭발이 적을 크게 밀어냅니다.",{grenadeKb:1}),N("폭발 강화 III","연쇄 폭발 피해 +100%.",{boomDmg:1})],[N("C4 추가","C4 +6번.",{c4:6}),N("집중 포화","큰 적에게 폭발 피해 2배.",{boomBig:1}),N("파편 폭풍","파편 2배.",{shrapnel:1}),N("폭발 반지름","모든 폭발 범위 +25%.",{boom:1}),N("폭발 중독","폭발로 처치하면 금화 +30%.",{boomGold:.3})]],ends:[N("로켓 미니건","총이 로켓 미니건으로 바뀝니다. 모든 탄이 폭발합니다.",{weapon:8}),N("궤도 폭격","하루 세 번, 적이 가장 많은 곳에 하늘에서 거대한 포격이 떨어집니다.",{orbital:1})]},{id:"surv2",name:"생존",base:30,color:"#5ad17a",sub:["기동","버티기"],root:N("강철 체력","주인공 체력 +50%.",{hpMul:.5}),A:[[N("구르기 2연속","구르기를 연속 2번 할 수 있습니다.",{rollCharges:1})],[N("질주","이동 속도 +20%.",{speedMul:.2}),N("돌진 구르기","구르며 지나친 적이 다칩니다.",{dashStrike:1})],[N("구르기 충격파","구르기가 끝날 때 주변 적을 날려 버립니다.",{rollShock:1}),N("가벼운 몸","구르기 대기 시간 -40%.",{rollCD:-.4}),N("불꽃 발자국","달린 자리에 불꽃 길이 남습니다.",{fireTrail:1})],[N("거대 충격파","충격파 범위 2배.",{rollShock:1}),N("칼날 구르기","돌진 구르기 피해 3배.",{dashStrike:2}),N("잔상","구르기 무적 시간 +0.3초.",{rollIframe:.3}),N("구르기 3연속","구르기 +1회.",{rollCharges:1})],[N("번개 걸음","이동 속도 +20%.",{speedMul:.2}),N("충격파 피해","충격파 피해 3배.",{rollShockDmg:2}),N("불의 고리","구르기 끝에 불꽃 고리가 퍼집니다.",{fireRing:1}),N("순간 회피","구르기 대기 시간 -30%.",{rollCD:-.3}),N("질풍","구르기 거리 +50%.",{rollDist:.5})]],Bv:[[N("보호막","20초마다 피해를 1번 막는 보호막.",{shield:1})],[N("빠른 회복","체력 회복 속도 2배.",{regenMul:1}),N("두꺼운 피부","주인공 체력 +40%.",{hpMul:.4})],[N("기사회생","하루 한 번, 체력이 20% 아래로 떨어지면 즉시 50% 회복.",{secondWind:1}),N("이중 보호막","보호막 2겹.",{shield:1}),N("가시 갑옷","주인공을 때린 적이 피해를 돌려받습니다.",{thornsBody:1})],[N("흡혈","적을 처치할 때마다 체력 2 회복.",{leech:2}),N("즉시 회복","피격 후 회복 대기 5초 → 2초.",{regenDelay:-3}),N("반사 보호막","보호막이 깨질 때 주변 적을 날립니다.",{shieldBlast:1}),N("강철 뼈","받는 피해 -20%.",{armor:.2})],[N("삼중 보호막","보호막 3겹.",{shield:1}),N("대흡혈","흡혈 3배.",{leech:4}),N("불굴","받는 피해 -20%.",{armor:.2}),N("거인의 체력","주인공 체력 +60%.",{hpMul:.6}),N("분노","체력이 30% 아래면 붉게 빛나며 공격 속도 2배.",{rage:1})]],ends:[N("불사","하루 한 번, 쓰러지면 폭발과 함께 일어납니다.",{undying:1}),N("폭주","콤보 50부터 몸에 불꽃을 두르고 공격·이동이 폭주합니다.",{frenzy:1})]},{id:"ally2",name:"동료",base:34,color:"#4fb6ff",sub:["협공","지원"],root:N("팀워크","조력자 공격력·체력 +30%.",{allyDmg:.3,allyHp:.3}),A:[[N("나폴레옹: 저주 전염","나폴레옹의 저주가 주변 적에게 옮겨 갑니다.",{napSpread:1})],[N("유학춘: 넓은 빛","유학춘의 빛줄기가 두꺼워져 여러 적을 함께 밀어냅니다.",{hakWide:1}),N("김도적: 표창 3개","김도적이 표창을 3개씩 부채꼴로 던집니다.",{dojeokFan:1})],[N("링강굴: 회오리 베기","링강굴이 단검을 휘둘러 주변 전체를 벱니다.",{gulSpin:1}),N("맹공","조력자 공격력 +40%.",{allyDmg:.4}),N("티글러스: 급강하","티글러스가 하늘에서 내리꽂혀 충격파를 일으킵니다.",{tigDive:1})],[N("나폴레옹: 큰 포션","나폴레옹의 포션 버프가 2배 강해집니다.",{napPotion:1}),N("김도적: 부메랑 표창","표창이 날아갔다가 되돌아오며 한 번 더 벱니다.",{dojeokBack:1}),N("링강굴: 도발","링강굴 근처 적이 링강굴만 노립니다.",{gulTaunt:1}),N("총동원","조력자 공격 속도 +30%.",{allyRate:.3})],[N("유학춘: 눈부신 빛","유학춘의 빛에 오래 닿은 적이 2초간 멈춰 섭니다.",{hakStun:1}),N("티글러스: 창의 파동","티글러스의 창이 휘두를 때마다 파동이 뻗어 나갑니다.",{tigWave:1}),N("나폴레옹: 저주 폭발","저주에 걸린 적이 죽으면 검은 불꽃이 터집니다.",{napBurst:1}),N("김도적: 무한 관통","표창이 끝없이 꿰뚫습니다.",{dojeokPierce:1}),N("전우애","조력자 공격력 +50%.",{allyDmg:.5})]],Bv:[[N("약초 2배","약초가 나올 확률 2배.",{herbMul:1})],[N("약초 던지기","멀리서도 약초를 던져 살릴 수 있습니다.",{herbThrow:1}),N("질긴 동료","조력자 체력 +50%.",{allyHp:.5})],[N("복수의 폭발","조력자가 쓰러진 자리에서 큰 폭발.",{corpseBlast:1}),N("든든한 부활","부활 체력 50% → 100%.",{reviveFull:1}),N("약초 3배","약초 확률 +100%.",{herbMul:1})],[N("응원","조력자가 근처에 있으면 주인공 공격력 +15%.",{cheer:.15}),N("철벽 동료","조력자 받는 피해 -30%.",{allyArmor:.3}),N("빠른 부활","약초 먹이는 시간 1초 → 0.3초.",{fastRevive:1}),N("자가 회복","조력자가 천천히 체력을 회복합니다.",{allyRegen:1})],[N("보호 오라","조력자 근처에서 주인공 받는 피해 -20%.",{auraArmor:.2}),N("강철 동료","조력자 체력 +80%.",{allyHp:.8}),N("약초 4배","약초 확률 +100%.",{herbMul:1}),N("부활 무적","부활 직후 3초 무적.",{reviveInv:1}),N("함성","조력자가 부활할 때 주변 적을 날립니다.",{reviveBlast:1})]],ends:[N("총공격","스킬 버튼: 조력자 전원 10초 폭주. 하루 2번.",{allOut:1}),N("약초 정원","기지에 약초가 자라 매일 아침 1개 수확합니다.",{herbGarden:1})]},{id:"base2",name:"기지",base:30,color:"#c9a36b",sub:["요새","증축"],root:N("철 방벽","방벽이 나무에서 철로 바뀌며 체력 2배.",{wallTier:1}),A:[[N("가시 방벽","방벽에 가시가 돋아 부딪힌 적이 다칩니다.",{thorns:6})],[N("강철 방벽","방벽이 강철 장갑으로 바뀌며 체력 2배.",{wallTier:1}),N("낮 수리","낮 동안 방벽이 조금씩 저절로 수리됩니다.",{wallRegen:1})],[N("재건","부서진 방벽이 10초 뒤 다시 솟습니다.",{rebuild:1}),N("긴 가시","가시 피해 3배.",{thorns:12}),N("튼튼한 집","집 체력 2배.",{houseHp:1})],[N("빠른 수리","방벽 수리 속도 3배.",{wallRegen:2}),N("강화 장갑","방벽 체력 +35%.",{wallHp:.35}),N("빠른 재건","재건 시간 10초 → 5초.",{rebuildFast:1}),N("요새 집","집 체력 2배.",{houseHp:1})],[N("합금 방벽","방벽 체력 +40%, 금빛 장갑으로 바뀝니다.",{wallHp:.4,wallGold:1}),N("가시 폭풍","가시가 찌를 때 파편이 튑니다.",{thornBurst:1}),N("철벽","방벽이 받는 피해 -15%.",{wallArmor:.15}),N("충격 흡수","와일드·메간톤·어스팩트 박치기 피해 절반.",{antiRam:1}),N("요새화","방벽 위에 망루 4개가 서서 적을 쏩니다.",{towers:1})]],Bv:[[N("기지 증축 I","방벽을 2m 바깥으로 넓혀 다시 쌓고, 집에 2층을 올립니다.",{expand:1})],[N("넓은 마당","기지 안 이동 속도 +15%.",{yardSpeed:.15}),N("보급 창고","집 옆 창고에서 30초마다 회복 상자가 나옵니다.",{depot:1})],[N("기지 증축 II","방벽을 2m 더 넓히고, 집 네 모서리에 감시 기둥을 세웁니다.",{expand:1}),N("이중 방벽","방벽 체력 +30%.",{wallHp:.3}),N("큰 창고","회복 상자 회복량 2배.",{depotBig:1})],[N("감시탑","집 지붕에 감시탑이 서서 저격합니다.",{sniperTower:1}),N("집 체력","집 체력 +60%.",{houseHp:.6}),N("기지 증축 III","방벽을 2m 더 넓히고, 집에 3층과 깃발을 올립니다.",{expand:1}),N("방벽 무장","방벽 체력 +30%.",{wallHp:.3})],[N("기지 증축 IV","방벽을 2m 더 넓히고 성벽 탑 8개를 세웁니다.",{expand:1}),N("성벽 탑 포격","성벽 탑이 포탄을 쏩니다.",{wallTowers:1}),N("감시탑 연사","감시탑 연사 2배.",{sniperTower:1}),N("철옹성","방벽이 받는 피해 -20%.",{wallArmor:.2}),N("집 강화","집 체력 2배.",{houseHp:1})]],ends:[N("번개 울타리","방벽에 번개가 흘러 닿는 적이 연쇄 감전됩니다.",{lightning:1}),N("요새 심장","집이 공격받으면 주변에 충격파를 뿜습니다.",{houseShock:1})]},{id:"trap2",name:"함정",base:28,color:"#9fd34a",sub:["지뢰","장치"],root:N("가시 덫","방벽 앞에 가시 덫이 깔립니다.",{spikes:1}),A:[[N("지뢰밭","방벽 앞에 지뢰가 깔립니다. 매일 아침 다시 깔림.",{mines:8})],[N("지뢰 2배","지뢰 +8개.",{mines:8}),N("대형 지뢰","지뢰 폭발 범위 2배.",{mineBig:1})],[N("연쇄 지뢰","지뢰가 터지면 옆 지뢰도 터집니다.",{mineChain:1}),N("지뢰 3배","지뢰 +8개.",{mines:8}),N("낮 보충","한낮에 지뢰가 다시 깔립니다.",{mineRefill:1})],[N("지뢰 4배","지뢰 +8개.",{mines:8}),N("얼음 지뢰","지뢰가 터지면 주변이 얼어붙습니다.",{mineIce:1}),N("독 가시","가시 덫 피해 2배.",{spikes:1}),N("함정 장인","모든 함정 피해 +50%.",{trapDmg:.5})],[N("지뢰 5배","지뢰 +8개.",{mines:8}),N("강철 가시","가시 덫 피해 2배.",{spikes:1}),N("지뢰 대폭발","지뢰 피해 2배.",{mineDmg:1}),N("함정 명인","모든 함정 피해 +50%.",{trapDmg:.5}),N("두 번 보충","지뢰 보충이 하루 두 번.",{mineRefill:1})]],Bv:[[N("끈끈이 웅덩이","방벽 앞 웅덩이에서 적이 느려집니다.",{glue:1})],[N("철조망","방벽 앞 철조망이 적을 붙잡습니다.",{wire:1}),N("넓은 웅덩이","끈끈이 웅덩이 2배.",{glue:1})],[N("회전 톱날","방벽 바깥을 톱날 2개가 돌며 적을 갈아 버립니다.",{saws:2}),N("전기 웅덩이","웅덩이에 전기가 흐릅니다.",{glueShock:1}),N("면도날 철조망","철조망 피해 3배.",{wire:1})],[N("톱날 4개","회전 톱날 +2.",{saws:2}),N("구덩이","방벽 앞에 구덩이 4개가 파여 작은 적이 빠집니다.",{pits:1}),N("빠른 톱날","톱날 속도 2배.",{sawFast:1}),N("톱날 피해","톱날 피해 2배.",{sawDmg:1})],[N("톱날 6개","회전 톱날 +2.",{saws:2}),N("깊은 구덩이","구덩이가 커지고 큰 적도 한동안 빠집니다.",{pits:1}),N("불타는 톱날","톱날에 불이 붙습니다.",{sawFire:1}),N("톱날 폭풍","톱날 피해 +100%.",{sawDmg:1}),N("덫 사냥","함정으로 처치하면 금화 +50%.",{trapGold:.5})]],ends:[N("레이저 울타리","방벽 바깥 둘레에 레이저가 흘러 지나가는 적을 지집니다.",{laserFence:1}),N("지뢰 융단","지뢰가 2배로 깔리고 터질 때 불바다가 남습니다.",{mineCarpet:1})]},{id:"gear2",name:"설비",base:44,color:"#b98cff",sub:["포탑","지원 장비"],root:N("기관총 포탑","집 앞에 기관총 포탑 1대가 섭니다.",{turrets:1}),A:[[N("포탑 2대","기관총 포탑이 2대가 됩니다.",{turrets:1})],[N("박격포 포탑","광역 폭발 박격포 포탑이 섭니다.",{mortar:1}),N("포탑 연사","포탑 연사 +40%.",{turretRate:.4})],[N("레이저 포탑","레이저 포탑이 서서 적을 꿰뚫는 광선을 쏩니다.",{laserT:1}),N("화염 포탑","불을 뿜는 화염 포탑이 섭니다.",{flame:1}),N("포탑 화력","포탑 피해 +50%.",{turretDmg:.5})],[N("테슬라 탑","번개 탑이 서서 여러 적을 한꺼번에 감전시킵니다.",{tesla:1}),N("레이저 포탑 2대","레이저 포탑 +1.",{laserT:1}),N("포탑 4대","기관총 포탑이 4대가 됩니다.",{turrets:2}),N("포탑 사거리","포탑 사거리 +40%.",{turretRange:.4})],[N("테슬라 탑 2개","테슬라 탑 +1.",{tesla:1}),N("집속탄","박격포가 작은 폭탄 5개로 흩어집니다.",{cluster:1}),N("포탑 과부하","포탑 연사 +60%.",{turretRate:.6}),N("포탑 강철탄","포탑 피해 +80%.",{turretDmg:.8}),N("포탑 6대","기관총 포탑 +2.",{turrets:2})]],Bv:[[N("탐조등","탐조등 빛에 닿은 적이 느려집니다.",{searchlight:1})],[N("보급 드론","드론이 회복 상자를 떨어뜨립니다.",{drone:1}),N("강한 빛","탐조등 감속 2배.",{searchlight:1})],[N("전투 드론","드론이 적에게 총을 쏩니다.",{droneGun:1}),N("드론 2대","보급 드론 +1.",{drone:1}),N("탐조등 2개","탐조등 +1.",{searchlight2:1})],[N("미사일 드론","드론이 미사일을 쏩니다.",{droneMissile:1}),N("빠른 보급","보급 간격 절반.",{droneFast:1}),N("레이저 탐조등","탐조등 빛이 적을 태웁니다.",{lightBurn:1}),N("드론 3대","전투 드론 +1.",{droneGun:1})],[N("드론 편대","전투 드론 +2.",{droneGun:2}),N("큰 보급 상자","회복 상자 회복량 2배.",{droneBig:1}),N("태양 탐조등","탐조등 빛 2배 넓게.",{lightWide:1}),N("유도 미사일","미사일 +2발.",{droneMissile:2}),N("정비 드론","드론이 방벽도 고칩니다.",{droneRepair:1})]],ends:[N("거대 포대","집 지붕 위 레일캐논이 일직선을 꿰뚫습니다.",{railcannon:1}),N("폭격 요청","30초마다 하늘에서 미사일 비가 쏟아집니다.",{airstrike:1})]},{id:"econ2",name:"경제",base:28,color:"#ffd23a",sub:["수확","행운"],root:N("금화 자석","금화 흡수 범위가 화면 절반까지 넓어집니다.",{magnet:1}),A:[[N("긴 콤보","콤보 유지 시간 2배.",{comboTime:2})],[N("금화 분수","처치할 때 금화가 분수처럼 터지며 +20%.",{fountain:1,goldMul:.2}),N("콤보 보상","콤보 금화 배율 상한 +40% → +80%.",{comboCap:.4})],[N("두둑한 주머니","모든 금화 +25%.",{goldMul:.25}),N("콤보 장인","콤보 단계마다 금화 배율 +5% 더.",{comboStep:.05}),N("정산 보너스","정산 보너스 2배.",{settleMul:1})],[N("금화 비","50콤보마다 하늘에서 금화가 쏟아집니다.",{goldRain:1}),N("부자","모든 금화 +30%.",{goldMul:.3}),N("끝없는 콤보","콤보 유지 시간 +2초.",{comboTime:2}),N("보너스 사냥","큰 적 금화 2배.",{bigGold:1})],[N("황금 손","모든 금화 +40%.",{goldMul:.4}),N("콤보 왕","콤보 금화 배율 상한 +80%.",{comboCap:.8}),N("금화 폭죽","금화를 먹을 때 주변 적이 터집니다.",{coinBlast:1}),N("무사 보너스","방벽 무사 보너스 2배.",{safeMul:1}),N("대풍년","하루 완주 보너스 3배.",{clearMul:2})]],Bv:[[N("금빛 로봇","가끔 금빛 로봇이 나타납니다. 금화 10배.",{goldBot:.02})],[N("잭팟","처치할 때 1% 확률로 금화 비가 쏟아집니다.",{jackpot:.01}),N("금빛 행렬","금빛 로봇 확률 2배.",{goldBot:.02})],[N("큰 잭팟","잭팟 금화 2배.",{jackpotBig:1}),N("행운","잭팟 확률 2배.",{jackpot:.01}),N("금빛 대장","금빛 로봇 금화 20배.",{goldBotMul:1})],[N("금빛 무리","금빛 로봇 확률 +4%.",{goldBot:.04}),N("대박","잭팟 확률 +2%.",{jackpot:.02}),N("황금 약초","약초가 나올 때 금화도 50개.",{herbGold:1}),N("보물 로봇","금빛 로봇이 약초도 떨어뜨립니다.",{goldHerb:1})],[N("금빛 폭발","금빛 로봇이 터지며 주변도 금빛으로 물듭니다.",{goldSpread:1}),N("초대박","잭팟 금화 3배.",{jackpotBig:1}),N("황금 시대","금빛 로봇 확률 +5%.",{goldBot:.05}),N("행운의 여신","치명타 때 금화 +1.",{critGold:1}),N("복권","정산 때 10% 확률로 그날 금화 2배.",{lottery:1})]],ends:[N("골드 러시","하루 한 번, 30초간 모든 적이 금빛. 스킬 버튼.",{goldRush:1}),N("복리","정산 때 남은 금화에 10% 이자가 붙습니다.",{interest:.1})]},{id:"horde2",name:"물량",base:22,color:"#ff5d73",sub:["방향","무리"],root:N("부르는 소리","적이 10% 더 많이 몰려옵니다.",{horde:.1}),A:[[N("대각선 길","대각선 방향에서도 적이 몰려옵니다(+1방향).",{hordeDir:1})],[N("밀물","적이 10% 더 많이 몰려옵니다.",{horde:.1}),N("또 다른 길","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1})],[N("큰 물결","큰 물결의 적 수 +25%.",{waveMul:.25}),N("떼거리","적이 12% 더 많이 몰려옵니다.",{horde:.12}),N("세 번째 대각선","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1})],[N("해일","큰 물결의 적 수 +30%.",{waveMul:.3}),N("인해전술","적이 12% 더 많이 몰려옵니다.",{horde:.12}),N("팔방","적이 8방향 모두에서 몰려옵니다.",{hordeDir:1}),N("만원","한꺼번에 나와 있을 수 있는 적 수 +20%.",{capMul:.2})],[N("범람","적이 15% 더 많이 몰려옵니다.",{horde:.15}),N("대해일","큰 물결의 적 수 +40%.",{waveMul:.4}),N("쇄도","노을 마지막 공세의 적이 1.5배가 됩니다.",{duskMul:.5}),N("끝없는 행렬","적이 15% 더 많이 몰려옵니다.",{horde:.15}),N("포화","한꺼번에 나와 있을 수 있는 적 수 +20%.",{capMul:.2})]],Bv:[[N("무리 짓기","적이 가끔 3~5마리씩 한 덩어리로 몰려옵니다.",{packs:.04})],[N("큰 무리","무리로 오는 일이 더 잦아집니다.",{packs:.04}),N("떼 사냥","무리로 온 적을 잡으면 금화 +50%.",{packGold:.5})],[N("멜로 떼","하루 세 번, 멜로 30마리가 한꺼번에 뛰어듭니다.",{meloRush:3}),N("벗지 떼","하루 두 번, 벗지 15마리가 기어 옵니다.",{budgeRush:2}),N("떼 보상","무리로 온 적의 금화 +50%.",{packGold:.5})],[N("대무리","무리가 6~10마리로 커집니다.",{packBig:1}),N("케멜 떼","하루 두 번, 케멜 8마리가 쿵쿵 몰려옵니다.",{kemelRush:2}),N("무리의 시대","무리로 오는 일이 더 잦아집니다.",{packs:.05}),N("떼 잔치","무리로 온 적의 금화 +100%.",{packGold:1})],[N("떼부자","무리로 온 적의 금화 +100%.",{packGold:1}),N("온통 무리","무리로 오는 일이 더 잦아집니다.",{packs:.06}),N("세카 떼","하루 두 번, 세카 20마리가 달려옵니다.",{sekaRush:2}),N("멜로 홍수","멜로 떼가 하루 네 번 더 옵니다.",{meloRush:4}),N("거대 무리","무리가 한층 더 커집니다.",{packBig:1})]],ends:[N("대군세","적이 40% 더 많이 몰려오고, 모든 금화 +20%.",{horde:.4,goldMul:.2}),N("노을의 쇄도","노을 마지막 공세의 적이 2배가 됩니다.",{duskMul:1})]},{id:"magic",name:"흑마법",base:40,color:"#9b5cff",sub:["주술","강령"],minGrade:1,root:N("저주 탄환","주인공 총알에 맞은 적이 저주에 걸려 받는 피해 +20%.",{curse:1}),A:[[N("어둠의 구슬","어둠의 구슬 2개가 주인공 주위를 돌며 적을 벱니다.",{orbs:2})],[N("구슬 4개","어둠의 구슬 +2.",{orbs:2}),N("생명 흡수","저주 걸린 적을 잡으면 체력 3 회복.",{lifeDrain:3})],[N("운석","15초마다 적이 몰린 곳에 운석이 떨어집니다.",{meteor:1}),N("깊은 저주","저주 피해 증가 +20% → +40%.",{curse:1}),N("구슬 가속","구슬이 2배 빨리 돕니다.",{orbFast:1})],[N("운석 비","운석이 3개씩 떨어집니다.",{meteor:1}),N("구슬 6개","어둠의 구슬 +2.",{orbs:2}),N("저주 전염","저주 걸린 적이 죽으면 주변에 저주가 옮습니다.",{curseSpread:1}),N("큰 구슬","구슬 피해 2배.",{orbDmg:1})],[N("거대 운석","운석 범위·피해 2배.",{meteorBig:1}),N("영혼 폭풍","처치한 적의 영혼이 다른 적에게 날아가 꽂힙니다.",{soulStorm:1}),N("구슬 8개","어둠의 구슬 +2.",{orbs:2}),N("저주 강화","저주 피해 증가 +20% 더.",{curse:1}),N("흡수 강화","생명 흡수 2배.",{lifeDrain:3})]],Bv:[[N("느려지는 주문","주인공 주변 6m 안의 적이 20% 느려집니다.",{slowAura:.2})],[N("검은 번개","10초마다 가장 강한 적에게 검은 번개가 떨어집니다.",{darkBolt:1}),N("짙은 주문","느려지는 주문 +15%.",{slowAura:.15})],[N("번개 연쇄","검은 번개가 5마리에게 튑니다.",{darkBolt:1}),N("공포","콤보 25마다 주변 적이 3초간 겁먹고 도망칩니다.",{fear:1}),N("마나 장전","재장전 시간 -30%.",{relMul:-.3})],[N("빠른 번개","검은 번개 간격 절반.",{darkBoltFast:1}),N("영혼 수확","처치할 때 금화 +10%.",{goldMul:.1}),N("깊은 공포","공포 범위 2배.",{fear:1}),N("시간 늦추기","느려지는 주문 +15%.",{slowAura:.15})],[N("천둥 마법","검은 번개 피해 3배.",{darkBoltDmg:2}),N("저주 영역","느려지는 주문 범위 2배.",{slowWide:1}),N("영혼 수확 II","처치할 때 금화 +15%.",{goldMul:.15}),N("마력 폭주","연사 속도 +25%.",{rateMul:.25}),N("공포 군단","공포 때 적끼리 부딪혀 다칩니다.",{fearDmg:1})]],ends:[N("블랙홀","30초마다 적이 몰린 곳에 블랙홀이 열려 적을 빨아들입니다.",{blackHole:1}),N("영혼 군단","처치한 적 10마리마다 유령 병사가 일어나 함께 싸웁니다.",{ghosts:1})]},{id:"london",name:"런던",base:42,color:"#e84a5f",sub:["거리","명소"],minGrade:3,root:N("이층 버스","25초마다 빨간 이층 버스가 한 길을 따라 돌진해 적을 들이받습니다.",{bus:1}),A:[[N("버스 증편","버스 간격 25초 → 18초.",{busFast:1})],[N("블랙캡 택시","택시가 15초마다 방벽 바깥을 한 바퀴 돌며 적을 칩니다.",{taxi:1}),N("단단한 버스","버스 피해 2배.",{busDmg:1})],[N("두 대씩","버스가 두 길로 동시에 달립니다.",{busN:1}),N("택시 2대","택시 +1.",{taxi:1}),N("경적","버스·택시에 맞은 적이 멀리 날아갑니다.",{busKb:1})],[N("2층 사격","버스 2층에서 승객들이 총을 쏩니다.",{busGun:1}),N("빠른 택시","택시 간격 절반.",{taxiFast:1}),N("버스 폭발","버스가 달린 끝에서 터집니다.",{busBoom:1}),N("만원 버스","버스 피해 +100%.",{busDmg:1})],[N("세 대씩","버스가 세 길로 달립니다.",{busN:1}),N("택시 3대","택시 +1.",{taxi:1}),N("철갑 버스","버스 피해 +100%.",{busDmg:1}),N("심야 버스","노을 이후 버스 간격 절반.",{busNight:1}),N("요금 징수","버스로 처치하면 금화 +50%.",{busGold:.5})]],Bv:[[N("근위병 포탑","집 앞에 근위병 포탑 2대가 섭니다.",{guards:2})],[N("빅벤 종","60초마다 빅벤 종이 울려 모든 적이 2초간 멈춥니다.",{bigBen:1}),N("근위병 정렬","근위병 포탑 +2.",{guards:2})],[N("티타임","100콤보마다 주인공과 조력자 체력 30% 회복.",{teaTime:1}),N("우중 전투","비 때문에 적이 10% 느려집니다.",{rainSlow:.1}),N("근위병 정예","근위병 포탑 피해 2배.",{guardDmg:1})],[N("빅벤 진동","종이 울릴 때 적이 피해도 받습니다.",{bigBenDmg:1}),N("빠른 종","종 간격 60초 → 40초.",{bigBenFast:1}),N("근위병 연사","근위병 연사 2배.",{guardRate:1}),N("짙은 안개","적이 주인공을 늦게 알아챕니다(적 공격 속도 -15%).",{fog:.15})],[N("대영제국","모든 공격 피해 +20%.",{dmgMul:.2,allyDmg:.2}),N("긴 종소리","종에 멈추는 시간 2초 → 4초.",{bigBenLong:1}),N("근위대","근위병 포탑 +2.",{guards:2}),N("폭우","적이 10% 더 느려집니다.",{rainSlow:.1}),N("홍차의 힘","티타임 회복이 50%로 늘어납니다.",{teaTime:1})]],ends:[N("버스 대행진","버스가 12초마다 모든 길로 달립니다.",{busParade:1}),N("타워 브리지","60초마다 하늘에서 거대한 다리 상판이 떨어져 한 줄을 쓸어버립니다.",{bridge:1})]},{id:"mech",name:"강화복",base:48,color:"#7fd8d0",sub:["무장","장갑"],minGrade:6,root:N("어깨 미사일","4초마다 어깨에서 미사일 2발이 가까운 적에게 날아갑니다.",{shoulder:1}),A:[[N("미사일 4발","어깨 미사일 +2발.",{shoulder:1})],[N("빠른 장전 미사일","미사일 간격 4초 → 2.5초.",{shoulderFast:1}),N("과부하","연사 속도 +25%.",{rateMul:.25})],[N("미사일 6발","어깨 미사일 +2발.",{shoulder:1}),N("소이 미사일","미사일 자리에 불이 붙습니다.",{shoulderFire:1}),N("조준 보정","치명타 확률 +10%.",{crit:.1})],[N("미사일 8발","어깨 미사일 +2발.",{shoulder:1}),N("고폭 미사일","미사일 피해 2배.",{shoulderDmg:1}),N("초과부하","연사 속도 +30%.",{rateMul:.3}),N("급소 계산","치명타 피해 +100%.",{critMul:1})],[N("미사일 폭풍","어깨 미사일 +4발.",{shoulder:2}),N("클러스터 미사일","미사일이 작은 탄으로 흩어집니다.",{shoulderCluster:1}),N("고폭 미사일 II","미사일 피해 +100%.",{shoulderDmg:1}),N("화력 집중","총알 피해 +40%.",{dmgMul:.4}),N("자동 조준","치명타 확률 +10%.",{crit:.1})]],Bv:[[N("제트 구르기","구르기가 제트 분사로 바뀌어 더 멀리 날아가며 불꽃을 남깁니다.",{jetRoll:1})],[N("외골격","받는 피해 -15%.",{armor:.15}),N("착지 충격","제트 구르기 끝에 충격파가 터집니다.",{rollShock:1})],[N("장갑판","주인공 체력 +60%.",{hpMul:.6}),N("반응 장갑","피격 때 20% 확률로 피해를 무시합니다.",{dodge:.2}),N("강화 다리","이동 속도 +20%.",{speedMul:.2})],[N("자가 수리","체력 회복 속도 2배.",{regenMul:1}),N("두꺼운 장갑","받는 피해 -15%.",{armor:.15}),N("부스터","구르기 +1회.",{rollCharges:1}),N("충격 흡수 장갑","보호막 +1.",{shield:1})],[N("티타늄 몸","주인공 체력 +80%.",{hpMul:.8}),N("완벽 회피","반응 장갑 확률 +15%.",{dodge:.15}),N("초부스터","구르기 대기 시간 -40%.",{rollCD:-.4}),N("강철 의지","받는 피해 -15%.",{armor:.15}),N("에너지 방패","보호막 +1.",{shield:1})]],ends:[N("어깨 포","3초마다 어깨 포가 일직선으로 꿰뚫는 포탄을 쏩니다.",{shoulderCannon:1}),N("강화복 완성","체력 2배, 총알 피해 +50%, 몸이 금속 장갑으로 빛납니다.",{exo:1,hpMul:1,dmgMul:.5})]}],Dd2=[[0,1,0,0],[3,1,1,0],[1,2,0,1],[4,2,1,0],[6,2,0,1],[2,3,1,2],[5,3,0,0],[8,3,1,1],[9,3,0,2],[10,4,1,3],[11,4,0,1],[7,4,1,2],[0,4,0,0],[3,5,1,4],[4,5,0,2],[1,5,1,1],[6,5,0,3],[2,5,0,0],[8,5,1,2],[9,5,0,4]],Ld2=e=>Math.round([70,200,450,850,1400,2200,3200,4500,6200,8300,11e3,14200,18e3,22500,28e3,34500,42e3,51e3,61e3,73e3][e]??73e3*Math.pow(1.2,e-19)),rl2=e=>({1:"와일드 등장",2:"유학춘 합류 · 루나 등장",3:"제트 등장",4:"케멜 등장",5:"김도적 합류 · 벗지 등장",6:"시네프 등장",7:"어스팩트가 주기적으로 나타남",8:"링강굴 합류 · 메간톤 등장",10:"사파이어 등장",12:"융합체 등장",15:"티글러스 합류"})[e]||(e===0?"시작":"적이 더 많고 단단해짐"),MINLV2=[0,0,2,5,9,13,17];function buildTree(e,t,i,r,a){let s=[],o=l=>(l.id=s.length,s.push(l),l);e.forEach((l,u)=>{let c=o({...l.root,br:u,lv:0,sub:-1,idx:0,req:[]}),h=[],d=l.A.length;[l.A,l.Bv].forEach((p,m)=>{let v=[c];p.forEach((g,f)=>{v=g.map((_,S)=>{let y=f===0?[c.id]:[v[Math.min(S,v.length-1)].id,v[Math.max(0,S-1)].id].filter((b,E,x)=>x.indexOf(b)===E);return o({..._,br:u,lv:f+1,sub:m,idx:S,req:y})})}),h.push(v)}),l.ends.forEach((p,m)=>o({...p,br:u,lv:d+1,sub:m,idx:0,req:h[m].map(v=>v.id),anyReq:!0,end:!0}))});for(let l of s){let u=e[l.br];l.cost=u.base*Math.pow(1.7,l.lv)*(1+.3*l.idx)*(l.end?2.5:1),l.minGrade=Math.max(u.minGrade||0,a[l.lv])}let n=(l,u,c,h)=>s.find(d=>d.br===l&&d.lv===u&&d.sub===c&&d.idx===h&&!d.end);return t.forEach(([l,u,c,h],d)=>{let p=d+1,m=n(l,u,c,h);o({name:`등급 ${Oi[p]}`,desc:`등급이 ${Oi[p]}로 오릅니다. ${r(p)}. 금화 배율도 오릅니다.`,fx:{gradeTo:p},br:l,lv:u+.5,sub:c,idx:h,req:[m.id],gradeTo:p,cost:i(p-1),minGrade:p-1,gparent:m.id})}),s}var TREE1=null,TREE2=null,CYC2_SCALE=30,CYC2_GOLD=60;function treeFor(e){return e===2?TREE2||(TREE2=buildTree(sl2,Dd2,Ld2,rl2,MINLV2).map(t=>(t.cost=t.gradeTo?t.cost*CYC2_SCALE:sl2[t.br].base*Math.pow(2.5,t.lv)*(1+.3*t.idx)*(t.end?2.5:1)*CYC2_SCALE,t))):TREE1||(TREE1=Yc())}function setCycleGlobals(e,t){CUR_CYC=e,Qn=e===2?sl2:sl,Gs=e===2?Gs2.slice():Gs1.slice(),e===1&&t&&t.joined.includes("napoleon")&&Gs.push("napoleon"),Hs.napoleon.slot=e===1?2.45:-1.05}Vc.push("terra_roar","terra_step","terra_swing","terra_slam","terra_rise","terra_death","thunder","rain","magic","potion","glasses","shuriken","dagger","spear","missile","gatling","skitter"),Object.assign(Id,{gatling:5,skitter:3,shuriken:4,terra_step:2});function imgCanvas(e,t,i){let r=document.createElement("canvas"),a=e.image;return r.width=t||a.width,r.height=i||a.height,r.getContext("2d").drawImage(a,0,0,r.width,r.height),r}function recolor(e,t){let i=e.getContext("2d"),r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s+=4){let o=t(a[s],a[s+1],a[s+2]);a[s]=o[0],a[s+1]=o[1],a[s+2]=o[2]}return i.putImageData(r,0,0),e}function canvTex(e){let t=new As(e);return t.colorSpace=Pe,t.anisotropy=4,t}var lum=(e,t,i)=>.3*e+.59*t+.11*i,cl8=e=>Math.max(0,Math.min(255,e));function withStrip(e,t,i,r){let a=e.width,s=e.height,o=document.createElement("canvas");o.width=a,o.height=s+i;let n=o.getContext("2d");n.drawImage(e,0,0),r(n,0,s,a,i);let l=null;if(t){l=document.createElement("canvas"),l.width=a,l.height=s+i;let c=l.getContext("2d");c.drawImage(t,0,0),c.fillStyle="rgb(128,128,255)",c.fillRect(0,s,a,i)}let u=s/(s+i);return{c:o,n:l,k:u,rect:(c,h)=>[c,.02*(1-u),h,(1-u)*.98]}}function remapUV(e,t,i,r,a){let s=e.attributes.uv;for(let o=0;o<s.count;o++)s.setXY(o,s.getX(o)*t+r,s.getY(o)*i+a);return s.needsUpdate=!0,e}function squeezeUV(e,t){return remapUV(e,1,t,0,1-t)}function primUV(e,t){let i=e.attributes.uv;for(let r=0;r<i.count;r++)i.setXY(r,t[0]+(t[2]-t[0])*i.getX(r),t[1]+(t[3]-t[1])*i.getY(r));return e}function addPartAttrs(e,t=0,i=0){let r=e.attributes.position.count;return e.setAttribute("aPart",new he(new Float32Array(r).fill(t),1)),e.setAttribute("aW",new he(new Float32Array(r).fill(i),1)),e}function onlyStd(e){for(let t of Object.keys(e.attributes))["position","normal","uv","aPart","aW"].includes(t)||e.deleteAttribute(t);if(e.morphAttributes={},!e.index){let t=e.attributes.position.count,i=new Uint32Array(t);for(let r=0;r<t;r++)i[r]=r;e.setIndex(new he(i,1))}return e}function dropTris(e,t){let i=e.index.array,r=[],a=e.attributes.aPart.array;for(let s=0;s<i.length;s+=3){let o=a[i[s]],n=a[i[s+1]],l=a[i[s+2]];t(o)&&t(n)&&t(l)&&r.push(i[s],i[s+1],i[s+2])}return e.setIndex(new he(new Uint32Array(r),1)),e}function mkKind(e,t,i,r,a,s,o,n){let l=Object.create(Xo.prototype);t.computeBoundingBox(),t.computeBoundingSphere(),l.type=e,l.def=s,l.cap=o,l.J=i;let u=new li(new Float32Array(o*4),4),c=new li(new Float32Array(o*4),4);u.setUsage(Ni),c.setUsage(Ni),t.setAttribute("iA",u),t.setAttribute("iB",c),l.iA=u,l.iB=c;let h=new Rt({map:r,normalMap:a||null,roughness:s.rough??.45,metalness:s.metal??.35});h.userData.time=n,h.userData.key=e,od(h,i,!1);let d=new Cs({depthPacking:sc});d.userData.time=n,d.userData.key=e,od(d,i,!0);let p=new an(t,h,o);return p.instanceMatrix.setUsage(Ni),p.customDepthMaterial=d,p.castShadow=!0,p.receiveShadow=!1,p.frustumCulled=!1,p.count=0,l.mesh=p,l.list=[],l.geoH=t.boundingBox.max.y,l}function baseGeo(e,t,i,r=0){let a=e[t].geo.clone();return Go(a,i,r),a}function boxAt(e,t,i,r,a,s,o,n=0,l=0,u=0){let c=new ae(e,t,i);return primUV(c,o),c.rotateX(n),c.rotateY(l),c.rotateZ(u),c.translate(r,a,s),c}function mergeAll(e){let t=e.map(r=>onlyStd((r.index,r))),i=qo(t);return i.computeBoundingBox(),i.computeBoundingSphere(),i}function buildNewKinds(e,t){let i={},r=a=>Math.ceil(On[a].cap*2.4);{let a=On.budge.h,s=baseGeo(e,"aspect",a),o=Ax("aspect",s);dropTris(s,d=>d<.5||Math.round(d)%2===1);let n=recolor(imgCanvas(e.aspect.map,512,512),(d,p,m)=>{let v=lum(d,p,m)*.55;return[v,v,v*1.05]}),l=withStrip(n,imgCanvas(e.aspect.nmap||e.aspect.map,512,512),64,(d,p,m,v,g)=>{d.fillStyle="#141416",d.fillRect(0,m,v,g);for(let f=0;f<12;f++)d.fillStyle=`rgba(80,80,90,${.2+Math.random()*.3})`,d.fillRect(Math.random()*v,m+Math.random()*g,30,3);d.fillStyle="#ff3030",d.fillRect(v*.55,m+g*.35,v*.08,g*.25),d.fillRect(v*.72,m+g*.35,v*.08,g*.25)});squeezeUV(s,l.k);let u=l.rect(.5,.85),c=boxAt(.4*a,.34*a,.4*a,0,.72*a,.4*a,u);addPartAttrs(c);let h=mergeAll([s,c]);i.budge=mkKind("budge",h,o,canvTex(l.c),canvTex(l.n),On.budge,r("budge"),t)}{let a=On.megaton.h,s=baseGeo(e,"wild",a),o=Ax("wild",s),n=s.attributes.position;for(let m=0;m<n.count;m++){let v=n.getY(m)/a,g=1+.18*Math.max(0,Math.min(1,(v-.45)/.4));n.setX(m,n.getX(m)*g),n.setZ(m,n.getZ(m)*(1+.08*g-.08))}s.computeVertexNormals();let l=recolor(imgCanvas(e.wild.map,512,512),(m,v,g)=>m>v*1.6&&m>90?[cl8(m*.62+20),cl8(v*.4+8),cl8(g*.4+10)]:[cl8(m*.8+25),cl8(v*.85+28),cl8(g*.9+34)]),u=withStrip(l,imgCanvas(e.wild.nmap||e.wild.map,512,512),96,(m,v,g,f,_)=>{let S=m.createLinearGradient(0,g,0,g+_);S.addColorStop(0,"#9aa3ad"),S.addColorStop(1,"#5c636b"),m.fillStyle=S,m.fillRect(0,g,f*.5,_),m.fillStyle="#6f777f",m.fillRect(f*.5,g,f*.5,_);for(let y=0;y<10;y++)m.fillStyle="#3a3f45",m.beginPath(),m.arc(f*.03+y*f*.05,g+_*.12,3,0,7),m.fill();m.strokeStyle="#151515",m.lineWidth=3;for(let y=0;y<3;y++){m.beginPath();let b=f*(.6+y*.12),E=g+4;m.moveTo(b,E);for(let x=0;x<6;x++)b+=(Math.random()-.5)*18,E+=_/6,m.lineTo(b,E);m.stroke()}});squeezeUV(s,u.k);let c=u.rect(.02,.48),h=u.rect(.52,.98),d=[s];for(let m of[-1,1])d.push(addPartAttrs(boxAt(.32*a,.12*a,.36*a,m*.38*a,.8*a,0,c,0,0,m*-.35)));d.push(addPartAttrs(boxAt(.46*a,.26*a,.08*a,0,.6*a,.27*a,c,-.15))),d.push(addPartAttrs(boxAt(.28*a,.1*a,.3*a,0,.93*a,.04*a,h,.1)));for(let m of[-1,1])d.push(addPartAttrs(boxAt(.06*a,.16*a,.06*a,m*.14*a,.98*a,.12*a,h,.4,0,m*.5)));let p=mergeAll(d);i.megaton=mkKind("megaton",p,o,canvTex(u.c),canvTex(u.n),Object.assign({metal:.6,rough:.35},On.megaton),r("megaton"),t)}{let a=On.sinep.h,s=baseGeo(e,"seka",a),o=Ax("seka",s),n=recolor(imgCanvas(e.seka.map,512,512),(p,m,v)=>{let g=lum(p,m,v);return v>p*1.3?[cl8(g*1.9+70),cl8(g*1.9+72),cl8(g*1.9+78)]:[g*.7,g*.72,g*.78]}),l=withStrip(n,imgCanvas(e.seka.nmap||e.seka.map,512,512),64,(p,m,v,g,f)=>{p.fillStyle="#2c2f35",p.fillRect(0,v,g*.5,f),p.fillStyle="#e8eaee",p.fillRect(g*.5,v,g*.5,f),p.fillStyle="#ff8a2a",p.fillRect(g*.5,v+f*.4,g*.5,f*.15)});squeezeUV(s,l.k);let u=l.rect(.02,.48),c=l.rect(.52,.98),h=[s];o[3]=[[.2*a,.66*a,0],[1,0,0],0,0,0,1,.06,.02],o[4]=[[-.2*a,.66*a,0],[1,0,0],0,0,0,1,.06,.02];for(let p of[-1,1]){let m=p>0?3:4;h.push(addPartAttrs(boxAt(.07*a,.07*a,.07*a,p*.19*a,.66*a,0,c),m,1)),h.push(addPartAttrs(boxAt(.05*a,.05*a,.22*a,p*.26*a,.62*a,.05*a,c,0,0,0),m,1)),h.push(addPartAttrs(boxAt(.09*a,.09*a,.12*a,p*.26*a,.6*a,.17*a,c),m,1));for(let v=0;v<4;v++){let g=v/4*Math.PI*2,f=new xe(.012*a,.012*a,.2*a,6);primUV(f,u),f.rotateX(Math.PI/2),f.translate(p*.26*a+Math.cos(g)*.025*a,.6*a+Math.sin(g)*.025*a,.32*a),h.push(addPartAttrs(f,m,1))}}let d=mergeAll(h);i.sinep=mkKind("sinep",d,o,canvTex(l.c),canvTex(l.n),On.sinep,r("sinep"),t)}{let a=On.kemel.h,s=a/1.28,o=e.melo.geo.clone();Go(o,s,0);let n=Ax("melo",o),l=o.attributes.position,u=.44*s;for(let h=0;h<l.count;h++){let d=l.getY(h);d>u&&(l.setY(h,u+(d-u)*1.5),l.setX(h,l.getX(h)*.88))}o.computeVertexNormals(),o.computeBoundingBox();let c=recolor(imgCanvas(e.melo.map,512,512),(h,d,p)=>h>150&&d>120&&p<120?[cl8(h*.95),cl8(d*.62),cl8(p*.25+10)]:[h*.8,d*.75,p*.7]);i.kemel=mkKind("kemel",onlyStd(o),n,canvTex(c),e.melo.nmap,On.kemel,r("kemel"),t)}{let a=On.sapphire.h,s=baseGeo(e,"luna",a*.9),o=Ax("luna",s),n=recolor(imgCanvas(e.luna.map,512,512),(v,g,f)=>{let _=lum(v,g,f);return v>g*1.15&&f>g*1.2?[cl8(_*.25+10),cl8(_*.75+40),cl8(_*1.5+90)]:[_*.85,_*.9,_*1.05]}),l=withStrip(n,imgCanvas(e.luna.nmap||e.luna.map,512,512),64,(v,g,f,_,S)=>{let y=v.createLinearGradient(0,f,_*.5,f+S);y.addColorStop(0,"#7fd9ff"),y.addColorStop(.5,"#2f7dff"),y.addColorStop(1,"#103a9a"),v.fillStyle=y,v.fillRect(0,f,_*.5,S),v.fillStyle="#1b2a44",v.fillRect(_*.5,f,_*.5,S),v.fillStyle="#58c8ff";for(let b=0;b<6;b++)v.fillRect(_*.52+b*_*.08,f+S*.45,_*.05,S*.1)});squeezeUV(s,l.k);let u=l.rect(.02,.48),c=l.rect(.52,.98),h=[s],d=new _n(.5*a,4,2);primUV(d,u),d.scale(1,.8,1.5),d.translate(0,.6*a,.05*a),h.push(addPartAttrs(d));let p=3/2;for(let v of[-1,1]){let g=new ae(p,.05*a,.55*a);primUV(g,c),g.translate(v*p/2,0,0),g.rotateY(v*-.28),g.translate(v*.1,.58*a,-.08*a),h.push(addPartAttrs(g));let f=new ae(.04*a,.35*a,.3*a);primUV(f,c),f.translate(v*(p-.05),.68*a,-.3*a),h.push(addPartAttrs(f));let _=new xe(.06*a,.06*a,.5*a,8);primUV(_,c),_.rotateX(Math.PI/2),_.translate(v*.55,.5*a,.2*a),h.push(addPartAttrs(_))}let m=mergeAll(h);i.sapphire=mkKind("sapphire",m,o,canvTex(l.c),canvTex(l.n),Object.assign({metal:.7,rough:.25},On.sapphire),r("sapphire"),t)}{let a=On.fusion.h,s=512,o=document.createElement("canvas"),n=document.createElement("canvas");o.width=n.width=s*3,o.height=n.height=s*2;let l=o.getContext("2d"),u=n.getContext("2d"),c={wild:[0,0],aspect:[1,0],jet:[2,0],luna:[0,1],seka:[1,1],melo:[2,1]};for(let[f,[_,S]]of Object.entries(c)){let y=recolor(imgCanvas(e[f].map,s,s),(b,E,x)=>{let M=lum(b,E,x);return[cl8(b*.6+M*.25),cl8(E*.55+M*.2),cl8(x*.55+M*.2)]});l.drawImage(y,_*s,S*s),e[f].nmap?u.drawImage(e[f].nmap.image,_*s,S*s,s,s):(u.fillStyle="rgb(128,128,255)",u.fillRect(_*s,S*s,s,s))}l.strokeStyle="rgba(255,60,30,0.5)",l.lineWidth=4;for(let f=0;f<40;f++)l.beginPath(),l.moveTo(Math.random()*s*3,Math.random()*s*2),l.lineTo(Math.random()*s*3,Math.random()*s*2),l.stroke();let h=(f,_)=>{let[S,y]=c[_];return remapUV(f,1/3,1/2,S/3,(1-y)/2)},d=baseGeo(e,"wild",a*.78),p=Ax("wild",d);h(d,"wild");let m=(f,_,S)=>{let y=e[f].geo.clone();return Go(y,_,0),h(y,f),S(y),addPartAttrs(y),y},v=[d];v.push(m("jet",a*.16,f=>{f.rotateY(0),f.rotateX(-.25),f.translate(0,a*.68,a*.28)})),v.push(m("luna",a*.22,f=>{f.scale(1.6,1,1.2),f.rotateX(-.5),f.translate(0,a*.62,-a*.22)})),v.push(m("melo",a*.13,f=>{f.rotateZ(.5),f.translate(a*.3,a*.76,0)})),v.push(m("seka",a*.42,f=>{f.rotateZ(-1.9),f.rotateY(.4),f.translate(-a*.36,a*.66,a*.05)})),v.push(m("aspect",a*.3,f=>{f.rotateX(.9),f.translate(0,a*.62,-a*.25)}));let g=mergeAll(v);i.fusion=mkKind("fusion",g,p,canvTex(o),canvTex(n),Object.assign({metal:.45,rough:.5},On.fusion),r("fusion"),t)}return i}zs.staff={L:[It(.18,-1,.02),It(.08,-1,.12)],R:[It(-.3,-.9,.32),It(-.05,0,1)]},zs.spear={L:[It(.35,-.6,.7),It(-.5,.05,.86)],R:[It(-.35,-.75,.55),It(.1,-.1,1)]},zs.blade={L:[It(.25,-.95,.15),It(.1,-.9,.4)],R:[It(-.3,-.8,.5),It(-.05,-.3,.95)]};function sameNorm(e,t,i){e.computeBoundingBox();let r=e.boundingBox,a=new D;r.getCenter(a);let s=t.clone(),o=i/(r.max.y-r.min.y);return s.translate(-a.x,-r.min.y,-a.z),s.scale(o,o,o),s.computeBoundingSphere(),s}function attachRigid(e,t,i,r){let a=new _t(i,r),s=e.info.j[t];return a.position.set(-s[0],-s[1],-s[2]),a.castShadow=!0,e.b[t].add(a),a}function weaponMesh(e){let t=new $t;if(e==="spear"){let i=new _t(new xe(.025,.025,2.4,8),Vt.gun2);i.rotation.x=Math.PI/2,i.position.z=.5;let r=new _t(new cn(.07,.42,4),new Rt({color:9101311,emissive:3377407,emissiveIntensity:1.2,metalness:.9,roughness:.2}));r.rotation.x=Math.PI/2,r.position.z=1.9;let a=new _t(new di(.06,.015,6,12),new Fe({color:6346751}));a.position.z=1.62,t.add(i,r,a),t.userData.tip=r}else if(e==="dagger"){let i=new _t(new ae(.05,.22,1.25),Vt.steel);i.position.z=.75;let r=new _t(new cn(.11,.3,4),Vt.steel);r.rotation.x=Math.PI/2,r.position.z=1.5,r.scale.set(.45,1,1);let a=new _t(new ae(.08,.36,.06),Vt.brass),s=new _t(new ae(.06,.07,.3),Vt.wood);a.position.z=.1,s.position.z=-.08,t.add(i,r,a,s)}else if(e==="shuriken"){let i=new Rt({color:10066329,metalness:1,roughness:.2});for(let r=0;r<4;r++){let a=new _t(new cn(.06,.24,3),i);a.rotation.z=r*Math.PI/2,a.position.set(Math.cos(r*Math.PI/2+Math.PI/2)*.1,Math.sin(r*Math.PI/2+Math.PI/2)*.1,0),a.scale.z=.15,t.add(a)}t.add(new _t(new xe(.05,.05,.03,10),i).rotateX(Math.PI/2))}else if(e==="potion"){let i=new _t(new _n(.1,10,8),new Rt({color:10173695,emissive:6304255,emissiveIntensity:.8,transparent:!0,opacity:.85})),r=new _t(new xe(.03,.04,.08,8),Vt.white);r.position.y=.11,t.add(i,r)}else if(e==="orb"){t.add(new _t(new _n(.11,12,10),new Fe({color:7341311})));let i=new _t(new _n(.19,12,10),new Fe({color:5570815,transparent:!0,opacity:.22,blending:un,depthWrite:!1}));t.add(i)}return t.traverse(i=>i.isMesh&&(i.castShadow=!0)),t}function makeAllyRig(e,t,i){let r=Hs[e],a=new Wo(t[r.model],r.h,{pose:"relax"});if(a.group.visible=!1,e==="napoleon"){let s=sameNorm(t.napoleon.geo,i.napoleon_staff.geo,r.h);a.staff=attachRigid(a,"handR",s,a.mat);{let l=s.attributes.position.array,u=new D(0,1e9,0),c=new D(0,-1e9,0);for(let v=0;v<l.length;v+=3)l[v+1]<u.y&&u.set(l[v],l[v+1],l[v+2]),l[v+1]>c.y&&c.set(l[v],l[v+1],l[v+2]);let h=c.clone().sub(u).normalize(),d=a.info.j.handR,p=new D(d[0],d[1],d[2]),m=u.clone().addScaledVector(h,p.clone().sub(u).dot(h));a.staffFix={q:new be().setFromUnitVectors(h,new D(0,.985,.17).normalize()),grip:m}}a.pose="staff";let o=new _t(new _n(.07,10,8),new Fe({color:11896063})),n=s.boundingBox||(s.computeBoundingBox(),s.boundingBox);o.position.set((n.min.x+n.max.x)/2,n.max.y-.05,(n.min.z+n.max.z)/2),a.staff.add(o),a.staffOrb=o}else if(e==="tiglers"){a.wings=[];for(let[s,o]of[["tiglers_wl",1],["tiglers_wr",-1]]){let n=sameNorm(t.tiglers.geo,i[s].geo,r.h),l=a.info.j.chest,u=new $t,c=o*.09*r.h,h=.78*r.h,d=-.06*r.h;u.position.set(c-l[0],h-l[1],d-l[2]),a.b.chest.add(u);let p=new _t(n,a.mat);p.position.set(-c,-h,-d),p.castShadow=!0,u.add(p),u.userData.sd=o,a.wings.push(u)}a.prop=a.attach(weaponMesh("spear")),a.prop.position.set(-.02,0,0),a.pose="spear"}else if(e==="gul")a.prop=a.attach(weaponMesh("dagger")),a.prop.rotation.y=-Math.PI/2+.2,a.pose="blade";else if(e==="dojeok")a.prop=a.attach(weaponMesh("shuriken")),a.prop.scale.setScalar(.8),a.prop.position.set(-.05,0,.05);else if(e==="hakchun"){let s=new _t(new _n(.035,8,6),new Fe({color:16777130})),o=a.info.j.head;for(let n of[-1,1]){let l=s.clone();l.position.set(n*.035,.065*r.h/1.72,.1*r.h/1.72),a.b.head.add(l)}a.eyes=!0}return a}function updAllyExtras(e,t){for(let i of e.allies){let r=i.h;if(i.id==="tiglers"&&r.wings){let a=Math.hypot(i.vx,i.vz),s=i.down?0:Math.min(1,a/4+(i.dive>0?1:.35));i.fy=jt(i.fy||0,i.down?0:(i.dive>0?3*Math.sin(Math.min(1,i.dive/.6)*Math.PI):.35+.15*Math.sin(e.timeU.value*2.5))*s,6,t);let o=Math.sin(e.timeU.value*(a>2?9:4))*(.25+.35*s);for(let n of r.wings)n.rotation.set(.1,n.userData.sd*(.25-.2*s),n.userData.sd*(o-.1));i.dive>0&&(i.dive-=t)}if(i.id==="napoleon"&&r.staffOrb&&r.staffOrb.scale.setScalar(1+.25*Math.sin(e.timeU.value*6)),i.id==="napoleon"&&r.staff&&!r.act){let a=r.b.handR,s=new be,o=new be;r.group.updateMatrixWorld(!0),a.getWorldQuaternion(s),(r.tilt||r.group).getWorldQuaternion(o),r.staff.quaternion.copy(s.invert().multiply(o).multiply(r.staffFix.q));let n=r.staffFix.grip,l=n.clone().applyQuaternion(r.staff.quaternion);r.staff.position.set(-l.x,-l.y,-l.z)}}}function curseEnemy(e,t,i=4,r=.25){t.curseT=Math.max(t.curseT||0,i),t.curseK=Math.max(t.curseK||0,r),t.slow=Math.min(t.slow,.75),t.slowT=Math.max(t.slowT||0,i*.5)}function projMesh(e,t,i,r,a,s,o,n=0){e.lob(t,i,r,a,s,o,n)}el.prototype.allyAttack2=function(e){let t=this.S,i=e.tgt,r=e.h,a=this.potionT>0?1.15+(t.napPotion?.15:0):1,s=t.allyDmg*(this.allOutT>0?1.6:1)*a,o=Math.hypot(i.x-e.x,i.z-e.z),n=(i.x-e.x)/(o||1),l=(i.z-e.z)/(o||1);if(e.id==="napoleon"){if(o>12)return;e.cd=1.1,r.play("throw",.5),setTimeout(()=>{if(e.down)return;let u=new D;r.staffOrb?r.staffOrb.getWorldPosition(u):u.set(e.x,1.8,e.z),this.au.play("magic",{vol:.5});let c=weaponMesh("orb");this.lob(c,u,{x:i.x,y:(i.def.fly?i.y:0)+i.def.hitY,z:i.z},.35+o*.02,.6,h=>{this.fx.ring(h.x1,h.z1,.3,2.2,.4,9116415,.8),this.fx.sparks({x:h.x1,y:h.y1,z:h.z1},10,[.6,.3,1],5);for(let d of this.near(h.x1,h.z1,t.napSpread?2.4:1.2))curseEnemy(this,d,4,.25),this.hurt(d,26*s,{from:"ally",quiet:!0}),d.curseBy=t.napBurst?1:0},6)},220)}else if(e.id==="hakchun"){if(o>10)return;e.cd=2.2,e.beamT=1.4,e.beamTgt=i,this.au.play("glasses",{vol:.5})}else if(e.id==="dojeok"){if(o>13)return;e.cd=.95,r.play("throw",.45),setTimeout(()=>{if(e.down)return;this.au.play("shuriken",{vol:.5});let u=t.dojeokFan?3:1;for(let c=0;c<u;c++){let h=Math.atan2(n,l)+(u>1?(c-1)*.22:0);this.shuriken(e.x,e.z,Math.sin(h),Math.cos(h),30*s,t.dojeokPierce?99:4,t.dojeokBack)}},180)}else if(e.id==="gul"){if(o>2.6)return;e.cd=1,r.play("chop",.5),setTimeout(()=>{if(e.down)return;this.au.play("dagger",{vol:.7});let u=e.x+Math.sin(e.yaw)*1.4,c=e.z+Math.cos(e.yaw)*1.4,h=t.gulSpin?3:1.8;t.gulSpin&&this.fx.ring(e.x,e.z,.5,3,.3,14540253,.6);for(let d of this.near(t.gulSpin?e.x:u,t.gulSpin?e.z:c,h))d.def.fly||this.hurt(d,42*s,{from:"ally",kx:d.x-e.x,kz:d.z-e.z,kb:3});this.fx.sparks({x:u,y:1,z:c},8,[1,1,1],6)},220)}else if(e.id==="tiglers"){if(o>7)return;if(e.cd=t.tigDive&&Math.random()<.3?2.6:1.1,e.cd>2&&t.tigDive){e.dive=.6,this.au.play("whoosh",{vol:.6,rate:.7}),setTimeout(()=>{if(!e.down){this.fx.ring(i.x,i.z,.5,4,.4,6346751,.9),this.fx.dust({x:i.x,z:i.z},10,1.5),this.fx.kick(.2),this.au.play("wild_slam",{vol:.6,rate:1.2});for(let u of this.near(i.x,i.z,4))this.hurt(u,70*s,{from:"ally",kx:u.x-i.x,kz:u.z-i.z,kb:8,quiet:!0});e.x+=(i.x-e.x)*.6,e.z+=(i.z-e.z)*.6}},500);return}r.play("chop",.4),this.au.play("spear",{vol:.6}),setTimeout(()=>{if(e.down)return;let u=3.2;for(let c of this.near(e.x+n*1.8,e.z+l*1.8,2.2))this.hurt(c,38*s,{from:"ally",kx:n,kz:l,kb:4});if(t.tigWave){let c=new D(e.x,1.3,e.z),h=new D(e.x+n*9,1.3,e.z+l*9);this.fx.beam(c,h,.25,6346751,.25,.7);for(let d of[...this.ens]){let p=d.x-e.x,m=d.z-e.z,v=p*n+m*l;v>0&&v<9&&Math.abs(p*l-m*n)<d.def.hitR+.5&&this.hurt(d,25*s,{from:"ally",quiet:!0})}}this.fx.sparks({x:e.x+n*u,y:1.2,z:e.z+l*u},6,[.5,.9,1],6)},160)}},el.prototype.shuriken=function(e,t,i,r,a,s,o){let n=weaponMesh("shuriken");n.position.set(e,1.3,t),this.scene.add(n),(this.stars||(this.stars=[])).push({m:n,x:e,z:t,dx:i,dz:r,dmg:a,pierce:s,back:o,t:0,hit:[],ret:!1,x0:e,z0:t})};function updStars(e,t){if(e.stars){for(let i of e.stars){i.t+=t;let r=22;i.x+=i.dx*r*t,i.z+=i.dz*r*t,i.m.position.set(i.x,1.3,i.z),i.m.rotation.set(Math.PI/2,0,i.t*30);for(let a of e.near(i.x,i.z,.8))if(!i.hit.includes(a)&&(i.hit.push(a),e.hurt(a,i.dmg,{from:"ally",kx:i.dx,kz:i.dz,kb:1.5,quiet:i.hit.length>1}),i.pierce--,i.pierce<=0)){i.dead=!0;break}i.t>.75&&!i.ret&&i.back&&(i.ret=!0,i.dx=-i.dx,i.dz=-i.dz,i.hit=[],i.t=.4),i.t>1.1&&(i.dead=!0),i.dead&&e.scene.remove(i.m)}e.stars=e.stars.filter(i=>!i.dead)}}function updAllySpecial(e,t){let i=e.S;e.potionT=Math.max(0,(e.potionT||0)-t);for(let r of e.allies){if(r.down||r.joining){r.beamT=0;continue}if(r.id==="hakchun"&&r.beamT>0){r.beamT-=t;let a=r.beamTgt;if(!a||a.hp<=0){r.beamT=0;continue}let s=new D;r.h.b.head.getWorldPosition(s),s.y+=.06;let o=new D(a.x,(a.def.fly?a.y:0)+a.def.hitY,a.z);if(r.bt=(r.bt||0)-t,r.bt<=0){r.bt=.08;let n=i.hakWide?.22:.12;e.fx.beam(s,o,n,16775360,.12,.8),e.fx.beam(s,o,n*.4,16777215,.12,1);let l=a.x-r.x,u=a.z-r.z,c=Math.hypot(l,u)||1,h=i.hakWide?e.near(a.x,a.z,1.8):[a];for(let d of h)e.hurt(d,9*i.allyDmg,{from:"ally",quiet:!0,noNum:d!==a,kx:l/c,kz:u/c,kb:2.4}),d.weakT=3,d.lit=(d.lit||0)+.08,i.hakStun&&d.lit>.9&&!d.stunT&&(d.stunT=2,d.lit=0,e.fx.ring(d.x,d.z,.3,1.5,.3,16775360,.9))}}if(r.id==="napoleon"&&(r.potCD=(r.potCD??6)-t,r.potCD<=0)){r.potCD=14,r.h.play("throw",.5);let a=e.hero,s=new D(r.x,1.6,r.z);setTimeout(()=>{r.down||e.lob(weaponMesh("potion"),s,{x:a.x,y:.2,z:a.z},.6,2,o=>{e.au.play("potion",{vol:.7}),e.fx.ring(o.x1,o.z1,.3,4,.6,11896063,.9);for(let n=0;n<24;n++)e.fx.add.add(o.x1+Dt(-1.5,1.5),Dt(.2,2),o.z1+Dt(-1.5,1.5),0,Dt(1,3),0,.8,.75,.4,1,1,.35,.05);e.potionT=8,e.fx.num(new D(o.x1,2.4,o.z1),i.napPotion?"힘이 솟는다!":"기운이 난다!","heal")},5)},250)}}for(let r of e.ens)r.weakT>0&&(r.weakT-=t),r.curseT>0&&(r.curseT-=t,Math.random()<t*6&&e.fx.add.add(r.x+Dt(-.3,.3),(r.def.fly?r.y:0)+r.def.hitY*1.4,r.z+Dt(-.3,.3),0,1.2,0,.6,.55,.2,.9,1,.2,.05)),r.lit>0&&(r.lit=Math.max(0,r.lit-t*.15)),r.stunT>0&&(r.stunT-=t,r.stunT<=0&&(r.stunT=0))}function terraPose(e,t,i,r,a,s){for(let h in e)e[h].rotation.set(0,0,0);let o=Math.sin(s)*.3*a,n=Math.sin(s+Math.PI)*.3*a;e.thL.rotation.x=o,e.thR.rotation.x=n,e.knL.rotation.x=Math.max(0,-Math.cos(s))*.45*a,e.knR.rotation.x=Math.max(0,Math.cos(s))*.45*a,e.ftL.rotation.x=-e.thL.rotation.x*.5-e.knL.rotation.x*.6,e.ftR.rotation.x=-e.thR.rotation.x*.5-e.knR.rotation.x*.6,e.hips.rotation.z=Math.sin(s)*.035*a,e.hips.rotation.y=Math.sin(s)*.05*a,e.spine.rotation.x=.05+.02*Math.sin(r*.7),e.spine.rotation.y=-e.hips.rotation.y*.6,e.chest.rotation.x=.03+.015*Math.sin(r*.9),e.neck.rotation.x=.04,e.head.rotation.x=.04+.03*Math.sin(r*.5),e.head.rotation.y=.1*Math.sin(r*.3),e.shL.rotation.x=-o*.35,e.shR.rotation.x=-.12-n*.15,e.elR.rotation.x=-.15,e.elL.rotation.x=-.1;let l=.55+.04*Math.sin(s)*a,u=-.32,c=(Math.abs(Math.cos(s))-.6)*.01*a;if(t==="windup"){let h=i*i*(3-2*i);e.shR.rotation.x+=-.8*h,e.shR.rotation.z=-.25*h,e.elR.rotation.x+=-.45*h,e.spine.rotation.x-=.18*h,e.chest.rotation.x-=.1*h,e.head.rotation.x-=.3*h,e.shL.rotation.x=-.35*h,e.shL.rotation.z=.25*h,l=.55+(-2.15-.55)*h,u=-.32+.22*h}else if(t==="slam"){let h=Math.min(1,i/.3),d=h*h,p=i>.65?(i-.65)/.35:0,m=p*p*(3-2*p);e.shR.rotation.x+=-.8+.55*d+.25*m,e.shR.rotation.z=-.25*(1-d),e.elR.rotation.x+=-.45*(1-d),e.spine.rotation.x+=-.18+.48*d-.3*m,e.chest.rotation.x+=.12*d*(1-m),e.head.rotation.x+=.15*d,e.thL.rotation.x-=.18*d*(1-m),e.knL.rotation.x+=.25*d*(1-m),l=-2.15+(.78+2.15)*d,l+=(.55-.78)*m,u=-.1-.22*m,c-=.03*d*(1-m)}else if(t==="roar"){let h=Math.sin(Math.min(1,i)*Math.PI);e.head.rotation.x-=.55*h,e.neck.rotation.x-=.25*h,e.chest.rotation.x-=.2*h,e.spine.rotation.x-=.08*h,e.shL.rotation.z=.55*h,e.shL.rotation.x=-.3*h,e.shR.rotation.z=-.35*h,e.head.rotation.y+=.12*Math.sin(r*9)*h,l=.8-.5*h}else if(t==="die"){let h=Math.min(1,i),d=.12+.35*h;e.head.rotation.x=-.45+Math.sin(r*13)*.18*d,e.head.rotation.y=Math.sin(r*7)*.35*d,e.chest.rotation.x=-.2+Math.sin(r*11)*.1*d,e.chest.rotation.z=Math.sin(r*8)*.12*d,e.shL.rotation.z=.5+Math.sin(r*10)*.25*d,e.shR.rotation.z=-.4+Math.sin(r*9+1)*.25*d,e.shL.rotation.x=-.5+Math.sin(r*12)*.2*d,e.shR.rotation.x=-.4+Math.sin(r*14)*.2*d,e.knL.rotation.x=.3*h,e.knR.rotation.x=.2*h,l=.8+.4*h}return{ap:l,ay:u,bob:c}}async function loadTerraSkin(){let e=await(await fetch("assets/m/terra_skin.json")).json(),t=i=>{let r=atob(i),a=new Uint8Array(r.length);for(let s=0;s<r.length;s++)a[s]=r.charCodeAt(s);return a};return e.idxA=t(e.idx),e.wA=t(e.w),e}function buildTerra(e){let t=On.terra.h,i=e.terra_skin,r=e.terra.geo.clone();Go(r,t,0);let a=r.attributes.position.count,s=new Uint16Array(a*4),o=new Float32Array(a*4);for(let f=0;f<a*4;f++)s[f]=i.idxA[f],o[f]=i.wA[f]/255;r.setAttribute("skinIndex",new he(s,4)),r.setAttribute("skinWeight",new he(o,4));let n={};for(let f of i.names)n[f]=new ws,n[f].name=f;for(let f of i.names){let _=i.parents[f],S=new D(...i.joints[f]).multiplyScalar(t);_&&(S.sub(new D(...i.joints[_]).multiplyScalar(t)),n[_].add(n[f])),n[f].position.copy(S)}let l=new Rt({map:e.terra.map,normalMap:e.terra.nmap||null,roughness:.6,metalness:.25,emissive:new vt(2759253),emissiveIntensity:.25});l.onBeforeCompile=f=>{f.uniforms.uFlash={value:0},f.uniforms.uGlow={value:0},l.userData.u=f.uniforms,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlash; uniform float uGlow;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.45,0.4), uFlash*0.12) + vec3(0.75,0.6,1.0)*uGlow;`)};let u=new lr(r,l);u.add(n.hips),u.bind(new cr(i.names.map(f=>n[f]))),u.castShadow=!0,u.frustumCulled=!1;let c=e.terra_axe.geo.clone();c.scale(t,t,t),c.computeBoundingSphere();let h=new _t(c,new Rt({map:e.terra_axe.map,roughness:.55,metalness:.45,emissive:new vt(1708080),emissiveIntensity:.3}));h.castShadow=!0,h.frustumCulled=!1;let d=new $t,p=new $t,m=new $t;d.add(h),p.add(m),m.add(u),m.add(d);let v={g:p,tilt:m,mesh:u,mat:l,bones:n,H:t,hold:d,time:0,walk:0,phase:0,st:"walk",k:0};poseTerra(v,0,"slam",.31),p.updateMatrixWorld(!0);let g=new D(0,0,.68*t);return d.localToWorld(g),v.reachF=g.z,v.reachS=g.x,v.st="walk",v}function poseTerra(e,t,i,r){e.time+=t;let a=terraPose(e.bones,i||e.st,r??e.k,e.time,e.walk,e.phase);e.bob=a.bob*e.H,e.tilt.position.y=0,e.mesh.updateMatrixWorld(!0);let s=new D;e.bones.haR.getWorldPosition(s);let o=new D;e.bones.elR.getWorldPosition(o),s.addScaledVector(o.sub(s).normalize(),-.04*e.H),e.tilt.worldToLocal(s),e.hold.position.copy(s),e.hold.rotation.set(a.ap,a.ay,0,"YXZ")}el.prototype.terraSpawn=function(){if(this.terra)return;let e=this.terraRig;if(!e)return;let t=Math.atan2(this.hero.z,this.hero.x)+Math.PI*(.65+Math.random()*.7),i=44,r=this.terraHP(),a={type:"terra",k:{list:[]},def:On.terra,beh:"terra",x:Math.cos(t)*i,z:Math.sin(t)*i,y:0,yaw:t+Math.PI,vx:0,vz:0,kbx:0,kbz:0,hp:r,max:r,spd:On.terra.spd,r:5,phase:0,run:0,atk:0,flash:0,gold:!1,seed:.5,scale:1,grow:1,squash:0,bob:0,pitch:0,roll:0,inside:!1,cd:4,st:"rise",stT:0,slow:1,burn:0,mark:0,sndT:0,id:Math.random(),age:0};this.ens.push(a),this.terra=a,e.st="rise",e.k=0,e.phase=0,e.walk=0,e.time=0,e.g.position.set(a.x,-e.H*1.05,a.z),e.g.rotation.y=a.yaw,e.g.visible=!0,this.scene.add(e.g),this.au.play("terra_rise",{vol:1,vary:0}),this.au.bgm("terra",2),this.weather.storm=1,this.terraCam=5.5,this.inp.unlock?.(),this.ui.toast("땅이 갈라진다...",!0)},el.prototype.terraHP=function(){let e=this.S,t=Xc[e.weapon],i=t.dmg*e.dmgMul*e.split*(t.pellets?t.pellets*.6:1)/t.int*e.rateMul*(1+e.crit*(e.critMul-1))*(1+(e.cheer||0));i*=1+.2*(e.curse||0),t.blast&&(i*=1.4),t.splash&&(i*=1.2);let r=0;for(let o of this.allies)r+={napoleon:30,hakchun:45,dojeok:32,gul:45,tiglers:40}[o.id]||20;r*=e.allyDmg*(e.allyRate||1);let a=e.turrets*60*e.turretDmg*e.turretRate+(e.railcannon?120:0)+(e.shoulder||0)*30*(1+(e.shoulderDmg||0))+(e.shoulderCannon?90:0)+(e.laserT||0)*60*e.turretDmg,s=i+r+a;return Math.max(26e4,Math.round(s*40))},el.prototype.updTerra=function(e,t){let i=this.terraRig,r=i.H;if(e.stT+=t,e.flash=jt(e.flash,0,8,t),i.mat.userData.u&&(i.mat.userData.u.uFlash.value=e.flash),e.st==="rise"){let a=Math.min(1,e.stT/6),s=1-Math.pow(1-a,3);i.g.position.y=-r*1.05*(1-s),i.st="roar",i.k=Math.min(1,e.stT/6),Math.random()<t*30&&this.fx.dust({x:e.x+Dt(-8,8),z:e.z+Dt(-8,8)},3,3),Math.random()<t*12&&this.fx.debrisBurst({x:e.x+Dt(-6,6),y:.5,z:e.z+Dt(-6,6)},3,5590590,.6,9),this.fx.kick(t*3),e.stT>2.5&&!e.roared&&(e.roared=!0,this.au.play("terra_roar",{vol:1,vary:0}),this.fx.kick(1.2),this.weather.flash=1),a>=1&&(e.st="walk",e.stT=0,i.st="walk",this.ui.banner("테라",""))}else if(e.st==="walk"){let a=-e.x,s=-e.z,o=Math.hypot(a,s)||1,n=i.reachF,l=null;for(let u of[this.hero,...this.allies]){if(u.down||u.joining)continue;let c=Math.hypot(u.x-e.x,u.z-e.z);c<n+3&&(!l||c<l.d)&&(l={x:u.x,z:u.z,d:c})}if(o<n+2&&(l={x:0,z:0,d:o}),e.cd-=t,l&&e.cd<=0){e.st="windup",e.stT=0,e.sx=l.x,e.sz=l.z,i.st="windup";let u=Math.atan2(l.x-e.x,l.z-e.z)-Math.atan2(i.reachS,i.reachF),c=e.x+Math.sin(u)*i.reachF+Math.cos(u)*i.reachS,h=e.z+Math.cos(u)*i.reachF-Math.sin(u)*i.reachS;e.px=c,e.pz=h,e.yawT=u,e.warn=this.fx.ring(c,h,9,9,4,16719904,.35,!0),e.warn.hold=!0,this.au.play("terra_roar",{vol:.8,rate:1.15,vary:0}),this.au.play("terra_swing",{vol:.9,delay:2.2,vary:0})}else{let u=e.spd*(this.bigBenT>0?0:1);e.x+=a/o*u*t,e.z+=s/o*u*t,e.yaw+=Ui(Math.atan2(a,s),e.yaw)*(1-Math.exp(-1.2*t)),i.walk=jt(i.walk,1,2,t),i.phase+=t*u/(r*.09)*Math.PI;let c=Math.floor(i.phase/Math.PI);c!==i.lastStep&&(i.lastStep=c,this.au.play("terra_step",{vol:1,vary:.05}),this.fx.kick(.55),this.fx.dust({x:e.x+Math.cos(e.yaw)*(c%2?4:-4),z:e.z-Math.sin(e.yaw)*(c%2?4:-4)},14,3.2))}}else if(e.st==="windup")i.walk=jt(i.walk,0,3,t),i.k=Math.min(1,e.stT/3.6),e.yaw+=Ui(e.yawT,e.yaw)*(1-Math.exp(-2*t)),e.warn&&(e.warn.mesh.material.opacity=.25+.25*Math.sin(e.stT*10)*(e.stT/3.6)),e.stT>3.6&&(e.st="slam",e.stT=0,i.st="slam",i.k=0);else if(e.st==="slam")i.k=Math.min(1,e.stT/1.6),e.stT>.5&&!e.hit&&(e.hit=!0,this.terraImpact(e.px,e.pz),e.warn&&(e.warn.t=0,e.warn.hold=!1,e.warn=null)),e.stT>1.6&&(e.st="walk",e.stT=0,e.hit=!1,e.cd=On.terra.rate,i.st="walk");else if(e.st==="die"){if(i.st="die",i.k=Math.min(1,e.stT/3.4),i.mat.userData.u&&(i.mat.userData.u.uGlow.value=Math.min(1.6,e.stT*.45)*(.7+.3*Math.sin(e.stT*25))),i.walk=0,Math.random()<t*16){let a=new D;i.bones[["chest","spine","head","shL","shR","hips"][Math.random()*6|0]].getWorldPosition(a);let s=a.clone().add(new D(Dt(-1,1),Dt(-.3,1),Dt(-1,1)).normalize().multiplyScalar(Dt(14,30)));this.fx.beam(a,s,Dt(.6,1.4),15000063,.25,.9),this.fx.flashLight(a.x,a.y,a.z,13421823,40,.2,40)}if(this.fx.kick(t*2),e.stT>3.6&&!e.boomed){e.boomed=!0;let a=new D;i.bones.chest.getWorldPosition(a);for(let s=0;s<6;s++)this.fx.explode({x:e.x+Dt(-6,6),y:Dt(4,26),z:e.z+Dt(-6,6)},6,[1,.8,.5]);this.fx.ring(e.x,e.z,2,60,1.5,16768426,.9),this.fx.kick(2),this.fx.hitstop(.12),this.weather.flash=1.5,this.fx.debrisBurst({x:e.x,y:15,z:e.z},120,3355443,1.2,22),this.fx.coinBurst({x:e.x,y:6,z:e.z},60,On.terra.gold*Vs(this.save.grade)*this.S.goldMul,!0),i.g.visible=!1,this.scene.remove(i.g),e.dead=!0;for(let s of[...this.ens])s!==e&&this.kill(s,{from:"gear"});this.ens=this.ens.filter(s=>s!==e),this.terra=null,this.terraDead=!0,this.au.bgm(null,3),setTimeout(()=>this.terraEnding(),2500)}}(e.st!=="rise"||e.stT>0)&&(i.g.position.x=e.x,i.g.position.z=e.z),e.st!=="rise"&&(i.g.position.y=i.bob||0),i.g.rotation.y=e.yaw,poseTerra(i,t),e.k.list.length=0},el.prototype.terraImpact=function(e,t){let i=9;this.au.play("terra_slam",{vol:1,vary:0}),this.au.play("boom_huge",{vol:.9,rate:.6}),this.fx.kick(2.2),this.fx.hitstop(.1),this.fx.explode({x:e,y:.5,z:t},4,[1,.7,.4]),this.fx.ring(e,t,1,i,.8,16747586,1),this.fx.dust({x:e,z:t},40,5),this.fx.debrisBurst({x:e,y:1,z:t},60,5590590,.6,14),this.weather.flash=.6;for(let r of[this.hero,...this.allies])if(!(r.down||r.joining)&&Math.hypot(r.x-e,r.z-t)<i)if(r===this.hero){if(r.rollT>0||r.inv>.3)continue;r.shield=0,r.hp=0,this.humans.hero.hurt(),this.ui.hurtFlash(),this.S.undying&&!r.undyUsed?(r.undyUsed=!0,r.hp=r.max*.5,r.inv=2,this.ui.toast("불사!")):this.defeat("테라의 도끼에 맞았습니다")}else this.downAlly(r);for(let r of this.world.walls)r.hp>0&&Math.hypot(Math.cos(r.a)*WR-e,Math.sin(r.a)*WR-t)<i+2&&(r.hp=1,this.hitWall(r,1e9,null));Math.hypot(e,t)<i+2.5&&(this.houseHp=0,this.hitHouse(1));for(let r of this.near(e,t,i))r!==this.terra&&this.hurt(r,5e4,{from:"gear",quiet:!0})},el.prototype.terraEnding=async function(){this.state="clear",this.inp.unlock(),await this.ui.dialog(TERRA_END,"",!0),this.save.terraDown=!0,this.writeSave(),this.weather.storm=0,this.weather.target=0,this.dayClear(),this.ui.banner("런던을 지켜냈다!","집으로 들어가 잠을 자세요")},Yo.prototype.rebuildWalls=function(e){for(let t of this.walls)this.scene.remove(t.pivot);this.walls=[],WR=e,this._walls()},Yo.prototype.setExpand=function(e){let t=12+2*e;if((t!==WR||!this.walls.length)&&this.rebuildWalls(t),!this.annex){let r=this.annex=new $t,a=new Rt({color:13616310,roughness:.9}),s=new Rt({color:7356978,roughness:.7}),o=new _t(new ae(4,1.9,3.6),a);o.position.y=3.55;let n=new _t(new cn(3.3,1.6,4),s);n.position.y=5.3,n.rotation.y=Math.PI/4,n.scale.set(1,1,.92);let l=new _t(new ae(.9,.7,.06),this.winMat);l.position.set(0,3.6,1.81),r.userData.l2=[o,n,l];let u=[];for(let[v,g]of[[-2.35,2.15],[2.35,2.15],[-2.35,-2.15],[2.35,-2.15]]){let f=new _t(new xe(.42,.5,4.6,8),a);f.position.set(v,2.3,g);let _=new _t(new cn(.6,1.2,8),s);_.position.set(v,5.2,g),u.push(f,_)}r.userData.l3=u;let c=new _t(new ae(3,1.6,2.8),a);c.position.y=5.3;let h=new _t(new cn(2.5,1.4,4),s);h.position.y=6.8,h.rotation.y=Math.PI/4;let d=new _t(new xe(.05,.05,3,6),Vt.gun2);d.position.set(.8,8,0);let p=new _t(new hi(1.4,.8),new Rt({color:13127968,side:we}));p.position.set(1.5,9,0),r.userData.flag=p,r.userData.l4=[c,h,d,p];let m=[];for(let v=0;v<8;v++){let g=new $t,f=v*Math.PI/4,_=new _t(new xe(.9,1.1,4.2,8),new Rt({color:9013641,roughness:.85}));_.position.y=2.1;let S=new _t(new cn(1.2,1.4,8),s);S.position.y=4.9,g.add(_,S),g.userData.a=f,m.push(g)}r.userData.towers=m;for(let v of["l2","l3","l4","towers"])for(let g of r.userData[v])g.traverse(f=>f.isMesh&&(f.castShadow=f.receiveShadow=!0)),r.add(g);this.house.add(r)}let i=this.annex.userData;for(let r of i.l2)r.visible=e>=1;for(let r of i.l3)r.visible=e>=2;for(let r of i.l4)r.visible=e>=3;for(let r of i.towers)r.visible=e>=4,r.position.set(Math.cos(r.userData.a+Math.PI/8)*(WR+.2),0,Math.sin(r.userData.a+Math.PI/8)*(WR+.2))},Yo.prototype.setTheme=function(e){if(this.theme=e,e==="london"&&!this.london){let t=this.london=new $t,i=new Rt({color:5196615,roughness:1}),r=new Rt({color:7357503,roughness:.95}),a=new Rt({color:2236962,emissive:16760704,emissiveIntensity:.3});for(let v=0;v<70;v++){let g=Math.random()*Math.PI*2,f=78+Math.random()*40,_=6+Math.random()*10,S=10+Math.random()*26,y=new _t(new ae(_,S,_*(.7+Math.random()*.6)),Math.random()<.5?i:r);if(y.position.set(Math.cos(g)*f,S/2-1,Math.sin(g)*f),y.rotation.y=-g,t.add(y),Math.random()<.6)for(let b=0;b<4;b++){let E=new _t(new ae(1,1.4,.1),a);E.position.set(y.position.x+Math.cos(g+Math.PI)*_*.36+(Math.random()-.5)*_*.4,Math.random()*S*.8+2,y.position.z+Math.sin(g+Math.PI)*_*.36),E.rotation.y=-g+Math.PI/2,t.add(E)}}let s=new $t,o=new Rt({color:12099978,roughness:.9}),n=new _t(new ae(8,60,8),o);n.position.y=29;let l=new _t(new qi(3,32),new Rt({color:15790320,emissive:16777164,emissiveIntensity:.4}));l.position.set(0,50,4.05);let u=new _t(new cn(5.5,14,4),new Rt({color:3754563,roughness:.6}));u.position.y=66,u.rotation.y=Math.PI/4,s.add(n,l,u),s.position.set(-55,0,-95),s.rotation.y=.4,t.add(s),this.bigBen=s;let c=new Rt({color:13115434,roughness:.5});for(let[v,g]of[[8.5,-8],[-9,7.5]]){let f=new _t(new ae(.9,2.5,.9),c);f.position.set(v,1.25,g),t.add(f)}let h=new $t,d=new _t(new ae(2.5,4.2,10),c);d.position.y=2.1;let p=new _t(new ae(2.55,.8,9.5),new Rt({color:2236962,emissive:1118481}));p.position.y=3.2,h.add(d,p),h.position.set(30,0,24),h.rotation.set(0,.7,1.45),h.position.y=1.3,t.add(h),t.traverse(v=>v.isMesh&&(v.castShadow=v.receiveShadow=!0)),this.scene.add(t);let m=new Rt({color:8418140,roughness:1,transparent:!0,opacity:.85,depthWrite:!1});for(let v=0;v<4;v++){let g=Math.PI/4+v*Math.PI/2,f=new _t(new hi(4.2,50),m);f.rotation.x=-Math.PI/2,f.rotation.z=-g+Math.PI/2,f.position.set(Math.cos(g)*40,.02,Math.sin(g)*40),t.add(f)}}this.london&&(this.london.visible=e==="london")};function makeWeather(e){let t={storm:0,target:0,flash:0,k:0,boltT:4},i=1600,r=new ae(.015,.7,.015),a=new Fe({color:11583440,transparent:!0,opacity:.45,depthWrite:!1}),s=new an(r,a,i);s.instanceMatrix.setUsage(Ni),s.frustumCulled=!1,s.count=0,e.scene.add(s),t.drops=[];for(let o=0;o<i;o++)t.drops.push({x:Dt(-30,30),y:Dt(0,26),z:Dt(-30,30),v:Dt(26,34)});return t.mesh=s,t.mx=new Ot,t.q=new be().setFromEuler(new Ue(.12,0,.08)),t.bolts=[],t}function updWeather(e,t){let i=e.weather;if(!i)return;let r=Math.max(i.storm,i.target);i.k=jt(i.k,r,.6,t),i.flash=Math.max(0,i.flash-t*2.5);let a=i.k,s=e.cam.position,o=Math.round(a*i.drops.length),n=i.mx,l=new D(1,1,1),u=new D;for(let c=0;c<o;c++){let h=i.drops[c];h.y-=h.v*t,h.y<0&&(h.y+=26,h.x=Dt(-30,30),h.z=Dt(-30,30),Math.random()<.05&&e.fx.add.add(s.x+h.x,.05,s.z+h.z,0,.6,0,.25,.7,.75,.85,.5,.05,.02)),u.set(s.x+h.x,h.y,s.z+h.z),n.compose(u,i.q,l),i.mesh.setMatrixAt(c,n)}if(i.mesh.count=o,i.mesh.instanceMatrix.needsUpdate=!0,i.storm>.5&&(i.boltT-=t,i.boltT<=0)){i.boltT=Dt(2.5,7);let c=Dt(0,6.28),h=Dt(25,70),d=s.x+Math.cos(c)*h,p=s.z+Math.sin(c)*h,m=new D(d+Dt(-5,5),70,p+Dt(-5,5));for(let v=1;v<=9;v++){let g=new D(d+Dt(-3,3)*(1-v/9),70-v*70/9,p+Dt(-3,3)*(1-v/9));e.fx.beam(m,g,.35,15265535,.28,1),e.fx.beam(m,g,.9,9083903,.22,.35),m=g}i.flash=1,e.fx.flashLight(d,20,p,13421823,60,.3,120),e.au.play("thunder",{vol:.8,delay:Math.min(1.5,h/60),vary:.1})}if(!i.rainSnd&&a>.15&&e.au.ctx&&e.au.buf.rain){let c=e.au.ctx.createBufferSource(),h=e.au.ctx.createGain();c.buffer=e.au.buf.rain,c.loop=!0,h.gain.value=0,c.connect(h),h.connect(e.au.sfxBus),c.start(),i.rainSnd={src:c,gn:h}}i.rainSnd&&(i.rainSnd.gn.gain.value=a*.5)}var _setTime=Yo.prototype.setTime;Yo.prototype.setTime=function(e,t,i=0){_setTime.call(this,e,t,i);let r=this.theme==="london"?1:0,a=this.stormK||0,s=this.flashK||0;if(r||a){let o=new vt(7305088),n=new vt(2501683),l=.35*r+.55*a;this.skyU.top.value.lerp(a?n:o,l),this.skyU.bot.value.lerp(o,l*.9),this.skyU.sunCol.value.multiplyScalar(1-.6*l),this.scene.fog.color.lerp(o.clone().lerp(n,a),l),this.scene.fog.near=45-10*a,this.scene.fog.far=110+40*r+60*a,this.sun.intensity*=1-.45*l,this.hemi.intensity*=1-.25*l}else this.scene.fog.near=45,this.scene.fog.far=110;s>0&&(this.skyU.top.value.lerp(new vt(14673663),s*.7),this.skyU.bot.value.lerp(new vt(16777215),s*.6),this.hemi.intensity+=s*2.5,this.scene.fog.color.lerp(new vt(13160703),s*.5))};function makeInterior(e){let t=new rr;t.background=new vt(1709072);let i=new _t(new hi(9,8),new Rt({color:7360558,roughness:.85}));i.rotation.x=-Math.PI/2,t.add(i);let r=new Rt({color:12955280,roughness:.95}),a=new Rt({color:6047273,roughness:.8});for(let[_,S,y,b]of[[9,0,-4,0],[8,-4.5,0,Math.PI/2],[8,4.5,0,-Math.PI/2]]){let E=new _t(new hi(_,3.2),r);E.position.set(S,1.6,y),E.rotation.y=b,t.add(E);let x=new _t(new ae(_,.18,.05),a);x.position.set(S,.09,y),x.rotation.y=b,t.add(x)}let s=new _t(new ae(1.6,1.1,.05),new Rt({color:1715556,emissive:e.save.cycle===2?1450314:1186880,emissiveIntensity:1}));s.position.set(-1.6,1.8,-3.97),t.add(s),t.userData.win=s;let o=new _t(new ae(1.75,1.25,.04),a);o.position.set(-1.6,1.8,-3.99),t.add(o);let n=new $t,l=new Rt({color:8015666,roughness:.7}),u=new _t(new xe(1.1,1.1,.08,24),l);u.position.y=.72;let c=new _t(new xe(.08,.12,.7,10),l);c.position.y=.36,n.add(u,c);let h=new _t(new xe(.22,.2,.26,16),Vt.white);h.position.y=.9,n.add(h);let d=new _t(new _n(.1,10,8),new Rt({color:16771264,emissive:16760896,emissiveIntensity:2}));d.position.set(0,2.6,0),t.add(d),t.add(n);let p=new _t(new ae(1.6,.45,2.2),new Rt({color:5072298,roughness:.9}));p.position.set(3.2,.25,-2.6),t.add(p);let m=new _t(new ae(1.4,1.8,.4),l);m.position.set(3.5,.9,1.2),t.add(m),t.add(new _r(16767936,3815448,.55));let v=new Yi(16757600,22,12,1.4);v.position.set(0,2.5,.3),v.castShadow=!1,t.add(v),t.userData.lamp=v;let g=new Yi(16742450,6,6,2);g.position.set(-3.6,.6,-2.8),t.add(g),t.userData.fire=g;let f=new Qe(45,1,.05,60);return{s:t,cam:f,seats:[],placed:[]}}el.prototype.renderInterior=function(e){let t=this.interior||(this.interior=makeInterior(this));if(!t.on){t.on=!0,t.t=0;let r=["hero",...this.allies.map(a=>a.id)].filter(a=>this.humans[a]);t.placed=r.map((a,s)=>{let o=this.humans[a],n=s/r.length*Math.PI*2+.4,l=1.75;return t.s.add(o.group),o.group.visible=!0,o.group.position.set(Math.cos(n)*l,0,Math.sin(n)*l),o.group.rotation.y=Math.atan2(-Math.cos(n),-Math.sin(n)),o.sit=1,o.vel.set(0,0,0),o.down=0,o.downTgt=0,o.mesh.visible=!0,o.mat.transparent=!1,o.mat.opacity=1,o.mat.depthWrite=!0,{id:a,h:o}}),this.heroGun&&(this.heroGun.visible=!1),this.vm&&(this.vm.visible=!1)}t.t+=e;for(let r of t.placed)r.h.update(Math.min(.05,e)),sitPose(r.h,t.t);t.s.userData.fire.intensity=5+Math.sin(t.t*9)*1.2+Math.sin(t.t*23)*.6;let i=t.t*.06+.5;t.cam.aspect=this.W/this.H,t.cam.fov=this.W/this.H<1.5?55:45,t.cam.updateProjectionMatrix(),t.cam.position.set(Math.sin(i)*4.2,2.5+Math.sin(t.t*.3)*.1,Math.cos(i)*4.2+.6),t.cam.lookAt(0,.9,0),this.r.render(t.s,t.cam)},el.prototype.leaveInterior=function(){let e=this.interior;if(!(!e||!e.on)){e.on=!1;for(let t of e.placed)this.scene.add(t.h.group),t.h.sit=0,t.h.group.visible=!1;this.heroGun&&(this.heroGun.visible=!0)}};function sitPose(e,t){let i=e.b,r=e.H;i.hips.position.y=e.hipY-.27*r;for(let a of["L","R"])i["uleg"+a].rotation.x=-1.45,i["lleg"+a].rotation.x=1.45,i["foot"+a].rotation.x=0;i.spine.rotation.x=.08+.03*Math.sin(t*.8+r),i.head.rotation.y=.25*Math.sin(t*.37+r*3),i.head.rotation.x=.06*Math.sin(t*.5+r),e.tilt.rotation.x=0,e.tilt.position.set(0,0,0)}var GeoC={};async function edGeo(e){if(GeoC[e])return GeoC[e];let t=await(await fetch(`assets/m/${e}.json`)).json(),i=atob(t.b64),r=new Uint8Array(i.length);for(let v=0;v<i.length;v++)r[v]=i.charCodeAt(v);let a=r.buffer,s=new Uint32Array(a,0,4),o=s[0],n=s[1],l=s[2]===1,u=16,c=new Float32Array(a,u,o*3);u+=o*12;let h=new Float32Array(a,u,o*3);u+=o*12;let d=new Float32Array(a,u,o*2);u+=o*8;let p=l?new Uint32Array(a,u,n):new Uint16Array(a,u,n),m=new Ee;return m.setAttribute("position",new he(c.slice(),3)),m.setAttribute("normal",new he(h.slice(),3)),m.setAttribute("uv",new he(d.slice(),2)),m.setIndex(new he(p.slice(),1)),GeoC[e]={geo:m}}el.prototype.ensure=async function(){let e=this.save,t=e.cycle||1,i={},r={},a=[],s=t===2||e.joined.includes("napoleon")||t===1&&this.allBought(),o=t===2?Gs2:s?["napoleon"]:[];o=o.filter(u=>!this.humans[u]);let n=t===2&&this.isTerraDay()&&!this.terraRig,l=t===2&&!this.kinds.budge;if(!(!o.length&&!n&&!l)){this.ui.toast("새 모델을 불러오는 중...");for(let u of o)a.push(ed(Hs[u].model).then(c=>i[Hs[u].model]=c));if(o.includes("napoleon")&&a.push(edGeo("napoleon_staff").then(u=>r.napoleon_staff=u)),o.includes("tiglers")&&a.push(edGeo("tiglers_wl").then(u=>r.tiglers_wl=u),edGeo("tiglers_wr").then(u=>r.tiglers_wr=u)),l)for(let u of["melo","seka","wild","luna","jet","aspect"])a.push(ed(u).then(c=>i[u]=c));n&&a.push(ed("terra").then(u=>i.terra=u),ed("terra_axe").then(u=>i.terra_axe=u),loadTerraSkin().then(u=>i.terra_skin=u)),await Promise.all(a);for(let u of o){let c=makeAllyRig(u,i,r);this.humans[u]=c,this.scene.add(c.group)}if(l){let u=buildNewKinds(i,this.timeU);for(let[c,h]of Object.entries(u))this.kinds[c]=h,this.scene.add(h.mesh)}n&&(this.terraRig=buildTerra(i));try{this.r.compile(this.scene,this.cam)}catch{}}},el.prototype.allBought=function(){let e=new Set(this.save.bought);return this.nodes.every(t=>e.has(t.id))},el.prototype.isTerraDay=function(){return(this.save.cycle||1)===2&&!this.save.terraDown&&this.allBought()};var _startDay=el.prototype.startDay;el.prototype.startDay=function(){this._busy||(this._busy=!0,this.ensure().then(()=>{this._busy=!1;let e=this.save.cycle||1;setCycleGlobals(e,this.save),this.nodes=treeFor(e),this.leaveInterior();for(let[i,r]of Object.entries(this.humans))i!=="hero"&&(r.group.visible=!1);let t=this.stats();this.world.setTheme(e===2?"london":"base"),this.world.setExpand(e===2?Math.min(4,t.expand||0):0),this.world.house.scale.setScalar(1),this.xg&&this.scene.remove(this.xg),this.xg=new $t,this.scene.add(this.xg),this.X={},this.terraDay=this.isTerraDay(),this.terraTalked=!1,this.terra=null,this.terraDead=!1,this.terraRig&&(this.terraRig.g.visible=!1),this.weather||(this.weather=makeWeather(this)),this.weather.storm=0,this.weather.target=this.terraDay?.55:e===2&&Math.random()<.3?.35:0,this.weather.boltT=4,this.stars&&this.stars.forEach(i=>this.scene.remove(i.m)),this.stars=[],this.potionT=0,_startDay.call(this),this.setupExtras(),e===2&&this.ui.banner(`런던 ${this.save.day}일차`,this.terraDay?"":`등급 ${Oi[this.save.grade]||this.save.grade}`)}).catch(e=>{this._busy=!1,console.error(e),_startDay.call(this)}))};var _stats=el.prototype.stats;el.prototype.stats=function(){let e=_stats.call(this);return e.mineCarpet&&(e.mines*=2),e.jetRoll&&(e.rollDist+=.6),e};var _mkSched=el.prototype.makeSchedule;el.prototype.makeSchedule=function(e){if((this.save.cycle||1)!==2)return _mkSched.call(this,e);let t=this.save.grade,i=this.S||{},r=Vr2.filter(g=>G2[g]<=t&&W2[g]>0),a=r.reduce((g,f)=>G2[f]>G2[g]?f:g,"melo"),s=!(this.save.seen||[]).includes(a),o=r.reduce((g,f)=>g+W2[f],0),n=()=>{if(s&&a!=="melo"&&Math.random()<.4)return a;let g=Math.random()*o;for(let f of r)if(g-=W2[f],g<=0)return f;return"melo"},l=[2,0,4,6,1,3,5,7],u=l.slice(0,Math.min(8,e.dirs+(i.hordeDir||0))),c=()=>u[Math.random()*u.length|0],h=[],d=Math.round(e.n*(1+(i.horde||0))*(this.terraDay?1.5:1)),p=Math.round(d*.72),m=d-p;[.1,.12,.13,.15,.18,.22].forEach((g,f)=>{let _=Math.round(p*g/.9*(1+(i.waveMul||0))*(f===5?1+(i.duskMul||0):1));for(let S=0;S<_;S++)h.push({t:f*30+1+Dt(0,5),type:n(),dir:c()})});for(let g=0;g<m;g++)h.push({t:Dt(4,176),type:n(),dir:c()});if(i.packs){let g=h.length;for(let f=0;f<g;f++)if(Math.random()<i.packs){let _=h[f];_.pack=!0;let S=(i.packBig?5+i.packBig*2:2)+(Math.random()*3|0);for(let y=0;y<S;y++)h.push({t:_.t+Dt(0,.8),type:_.type,dir:_.dir,pack:!0})}}let v=(g,f,_)=>{for(let S=0;S<f;S++){let y=15+140*(S+.5)/f+Dt(-4,4),b=c();for(let E=0;E<_;E++)h.push({t:y+Dt(0,1.5),type:g,dir:b,pack:!0})}};if(i.meloRush&&v("melo",i.meloRush,30),i.sekaRush&&v("seka",i.sekaRush,20),i.budgeRush&&r.includes("budge")&&v("budge",i.budgeRush,15),i.kemelRush&&r.includes("kemel")&&v("kemel",i.kemelRush,8),t>=7){let g=Math.max(12,30-(t-7)*1.4);for(let f=60;f<172;f+=g)h.push({t:f+Dt(-3,3),type:"aspect",dir:c()})}if(t>=12){let g=1+Math.floor((t-12)/4)+(this.terraDay?1:0);for(let f=0;f<g;f++)h.push({t:115+f*14+Dt(0,6),type:"fusion",dir:c()})}if(this.terraDay)for(let g=180;g<600;g+=.45)h.push({t:g,type:n(),dir:c()});return this.save.seen=Array.from(new Set([...this.save.seen||[],...r])),h.sort((g,f)=>g.t-f.t)},el.prototype.updIntro=function(e){if(this.introT+=e,this.introT>2.6&&this.state==="intro"){let t=this.save,i=()=>{this.state="intro",this.introT=3};if(!t.storySeen){this.inp.unlock(),this.state="story",this.ui.dialog(Jc,"",!0).then(()=>{t.storySeen=!0,this.writeSave(),i()});return}if((t.cycle||1)===2&&!t.story2Seen){this.inp.unlock(),this.state="story",this.ui.dialog(PRESTIGE_STORY,"",!0).then(()=>{t.story2Seen=!0,this.writeSave(),i()});return}if((t.cycle||1)===1&&!t.napVisit&&this.allBought()&&this.humans.napoleon){t.napVisit=!0,this.writeSave(),this.napoleonVisit();return}if(this.terraDay&&!this.terraTalked){this.terraTalked=!0,this.inp.unlock(),this.state="story",(async()=>{for(let[r,a]of TERRA_DAY_TALK){let s=this.allies.find(o=>Hs[o.id]&&(Hs[o.id].short||Hs[o.id].name)===r);s&&s.h.play("cheer",1.2),await this.ui.dialog([a],r)}this.au.play("thunder",{vol:.8}),i()})();return}if(t.pendingJoin.length){this.startJoin(t.pendingJoin.shift());return}this.beginFight()}};var _beginFight=el.prototype.beginFight;el.prototype.beginFight=function(){_beginFight.call(this),this.terraDay&&this.ui.toast("끝없이 몰려옵니다. 버티세요!",!0)},el.prototype.startJoin=function(e,t={}){let i=this.humans[e],r=Hs[e],a=this.hero;this.state="join",this.inp.unlock(),t.noSave||(this.save.joined.push(e),this.writeSave());let s=r.hp*this.S.allyHp,o=Math.atan2(a.x,a.z)+Dt(-.5,.5),n=11,l={id:e,d:r,h:i,x:a.x+Math.sin(o)*n,z:a.z+Math.cos(o)*n,yaw:o+Math.PI,vx:0,vz:0,hp:s,max:s,down:!1,cd:1,tgt:null,tgtT:0,hist:[],delay:Dt(.2,.5),wob:Dt(0,6),frenzy:0,inv:0,healT:6,reviveT:0,joining:!0},u=WR+13,c=Math.hypot(l.x,l.z);c>u&&(l.x*=u/c,l.z*=u/c),i.down=0,i.downTgt=0,i.group.visible=!0,this.allies.push(l),this.joinA=l,this.joinT=0,this.joinTalk=!1,this.joinDone=t.done||null,this.au.bgm("title",1),this.ui.toast(`${r.name} (${r.role})`);let[h,d]=this.joinCam();this.camPos.copy(h),this.camLook.copy(d)},el.prototype.joinCam=function(){let e=this.joinA,t=this.hero,i=e.x-t.x,r=e.z-t.z,a=Math.hypot(i,r)||1,s=i/a,o=r/a;if(a>3.2){let l=new D(t.x-s*2.6+o*1.3,2.3,t.z-o*2.6-s*1.3),u=new D(e.x,1.35,e.z);return[l,u,5]}let n=new D((t.x+e.x)/2,1.2,(t.z+e.z)/2);return[n.clone().add(new D(o*4.2-s*.8,1.9,-s*4.2-o*.8)),n,4]},el.prototype.updJoin=function(e){let t=this.joinA,i=this.hero;this.joinT+=e;let r=i.x+1.6,a=i.z+1.6,s=r-t.x,o=a-t.z,n=Math.hypot(s,o);n>.5?(t.vx=s/n*3.4,t.vz=o/n*3.4,t.yaw=Math.atan2(s,o)):(t.vx=t.vz=0,t.yaw+=Ui(Math.atan2(i.x-t.x,i.z-t.z),t.yaw)*.1),t.x+=t.vx*e,t.z+=t.vz*e,i.yaw+=Ui(Math.atan2(t.x-i.x,t.z-i.z),i.yaw)*.08,i.vx=i.vz=0,this.syncHuman(i,e),n<=.5&&!this.joinTalk&&(this.joinTalk=!0,t.h.play("wave",1.2),this.ui.dialog($c[t.id],t.d.short||t.d.name).then(()=>{if(this.joinDone){let l=this.joinDone;return this.joinDone=null,l(t)}this.joinTalk=!1,t.joining=!1,this.au.play("grade_up",{vol:.6}),this.ui.toast(`${t.d.short||t.d.name} 합류!`),this.save.pendingJoin.length?this.startJoin(this.save.pendingJoin.shift()):this.beginFight()}))},el.prototype.napoleonVisit=function(){this.startJoin("napoleon",{noSave:!0,done:async e=>{let t=Tt("askY"),i=Tt("askN"),r=t.textContent,a=i.textContent;t.textContent="수락",i.textContent="거절";let s=await this.ui.ask(NAP_ASK);t.textContent="프레스티지",i.textContent="취소";let o=s&&await this.ui.ask(PRESTIGE_CONFIRM);if(t.textContent=r,i.textContent=a,o)return this.doPrestige();e.joining=!1,this.save.joined.push("napoleon"),this.save.prestigeReady=!0,Gs.includes("napoleon")||Gs.push("napoleon"),this.writeSave(),await this.ui.dialog(["좋소. 그럼 당분간 여기서 함께 싸우겠소.","마음이 바뀌면 언제든 말하시오. 성장 트리 오른쪽 위의 '프레스티지'를 누르면 되오."],"나폴레옹"),this.au.play("grade_up",{vol:.6}),this.ui.toast("나폴레옹 합류!"),this.beginFight()}})},el.prototype.doPrestige=function(){let e=this.save;try{localStorage.setItem(Md+"_before_prestige",JSON.stringify(e))}catch{}this.save=Object.assign(Pc(),{settings:e.settings,bestCombo:e.bestCombo,totalKills:e.totalKills,cycle:2,storySeen:!0,story2Seen:!1,joined:["napoleon"],prestiged:1}),this.writeSave(),setCycleGlobals(2,this.save),this.nodes=treeFor(2),this.state="prestige",this.inp.unlock(),this.ui.hudShow(!1),this.ui.prompt(null),this.au.bgm(null,1),this.ui.fade(!0),setTimeout(()=>{this.au.play("grade_up",{vol:1,rate:.8}),this.au.play("boom_huge",{vol:.6,rate:.7}),this.ui.banner("프레스티지","런던으로"),setTimeout(()=>{this.ui.fade(!1),this.startDay()},2600)},900)},el.prototype.prestigeFromTree=async function(){if(!await this.ui.ask(PRESTIGE_CONFIRM))return;let e=this.save;try{localStorage.setItem(Md+"_before_prestige",JSON.stringify(e))}catch{}this.save=Object.assign(Pc(),{settings:e.settings,bestCombo:e.bestCombo,totalKills:e.totalKills,cycle:2,storySeen:!0,story2Seen:!1,joined:["napoleon"],prestiged:1}),this.writeSave(),setCycleGlobals(2,this.save),this.nodes=treeFor(2),this.au.play("grade_up",{vol:1,rate:.8}),this.ui.banner("프레스티지","런던으로"),setTimeout(()=>Tt("btnNext").click(),900)};var _treeTop=Xr.prototype.treeTop;Xr.prototype.treeTop=function(e){_treeTop.call(this,e);let t=Tt("btnPrestige");t&&(t.classList.toggle("gone",!((e.save.cycle||1)===1&&e.save.prestigeReady)),t.onclick=()=>e.prestigeFromTree()),(e.save.cycle||1)===2&&(Tt("tDay").textContent=`런던 ${e.save.day}일차 아침으로`)};var mkMesh=(e,t,i=0,r=0,a=0)=>{let s=new _t(e,t);return s.position.set(i,r,a),s.castShadow=!0,s};el.prototype.densest=function(e,t,i,r=3){let a=null,s=0,o=0;for(let n of this.ens){if(n.hp<=0||n.type==="terra"||Math.hypot(n.x-e,n.z-t)>i||++o>40)continue;let l=this.near(n.x,n.z,r).length;l>s&&(s=l,a=n)}return a},el.prototype.setupExtras=function(){let e=this.S,t=this.xg,i=this.X;i.gren=3,i.met=8,i.bolt=5,i.bus=10,i.taxi=8,i.ben=60,i.bh=20,i.sh=2,i.can=3,i.sn=2,i.wt=2,i.dep=30,i.bridge=45,i.orb=0,i.kills=0,i.orbit=[60,110,160],i.c4=e.c4||0,i.ghosts=[],i.wind=!1,i.refill=[],e.mineRefill&&i.refill.push(90),e.mineRefill>1&&i.refill.push(45,135),i.orbs=[];for(let n=0;n<(e.orbs||0);n++){let l=weaponMesh("orb");t.add(l),i.orbs.push({m:l,a:n/e.orbs*Math.PI*2,hit:0})}i.saws=[];let r=new xe(.65,.65,.08,12),a=new Rt({color:13421772,metalness:1,roughness:.25});for(let n=0;n<(e.saws||0);n++){let l=mkMesh(r,e.sawFire?new Rt({color:16744448,emissive:16733440,emissiveIntensity:.8,metalness:1}):a);t.add(l),i.saws.push({m:l,a:n/e.saws*Math.PI*2})}if(i.pits=[],e.pits)for(let n=0;n<4;n++){let l=Math.PI/4+n*Math.PI/2,u=WR+5,c=e.pits>1?2:1.4,h=new _t(new qi(c,20),new Fe({color:657930}));h.rotation.x=-Math.PI/2,h.position.set(Math.cos(l)*u,.04,Math.sin(l)*u),t.add(h),i.pits.push({x:h.position.x,z:h.position.z,r:c})}if(e.laserFence){let n=new _t(new di(WR+1.3,.05,4,160),new Fe({color:16725056}));n.rotation.x=Math.PI/2,n.position.y=.6,t.add(n),i.fence=n}i.lasers=[],i.teslas=[],i.guards=[];let s=(n,l,u)=>Array.from({length:n},(c,h)=>[Math.cos(u+h/n*Math.PI*2)*l,Math.sin(u+h/n*Math.PI*2)*l]);if(s(e.laserT||0,6.2,1.1).forEach(([n,l])=>{let u=new $t;u.add(mkMesh(new xe(.45,.6,.8,10),on.dark,0,.4,0),mkMesh(new _n(.35,12,10),new Rt({color:6346751,emissive:2263295,emissiveIntensity:1}),0,1.05,0)),u.position.set(n,0,l),t.add(u),i.lasers.push({x:n,z:l,cd:Dt(0,1)})}),s(e.tesla||0,7.4,.2).forEach(([n,l])=>{let u=new $t;u.add(mkMesh(new xe(.25,.4,2.4,8),on.mid,0,1.2,0),mkMesh(new di(.45,.08,6,16),new Rt({color:13207039,metalness:1}),0,2.2,0),mkMesh(new _n(.3,10,8),new Fe({color:12103935}),0,2.6,0)),u.children[1].rotation.x=Math.PI/2,u.position.set(n,0,l),t.add(u),i.teslas.push({x:n,z:l,cd:Dt(0,1)})}),s(e.guards||0,4.2,2.6).forEach(([n,l])=>{let u=new $t,c=new Rt({color:12597547}),h=new Rt({color:1118481});u.add(mkMesh(new xe(.32,.36,1.1,10),c,0,.55,0),mkMesh(new xe(.26,.3,.75,12),h,0,1.45,0),mkMesh(new xe(.04,.04,.9,6),on.dark,.25,1.1,.3)),u.children[2].rotation.x=Math.PI/2,u.position.set(n,0,l),t.add(u),i.guards.push({x:n,z:l,cd:Dt(0,1),m:u})}),e.sniperTower){let n=mkMesh(new xe(.35,.5,2.6,8),on.mid,0,7.6,0);t.add(n),i.sniper={cd:1}}if(i.c4s=[],i.c4)for(let n=0;n<8;n++){let l=n*Math.PI/4,u=mkMesh(new ae(.6,.3,.4),new Rt({color:5592405,emissive:16711680,emissiveIntensity:.4}),Math.cos(l)*(WR+3.5),.15,Math.sin(l)*(WR+3.5));t.add(u),i.c4s.push({m:u,x:u.position.x,z:u.position.z,live:!0})}let o=this.humans.hero.mat;if(o.emissive&&o.emissive.setHex(e.exo?1714482:0),o.emissiveIntensity=e.exo?.6:1,o.metalness=e.exo?.6:.05,this.humans.hero.group.scale.setScalar(e.exo?1.08:1),e.shoulder||e.shoulderCannon){let n=new $t;n.add(mkMesh(new ae(.22,.18,.34),on.dark,0,0,0)),e.shoulderCannon&&n.add(mkMesh(new xe(.06,.06,.5,8),on.mid,.05,.08,.2).rotateX(Math.PI/2)),i.pod&&i.pod.parent&&i.pod.parent.remove(i.pod),i.pod=n;let l=this.humans.hero.info.j.chest;n.position.set(-.2,.32*this.humans.hero.H/1.78,-.12),this.humans.hero.b.chest.add(n)}else this.humans.hero.b.chest.children.filter(n=>n.userData.pod).forEach(n=>n.parent.remove(n));i.pod&&(i.pod.userData.pod=!0)},el.prototype.updExtra=function(e){let t=this.S,i=this.X,r=this.hero,a=this.t,s=this.state==="day";if(!i)return;updAllyExtras(this,e),updStars(this,e),updAllySpecial(this,e),this.updEnemyShots(e),this.weather&&(this.weather.storm=this.terra?1:this.weather.storm,updWeather(this,e),this.world.stormK=this.weather.k,this.world.flashK=this.weather.flash),this.bigBenT=Math.max(0,(this.bigBenT||0)-e);let o=t.slowAura?t.slowWide?12:6:0;for(let h of this.ens)h.def.gun&&this.sinepGun(h,e),h.def.limp&&(h.roll=Math.sin(h.phase*.5)*.14*h.run+.05,h.bob+=Math.max(0,Math.sin(h.phase*.5))*.25*h.run),o&&h.type!=="terra"&&Math.hypot(h.x-r.x,h.z-r.z)<o&&(h.slow=Math.min(h.slow,1-t.slowAura)),t.rainSlow&&h.type!=="terra"&&(h.slow=Math.min(h.slow,1-t.rainSlow)),t.fog&&(h.cd+=e*t.fog),h.frozen>0&&(h.frozen-=e,h.flash=Math.max(h.flash,.25));if(this.terraDay&&s&&a>150&&!this.terra&&!this.terraDead&&this.terraSpawn(),this.terraCam=Math.max(0,(this.terraCam||0)-e),!s)return;let n=t.dmgMul,l=Math.sqrt(this.plan.scale);if(t.grenade&&(i.gren-=e)<=0){i.gren=8*Math.pow(.65,t.grenadeFast||0);let h=1+(t.grenadeN||0);for(let d=0;d<h;d++){let p=this.densest(r.x,r.z,24)||this.nearest(r.x,r.z,24);if(!p)break;let m=p.x+(d?Dt(-3,3):0),v=p.z+(d?Dt(-3,3):0),g=3*(1+.5*(t.grenadeBig||0)),f=70*(1+(t.grenadeDmg||0))*n*(1+(t.boomAll||0));this.lob(Os.shell(),new D(r.x,1.6,r.z),{x:m,y:.2,z:v},.7,3,_=>{if(this.blast(_.x1,_.z1,g,f,"hero",{boom:1,kb:t.grenadeKb}),t.napalm&&this.addFire(_.x1,_.z1,g*.8,4,30*t.napalm),t.grenadeCluster)for(let S=0;S<4*t.grenadeCluster;S++){let y=_.x1+Dt(-4,4),b=_.z1+Dt(-4,4);setTimeout(()=>this.state==="day"&&this.blast(y,b,g*.55,f*.4,"hero",{boom:1}),150+S*70)}},10)}this.au.play("throw",{vol:.5})}if(t.orbital&&i.orbit.length&&a>i.orbit[0]){i.orbit.shift();let h=this.densest(0,0,50,5);if(h){let d=h.x,p=h.z,m=this.fx.ring(d,p,9,9,2.2,16729156,.35,!0);m.hold=!0,this.au.play("whistle",{vol:.9,rate:.7}),this.ui.toast("궤도 폭격!"),setTimeout(()=>{m.hold=!1,m.t=0,this.state==="day"&&(this.fx.beam(new D(d,80,p),new D(d,0,p),3,16773344,.4,1),this.blast(d,p,9,1500*n*l,"hero",{boom:1}),this.fx.kick(1.2),this.au.play("boom_huge",{vol:1}))},2200)}}for(let h of i.orbs){h.a+=e*2.2*(t.orbFast?2:1),h.hit-=e;let d=r.x+Math.cos(h.a)*2.1,p=r.z+Math.sin(h.a)*2.1;if(h.m.position.set(d,.55,p),h.hit<=0)for(let m of this.near(d,p,.6))m.def.fly||(this.hurt(m,28*(1+(t.orbDmg||0))*n,{from:"hero",quiet:!0,noNum:!0}),h.hit=.2)}if(t.meteor&&(i.met-=e)<=0){i.met=15;for(let h=0;h<(t.meteor>1?3:1);h++){let d=this.densest(r.x,r.z,30)||this.nearest(r.x,r.z,30);if(!d)break;let p=d.x+Dt(-2,2),m=d.z+Dt(-2,2),v=3.5*(t.meteorBig?1.5:1),g=this.fx.ring(p,m,v,v,1.2,9116415,.3,!0);g.hold=!0,setTimeout(()=>{g.hold=!1,g.t=0,this.state==="day"&&(this.fx.beam(new D(p-6,30,m-6),new D(p,0,m),1.2,9116415,.3,1),this.blast(p,m,v,260*n*(t.meteorBig?2:1),"hero",{boom:1,color:[.7,.4,1]}))},1200+h*250)}}if(t.darkBolt&&(i.bolt-=e)<=0){i.bolt=10*(t.darkBoltFast?.5:1);let h=null;for(let d of this.ens)Math.hypot(d.x-r.x,d.z-r.z)<35&&(!h||d.hp>h.hp)&&(h=d);if(h){let d=[h],p=220*(1+(t.darkBoltDmg||0))*n;if(t.darkBolt>1)for(let v of this.near(h.x,h.z,7))d.length<5&&!d.includes(v)&&d.push(v);let m=new D(h.x,30,h.z);for(let v of d){let g=new D(v.x,(v.def.fly?v.y:0)+v.def.hitY,v.z);this.fx.zap(m,g,7807999,.12),this.hurt(v,p,{from:"hero",crit:v===h}),m=g}this.au.play("zap",{vol:.7,rate:.6}),this.au.play("thunder",{vol:.35,rate:1.4})}}if(t.blackHole&&(i.bh-=e)<=0){i.bh=30;let h=this.densest(r.x,r.z,35,5);if(h){let d=new _t(new _n(1.2,20,14),new Fe({color:0})),p=this.fx.ring(h.x,h.z,9,1,4,9116415,.6);d.position.set(h.x,1.4,h.z),this.xg.add(d),i.hole={x:h.x,z:h.z,t:4,m:d},this.au.play("magic",{vol:1,rate:.5})}}if(i.hole){let h=i.hole;h.t-=e,h.m.scale.setScalar(1+.2*Math.sin(this.timeU.value*20));for(let d of this.near(h.x,h.z,9)){if(d.type==="terra")continue;let p=h.x-d.x,m=h.z-d.z,v=Math.hypot(p,m)||1;d.x+=p/v*Math.min(v,7*e),d.z+=m/v*Math.min(v,7*e),(i.hole.tick=(i.hole.tick||0)-e)<=0&&this.hurt(d,40*n,{from:"hero",quiet:!0,noNum:!0})}i.hole.tick<=0&&(i.hole.tick=.25),h.t<=0&&(this.xg.remove(h.m),this.blast(h.x,h.z,5,400*n,"hero",{boom:1,color:[.6,.3,1]}),i.hole=null)}for(let h of i.ghosts){h.t-=e;let d=this.nearest(h.x,h.z,20);if(d){let p=d.x-h.x,m=d.z-h.z,v=Math.hypot(p,m)||1;v>1.2?(h.x+=p/v*6*e,h.z+=m/v*6*e):(h.cd-=e,h.cd<=0&&(h.cd=.5,this.hurt(d,35*n,{from:"ally",quiet:!0}),this.fx.sparks({x:d.x,y:1,z:d.z},5,[.7,.5,1],4))),h.m.rotation.y=Math.atan2(p,m)}h.m.position.set(h.x,.1+Math.sin(this.timeU.value*4+h.x)*.1,h.z),h.m.children.forEach(p=>p.material.opacity=Math.min(.55,h.t*.3)),h.t<=0&&this.xg.remove(h.m)}if(i.ghosts=i.ghosts.filter(h=>h.t>0),t.shoulder&&(i.sh-=e)<=0){i.sh=t.shoulderFast?2.5:4;let h=2*t.shoulder,d=[...this.ens].filter(p=>Math.hypot(p.x-r.x,p.z-r.z)<26).sort((p,m)=>Math.hypot(p.x-r.x,p.z-r.z)-Math.hypot(m.x-r.x,m.z-r.z));for(let p=0;p<h&&d.length;p++){let m=d[p%d.length],v=55*(1+(t.shoulderDmg||0))*n;setTimeout(()=>{this.state==="day"&&(this.lob(Os.missile(),new D(r.x-.2,2,r.z),{x:m.x,y:(m.def.fly?m.y:0)+.4,z:m.z},.55,2.2,g=>{if(this.blast(g.x1,g.z1,2,v,"hero",{boom:1,air:!0,quiet:1}),t.shoulderFire&&this.addFire(g.x1,g.z1,1.6,3,25),t.shoulderCluster)for(let f=0;f<3;f++)this.blast(g.x1+Dt(-2,2),g.z1+Dt(-2,2),1.3,v*.4,"hero",{boom:1,quiet:1})},0,!0),this.au.play("missile",{vol:.3}))},p*90)}}if(t.shoulderCannon&&(i.can-=e)<=0){i.can=3;let h=this.camYaw,d=Math.sin(h),p=Math.cos(h),m=new D(r.x+d,2,r.z+p),v=new D(r.x+d*40,1.2,r.z+p*40);this.fx.beam(m,v,.45,6346751,.35,.9),this.au.play("rail",{vol:.5}),this.fx.kick(.15);for(let g of[...this.ens]){let f=g.x-r.x,_=g.z-r.z,S=f*d+_*p;S>0&&S<40&&Math.abs(f*p-_*d)<g.def.hitR+.8&&this.hurt(g,240*n,{from:"hero",kx:d,kz:p,kb:6})}}let u=this.dusk&&t.busNight;if(t.bus&&(i.bus-=e)<=0){i.bus=t.busParade?12:(t.busFast?18:25)*(u?.5:1);let h=t.busParade?[0,1,2,3,4,5,6,7]:Array.from({length:1+(t.busN||0)},()=>Math.random()*8|0);for(let d of new Set(h))this.spawnBus(d*Math.PI/4)}for(let h of i.buses||[])this.updBus(h,e);if(i.buses&&(i.buses=i.buses.filter(h=>!h.dead)),t.taxi&&(i.taxi-=e)<=0){i.taxi=t.taxiFast?7.5:15;for(let h=0;h<t.taxi;h++)this.spawnTaxi(h*Math.PI*2/t.taxi)}for(let h of i.taxis||[])this.updTaxi(h,e);if(i.taxis&&(i.taxis=i.taxis.filter(h=>!h.dead)),t.bridge&&(i.bridge-=e)<=0){i.bridge=60;let h=(Math.random()*8|0)*Math.PI/4,d=Math.cos(h)*(WR+14),p=Math.sin(h)*(WR+14),m=mkMesh(new ae(4,1,26),new Rt({color:8421504,roughness:.9}));m.rotation.y=-h+Math.PI/2,m.position.set(d,30,p),this.xg.add(m),i.slab={m,a:h,x:d,z:p,t:0},this.au.play("whistle",{vol:.8,rate:.5})}if(i.slab){let h=i.slab;if(h.t+=e,h.m.position.y=Math.max(.5,30-h.t*h.t*25),h.m.position.y<=.5&&!h.hit){h.hit=!0,this.au.play("boom_huge",{vol:.9}),this.fx.kick(1),this.fx.dust({x:h.x,z:h.z},30,4);let d=Math.cos(h.a),p=Math.sin(h.a);for(let m of[...this.ens]){let v=m.x-h.x,g=m.z-h.z,f=v*d+g*p,_=Math.abs(v*p-g*d);Math.abs(f)<13&&_<2.5+m.def.hitR&&this.hurt(m,1600*n*l,{from:"hero",crit:!0})}}h.t>4&&(this.xg.remove(h.m),i.slab=null)}if(t.bigBen&&(i.ben-=e)<=0){i.ben=t.bigBenFast?40:60;let h=t.bigBenLong?4:2;this.bigBenT=h,this.au.play("grade_up",{vol:1,rate:.45}),this.au.play("aspect_step",{vol:.6,rate:.5}),this.fx.ring(r.x,r.z,1,60,1.2,16766800,.5),this.ui.toast("빅벤 종소리!");for(let d of this.ens)d.type!=="terra"&&(d.stunT=h,t.bigBenDmg&&this.hurt(d,90*n*l,{from:"hero",quiet:!0,noNum:!0}))}let c=22*t.turretRange;for(let h of i.guards){if((h.cd-=e)>0)continue;let d=this.nearest(h.x,h.z,c);if(!d)continue;h.cd=.55/(t.guardRate?2:1)/t.turretRate;let p=d.x-h.x,m=d.z-h.z,v=Math.hypot(p,m)||1;h.m.rotation.y=Math.atan2(p,m),this.bullet(h.x,h.z,p/v,m/v,30*(1+(t.guardDmg||0))*t.turretDmg,{from:"gear",y:1.2,color:16766032,gear:!0}),this.au.play("shot_turret",{vol:.25})}for(let h of i.lasers){if((h.cd-=e)>0)continue;let d=this.nearest(h.x,h.z,c);if(!d)continue;h.cd=.7/t.turretRate;let p=d.x-h.x,m=d.z-h.z,v=Math.hypot(p,m)||1,g=p/v,f=m/v;this.fx.beam(new D(h.x,1.05,h.z),new D(h.x+g*c,1,h.z+f*c),.18,6346751,.18,1);for(let _ of[...this.ens]){let S=_.x-h.x,y=_.z-h.z,b=S*g+y*f;b>0&&b<c&&Math.abs(S*f-y*g)<_.def.hitR+.3&&this.hurt(_,45*t.turretDmg,{from:"gear",quiet:!0})}this.au.play("laser",{vol:.25,rate:.7})}for(let h of i.teslas){if((h.cd-=e)>0)continue;let d=this.near(h.x,h.z,10).slice(0,5);if(!d.length)continue;h.cd=1.2/t.turretRate;let p=new D(h.x,2.6,h.z);for(let m of d)this.fx.zap(p,new D(m.x,1,m.z),10476799,.07),this.hurt(m,38*t.turretDmg,{from:"gear",quiet:!0});this.au.play("zap",{vol:.4})}if(i.sniper&&(i.sniper.cd-=e)<=0){let h=null;for(let d of this.ens)Math.hypot(d.x,d.z)<45&&(!h||d.max>h.max)&&(h=d);if(h){i.sniper.cd=1.5/t.sniperTower;let d=new D(0,8.8,0),p=new D(h.x,(h.def.fly?h.y:0)+h.def.hitY,h.z);this.fx.beam(d,p,.06,16777164,.12,1),this.hurt(h,160*t.turretDmg,{from:"gear",crit:!0}),this.au.play("shot_robert",{vol:.3})}}if(t.wallTowers&&(t.expand||0)>=4&&(i.wt-=e)<=0){i.wt=2;for(let h=0;h<8;h++){let d=h*Math.PI/4+Math.PI/8,p=Math.cos(d)*(WR+.2),m=Math.sin(d)*(WR+.2),v=this.nearest(p,m,20);v&&this.lob(Os.shell(),new D(p,5,m),{x:v.x,y:.2,z:v.z},.6,2.5,g=>this.blast(g.x1,g.z1,2.4,80*t.turretDmg,"gear",{quiet:1}),8)}this.au.play("mortar",{vol:.4})}for(let h of i.saws){h.a+=e*(t.sawFast?1.6:.8);let d=Math.cos(h.a)*(WR+2.4),p=Math.sin(h.a)*(WR+2.4);h.m.position.set(d,.55,p),h.m.rotation.set(Math.PI/2,0,this.timeU.value*25);for(let m of this.near(d,p,.8))m.def.fly||(this.hurt(m,120*e*8*(1+(t.sawDmg||0))*t.trapDmg,{from:"trap",quiet:!0,noNum:!0}),t.sawFire&&(m.burn=Math.max(m.burn,2),m.burnD=20),Math.random()<.3&&this.fx.sparks({x:d,y:.6,z:p},3,[1,.8,.4],5))}for(let h of i.pits)for(let d of this.near(h.x,h.z,h.r))d.def.fly||d.type==="terra"||(d.def.h<1.6?(this.fx.dust({x:d.x,z:d.z},4,.6),this.hurt(d,1e6,{from:"trap",quiet:!0,noNum:!0})):t.pits>1&&!d.pitT&&(d.stunT=2,d.pitT=1));if(i.fence){i.fence.material.color.setHSL(0,1,.45+.1*Math.sin(this.timeU.value*10));for(let h of this.ens){let d=Math.hypot(h.x,h.z);Math.abs(d-(WR+1.3))<.8&&!h.def.fly&&this.hurt(h,45*e*t.trapDmg,{from:"trap",quiet:!0,noNum:!0})}}if(i.c4>0)for(let h of i.c4s)!h.live||i.c4<=0||this.near(h.x,h.z,3).length>=6&&(h.live=!1,i.c4--,h.m.visible=!1,this.blast(h.x,h.z,4.5,450*n*l,"trap",{boom:1}),setTimeout(()=>{h.live=i.c4>0,h.m.visible=h.live},8e3));if(i.refill.length&&a>i.refill[0]&&(i.refill.shift(),this.refillMines()),t.depot&&(i.dep-=e)<=0){i.dep=30;let h=mkMesh(new ae(.6,.45,.6),new Rt({color:6595712,emissive:2263842,emissiveIntensity:.6}),3.4,2,2.4);this.scene.add(h),this.pickups.push({mesh:h,x:3.4,z:2.4,heal:40*(t.depotBig?2:1),t:0})}if(t.yardSpeed&&Math.hypot(r.x,r.z)<WR&&(r.x+=r.vx*e*t.yardSpeed,r.z+=r.vz*e*t.yardSpeed),r.rollT>0){if(t.dashStrike)for(let h of this.near(r.x,r.z,1.3))h.dashed!==this.rollId&&(h.dashed=this.rollId,this.hurt(h,45*t.dashStrike*n,{from:"hero",kx:r.vx,kz:r.vz,kb:4}));t.jetRoll&&Math.random()<e*30&&(this.fx.add.add(r.x,.6,r.z,Dt(-1,1),Dt(0,1),Dt(-1,1),.4,1,.6,.2,1,.5,.1),(i.jt=(i.jt||0)-e)<=0&&(i.jt=.1,this.addFire(r.x,r.z,.9,1.8,15)))}else this.rollId=(this.rollId||0)+1},el.prototype.refillMines=function(){let e=this.gear,t=this.S;if(!t.mines)return;let i=new xe(.28,.32,.12,10),r=Zn(4872762),a=Math.max(0,t.mines-e.mines.length);for(let s=0;s<a;s++){let o=Dt(0,Math.PI*2),n=Dt(WR+2,WR+8),l=new _t(i,r);l.position.set(Math.cos(o)*n,.06,Math.sin(o)*n);let u=new _t(new _n(.05),on.glow);u.position.y=.08,l.add(u),e.root.add(l),e.mines.push({m:l,x:l.position.x,z:l.position.z,led:u})}a&&this.ui.toast("지뢰를 다시 깔았습니다")},el.prototype.spawnBus=function(e){let t=new $t,i=new Rt({color:13115434,roughness:.45});t.add(mkMesh(new ae(2.4,4,9),i,0,2.1,0),mkMesh(new ae(2.45,.7,8.6),new Rt({color:1710618,emissive:2236962}),0,1.7,0),mkMesh(new ae(2.45,.7,8.6),new Rt({color:1710618,emissive:2236962}),0,3.4,0));for(let[a,s]of[[-1.2,3],[1.2,3],[-1.2,-3],[1.2,-3]])t.add(mkMesh(new xe(.5,.5,.3,12),on.dark,a,.5,s).rotateZ(Math.PI/2));let r=60;t.position.set(Math.cos(e)*r,0,Math.sin(e)*r),t.rotation.y=Math.atan2(-Math.cos(e),-Math.sin(e)),this.xg.add(t),(this.X.buses||(this.X.buses=[])).push({m:t,a:e,r,hit:new Set,gun:0}),this.au.play("whistle",{vol:.5,rate:1.4})},el.prototype.updBus=function(e,t){let i=this.S;e.r-=26*t;let r=Math.cos(e.a)*e.r,a=Math.sin(e.a)*e.r;e.m.position.set(r,Math.abs(Math.sin(e.r))*.05,a);for(let s of this.near(r,a,3))e.hit.has(s)||s.type==="terra"||(e.hit.add(s),this.hurt(s,320*(1+(i.busDmg||0))*i.dmgMul*Math.sqrt(this.plan.scale),{from:"bus",kx:-Math.cos(e.a)+Dt(-.6,.6),kz:-Math.sin(e.a)+Dt(-.6,.6),kb:i.busKb?30:12}));if(i.busGun&&(e.gun-=t)<=0){e.gun=.15;let s=this.nearest(r,a,14);if(s){let o=s.x-r,n=s.z-a,l=Math.hypot(o,n)||1;this.bullet(r,a,o/l,n/l,20*i.dmgMul,{from:"hero",y:3.4,color:16766032})}}e.r<WR+3&&(e.dead=!0,this.xg.remove(e.m),i.busBoom?this.blast(r,a,4.5,300*i.dmgMul,"bus",{boom:1}):this.fx.dust({x:r,z:a},12,2))},el.prototype.spawnTaxi=function(e){let t=new $t,i=new Rt({color:1315860,metalness:.6,roughness:.3});t.add(mkMesh(new ae(1.7,1.3,4),i,0,.9,0),mkMesh(new ae(.5,.2,.3),new Rt({color:16766976,emissive:16757504}),0,1.65,0)),this.xg.add(t),(this.X.taxis||(this.X.taxis=[])).push({m:t,a:e,left:Math.PI*2,hit:new Set}),this.au.play("jet_run",{vol:.4,rate:.7})},el.prototype.updTaxi=function(e,t){let i=1.6;e.a+=i*t,e.left-=i*t;let r=WR+3.2,a=Math.cos(e.a)*r,s=Math.sin(e.a)*r;e.m.position.set(a,0,s),e.m.rotation.y=Math.atan2(-Math.sin(e.a),Math.cos(e.a));for(let o of this.near(a,s,2))e.hit.has(o)||o.type==="terra"||(e.hit.add(o),this.hurt(o,200*(1+(this.S.busDmg||0))*this.S.dmgMul*Math.sqrt(this.plan.scale),{from:"bus",kx:Math.cos(e.a),kz:Math.sin(e.a),kb:this.S.busKb?24:10}));e.left<=0&&(e.dead=!0,this.xg.remove(e.m))},el.prototype.sinepGun=function(e,t){if(e.hp<=0||e.stunT>0)return;if(e.gunCD=(e.gunCD??Dt(1,2))-t,e.burst>0){if(e.bT=(e.bT||0)-t,e.bT<=0&&e.tg){e.bT=.09,e.burst--;let a=e.x+Math.sin(e.yaw)*.6,s=e.z+Math.cos(e.yaw)*.6,o=e.tg.x-a+Dt(-.6,.6),n=e.tg.z-s+Dt(-.6,.6),l=Math.hypot(o,n)||1;this.bullet(a,s,o/l,n/l,e.def.atk*Math.sqrt(this.plan.scale)*(e.weakT>0?.6:1),{from:"enemy",y:1.45,spd:34,life:.6,color:16727088,size:1.2}),this.sndThrottle<=0&&(this.au.play("gatling",{vol:.35}),this.sndThrottle=.04)}e.slow=Math.min(e.slow,.25);return}if(e.gunCD>0)return;let i=null,r=15;for(let a of[this.hero,...this.allies]){if(a.down||a.joining)continue;let s=Math.hypot(a.x-e.x,a.z-e.z);s<r&&(r=s,i=a)}i&&(e.tg=i,e.burst=6,e.gunCD=e.def.rate*Dt(.9,1.2),e.yaw=Math.atan2(i.x-e.x,i.z-e.z))},el.prototype.updEnemyShots=function(e){let t=this.fx.bullets.list,i=[this.hero,...this.allies].filter(a=>!a.down&&!a.joining);for(let a of t)if(!(a.from!=="enemy"||a.life<=0)){for(let s of i)if(Math.hypot(s.x-a.x,s.z-a.z)<.6){this.hitHuman(s,a.dmg,null),a.life=-1;break}if(a.life>0){let s=Math.hypot(a.x,a.z),o=Math.floor((Math.atan2(a.z,a.x)+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8,n=this.world.walls[o];Math.abs(s-WR)<.45&&n.hp>0&&a.born>WR&&(this.hitWall(n,a.dmg*.5,null),a.life=-1),Math.abs(a.x)<2.3&&Math.abs(a.z)<2.1&&(this.hitHouse(a.dmg*.5),a.life=-1)}a.born===void 0&&(a.born=Math.hypot(a.x,a.z))}let r=this.emis||(this.emis=[]);for(let a of r){a.t+=e;let s=a.tg,o=s.x??0,n=s.z??0,l=(s.down===void 0,1),u=o-a.x,c=l-a.y,h=n-a.z,d=Math.hypot(u,c,h)||1,p=13;a.vx=jt(a.vx,u/d*p,2.2,e),a.vy=jt(a.vy,c/d*p,2.2,e),a.vz=jt(a.vz,h/d*p,2.2,e),a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.mesh.position.set(a.x,a.y,a.z),a.mesh.lookAt(a.x+a.vx,a.y+a.vy,a.z+a.vz),Math.random()<.7&&this.fx.smoke.add(a.x,a.y,a.z,0,.3,0,.5,.75,.75,.8,.5,.25,.7);let m=d<1.2||a.t>5||a.y<.2;for(let v of i)Math.hypot(v.x-a.x,v.z-a.z)<1&&Math.abs(a.y-1)<1.2&&(m=!0);if(m){a.dead=!0,this.scene.remove(a.mesh),this.fx.explode({x:a.x,y:a.y,z:a.z},.8,[.5,.7,1]),this.au.play("kill_m",{vol:.5});for(let g of i)Math.hypot(g.x-a.x,g.z-a.z)<2.2&&this.hitHuman(g,a.dmg,null);let v=Math.hypot(a.x,a.z);if(Math.abs(v-WR)<2){let g=Math.floor((Math.atan2(a.z,a.x)+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;this.hitWall(this.world.walls[g],a.dmg,null)}Math.abs(a.x)<3&&Math.abs(a.z)<3&&this.hitHouse(a.dmg*.6)}}this.emis=r.filter(a=>!a.dead)},el.prototype.custEnemy=function(e,t,i){if(e.type==="terra")return this.updTerra(e,t);let r=e.def;if(e.stunT>0){e.phase+=t*3;return}e.orb=e.orb??Math.atan2(e.z,e.x),e.orbR=e.orbR??Dt(19,25);let a=Math.hypot(e.x,e.z),s=e.orbR;e.orb+=t*.22*(e.seed>.5?1:-1);let o=Math.cos(e.orb)*s,n=Math.sin(e.orb)*s,l=o-e.x,u=n-e.z,c=Math.hypot(l,u)||1,h=e.spd*e.slow;e.vx=jt(e.vx,l/c*h,2,t),e.vz=jt(e.vz,u/c*h,2,t),e.x+=(e.vx+e.kbx)*t,e.z+=(e.vz+e.kbz)*t,e.kbx=jt(e.kbx,0,5,t),e.kbz=jt(e.kbz,0,5,t),e.y=jt(e.y,r.fly+Math.sin(this.timeU.value*1.3+e.seed*9)*.6,2,t),e.run=1,e.phase+=t*5;let d=Math.atan2(e.vx,e.vz);if(e.yaw+=Ui(d,e.yaw)*(1-Math.exp(-3*t)),e.roll=jt(e.roll,-Ui(d,e.yaw)*1.2,3,t),e.pitch=jt(e.pitch,0,3,t),this.state==="day"&&(e.cd-=0)<=0&&a<30){e.cd=r.rate*Dt(.85,1.2);let p=i.length?i:[];for(let m=0;m<2;m++){let v=Math.random()<.25||!p.length?{x:Dt(-1,1),z:Dt(-1,1)}:p[Math.random()*p.length|0],g=Os.missile();g.traverse(y=>y.isMesh&&(y.material=new Rt({color:6346751,emissive:2263295,emissiveIntensity:1}))),this.scene.add(g);let f=m?1:-1,_=e.x+Math.cos(e.yaw)*f*1.2,S=e.z-Math.sin(e.yaw)*f*1.2;this.emis.push({mesh:g,x:_,y:e.y,z:S,vx:Math.sin(e.yaw)*6,vy:2,vz:Math.cos(e.yaw)*6,tg:v,t:0,dmg:r.atk*Math.sqrt(this.plan.scale)*(e.weakT>0?.6:1)})}this.au.play("missile",{vol:.35})}},el.prototype.climb=function(e,t,i){e.climbing=(e.climbing||0)+t*1.6;let r=Math.min(1,e.climbing);if(e.y=Math.sin(r*Math.PI)*2.3,e.pitch=-.9*Math.sin(r*Math.PI),e.climbing>.35&&i>WR-.8){let a=(WR-.9)/i;e.x+=(e.x*a-e.x)*Math.min(1,t*3),e.z+=(e.z*a-e.z)*Math.min(1,t*3)}return i<WR-.6&&(e.inside=!0,e.climbing=0,e.y=0,e.pitch=0),this.sndThrottle<=0&&Math.random()<.1&&(this.au.play("skitter",{vol:.35}),this.sndThrottle=.08),!0},el.prototype.bulletFx=function(e,t){let i=this.S;if(e.from==="hero"){if(e.curse&&curseEnemy(this,t,3,.2*e.curse),e.freeze&&(t.slow=Math.min(t.slow,.6),t.slowT=Math.max(t.slowT||0,1.5),t.frozen=1.5),e.splash)for(let r of this.near(t.x,t.z,e.splash))r!==t&&this.hurt(r,e.dmg*.4,{from:"hero",quiet:!0,noNum:!0,chain:!0});if(e.splash&&this.fx.ring(t.x,t.z,.2,e.splash,.2,6346751,.8),e.blast){this.fx.explode({x:t.x,y:(t.def.fly?t.y:0)+.5,z:t.z},.45,[1,.6,.25]);for(let r of this.near(t.x,t.z,e.blast))r!==t&&this.hurt(r,e.dmg*.6,{from:"hero",quiet:!0,noNum:!0,chain:!0});(this.sndB=this.sndB||0)<this.timeU.value-.08&&(this.sndB=this.timeU.value,this.au.play("kill_s",{vol:.3,rate:1.3}))}if(e.shatter&&!e.child){let r=e.shatter>1?5:3;for(let a=0;a<r;a++){let s=Math.random()*Math.PI*2,o=this.bullet(t.x+Math.sin(s)*(t.def.hitR+.2),t.z+Math.cos(s)*(t.def.hitR+.2),Math.sin(s),Math.cos(s),e.dmg*.35,{from:"hero",y:(t.def.fly?t.y:0)+t.def.hitY,life:.2,size:.6});o.child=!0,o.hit.push(t)}}}},el.prototype.homing=function(e,t){let i=this.nearest(e.x+e.vx*.08,e.z+e.vz*.08,9,u=>!e.hit.includes(u));if(!i)return;let r=Math.hypot(e.vx,e.vz),a=i.x-e.x,s=i.z-e.z,o=Math.hypot(a,s)||1,n=Math.min(1,t*6*e.homing);if((a*e.vx+s*e.vz)/(o*r)<.2)return;e.vx+=(a/o*r-e.vx)*n,e.vz+=(s/o*r-e.vz)*n;let l=Math.hypot(e.vx,e.vz)||1;e.vx*=r/l,e.vz*=r/l,e.ry=Math.atan2(e.vx,e.vz)},el.prototype.onKill2=function(e,t){let i=this.S,r=this.hero;if(this.X&&this.X.kills++,e.curseT>0&&(i.lifeDrain&&t.from!=="gear"&&(r.hp=Math.min(r.max,r.hp+i.lifeDrain)),i.curseSpread||e.curseBy)){for(let a of this.near(e.x,e.z,3))curseEnemy(this,a,3,.25);e.curseBy&&(this.fx.ring(e.x,e.z,.3,3,.4,9116415,.9),this.blast(e.x,e.z,3,60*i.allyDmg,"ally",{quiet:1,color:[.5,.2,.9]}))}if(i.freezeBurst&&e.frozen>0){this.fx.sparks({x:e.x,y:1,z:e.z},14,[.7,.9,1],7);for(let a of this.near(e.x,e.z,2.5))this.hurt(a,30*i.dmgMul,{from:"hero",quiet:!0,chain:!0}),a.slow=Math.min(a.slow,.5),a.slowT=1.5,a.frozen=1.5}if(i.soulStorm&&t.from==="hero"){let a=this.nearest(e.x,e.z,9,s=>s!==e);a&&(this.fx.beam(new D(e.x,1,e.z),new D(a.x,1,a.z),.1,11896063,.25,.9),this.hurt(a,40*i.dmgMul,{from:"hero",quiet:!0,chain:!0}))}if(i.ghosts&&this.X&&this.X.kills%10===0&&this.X.ghosts.length<6){let a=new $t,s=new Fe({color:11896063,transparent:!0,opacity:.55,blending:un,depthWrite:!1});a.add(mkMesh(new xe(.28,.2,1.2,10),s,0,.8,0),mkMesh(new _n(.24,10,8),s.clone(),0,1.6,0)),this.xg.add(a),this.X.ghosts.push({m:a,x:e.x,z:e.z,t:20,cd:0})}if(this.combo>0){if(i.teaTime&&this.combo%100===0){for(let a of[r,...this.allies])a.down||(a.hp=Math.min(a.max,a.hp+a.max*(i.teaTime>1?.5:.3)));this.ui.toast("티타임! 체력 회복"),this.au.play("ricecooker",{vol:.6})}if(i.fear&&this.combo%25===0){let a=i.fear>1?16:8;this.fx.ring(r.x,r.z,1,a,.6,7807999,.6);for(let s of this.near(r.x,r.z,a))s.type!=="terra"&&s.beh!=="aspect"&&(s.fearT=3,i.fearDmg&&this.hurt(s,25*i.dmgMul,{from:"hero",quiet:!0}))}}},el.prototype.killGoldMul=function(e,t){let i=this.S,r=1;return CYC()===2&&(r*=CYC2_GOLD),t.from==="bus"&&i.busGold&&(r*=1+i.busGold),t.from==="trap"&&i.trapGold&&(r*=1+i.trapGold),t.boom&&i.boomGold&&(r*=1+i.boomGold),r},el.prototype.terraShot=function(e,t,i){let r=this.terra;if(!r)return 30;let a=this.hero,s=r.x-a.x,o=r.z-a.z,n=Math.hypot(s,o)||1;return e.set(a.x-s/n*6,4.5,a.z-o/n*6),t.set(r.x,14,r.z),2.5};var _yi=yi;yi=function(e){if(e==="plasma"){let t=new $t,i=new Rt({color:6346751,emissive:2263295,emissiveIntensity:1.2});return t.add(fe(.07,.1,.56,Vt.white,0,.03,.12),fe(.05,.14,.06,Vt.gun2,0,-.07,.12),Bn(.03,.3,i,0,.04,.48),fe(.08,.03,.3,i,0,.1,.1)),Yn(t,.62)}if(e==="rocket"){let t=new $t,i=new $t;for(let a=0;a<6;a++){let s=a/6*Math.PI*2;i.add(Bn(.028,.55,Vt.gun2,Math.cos(s)*.07,Math.sin(s)*.07,0))}i.position.set(0,.04,.45),t.add(i,fe(.2,.2,.32,Vt.red,0,.03,.05),fe(.1,.12,.12,Vt.gun,.12,-.05,0)),t.userData.spin=i;let r=Yn(t,.78);return r.userData.spin=i,r}return _yi(e)};var bd=document.getElementById("cv"),Jn=new Gr,$n=new Xr(Jn),Ze=new qr(bd),Le=new el(bd,$n,Jn,Ze);window.__game=Le;var Kn=!1;async function Px(){let e=0,t=0,i=()=>$n.loading(e*.75+t*.25),r=Le.save.settings;Jn.vol.master=r.master,Jn.vol.bgm=r.bgm,Jn.vol.sfx=r.sfx,await Promise.all([Le.load(n=>{e=n,i()}),Jn.init(n=>{t=n,i()})]),$n.loading(1),Le.state="title",Le.world.setTime(.35,0,0),requestAnimationFrame(wd),$n.hideLoading();let a=document.getElementById("tapStart");a.classList.add("on"),await new Promise(n=>a.onclick=n),a.classList.remove("on"),Jn.resume(),Jn.bgm("title",1);let s=Le.save,o=s.day>1||s.bought.length>0||s.gold>0||(s.cycle||1)>1||!!s.prestiged;await $n.title(o)==="new"&&Le.resetSave(),Jn.vol.master=Le.save.settings.master,Jn.applyVol(),Ze.lock(),Le.startDay()}$n.onSkill=e=>{Ze[e]=!0},Ze.onPause=()=>{["day","clear"].includes(Le.state)&&(Kn=!Kn,document.getElementById("pause").classList.toggle("on",Kn),Kn?Ze.unlock():Ze.lock())};var Ic=0;document.addEventListener("fullscreenchange",()=>{Ic=performance.now()}),Ze.onUnlock=()=>{if(!(!["day","clear"].includes(Le.state)||Kn)){if(performance.now()-Ic<1500||document.fullscreenElement&&performance.now()-Ic<3e3){setTimeout(()=>{!Ze.locked&&!Kn&&Ze.lock()},50);return}Ze.onPause()}},Ze.wantLock=()=>!Kn&&["day","clear","intro"].includes(Le.state),document.getElementById("vbtn").onclick=()=>{Ze.viewPressed=!0},setInterval(()=>{document.getElementById("lockHint").classList.toggle("on",!Ze.locked&&!Kn&&["day","clear"].includes(Le.state))},200),document.getElementById("btnPause").onclick=()=>Ze.onPause(),document.getElementById("pResume").onclick=()=>Ze.onPause(),document.getElementById("pSet").onclick=()=>$n.settings(Le),document.getElementById("btnSet").onclick=()=>$n.settings(Le);var Ed=async e=>{if(await $n.ask(e)){Le.writeSave(),Ze.unlock();try{document.fullscreenElement&&await document.exitFullscreen()}catch{}location.reload()}};document.getElementById("pExit").onclick=()=>Ed("타이틀로 나갈까요? 오늘 전투는 처음부터 다시 하게 됩니다."),document.getElementById("tExit").onclick=()=>Ed("타이틀로 나갈까요? 지금까지 찍은 성장 트리는 저장됩니다."),document.getElementById("tSet").onclick=()=>$n.settings(Le),document.addEventListener("visibilitychange",()=>{document.hidden&&["day","clear"].includes(Le.state)&&!Kn&&Ze.onPause()});var Sd=performance.now();function wd(e){let t=(e-Sd)/1e3;Sd=e,requestAnimationFrame(wd);try{Kn?Le.render(0):Le.update(t)}catch(i){if(console.error("frame error",i),window.__showErr&&__showErr(i),Le.state==="defeat"&&!Le.defDone&&(Le.defErrT=(Le.defErrT||0)+t)>1.5)try{Le.defDone=!0,Le.endDay(!0)}catch(r){console.error(r)}}}Px().catch(e=>{console.error(e),document.getElementById("loadTxt").textContent="불러오기에 실패했습니다: "+e.message});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */window.__dbg={On,Hs,Xc,sl2,treeFor,buildTerra,WRget:()=>WR,poseTerra};

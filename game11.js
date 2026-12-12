var gn=["shot_pistol","shot_smg","shot_shotgun","shot_rifle","shot_lmg","shot_minigun","shot_robert","shot_turret","kill_s","kill_m","kill_l","boom","boom_huge","hit1","hit2","hit3","crit","punch","whoosh","coin","combo","reload","roll","hurt","shield","wall_hit","wall_break","house_hit","herb_drop","herb_pick","revive","downed","ui_click","ui_node","grade_up","tick","settle_total","melo_hop","seka_step","wild_roar","wild_slam","luna_flap","luna_dive","jet_run","jet_bite","aspect_step","aspect_slam","aspect_cry","cleaver","swatter","ricecooker","laser","throw","brick","mortar","flame","rail","whistle","zap","mine","j_morning","j_dusk","j_clear","j_defeat"],Dl={coin:6,hit1:5,hit2:5,hit3:5,shot_minigun:4,shot_smg:4,shot_lmg:4,shot_turret:4,kill_s:6,kill_m:4,melo_hop:3,seka_step:3,jet_bite:3,luna_flap:3,punch:3,tick:2},Nl=["title","day","aspect","sleep","tree","terra"],sc=class{constructor(){this.buf={},this.voices={},this.vol={master:.9,bgm:.7,sfx:.9},this.ctx=null,this.cur=null,this.els={},this.gains={},this.lastT={}}async init(e){let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination);let i=this.ctx.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=4,i.attack.value=.003,i.release.value=.15,this.sfxBus=this.ctx.createGain(),this.sfxBus.connect(i),i.connect(this.master),this.bgmBus=this.ctx.createGain(),this.bgmBus.connect(this.master),this.applyVol();let r=0;await Promise.all(gn.map(async s=>{try{let o=await(await fetch(`assets/a/${s}.mp3`)).arrayBuffer();this.buf[s]=await new Promise((n,l)=>this.ctx.decodeAudioData(o,n,l))}catch{}r++,e&&e(r/gn.length)}));let a={title:"bgm_title",day:"bgm_day",aspect:"bgm_aspect",sleep:"bgm_sleep",tree:"bgm_tree",terra:"bgm_terra"};for(let s of Nl){let o=document.createElement("audio");o.src=`assets/a/${a[s]}.mp3`,s==="terra"&&(o.onerror=()=>{o.onerror=null,o.src="assets/a/bgm_aspect.mp3"}),o.loop=!0,o.preload="auto",o.crossOrigin="anonymous";let n=this.ctx.createMediaElementSource(o),l=this.ctx.createGain();l.gain.value=0,n.connect(l),l.connect(this.bgmBus),this.els[s]=o,this.gains[s]=l}}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}applyVol(){this.ctx&&(this.master.gain.value=this.vol.master,this.sfxBus.gain.value=this.vol.sfx,this.bgmBus.gain.value=this.vol.bgm)}play(e,t={}){let i=this.buf[e];if(!i||!this.ctx)return;let r=this.ctx.currentTime,a=Dl[e]||8,s=this.voices[e]||(this.voices[e]=[]);for(;s.length&&s[0].end<r;)s.shift();if(s.length>=a){let h=s.shift();try{h.g.gain.setTargetAtTime(0,r,.01),h.s.stop(r+.05)}catch{}}let o=this.ctx.createBufferSource();o.buffer=i;let n=t.rate??1,l=t.vary??.06;o.playbackRate.value=n*(1+(Math.random()*2-1)*l);let u=this.ctx.createGain();u.gain.value=(t.vol??1)*(s.length?1/Math.sqrt(s.length+1):1);let c=o;if(t.pan!==void 0&&this.ctx.createStereoPanner){let h=this.ctx.createStereoPanner();h.pan.value=Math.max(-1,Math.min(1,t.pan)),c.connect(h),c=h}c.connect(u),u.connect(this.sfxBus),o.start(r+(t.delay||0)),s.push({s:o,g:u,end:r+i.duration/o.playbackRate.value})}bgm(e,t=1.5){if(!this.ctx||this.cur===e)return;let i=this.ctx.currentTime;for(let r of Nl){let a=this.gains[r].gain,s=this.els[r];a.cancelScheduledValues(i),a.setValueAtTime(a.value,i),r===e?(s.paused&&(r!=="aspect"&&(s.currentTime=0),s.play().catch(()=>{})),a.linearRampToValueAtTime(1,i+t)):(a.linearRampToValueAtTime(0,i+t),setTimeout(()=>{this.cur!==r&&s.pause()},t*1e3+100))}this.cur=e}duck(e,t=.3){if(!this.ctx)return;let i=this.bgmBus.gain,r=this.ctx.currentTime;i.cancelScheduledValues(r),i.setValueAtTime(i.value,r),i.linearRampToValueAtTime(this.vol.bgm*e,r+.05),i.linearRampToValueAtTime(this.vol.bgm,r+t+.5)}},ut={melo:{name:"멜로",h:.95,hp:30,spd:3,atk:5,rate:1,gold:1,r:.6,hitY:.55,hitR:.62,herb:.01,grade:0,w:10,cap:260},seka:{name:"세카",h:2.3,hp:45,spd:3.8,atk:7,rate:1,gold:2,r:.45,hitY:1.6,hitR:.6,herb:.012,grade:1,w:6,cap:160},wild:{name:"와일드",h:2.1,hp:220,spd:2.6,atk:30,rate:2.4,gold:7,r:1.05,hitY:1.1,hitR:1.1,herb:.03,grade:2,w:1.6,cap:70},luna:{name:"루나",h:1,hp:40,spd:6,atk:8,rate:1.5,gold:4,r:.7,hitY:.55,hitR:.85,herb:.015,grade:3,w:3,cap:90,fly:2.6},jet:{name:"제트",h:1.15,hp:70,spd:10,atk:3,rate:.25,gold:6,r:.8,hitY:.6,hitR:.85,herb:.02,grade:4,w:2.5,cap:90},aspect:{name:"어스팩트",h:4.6,hp:4e3,spd:1.6,atk:150,rate:4,gold:120,r:3,hitY:2.4,hitR:3,herb:.25,grade:6,w:0,cap:8}},vn=["melo","seka","wild","luna","jet","aspect"],Ea=[{id:"fist",name:"맨주먹",dmg:16,int:.3,melee:!0},{id:"pistol",name:"권총",dmg:14,int:.24,spread:.03,mag:12,rel:1,pose:"pistol"},{id:"smg",name:"기관단총",dmg:10,int:.085,spread:.08,mag:35,rel:1.4,pose:"rifle"},{id:"shotgun",name:"산탄총",dmg:10,int:.62,spread:.24,mag:6,rel:1.6,pellets:7,pose:"rifle"},{id:"rifle",name:"돌격소총",dmg:21,int:.105,spread:.04,mag:30,rel:1.4,pose:"rifle"},{id:"lmg",name:"경기관총",dmg:24,int:.075,spread:.06,mag:100,rel:2.4,pose:"heavy"},{id:"minigun",name:"미니건",dmg:22,int:.04,spread:.08,mag:300,rel:2.8,pose:"heavy",spin:.35}],ai={hero:{name:"주인공",model:"hero",h:1.78,hp:100},robert:{name:"로버트박",model:"robert",h:1.8,hp:120,role:"어택커",grade:1,slot:-1.05},mandu:{name:"김만두",model:"mandu",h:1.8,hp:320,role:"탱커",grade:2,slot:.45},chunja:{name:"박춘자",model:"chunja",h:1.48,hp:120,role:"힐러·서포터",grade:3,slot:-1.75},taesik:{name:"왕태식",model:"taesik",h:1.76,hp:160,role:"중거리 딜러",grade:4,slot:1.75},alien:{name:"에일리언 깔롱쌀롱 2세",model:"alien",h:1.5,hp:100,role:"원거리 마법",grade:5,slot:1.05}},Ir=["robert","mandu","chunja","taesik","alien"],ki=["0","I","II","III","IV","V","VI","VII","VIII","IX","X"],Aa=e=>[1,1.2,1.4,1.7,2,2.4,3][e]??3+(e-6)*.25,nc=e=>[40,150,420,950,1900,3400][e]??Math.round(3400*Math.pow(1.9,e-5)),zl=e=>["시작","로버트박 합류 · 세카 등장","김만두 합류 · 와일드 등장","박춘자 합류 · 루나 등장","왕태식 합류 · 제트 등장","깔롱쌀롱 2세 합류","어스팩트 등장"][e]||"적이 더 많고 단단해짐";function _n(e,t){let i=Math.round(40*Math.pow(1.12,e-1)*(t>=7?1+(t-6)*.15:1)),r=Math.pow(1.06,e-1);return{n:i,scale:r,dirs:e<=2?1:e<=4?2:e<=6?3:4}}var _=(e,t,i)=>({name:e,desc:t,fx:i}),Ra=[{id:"shoot",name:"사격",base:22,color:"#ff8a3d",sub:["화력","탄환 변형"],root:_("권총","맨주먹 대신 권총을 듭니다.",{weapon:1}),A:[[_("기관단총","총이 기관단총으로 바뀝니다. 연사가 아주 빨라집니다.",{weapon:2})],[_("산탄총","총이 산탄총으로 바뀝니다. 한 번에 7발이 퍼집니다.",{weapon:3}),_("묵직한 탄","총알 피해 +25%, 맞은 적이 더 크게 밀려납니다.",{dmgMul:.25,knock:.5})],[_("돌격소총","총이 돌격소총으로 바뀝니다.",{weapon:4}),_("속사","연사 속도 +25%.",{rateMul:.25}),_("약점 조준","치명타 확률 +8%.",{crit:.08})],[_("경기관총","총이 경기관총으로 바뀝니다. 탄창 100발.",{weapon:5}),_("강철 탄두","총알 피해 +30%.",{dmgMul:.3}),_("급소 파괴","치명타 피해 2배 → 3배.",{critMul:1}),_("빠른 장전","재장전 시간 절반.",{relMul:-.5})],[_("미니건","총이 미니건으로 바뀝니다. 총알 비가 쏟아집니다.",{weapon:6}),_("과열 사격","연사 속도 +30%.",{rateMul:.3}),_("철갑탄","총알 피해 +35%.",{dmgMul:.35}),_("사냥꾼의 눈","치명타 확률 +10%.",{crit:.1}),_("무한 탄띠","재장전 없이 계속 쏩니다.",{infAmmo:1})]],Bv:[[_("굵은 총알","총알이 굵고 밝아지며 피해 +20%.",{bulletSize:.5,dmgMul:.2})],[_("관통탄","총알이 적 1마리를 꿰뚫습니다.",{pierce:1}),_("연쇄 폭발","처치한 적이 터지며 주변에 피해를 줍니다.",{boom:2.2})],[_("두 갈래 탄","총알이 2갈래로 갈라집니다.",{split:1}),_("큰 폭발","연쇄 폭발 범위 +50%.",{boom:1.1}),_("이중 관통","관통 +1.",{pierce:1})],[_("세 갈래 탄","총알이 3갈래로 갈라집니다.",{split:1}),_("도탄","총알이 맞은 뒤 다음 적으로 튑니다.",{ricochet:1}),_("화염탄","맞은 적에 불이 붙습니다.",{fire:8}),_("폭발 강화","연쇄 폭발 피해 2배.",{boomDmg:1})],[_("전기탄","맞은 적 주변 3마리에게 번개가 튑니다.",{shock:3}),_("네 갈래 탄","총알이 4갈래로 갈라집니다.",{split:1}),_("이중 도탄","도탄 +1.",{ricochet:1}),_("맹렬한 불길","화염 피해 2배.",{fire:8}),_("초대형 폭발","연쇄 폭발 범위 +60%.",{boom:1.6})]],ends:[_("탄막 폭풍","스킬 버튼: 10초 동안 주인공 주변에 총알이 회오리칩니다. 하루 3번.",{barrage:1}),_("관통 빔","스킬 버튼: 일직선의 모든 적을 꿰뚫는 빔을 쏩니다. 20초마다.",{beam:1})]},{id:"surv",name:"생존",base:26,color:"#5ad17a",sub:["기동","버티기"],root:_("강철 체력","주인공 체력 +50%.",{hpMul:.5}),A:[[_("구르기 2연속","구르기를 연속 2번 할 수 있습니다.",{rollCharges:1})],[_("질주","이동 속도 +20%.",{speedMul:.2}),_("구르기 충격파","구르기가 끝날 때 주변 적을 날려 버립니다.",{rollShock:1})],[_("불꽃 발자국","달린 자리에 불꽃 길이 남아 적을 태웁니다.",{fireTrail:1}),_("가벼운 몸","구르기 대기 시간 -40%.",{rollCD:-.4}),_("바람 걸음","이동 속도 +15%.",{speedMul:.15})],[_("거대 충격파","구르기 충격파 범위 2배.",{rollShock:1}),_("지옥불 발자국","불꽃 길 피해 2배.",{fireTrail:1}),_("잔상","구르기 무적 시간 +0.3초.",{rollIframe:.3}),_("구르기 3연속","구르기 +1회.",{rollCharges:1})],[_("번개 걸음","이동 속도 +20%.",{speedMul:.2}),_("충격파 피해","충격파 피해 3배.",{rollShockDmg:2}),_("불의 고리","구르기 끝에 불꽃 고리가 퍼집니다.",{fireRing:1}),_("순간 회피","구르기 대기 시간 -30%.",{rollCD:-.3}),_("질풍","구르기 거리 +50%.",{rollDist:.5})]],Bv:[[_("보호막","20초마다 피해를 1번 막는 보호막이 몸을 감쌉니다.",{shield:1})],[_("빠른 회복","체력 회복 속도 2배.",{regenMul:1}),_("두꺼운 피부","주인공 체력 +40%.",{hpMul:.4})],[_("분노","체력이 30% 아래면 붉게 빛나며 공격 속도 2배.",{rage:1}),_("이중 보호막","보호막 2겹.",{shield:1}),_("강철 몸","주인공 체력 +40%.",{hpMul:.4})],[_("흡혈","적을 처치할 때마다 체력 2 회복.",{leech:2}),_("즉시 회복","피격 후 회복 대기 5초 → 2초.",{regenDelay:-3}),_("반사 보호막","보호막이 깨질 때 주변 적을 날립니다.",{shieldBlast:1}),_("강철 뼈","받는 피해 -20%.",{armor:.2})],[_("삼중 보호막","보호막 3겹.",{shield:1}),_("대흡혈","흡혈 3배.",{leech:4}),_("불굴","받는 피해 -20%.",{armor:.2}),_("거인의 체력","주인공 체력 +60%.",{hpMul:.6}),_("광분","분노 때 이동 속도도 +40%.",{rageSpeed:1})]],ends:[_("불사","하루 한 번, 쓰러지면 폭발과 함께 일어납니다.",{undying:1}),_("폭주","콤보 50부터 몸에 불꽃을 두르고 공격·이동이 폭주합니다.",{frenzy:1})]},{id:"ally",name:"동료",base:30,color:"#4fb6ff",sub:["협공","지원"],minGrade:1,root:_("팀워크","조력자 공격력·체력 +30%.",{allyDmg:.3,allyHp:.3}),A:[[_("표식","주인공이 맞힌 적에 표식이 붙어 조력자 피해 +40%.",{mark:1})],[_("로버트박: 관통 저격","로버트박의 총알이 적 3마리를 꿰뚫습니다.",{robPierce:1}),_("연계 사격","주인공이 처치하면 조력자들이 2초간 연사.",{allyFrenzy:1})],[_("김만두: 회전 베기","김만두가 식칼을 휘둘러 주변 전체를 벱니다.",{manduSpin:1}),_("맹공","조력자 공격력 +40%.",{allyDmg:.4}),_("로버트박: 헤드샷","로버트박 치명타 확률 40%.",{robCrit:1})],[_("박춘자: 왕파리채","박춘자의 파리채가 2배로 커집니다.",{chunjaBig:1}),_("왕태식: 철근 묶음","왕태식이 철근 묶음을 던져 3곳에 떨어집니다.",{taesikBundle:1}),_("김만두: 도발","김만두 근처 적이 김만두만 노립니다.",{manduTaunt:1}),_("총동원","조력자 공격 속도 +30%.",{allyRate:.3})],[_("깔롱쌀롱: 연쇄 레이저","레이저가 2번 더 튑니다.",{alienChain:2}),_("박춘자: 밥솥 폭탄","밥솥 회복 때 주변 적이 뜨거운 김에 데입니다.",{chunjaBomb:1}),_("왕태식: 시멘트 포대","떨어진 자리에 시멘트가 굳어 적이 느려집니다.",{taesikSlow:1}),_("로버트박: 연발","로버트박이 2발씩 쏩니다.",{robDouble:1}),_("전우애","조력자 공격력 +50%.",{allyDmg:.5})]],Bv:[[_("약초 2배","약초가 나올 확률 2배.",{herbMul:1})],[_("약초 던지기","멀리서도 약초를 던져 살릴 수 있습니다.",{herbThrow:1}),_("질긴 동료","조력자 체력 +50%.",{allyHp:.5})],[_("복수의 폭발","조력자가 쓰러진 자리에서 큰 폭발이 일어납니다.",{corpseBlast:1}),_("든든한 부활","부활 체력 50% → 100%.",{reviveFull:1}),_("약초 3배","약초 확률 +100%.",{herbMul:1})],[_("응원","조력자가 근처에 있으면 주인공 공격력 +15%.",{cheer:.15}),_("철벽 동료","조력자 받는 피해 -30%.",{allyArmor:.3}),_("빠른 부활","약초 먹이는 시간 1초 → 0.3초.",{fastRevive:1}),_("자가 회복","조력자가 천천히 체력을 회복합니다.",{allyRegen:1})],[_("보호 오라","조력자 근처에서 주인공 받는 피해 -20%.",{auraArmor:.2}),_("강철 동료","조력자 체력 +80%.",{allyHp:.8}),_("약초 4배","약초 확률 +100%.",{herbMul:1}),_("부활 무적","부활 직후 3초 무적.",{reviveInv:1}),_("함성","조력자가 부활할 때 주변 적을 날립니다.",{reviveBlast:1})]],ends:[_("총공격","스킬 버튼: 조력자 전원 10초 폭주. 하루 2번.",{allOut:1}),_("약초 정원","기지에 약초가 자라 매일 아침 1개 수확합니다.",{herbGarden:1})]},{id:"base",name:"기지",base:26,color:"#c9a36b",sub:["요새","함정"],root:_("철 방벽","방벽이 나무에서 철로 바뀌며 체력 2배.",{wallTier:1}),A:[[_("가시 방벽","방벽에 가시가 돋아 부딪힌 적이 다칩니다.",{thorns:6})],[_("강철 방벽","방벽이 강철 장갑으로 바뀌며 체력 2배.",{wallTier:1}),_("낮 수리","낮 동안 방벽이 조금씩 저절로 수리됩니다.",{wallRegen:1})],[_("재건","부서진 방벽이 10초 뒤 다시 솟습니다.",{rebuild:1}),_("긴 가시","가시 피해 3배.",{thorns:12}),_("튼튼한 집","집 체력 2배.",{houseHp:1})],[_("빠른 수리","방벽 수리 속도 3배.",{wallRegen:2}),_("강화 장갑","방벽 체력 +60%.",{wallHp:.6}),_("빠른 재건","재건 시간 10초 → 5초.",{rebuildFast:1}),_("요새 집","집 체력 2배.",{houseHp:1})],[_("합금 방벽","방벽 체력 +80%, 금빛 장갑으로 바뀝니다.",{wallHp:.8,wallGold:1}),_("가시 폭풍","가시가 찌를 때 파편이 튑니다.",{thornBurst:1}),_("철벽","방벽이 받는 피해 -30%.",{wallArmor:.3}),_("무한 수리","방벽 수리 속도 2배.",{wallRegen:3}),_("충격 흡수","와일드·어스팩트 박치기 피해 절반.",{antiRam:1})]],Bv:[[_("가시 덫","방벽 앞에 가시 덫이 깔립니다.",{spikes:1})],[_("지뢰밭","방벽 앞에 지뢰가 깔려 밟으면 터집니다. 매일 아침 다시 깔림.",{mines:8}),_("끈끈이 웅덩이","방벽 앞 웅덩이에서 적이 느려집니다.",{glue:1})],[_("지뢰 2배","지뢰 +8개.",{mines:8}),_("독 가시","가시 덫 피해 2배.",{spikes:1}),_("넓은 웅덩이","끈끈이 웅덩이 2배.",{glue:1})],[_("대형 지뢰","지뢰 폭발 범위 2배.",{mineBig:1}),_("철조망","방벽 앞 철조망이 적을 붙잡습니다.",{wire:1}),_("지뢰 3배","지뢰 +8개.",{mines:8}),_("강철 가시","가시 덫 피해 2배.",{spikes:1})],[_("연쇄 지뢰","지뢰가 터지면 옆 지뢰도 터집니다.",{mineChain:1}),_("전기 웅덩이","끈끈이 웅덩이에 전기가 흐릅니다.",{glueShock:1}),_("지뢰 4배","지뢰 +8개.",{mines:8}),_("면도날 철조망","철조망 피해 3배.",{wire:1}),_("함정 장인","모든 함정 피해 +50%.",{trapDmg:.5})]],ends:[_("요새화","방벽 위에 망루 4개가 서서 적을 쏩니다.",{towers:1}),_("번개 울타리","방벽에 번개가 흘러 닿는 적이 연쇄 감전됩니다.",{lightning:1})]},{id:"gear",name:"설비",base:40,color:"#b98cff",sub:["포탑","지원 장비"],root:_("기관총 포탑","집 앞에 기관총 포탑 1대가 섭니다.",{turrets:1}),A:[[_("포탑 2대","기관총 포탑이 2대가 됩니다.",{turrets:1})],[_("박격포 포탑","광역 폭발 박격포 포탑이 섭니다.",{mortar:1}),_("포탑 연사","포탑 연사 +40%.",{turretRate:.4})],[_("포탑 4대","기관총 포탑이 4대가 됩니다.",{turrets:2}),_("화염 포탑","불을 뿜는 화염 포탑이 섭니다.",{flame:1}),_("포탑 화력","포탑 피해 +50%.",{turretDmg:.5})],[_("박격포 2대","박격포 포탑 +1.",{mortar:1}),_("화염 포탑 2대","화염 포탑 +1.",{flame:1}),_("포탑 관통","포탑 총알이 꿰뚫습니다.",{turretPierce:1}),_("포탑 사거리","포탑 사거리 +40%.",{turretRange:.4})],[_("포탑 6대","기관총 포탑 +2.",{turrets:2}),_("집속탄","박격포가 작은 폭탄 5개로 흩어집니다.",{cluster:1}),_("푸른 불꽃","화염 피해 2배.",{flameDmg:1}),_("포탑 과부하","포탑 연사 +60%.",{turretRate:.6}),_("포탑 강철탄","포탑 피해 +80%.",{turretDmg:.8})]],Bv:[[_("탐조등","탐조등 빛에 닿은 적이 느려집니다.",{searchlight:1})],[_("보급 드론","드론이 하늘에서 회복 상자를 떨어뜨립니다.",{drone:1}),_("강한 빛","탐조등 감속 2배.",{searchlight:1})],[_("전투 드론","드론이 적에게 총을 쏩니다.",{droneGun:1}),_("드론 2대","보급 드론 +1.",{drone:1}),_("탐조등 2개","탐조등 +1.",{searchlight2:1})],[_("미사일 드론","드론이 미사일을 쏩니다.",{droneMissile:1}),_("빠른 보급","보급 간격 절반.",{droneFast:1}),_("레이저 탐조등","탐조등 빛이 적을 태웁니다.",{lightBurn:1}),_("드론 3대","전투 드론 +1.",{droneGun:1})],[_("드론 편대","전투 드론 +2.",{droneGun:2}),_("큰 보급 상자","회복 상자 회복량 2배.",{droneBig:1}),_("태양 탐조등","탐조등 빛 2배 넓게.",{lightWide:1}),_("유도 미사일","미사일 +2발.",{droneMissile:2}),_("정비 드론","드론이 방벽도 고칩니다.",{droneRepair:1})]],ends:[_("거대 포대","집 지붕 위에 레일캐논이 서서 일직선을 꿰뚫습니다.",{railcannon:1}),_("폭격 요청","30초마다 하늘에서 미사일 비가 쏟아집니다.",{airstrike:1})]},{id:"econ",name:"경제",base:24,color:"#ffd23a",sub:["수확","행운"],root:_("금화 자석","금화 흡수 범위가 화면 절반까지 넓어집니다.",{magnet:1}),A:[[_("긴 콤보","콤보 유지 시간 2배.",{comboTime:2})],[_("금화 분수","처치할 때 금화가 분수처럼 터지며 +20%.",{fountain:1,goldMul:.2}),_("콤보 보상","콤보 금화 배율 상한 +40% → +80%.",{comboCap:.4})],[_("두둑한 주머니","모든 금화 +25%.",{goldMul:.25}),_("콤보 장인","콤보 단계마다 금화 배율 +5% 더.",{comboStep:.05}),_("정산 보너스","정산 보너스 2배.",{settleMul:1})],[_("금화 비","50콤보마다 하늘에서 금화가 쏟아집니다.",{goldRain:1}),_("부자","모든 금화 +30%.",{goldMul:.3}),_("끝없는 콤보","콤보 유지 시간 +2초.",{comboTime:2}),_("보너스 사냥","큰 적 금화 2배.",{bigGold:1})],[_("황금 손","모든 금화 +40%.",{goldMul:.4}),_("콤보 왕","콤보 금화 배율 상한 +80%.",{comboCap:.8}),_("금화 폭죽","금화를 먹을 때 주변 적이 터집니다.",{coinBlast:1}),_("무사 보너스","방벽 무사 보너스 2배.",{safeMul:1}),_("대풍년","하루 완주 보너스 3배.",{clearMul:2})]],Bv:[[_("금빛 로봇","가끔 금빛 로봇이 나타납니다. 금화 10배.",{goldBot:.02})],[_("잭팟","처치할 때 1% 확률로 금화 비가 쏟아집니다.",{jackpot:.01}),_("금빛 행렬","금빛 로봇 확률 2배.",{goldBot:.02})],[_("큰 잭팟","잭팟 금화 2배.",{jackpotBig:1}),_("행운","잭팟 확률 2배.",{jackpot:.01}),_("금빛 대장","금빛 로봇 금화 20배.",{goldBotMul:1})],[_("금빛 무리","금빛 로봇 확률 +4%.",{goldBot:.04}),_("대박","잭팟 확률 +2%.",{jackpot:.02}),_("황금 약초","약초가 나올 때 금화도 50개.",{herbGold:1}),_("보물 로봇","금빛 로봇이 약초도 떨어뜨립니다.",{goldHerb:1})],[_("금빛 폭발","금빛 로봇이 터지며 주변도 금빛으로 물듭니다.",{goldSpread:1}),_("초대박","잭팟 금화 3배.",{jackpotBig:1}),_("황금 시대","금빛 로봇 확률 +5%.",{goldBot:.05}),_("행운의 여신","치명타 때 금화 +1.",{critGold:1}),_("복권","정산 때 10% 확률로 그날 금화 2배.",{lottery:1})]],ends:[_("골드 러시","하루 한 번, 30초간 모든 적이 금빛(금화 3배). 스킬 버튼.",{goldRush:1}),_("복리","정산 때 남은 금화에 10% 이자가 붙습니다.",{interest:.1})]},{id:"horde",name:"물량",base:20,color:"#ff5d73",sub:["물량","무리"],root:_("부르는 소리","적이 15% 더 많이 몰려옵니다.",{horde:.15}),A:[[_("더 많이","적이 15% 더 많이 몰려옵니다.",{horde:.15})],[_("밀물","적이 15% 더 많이 몰려옵니다.",{horde:.15}),_("한 방향 더","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1})],[_("큰 물결","30초마다 오는 큰 물결의 적 수 +40%.",{waveMul:.4}),_("떼거리","적이 20% 더 많이 몰려옵니다.",{horde:.2}),_("붐비는 전장","한꺼번에 나와 있을 수 있는 적 수 +30%.",{capMul:.3})],[_("해일","큰 물결의 적 수 +60%.",{waveMul:.6}),_("인해전술","적이 25% 더 많이 몰려옵니다.",{horde:.25}),_("사방팔방","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1}),_("만원","한꺼번에 나와 있을 수 있는 적 수 +50%.",{capMul:.5})],[_("범람","적이 30% 더 많이 몰려옵니다.",{horde:.3}),_("대해일","큰 물결의 적 수 +100%.",{waveMul:1}),_("쇄도","노을 마지막 공세의 적이 2배가 됩니다.",{duskMul:1}),_("끝없는 행렬","적이 30% 더 많이 몰려옵니다.",{horde:.3}),_("포화","한꺼번에 나와 있을 수 있는 적 수 +50%.",{capMul:.5})]],Bv:[[_("무리 짓기","적이 가끔 3~5마리씩 한 덩어리로 몰려옵니다.",{packs:.04})],[_("큰 무리","무리로 오는 일이 더 잦아집니다.",{packs:.04}),_("떼 사냥","무리로 온 적을 잡으면 금화 +50%.",{packGold:.5})],[_("멜로 떼","하루 세 번, 멜로 30마리가 한꺼번에 뛰어듭니다.",{meloRush:3}),_("잦은 무리","무리로 오는 일이 더 잦아집니다.",{packs:.05}),_("떼 보상","무리로 온 적의 금화 +50%.",{packGold:.5})],[_("대무리","무리가 6~10마리로 커집니다.",{packBig:1}),_("멜로 대행진","멜로 떼가 하루 세 번 더 옵니다.",{meloRush:3}),_("무리의 시대","무리로 오는 일이 더 잦아집니다.",{packs:.05}),_("떼 잔치","무리로 온 적의 금화 +100%.",{packGold:1})],[_("떼부자","무리로 온 적의 금화 +100%.",{packGold:1}),_("온통 무리","무리로 오는 일이 더 잦아집니다.",{packs:.06}),_("세카 떼","하루 두 번, 세카 20마리가 한꺼번에 달려옵니다.",{sekaRush:2}),_("멜로 홍수","멜로 떼가 하루 네 번 더 옵니다.",{meloRush:4}),_("거대 무리","무리가 한층 더 커집니다.",{packBig:1})]],ends:[_("대군세","적이 60% 더 많이 몰려오고, 모든 금화 +20%.",{horde:.6,goldMul:.2}),_("노을의 쇄도","노을 마지막 공세의 적이 3배가 됩니다.",{duskMul:2})]}],oc=[[0,1,0,0],[1,2,1,1],[2,2,0,0],[3,3,1,1],[4,3,0,2],[5,4,1,2],[6,4,0,1],[0,5,1,3],[1,5,0,1],[3,5,0,4]];function lc(){let e=[],t=r=>(r.id=e.length,e.push(r),r);Ra.forEach((r,a)=>{let s=t({...r.root,br:a,lv:0,sub:-1,idx:0,req:[]}),o=[];[r.A,r.Bv].forEach((n,l)=>{let u=[s];n.forEach((c,h)=>{u=c.map((d,p)=>{let m=h===0?[s.id]:[u[Math.min(p,u.length-1)].id,u[Math.max(0,p-1)].id].filter((v,g,f)=>f.indexOf(v)===g);return t({...d,br:a,lv:h+1,sub:l,idx:p,req:m})})}),o.push(u)}),r.ends.forEach((n,l)=>t({...n,br:a,lv:6,sub:l,idx:0,req:o[l].map(u=>u.id),anyReq:!0,end:!0}))});for(let r of e){let a=Ra[r.br];r.cost=a.base*Math.pow(1.7,r.lv)*(1+.3*r.idx)*(r.end?2.5:1),r.minGrade=Math.max(a.minGrade||0,[0,0,1,2,3,4,5][r.lv])}let i=(r,a,s,o)=>e.find(n=>n.br===r&&n.lv===a&&n.sub===s&&n.idx===o&&!n.end);return oc.forEach(([r,a,s,o],n)=>{let l=n+1,u=i(r,a,s,o);t({name:`등급 ${ki[l]}`,desc:`등급이 ${ki[l]}로 오릅니다. ${zl(l)}. 금화 배율도 오릅니다.`,fx:{gradeTo:l},br:r,lv:a+.5,sub:s,idx:o,req:[u.id],gradeTo:l,cost:nc(l-1),minGrade:l-1,gparent:u.id})}),e}var Qi=Ra,hc=(e,t)=>Math.max(5,Math.round(e.cost*Math.pow(ts()===2?1.019:1.034,t)/5)*5),Ul=["로봇 회사 '인공 Co.'","어느 날, 어디서 왔는지 모를 로봇 떼가 회사를 덮쳤다.","인공 Co.는 하루아침에 고철밭이 됐다.","...진짜 개빡친다.","회사 터에 기지를 세웠다. 놈들은 또 온다. 맨주먹으로라도 막는다."],xn={robert:["자네 회사 꼴이 이게 뭔가!","내 돈이 들어간 회사를 고철 덩어리들한테 넘길 순 없지.","총은 내가 들겠네. 자네는 앞장서게."],mandu:["내 삭힌홍어만두 가게를 박살 낸 놈들이 여기 있다고?","생선 손질 30년 칼솜씨 보여 주지.","...만두 가게는 석 달 했지만."],chunja:["만두야! 가게 때려치우고 도망간 줄 알았더니!","...로봇이 부쉈다고? 그럼 얘기가 다르지.","할미 파리채 맛 좀 봐라, 이 쇳덩어리들아!"],taesik:["야, 너 어린이집 해바라기반 걔 아니냐?","저 로봇들이 우리 집 털어 갔다. 지금 반지하 산다.","벽돌이라면 지겹게 날라 봤지. 던지는 것도 자신 있다."],alien:["아누비스박 어디 있어! 로블록스 한 판 더 해!","...여기 없어? 그럼 이 로봇들이랑 놀지 뭐.","안드로메다 장난감 레이저 맛 좀 봐라! 삐융삐융!"]},Te=e=>document.getElementById(e),Dr=e=>Math.round(e).toLocaleString("ko-KR"),os=e=>new Promise(t=>setTimeout(t,e)),kl={robert:"로",mandu:"만",chunja:"춘",taesik:"태",alien:"깔"},Mn=class{constructor(e){this.au=e,this.toastQ=[],this._bindClick()}_bindClick(){document.addEventListener("click",e=>{e.target.closest("button")&&this.au.play("ui_click",{vol:.5,vary:0})})}loading(e){Te("loadBar").style.width=(e*100).toFixed(0)+"%"}hideLoading(){Te("loading").classList.add("gone")}ask(e){let t=Te("ask");return Te("askT").textContent=e,t.classList.add("on"),new Promise(i=>{Te("askY").onclick=()=>{t.classList.remove("on"),i(!0)},Te("askN").onclick=()=>{t.classList.remove("on"),i(!1)}})}title(e){return Te("title").classList.remove("gone"),Te("btnCont").style.display=e?"":"none",new Promise(t=>{Te("btnCont").onclick=()=>{Te("title").classList.add("gone"),t("cont")},Te("btnNew").onclick=async()=>{e&&!await this.ask("처음부터 다시 시작할까요? 지금 기록은 지워집니다.")||(Te("title").classList.add("gone"),t("new"))}})}hudShow(e){Te("hud").classList.toggle("gone",!e)}hud(e){let t=Math.min(1,e.t/180);Te("sun").style.left=t*100+"%",Te("sunArc").classList.toggle("dusk",t>.83),Te("dayN").textContent=`${ts()===2?"런던 ":""}${e.day}일차`,Te("gold").textContent=Dr(e.gold);let i=Te("combo");e.combo>=2?(i.classList.add("on"),Te("comboN").textContent=e.combo,Te("comboBar").style.width=Math.max(0,e.comboK*100)+"%",Te("comboM").textContent=e.comboMult>1?`금화 ×${e.comboMult.toFixed(1)}`:""):i.classList.remove("on"),Te("hpBar").style.width=Math.max(0,e.hp*100)+"%",Te("hpBar").classList.toggle("low",e.hp<.3),Te("shield").textContent=e.shield>0?"◆".repeat(e.shield):"",Te("herb").classList.toggle("on",e.herb>0),Te("weapon").textContent=e.weapon,Te("ammo").textContent=e.reload?"장전 중":e.ammo??"",Te("rolls").textContent="구르기 "+"●".repeat(e.roll)+"○".repeat(Math.max(0,e.rollMax-e.roll));let r=Te("allies"),a=e.allies.map(s=>s.id+(s.down?"d":"")).join();r.dataset.k!==a&&(r.dataset.k=a,r.innerHTML=e.allies.map(s=>`<div class="ally ${s.down?"down":""}" data-id="${s.id}"><div class="face">${kl[s.id]}</div><div class="abar"><i></i></div><span>${s.name}</span></div>`).join("")),e.allies.forEach((s,o)=>{let n=r.children[o];n&&(n.querySelector("i").style.width=s.hp*100+"%")}),this.radar(e),Te("vbtn").textContent=e.view==="fps"?"3인칭으로 (V)":"1인칭으로 (V)",Te("houseBar").style.width=e.house*100+"%"}radar(e){let t=Te("radar"),i=t.getContext("2d"),r=t.width,a=r/2,s=(a-6)/32,o=Math.sin(e.yaw),n=Math.cos(e.yaw),l=(d,p)=>{let m=d-e.hx,v=p-e.hz;return[a+(-m*n+v*o)*s,a-(m*o+v*n)*s]};i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(a,a,a-2,0,Math.PI*2),i.fillStyle="rgba(0,0,0,.5)",i.fill(),i.clip(),e.walls.forEach((d,p)=>{i.beginPath();for(let m=0;m<=8;m++){let v=(p+.06+m/8*.88)*Math.PI/4,[g,f]=l(Math.cos(v)*he,Math.sin(v)*he);m?i.lineTo(g,f):i.moveTo(g,f)}i.strokeStyle=d<=0?"#ff2a2a":d<.35?"#ff7a3a":d<.7?"#ffd84a":"#7fe08a",i.lineWidth=4,i.setLineDash(d<=0?[3,4]:[]),i.stroke()}),i.setLineDash([]);let[u,c]=l(0,0);i.fillStyle="#d9cbb0",i.fillRect(u-4,c-4,8,8);let h={melo:"#ffe04a",seka:"#5a9aff",wild:"#ff4a3a",luna:"#c99aff",jet:"#7ad8ff",aspect:"#ffffff",budge:"#222",megaton:"#ff7a3a",sapphire:"#3ab0ff",sinep:"#fff",kemel:"#ffb020",fusion:"#ff3aff",terra:"#b98cff"};for(let d of e.ens){let[p,m]=l(d.x,d.z);i.fillStyle=h[d.type];let v=d.type==="terra"?9:d.type==="aspect"||d.type==="fusion"?5:d.type==="wild"||d.type==="megaton"?3:2.2;i.beginPath(),i.arc(p,m,v,0,6.3),i.fill()}i.fillStyle="#fff",i.beginPath(),i.moveTo(a,a-6),i.lineTo(a-4,a+4),i.lineTo(a+4,a+4),i.fill(),i.restore()}hitMark(e){let t=Te("hitm");t.classList.remove("on","crit"),t.offsetWidth,t.classList.add("on"),e&&t.classList.add("crit")}goldBump(){let e=Te("goldBox");e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}comboPop(e){let t=Te("comboPop");t.textContent=`${e} 콤보!`,t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}hurtFlash(){let e=Te("vign");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}banner(e,t){let i=Te("banner");i.querySelector("h1").textContent=e,i.querySelector("p").textContent=t||"",i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}toast(e,t){let i=performance.now();if(this.lastToast===e&&i-this.lastToastT<2500)return;this.lastToast=e,this.lastToastT=i;let r=document.createElement("div");for(r.className="toast"+(t?" warn":""),r.textContent=e,Te("toasts").appendChild(r),setTimeout(()=>r.classList.add("out"),2200),setTimeout(()=>r.remove(),2700);Te("toasts").children.length>4;)Te("toasts").firstChild.remove()}prompt(e,t){let i=Te("prompt");if(!e){i.classList.remove("on"),Te("tUse").classList.remove("on");return}i.querySelector("span").textContent=e,i.querySelector("b").textContent=t?"버튼":"E",i.classList.add("on"),Te("tUse").classList.add("on")}useProg(e){Te("useRing").style.setProperty("--k",Math.min(1,e))}skills(e){let t=Te("skills"),i=e.map(r=>r.k+r.ready+(r.n??"")+(r.cd?Math.ceil(r.cd*20):"")).join();t.dataset.k!==i&&(t.dataset.k=i,t.innerHTML=e.map(r=>`<button class="skill ${r.ready?"":"off"}" data-k="${r.k}"><b>${r.key}</b>${r.name}${r.n!==void 0?`<small>${r.n}회</small>`:""}${r.cd?`<small>${Math.ceil(r.cd*20)}초</small>`:""}</button>`).join(""),t.querySelectorAll("button").forEach(r=>{let a=s=>{s.preventDefault(),s.stopPropagation(),this.onSkill&&this.onSkill(r.dataset.k)};r.addEventListener("touchstart",a,{passive:!1}),r.addEventListener("mousedown",a)}))}fade(e){Te("fade").classList.toggle("on",e)}dialog(e,t,i){let r=Te("dialog");r.classList.add("on"),r.classList.toggle("story",!!i),r.querySelector(".name").textContent=t||"";let a=r.querySelector(".text");return new Promise(async s=>{for(let o of e){a.textContent="";let n=!1,l=!1,u=new Promise(c=>{let h=d=>{if(!(d.type==="keydown"&&!["Space","Enter","KeyE"].includes(d.code))){if(d.preventDefault?.(),!l){n=!0;return}removeEventListener("keydown",h),r.removeEventListener("pointerdown",h),c()}};addEventListener("keydown",h),r.addEventListener("pointerdown",h)});for(let c=1;c<=o.length;c++){if(n){a.textContent=o;break}a.textContent=o.slice(0,c),c%2===0&&this.au.play("tick",{vol:.15,rate:t?1.2:.8}),await os(i?45:32)}l=!0,r.classList.add("wait"),await u,r.classList.remove("wait")}r.classList.remove("on"),s()})}async settle(e){let t=Te("settle");t.classList.add("on"),this.fade(!1),t.querySelector("h2").textContent=e.defeat?`${e.day}일차 — 패배`:`${e.day}일차 정산`,t.querySelector(".reason").textContent=e.defeat?`${e.reason}. 같은 날을 다시 도전합니다.`:"푹 자는 동안 오늘 번 금화를 셉니다.";let i=t.querySelector(".kills");i.innerHTML=e.kills.length?e.kills.map(n=>`<span class="kc ${n.t}">${n.name} ×${n.n}</span>`).join(""):'<span class="kc">처치 없음</span>';let r=t.querySelector(".lines");r.innerHTML="";let a=t.querySelector(".total b");a.textContent="0",t.querySelector(".bank").textContent="";let s=t.querySelector("button");s.style.visibility="hidden",await os(500);let o=0;for(let n of e.lines){let l=document.createElement("div");l.className="line",l.innerHTML=`<span>${n.label}</span><b>0</b>`,r.appendChild(l),this.au.play("tick",{vol:.4});let u=l.querySelector("b"),c=18;for(let h=1;h<=c;h++)u.textContent="+"+Dr(n.v*h/c),a.textContent=Dr(o+n.v*h/c),h%3===0&&this.au.play("coin",{vol:.2,rate:1+h/c*.5}),await os(30);o+=n.v,await os(180)}a.textContent=Dr(e.total),this.au.play("settle_total"),t.querySelector(".total").classList.add("pop"),t.querySelector(".bank").textContent=`가진 금화 ${Dr(e.gold)}`,s.style.visibility="visible",await new Promise(n=>s.onclick=n),t.querySelector(".total").classList.remove("pop"),t.classList.remove("on")}tree(e){let t=Te("tree");t.classList.add("on");let i=Te("treeCv"),r=i.getContext("2d"),a=e.nodes,s=e.save,o=new Map,n=Qi.length,l=Math.max(1,n/6*1.12);for(let y of a){let R=-Math.PI/2+y.br*Math.PI*2/n,L,I;if(y.lv===0)L=150,I=R;else if(y.end)L=(140+y.lv*98)*l,I=R+(y.sub?1:-1)*.3/l;else{let N=y.lv;L=(140+y.lv*98)*l;let G=(y.sub?1:-1)*(N*31/L+.055);I=R+G+(y.idx-(N-1)/2)*62/L*(y.sub?1:-1)}y.gradeTo||o.set(y.id,{x:Math.cos(I)*L,y:Math.sin(I)*L})}for(let y of a)if(y.gradeTo){let R=o.get(y.gparent),L=Math.hypot(R.x,R.y),I=Math.atan2(R.y,R.x),N=-Math.PI/2+y.br*Math.PI*2/n,G=I-N;G=Math.atan2(Math.sin(G),Math.cos(G));let D=y.sub?1:-1,B=L+49*l,Y=I+D*46/B;o.set(y.id,{x:Math.cos(Y)*B,y:Math.sin(Y)*B})}let u={x:0,y:0,s:Math.max(.6,Math.min(innerWidth,innerHeight)/800)},c=null,h=performance.now(),d=()=>i.width/devicePixelRatio,p=()=>i.height/devicePixelRatio,m=()=>{i.width=innerWidth*devicePixelRatio,i.height=innerHeight*devicePixelRatio,i.style.width=innerWidth+"px",i.style.height=innerHeight+"px"};m(),addEventListener("resize",m);let v=y=>({x:d()/2+(y.x+u.x)*u.s,y:p()/2+(y.y+u.y)*u.s}),g=y=>e.canBuy(y),f=()=>{let y=(performance.now()-h)/1e3;r.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);let R=r.createRadialGradient(d()/2,p()/2,50,d()/2,p()/2,Math.max(d(),p()));r.clearRect(0,0,d(),p()),R.addColorStop(0,"rgba(22,32,27,0.45)"),R.addColorStop(1,"rgba(8,12,10,0.86)"),r.fillStyle=R,r.fillRect(0,0,d(),p()),r.lineCap="round";for(let I of a){let N=v(o.get(I.id)),G=Qi[I.br].color,D=I.lv===0?[{x:d()/2+u.x*u.s,y:p()/2+u.y*u.s}]:I.req.map(Y=>v(o.get(Y))),B=s.bought.includes(I.id);for(let Y of D)r.strokeStyle=B?G:"rgba(255,255,255,0.13)",r.lineWidth=(B?5:3)*Math.max(.6,u.s),r.beginPath(),r.moveTo(Y.x,Y.y),r.lineTo(N.x,N.y),r.stroke(),B&&(r.strokeStyle="rgba(255,255,255,0.5)",r.lineWidth=2,r.setLineDash([6,18]),r.lineDashOffset=-y*40,r.beginPath(),r.moveTo(Y.x,Y.y),r.lineTo(N.x,N.y),r.stroke(),r.setLineDash([]))}for(let I of a){let N=v(o.get(I.id)),G=Qi[I.br].color,D=g(I),B=19*Math.max(.55,u.s);r.beginPath(),r.arc(N.x,N.y,B,0,Math.PI*2),D==="owned"?(r.fillStyle=G,r.fill(),r.shadowBlur=0):(r.fillStyle="#18201c",r.fill(),r.lineWidth=3,r.strokeStyle=D==="ok"?G:D==="gold"?G+"99":"#3a423e",D==="ok"&&(r.globalAlpha=.6+.4*Math.sin(y*5)),r.stroke(),r.globalAlpha=1),c===I&&(r.beginPath(),r.arc(N.x,N.y,B+6,0,Math.PI*2),r.strokeStyle="#fff",r.lineWidth=2,r.stroke()),u.s>.45&&(r.fillStyle=D==="owned"?"#fff":D==="ok"||D==="gold"?"#e8efe9":"#6b756f",r.font=`${Math.round(12*Math.min(1.3,u.s))}px sans-serif`,r.textAlign="center",r.fillText(I.name,N.x,N.y+B+15*Math.min(1.3,u.s)))}Qi.forEach((I,N)=>{let G=-Math.PI/2+N*Math.PI*2/n,D=v({x:Math.cos(G)*95,y:Math.sin(G)*95});r.fillStyle=I.color,r.font=`bold ${Math.round(14*Math.max(.7,u.s))}px sans-serif`,r.textAlign="center",r.fillText(I.name,D.x,D.y+5)});let L=v({x:0,y:0});r.beginPath(),r.arc(L.x,L.y,34*Math.max(.7,u.s),0,Math.PI*2),r.fillStyle="#2a3a2f",r.fill(),r.lineWidth=4,r.strokeStyle="#6b8a73",r.stroke(),r.fillStyle="#fff",r.font=`bold ${Math.round(15*Math.max(.8,u.s))}px sans-serif`,r.textAlign="center",r.fillText("등급 "+(ki[s.grade]||s.grade),L.x,L.y+5),t.classList.contains("on")&&requestAnimationFrame(f)},x=Te("tPanel"),w=y=>{c=y,x.classList.add("on");let R=g(y),L=Qi[y.br].color;x.innerHTML=`<div class="br" style="color:${L}">${Qi[y.br].name}${y.sub>=0&&!y.end&&y.lv?" · "+Qi[y.br].sub[y.sub]:""}</div><h3>${y.name}</h3><p>${y.desc}</p>
        <div class="cost">💰 ${Dr(e.costOf(y))}</div><div class="st">${{owned:"찍은 칸",grade:`등급 ${ki[y.minGrade]}부터 찍을 수 있습니다`,locked:"앞 칸을 먼저 찍어야 합니다",gold:"금화가 모자랍니다",ok:""}[R]}</div>
        ${R==="ok"||R==="gold"?`<button ${R==="ok"?"":"disabled"} id="buyBtn">찍기</button>`:""}`;let I=Te("buyBtn");I&&(I.onclick=()=>{e.buy(y)&&(this.treeTop(e),b(y),w(y),y.gradeTo&&this.banner(`등급 ${ki[y.gradeTo]}`,(ts()===2?wd:zl)(y.gradeTo)))})},b=y=>{let R=v(o.get(y.id)),L=document.createElement("div");L.className="tburst",L.style.left=R.x+"px",L.style.top=R.y+"px",L.style.setProperty("--c",Qi[y.br].color),t.appendChild(L),setTimeout(()=>L.remove(),700)},S=null,A=null,M=0;return i.onpointerdown=y=>{S={x:y.clientX,y:y.clientY,vx:u.x,vy:u.y},M=0;try{i.setPointerCapture(y.pointerId)}catch{}},i.onpointermove=y=>{if(!S||A)return;let R=y.clientX-S.x,L=y.clientY-S.y;M=Math.max(M,Math.hypot(R,L)),u.x=S.vx+R/u.s,u.y=S.vy+L/u.s},i.onpointerup=y=>{if(S&&M<6){let R=null,L=30;for(let I of a){let N=v(o.get(I.id)),G=Math.hypot(N.x-y.clientX,N.y-y.clientY);G<L&&(L=G,R=I)}R?(w(R),this.au.play("ui_click",{vol:.4})):(x.classList.remove("on"),c=null)}S=null},i.onwheel=y=>{y.preventDefault();let R=Math.exp(-y.deltaY*.0012);u.s=Math.max(.3,Math.min(2.2,u.s*R))},i.ontouchstart=y=>{y.touches.length===2&&(A={d:Math.hypot(y.touches[0].clientX-y.touches[1].clientX,y.touches[0].clientY-y.touches[1].clientY),s:u.s})},i.ontouchmove=y=>{if(A&&y.touches.length===2){let R=Math.hypot(y.touches[0].clientX-y.touches[1].clientX,y.touches[0].clientY-y.touches[1].clientY);u.s=Math.max(.3,Math.min(2.2,A.s*R/A.d))}},i.ontouchend=y=>{y.touches.length<2&&(A=null)},this.treeTop(e),x.classList.remove("on"),requestAnimationFrame(f),new Promise(y=>{Te("btnNext").onclick=()=>{t.classList.remove("on"),x.classList.remove("on"),removeEventListener("resize",m),y()}})}treeTop(e){Te("tGold").textContent=Dr(e.save.gold),Te("tDay").textContent=`${e.save.day}일차 아침으로`,Te("tGrade").textContent=`등급 ${ki[e.save.grade]||e.save.grade}`}settings(e,t){let i=Te("settings");i.classList.add("on");let r=e.save.settings,a=(o,n,l)=>{let u=Te(o);u.value=r[n],u.oninput=()=>{r[n]=u.type==="range"?+u.value:u.value,l&&l(),e.writeSave()}},s=()=>{e.au.vol.master=r.master,e.au.vol.bgm=r.bgm,e.au.vol.sfx=r.sfx,e.au.applyVol()};a("sMaster","master",s),a("sBgm","bgm",s),a("sSfx","sfx",s),a("sShake","shake"),a("sSens","sens"),a("sQual","quality",()=>e.applyQuality()),Te("sReset").onclick=async()=>{await this.ask("저장된 진행을 모두 지우고 1일차부터 다시 시작할까요?")&&(e.resetSave(),location.reload())},Te("sClose").onclick=()=>{i.classList.remove("on"),t&&t()}}},uc=class{constructor(e){this.mx=0,this.mz=0,this.px=0,this.py=0,this.fire=!1,this.use=!1,this.rollPressed=!1,this.reloadPressed=!1,this.s1=this.s2=this.s3=this.s4=!1,this.touch=!1,this.ax=0,this.az=0,this.aimLen=0,this.keys={},this.onPause=null,this.lookX=0,this.lookY=0,this.viewPressed=!1,this.locked=!1,this.canvas=e,addEventListener("keydown",r=>{if(r.repeat)return;let a=r.code;this.keys[a]=!0,a==="Space"&&(this.rollPressed=!0,r.preventDefault()),a==="KeyR"&&(this.reloadPressed=!0),a==="KeyE"&&(this.use=!0),a==="Digit1"&&(this.s1=!0),a==="Digit2"&&(this.s2=!0),a==="Digit3"&&(this.s3=!0),a==="Digit4"&&(this.s4=!0),a==="KeyV"&&(this.viewPressed=!0),a==="Escape"&&this.onPause&&!this.locked&&this.onPause(),this.onKey&&this.onKey(a),this._keys()}),addEventListener("keyup",r=>{this.keys[r.code]=!1,r.code==="KeyE"&&(this.use=!1),this._keys()}),addEventListener("blur",()=>{this.keys={},this.fire=!1,this.use=!1,this._keys()}),addEventListener("mousemove",r=>{this.locked&&(this.lookX+=r.movementX,this.lookY+=r.movementY)}),e.addEventListener("mousedown",r=>{if(!this.touch){if(!this.locked){this.wantLock&&this.wantLock()&&this.lock();return}r.button===0&&(this.fire=!0),r.button===2&&(this.rollPressed=!0)}}),document.addEventListener("pointerlockchange",()=>{let r=this.locked;this.locked=document.pointerLockElement===e,r&&!this.locked&&(this.fire=!1,this.onUnlock&&this.onUnlock())}),addEventListener("mouseup",r=>{r.button===0&&(this.fire=!1)}),e.addEventListener("contextmenu",r=>r.preventDefault()),this._touch(e);let t=()=>{this.touch||(this.touch=!0,document.body.classList.add("touch"))};try{(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches)&&t()}catch{}addEventListener("touchstart",t,{capture:!0,passive:!0});let i=()=>this.fullscreen();for(let r of["pointerdown","mousedown","click","pointerup","touchend"])addEventListener(r,i,!0);addEventListener("keydown",r=>{r.code!=="Escape"&&i()},!0),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement&&!this.locked&&!this.touch&&this.wantLock&&this.wantLock()&&this.lock()})}lock(){if(this.fullscreen(),!this.touch)try{let e=this.canvas.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>this.canvas.requestPointerLock())}catch{this.canvas.requestPointerLock()}}fullscreen(){if(document.fullscreenElement||document.webkitFullscreenElement)return;let e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen;if(t)try{let i=t.call(e,{navigationUI:"hide"}),r=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}};i&&i.then?i.then(r).catch(()=>{}):r()}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}_keys(){let e=this.keys;this.mx=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),this.mz=(e.KeyS||e.ArrowDown?1:0)-(e.KeyW||e.ArrowUp?1:0)}_touch(e){let t=document.getElementById("stickL"),i=document.getElementById("stickR"),r={l:null,r:null},a=(u,c,h)=>{let d=u.querySelector(".knob");d.style.transform=`translate(${c}px,${h}px)`},s=u=>{this.touch||(this.touch=!0,document.body.classList.add("touch"));for(let c of u.changedTouches){let h=c.clientX<innerWidth*.45,d={id:c.identifier,x0:c.clientX,y0:c.clientY};h&&!r.l?(r.l=d,t.style.left=c.clientX-60+"px",t.style.top=c.clientY-60+"px",t.classList.add("on")):!h&&!r.r&&(r.r=d)}u.preventDefault()},o=u=>{for(let c of u.changedTouches)for(let h of["l","r"]){let d=r[h];if(!d||d.id!==c.identifier)continue;let p=c.clientX-d.x0,m=c.clientY-d.y0,v=Math.hypot(p,m),g=55;v>g&&(p*=g/v,m*=g/v),a(h==="l"?t:i,p,m),h==="l"?(this.mx=p/g,this.mz=m/g):(this.lookX+=(c.clientX-(d.lx??d.x0))*1.6,this.lookY+=(c.clientY-(d.ly??d.y0))*1.6,d.lx=c.clientX,d.ly=c.clientY)}u.preventDefault()},n=u=>{for(let c of u.changedTouches)for(let h of["l","r"]){let d=r[h];if(!d||d.id!==c.identifier)continue;r[h]=null;let p=h==="l"?t:i;p.classList.remove("on"),a(p,0,0),h==="l"&&(this.mx=this.mz=0)}};e.addEventListener("touchstart",s,{passive:!1}),e.addEventListener("touchmove",o,{passive:!1}),e.addEventListener("touchend",n),e.addEventListener("touchcancel",n);let l=(u,c,h)=>{let d=document.getElementById(u);d&&(d.addEventListener("touchstart",p=>{p.preventDefault(),p.stopPropagation(),c()},{passive:!1}),d.addEventListener("touchend",p=>{p.preventDefault(),h&&h()}))};l("tRoll",()=>this.rollPressed=!0),l("tFire",()=>this.fire=!0,()=>this.fire=!1),l("tView",()=>this.viewPressed=!0),l("tUse",()=>this.use=!0,()=>this.use=!1),l("tReload",()=>this.reloadPressed=!0)}},dc=0,Ol=1,cc=2,ls=1,Fl=2,Pa=3,Nr=0,si=1,Ht=2,jr=0,zr=1,bi=2,Bl=3,Gl=4,pc=5,qr=100,fc=101,mc=102,gc=103,vc=104,_c=200,xc=201,Mc=202,yc=203,Hl=204,Vl=205,bc=206,Sc=207,wc=208,Tc=209,Ec=210,Ac=211,Rc=212,Pc=213,Cc=214,yn=0,bn=1,Sn=2,Ca=3,wn=4,Tn=5,En=6,An=7,Wl=0,Lc=1,Ic=2,er=0,Xl=1,jl=2,ql=3,Rn=4,Yl=5,Kl=6,Jl=7,Zl="attached",Dc="detached",$l=300,Yr=301,La=302,Pn=303,Cn=304,hs=1e3,tr=1001,Ln=1002,Vt=1003,Nc=1004,us=1005,ui=1006,In=1007,mr=1008,fi=1009,Ql=1010,eh=1011,Ia=1012,Dn=1013,Oi=1014,Si=1015,Fi=1016,Nn=1017,zn=1018,Kr=1020,th=35902,ih=35899,rh=1021,ah=1022,Ci=1023,gr=1026,vr=1027,Un=1028,kn=1029,Ur=1030,On=1031,Fn=1033,ds=33776,cs=33777,ps=33778,fs=33779,Bn=35840,Gn=35841,Hn=35842,Vn=35843,Wn=36196,Xn=37492,jn=37496,qn=37488,Yn=37489,ms=37490,Kn=37491,Jn=37808,Zn=37809,$n=37810,Qn=37811,eo=37812,to=37813,io=37814,ro=37815,ao=37816,so=37817,no=37818,oo=37819,lo=37820,ho=37821,uo=36492,co=36494,po=36495,fo=36283,mo=36284,gs=36285,go=36286,vs=2300,vo=2301,_o=2302,sh=2303,nh=2400,oh=2401,lh=2402,zc=3200,hh=3201,xo=0,Uc=1,_r="",Wt="srgb",_s="srgb-linear",xs="linear",dt="srgb",Mo=7680,kc=519,Oc=512,Fc=513,Bc=514,uh=515,Gc=516,Hc=517,dh=518,ch=519,Vc=35044,ir=35048,ph="300 es",Li=2e3,Da=2001;function Wc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Na(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function jc(){let e=Na("canvas");return e.style.display="block",e}var fh={},Jr=null;function mh(...e){let t="THREE."+e.shift();Jr?Jr("log",t,...e):console.log(t,...e)}function gh(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=gh(e);let t="THREE."+e.shift();if(Jr)Jr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ve(...e){e=gh(e);let t="THREE."+e.shift();if(Jr)Jr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Ms(...e){let t=e.join(" ");t in fh||(fh[t]=!0,ke(...e))}function qc(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var Yc={[yn]:yn,[Sn]:En,[wn]:wn,[Ca]:Tn,[bn]:bn,[En]:Sn,[An]:An,[Tn]:Ca},kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vh=1234567,za=Math.PI/180,Ua=180/Math.PI;function Or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Zt[e&255]+Zt[e>>8&255]+Zt[e>>16&255]+Zt[e>>24&255]+"-"+Zt[t&255]+Zt[t>>8&255]+"-"+Zt[t>>16&15|64]+Zt[t>>24&255]+"-"+Zt[i&63|128]+Zt[i>>8&255]+"-"+Zt[i>>16&255]+Zt[i>>24&255]+Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]).toLowerCase()}function tt(e,t,i){return Math.max(t,Math.min(i,e))}function yo(e,t){return(e%t+t)%t}function Kc(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Jc(e,t,i){return e!==t?(i-e)/(t-e):0}function ka(e,t,i){return(1-i)*e+i*t}function Zc(e,t,i,r){return ka(e,t,1-Math.exp(-i*r))}function $c(e,t=1){return t-Math.abs(yo(e,t*2)-t)}function Qc(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function ep(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function tp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ip(e,t){return e+Math.random()*(t-e)}function rp(e){return e*(.5-Math.random())}function ap(e){e!==void 0&&(vh=e);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sp(e){return e*za}function np(e){return e*Ua}function op(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function lp(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function _h(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function hp(e,t,i,r,a){let s=Math.cos,o=Math.sin,n=s(i/2),l=o(i/2),u=s((t+r)/2),c=o((t+r)/2),h=s((t-r)/2),d=o((t-r)/2),p=s((r-t)/2),m=o((r-t)/2);switch(a){case"XYX":e.set(n*c,l*h,l*d,n*u);break;case"YZY":e.set(l*d,n*c,l*h,n*u);break;case"ZXZ":e.set(l*h,l*d,n*c,n*u);break;case"XZX":e.set(n*c,l*m,l*p,n*u);break;case"YXY":e.set(l*p,n*c,l*m,n*u);break;case"ZYZ":e.set(l*m,l*p,n*c,n*u);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function bo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(e,t){if(t.constructor===Float32Array)return e;let i=bo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Mh(e,t){if(t.constructor===Float32Array)return e;let i=bo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var wi={DEG2RAD:za,RAD2DEG:Ua,generateUUID:Or,clamp:tt,euclideanModulo:yo,mapLinear:Kc,inverseLerp:Jc,lerp:ka,damp:Zc,pingpong:$c,smoothstep:Qc,smootherstep:ep,randInt:tp,randFloat:ip,randFloatSpread:rp,seededRandom:ap,degToRad:sp,radToDeg:np,isPowerOfTwo:op,ceilPowerOfTwo:lp,floorPowerOfTwo:_h,setQuaternionFromProperEuler:hp,normalize:Mh,denormalize:xh},Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let n=i[r+0],l=i[r+1],u=i[r+2],c=i[r+3],h=a[s+0],d=a[s+1],p=a[s+2],m=a[s+3];if(c!==m||n!==h||l!==d||u!==p){let v=n*h+l*d+u*p+c*m;v<0&&(h=-h,d=-d,p=-p,m=-m,v=-v);let g=1-o;if(v<.9995){let f=Math.acos(v),x=Math.sin(f);g=Math.sin(g*f)/x,o=Math.sin(o*f)/x,n=n*g+h*o,l=l*g+d*o,u=u*g+p*o,c=c*g+m*o}else{n=n*g+h*o,l=l*g+d*o,u=u*g+p*o,c=c*g+m*o;let f=1/Math.sqrt(n*n+l*l+u*u+c*c);n*=f,l*=f,u*=f,c*=f}}e[t]=n,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],n=i[r+1],l=i[r+2],u=i[r+3],c=a[s],h=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+u*c+n*d-l*h,e[t+1]=n*p+u*h+l*c-o*d,e[t+2]=l*p+u*d+o*h-n*c,e[t+3]=u*p-o*c-n*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,n=Math.sin,l=o(i/2),u=o(r/2),c=o(a/2),h=n(i/2),d=n(r/2),p=n(a/2);switch(s){case"XYZ":this._x=h*u*c+l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c-h*d*p;break;case"YXZ":this._x=h*u*c+l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c+h*d*p;break;case"ZXY":this._x=h*u*c-l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c-h*d*p;break;case"ZYX":this._x=h*u*c-l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c+h*d*p;break;case"YZX":this._x=h*u*c+l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c-h*d*p;break;case"XZY":this._x=h*u*c-l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c+h*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],u=t[6],c=t[10],h=i+o+c;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-n)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(u-n)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(n+u)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(n+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,n=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*n,this._y=r*u+s*n+a*o-i*l,this._z=a*u+s*l+i*n-r*o,this._w=s*u-i*o-r*n-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let n=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);n=Math.sin(n*l)/u,t=Math.sin(t*l)/u,this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this._onChangeCallback()}else this._x=this._x*n+i*t,this._y=this._y*n+r*t,this._z=this._z*n+a*t,this._w=this._w*n+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,n=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),c=2*(a*i-s*t);return this.x=t+n*l+s*c-o*u,this.y=i+n*u+o*l-a*c,this.z=r+n*c+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,n=t.z;return this.x=r*n-a*o,this.y=a*s-i*n,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new C,yh=new $t,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,n,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,n,l)}set(e,t,i,r,a,s,o,n,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=n,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],n=i[6],l=i[1],u=i[4],c=i[7],h=i[2],d=i[5],p=i[8],m=r[0],v=r[3],g=r[6],f=r[1],x=r[4],w=r[7],b=r[2],S=r[5],A=r[8];return a[0]=s*m+o*f+n*b,a[3]=s*v+o*x+n*S,a[6]=s*g+o*w+n*A,a[1]=l*m+u*f+c*b,a[4]=l*v+u*x+c*S,a[7]=l*g+u*w+c*A,a[2]=h*m+d*f+p*b,a[5]=h*v+d*x+p*S,a[8]=h*g+d*w+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],n=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*n+r*a*l-r*s*n}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],n=e[6],l=e[7],u=e[8],c=u*s-o*l,h=o*n-u*a,d=l*a-s*n,p=t*c+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=c*m,e[1]=(r*l-u*i)*m,e[2]=(o*i-r*s)*m,e[3]=h*m,e[4]=(u*t-r*n)*m,e[5]=(r*a-o*t)*m,e[6]=d*m,e[7]=(i*n-l*t)*m,e[8]=(s*t-i*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let n=Math.cos(a),l=Math.sin(a);return this.set(i*n,i*l,-i*(n*s+l*o)+s+e,-r*l,r*n,-r*(-l*s+n*o)+o+t,0,0,1),this}scale(e,t){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new qe,bh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){let e={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(a,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(a.r=rr(a.r),a.g=rr(a.g),a.b=rr(a.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(a.r=Zr(a.r),a.g=Zr(a.g),a.b=Zr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===_r?xs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,o){return a.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_s]:{primaries:t,whitePoint:r,transfer:xs,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),e}var rt=up();function rr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Zr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var $r,dp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$r===void 0&&($r=Na("canvas")),$r.width=e.width,$r.height=e.height;let r=$r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=rr(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,To=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Eo(r[s].image)):a.push(Eo(r[s]))}else a=Eo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Eo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?dp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var pp=0,Ao=new C,mi=class cn extends kr{constructor(t=cn.DEFAULT_IMAGE,i=cn.DEFAULT_MAPPING,r=tr,a=tr,s=ui,o=mr,n=Ci,l=fi,u=cn.DEFAULT_ANISOTROPY,c=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Or(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=n,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ke(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ke(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case Ln:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case Ln:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=$l,mi.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,s=e.elements,o=s[0],n=s[4],l=s[8],u=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];if(Math.abs(n-u)<.01&&Math.abs(l-d)<.01&&Math.abs(h-p)<.01){if(Math.abs(n+u)<.1&&Math.abs(l+d)<.1&&Math.abs(h+p)<.1&&Math.abs(o+c+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(o+1)/2,f=(c+1)/2,x=(m+1)/2,w=(n+u)/4,b=(l+d)/4,S=(h+p)/4;return g>f&&g>x?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=w/i,a=b/i):f>x?f<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(f),i=w/r,a=S/r):x<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),i=b/a,r=S/a),this.set(i,r,a,t),this}let v=Math.sqrt((p-h)*(p-h)+(l-d)*(l-d)+(u-n)*(u-n));return Math.abs(v)<.001&&(v=1),this.x=(p-h)/v,this.y=(l-d)/v,this.z=(u-n)/v,this.w=Math.acos((o+c+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fp=class extends kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new mi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new To(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends fp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wh=class extends mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mp=class extends mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ye=class Ud{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,s,o,n,l,u,c,h,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,o,n,l,u,c,h,d,p,m,v,g)}set(t,i,r,a,s,o,n,l,u,c,h,d,p,m,v,g){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=s,f[5]=o,f[9]=n,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ud().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Qr.setFromMatrixColumn(t,0).length(),s=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,o=Math.cos(r),n=Math.sin(r),l=Math.cos(a),u=Math.sin(a),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*c,p=o*h,m=n*c,v=n*h;i[0]=l*c,i[4]=-l*h,i[8]=u,i[1]=p+m*u,i[5]=d-v*u,i[9]=-n*l,i[2]=v-d*u,i[6]=m+p*u,i[10]=o*l}else if(t.order==="YXZ"){let d=l*c,p=l*h,m=u*c,v=u*h;i[0]=d+v*n,i[4]=m*n-p,i[8]=o*u,i[1]=o*h,i[5]=o*c,i[9]=-n,i[2]=p*n-m,i[6]=v+d*n,i[10]=o*l}else if(t.order==="ZXY"){let d=l*c,p=l*h,m=u*c,v=u*h;i[0]=d-v*n,i[4]=-o*h,i[8]=m+p*n,i[1]=p+m*n,i[5]=o*c,i[9]=v-d*n,i[2]=-o*u,i[6]=n,i[10]=o*l}else if(t.order==="ZYX"){let d=o*c,p=o*h,m=n*c,v=n*h;i[0]=l*c,i[4]=m*u-p,i[8]=d*u+v,i[1]=l*h,i[5]=v*u+d,i[9]=p*u-m,i[2]=-u,i[6]=n*l,i[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*u,m=n*l,v=n*u;i[0]=l*c,i[4]=v-d*h,i[8]=m*h+p,i[1]=h,i[5]=o*c,i[9]=-n*c,i[2]=-u*c,i[6]=p*h+m,i[10]=d-v*h}else if(t.order==="XZY"){let d=o*l,p=o*u,m=n*l,v=n*u;i[0]=l*c,i[4]=-h,i[8]=u*c,i[1]=d*h+v,i[5]=o*c,i[9]=p*h-m,i[2]=m*h-p,i[6]=n*c,i[10]=v*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,vp)}lookAt(t,i,r){let a=this.elements;return gi.subVectors(t,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),xr.crossVectors(r,gi),xr.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),xr.crossVectors(r,gi)),xr.normalize(),ys.crossVectors(gi,xr),a[0]=xr.x,a[4]=ys.x,a[8]=gi.x,a[1]=xr.y,a[5]=ys.y,a[9]=gi.y,a[2]=xr.z,a[6]=ys.z,a[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,o=r[0],n=r[4],l=r[8],u=r[12],c=r[1],h=r[5],d=r[9],p=r[13],m=r[2],v=r[6],g=r[10],f=r[14],x=r[3],w=r[7],b=r[11],S=r[15],A=a[0],M=a[4],y=a[8],R=a[12],L=a[1],I=a[5],N=a[9],G=a[13],D=a[2],B=a[6],Y=a[10],U=a[14],ee=a[3],j=a[7],K=a[11],ae=a[15];return s[0]=o*A+n*L+l*D+u*ee,s[4]=o*M+n*I+l*B+u*j,s[8]=o*y+n*N+l*Y+u*K,s[12]=o*R+n*G+l*U+u*ae,s[1]=c*A+h*L+d*D+p*ee,s[5]=c*M+h*I+d*B+p*j,s[9]=c*y+h*N+d*Y+p*K,s[13]=c*R+h*G+d*U+p*ae,s[2]=m*A+v*L+g*D+f*ee,s[6]=m*M+v*I+g*B+f*j,s[10]=m*y+v*N+g*Y+f*K,s[14]=m*R+v*G+g*U+f*ae,s[3]=x*A+w*L+b*D+S*ee,s[7]=x*M+w*I+b*B+S*j,s[11]=x*y+w*N+b*Y+S*K,s[15]=x*R+w*G+b*U+S*ae,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],o=t[1],n=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],f=t[15],x=l*p-u*d,w=n*p-u*h,b=n*d-l*h,S=o*p-u*c,A=o*d-l*c,M=o*h-n*c;return i*(v*x-g*w+f*b)-r*(m*x-g*S+f*A)+a*(m*w-v*S+f*M)-s*(m*b-v*A+g*M)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],n=t[9],l=t[2],u=t[6],c=t[10];return i*(o*c-n*u)-r*(s*c-n*l)+a*(s*u-o*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],o=t[4],n=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],f=t[15],x=i*n-r*o,w=i*l-a*o,b=i*u-s*o,S=r*l-a*n,A=r*u-s*n,M=a*u-s*l,y=c*v-h*m,R=c*g-d*m,L=c*f-p*m,I=h*g-d*v,N=h*f-p*v,G=d*f-p*g,D=x*G-w*N+b*I+S*L-A*R+M*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(n*G-l*N+u*I)*B,t[1]=(a*N-r*G-s*I)*B,t[2]=(v*M-g*A+f*S)*B,t[3]=(d*A-h*M-p*S)*B,t[4]=(l*L-o*G-u*R)*B,t[5]=(i*G-a*L+s*R)*B,t[6]=(g*b-m*M-f*w)*B,t[7]=(c*M-d*b+p*w)*B,t[8]=(o*N-n*L+u*y)*B,t[9]=(r*L-i*N-s*y)*B,t[10]=(m*A-v*b+f*x)*B,t[11]=(h*b-c*A-p*x)*B,t[12]=(n*R-o*I-l*y)*B,t[13]=(i*I-r*R+a*y)*B,t[14]=(v*w-m*S-g*x)*B,t[15]=(c*S-h*w+d*x)*B,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,o=t.x,n=t.y,l=t.z,u=s*o,c=s*n;return this.set(u*o+r,u*n-a*l,u*l+a*n,0,u*n+a*l,c*n+r,c*l-a*o,0,u*l-a*n,c*l+a*o,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,o){return this.set(1,r,s,0,t,1,o,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,o=i._y,n=i._z,l=i._w,u=s+s,c=o+o,h=n+n,d=s*u,p=s*c,m=s*h,v=o*c,g=o*h,f=n*h,x=l*u,w=l*c,b=l*h,S=r.x,A=r.y,M=r.z;return a[0]=(1-(v+f))*S,a[1]=(p+b)*S,a[2]=(m-w)*S,a[3]=0,a[4]=(p-b)*A,a[5]=(1-(d+f))*A,a[6]=(g+x)*A,a[7]=0,a[8]=(m+w)*M,a[9]=(g-x)*M,a[10]=(1-(d+v))*M,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let o=Qr.set(a[0],a[1],a[2]).length(),n=Qr.set(a[4],a[5],a[6]).length(),l=Qr.set(a[8],a[9],a[10]).length();s<0&&(o=-o),Ii.copy(this);let u=1/o,c=1/n,h=1/l;return Ii.elements[0]*=u,Ii.elements[1]*=u,Ii.elements[2]*=u,Ii.elements[4]*=c,Ii.elements[5]*=c,Ii.elements[6]*=c,Ii.elements[8]*=h,Ii.elements[9]*=h,Ii.elements[10]*=h,i.setFromRotationMatrix(Ii),r.x=o,r.y=n,r.z=l,this}makePerspective(t,i,r,a,s,o,n=Li,l=!1){let u=this.elements,c=2*s/(i-t),h=2*s/(r-a),d=(i+t)/(i-t),p=(r+a)/(r-a),m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(n===Li)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(n===Da)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,i,r,a,s,o,n=Li,l=!1){let u=this.elements,c=2/(i-t),h=2/(r-a),d=-(i+t)/(i-t),p=-(r+a)/(r-a),m,v;if(l)m=1/(o-s),v=o/(o-s);else if(n===Li)m=-2/(o-s),v=-(o+s)/(o-s);else if(n===Da)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Qr=new C,Ii=new Ye,gp=new C(0,0,0),vp=new C(1,1,1),xr=new C,ys=new C,gi=new C,Th=new Ye,Eh=new $t,vi=class kd{constructor(t=0,i=0,r=0,a=kd.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],o=a[4],n=a[8],l=a[1],u=a[5],c=a[9],h=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(tt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(n,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(n,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(n,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,Ah=new C,ea=new $t,ar=new Ye,bs=new C,Oa=new C,xp=new C,Mp=new $t,Rh=new C(1,0,0),Ph=new C(0,1,0),Ch=new C(0,0,1),Lh={type:"added"},yp={type:"removed"},ta={type:"childadded",child:null},Po={type:"childremoved",child:null},Qt=class pn extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();let t=new C,i=new vi,r=new $t,a=new C(1,1,1);function s(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ye},normalMatrix:{value:new qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ea.setFromAxisAngle(t,i),this.quaternion.multiply(ea),this}rotateOnWorldAxis(t,i){return ea.setFromAxisAngle(t,i),this.quaternion.premultiply(ea),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,i){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?bs.copy(t):bs.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Oa,bs,this.up):ar.lookAt(bs,Oa,this.up),this.quaternion.setFromRotationMatrix(ar),a&&(ar.extractRotation(a.matrixWorld),ea.setFromRotationMatrix(ar),this.quaternion.premultiply(ea.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),ta.child=t,this.dispatchEvent(ta),ta.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(yp),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let o=0,n=s.length;o<n;o++)s[o].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(n=>({...n})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,u=this.material.length;l<u;l++)n.push(s(t.materials,this.material[l]));a.material=n}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let n=0;n<this.children.length;n++)a.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];a.animations.push(s(t.animations,l))}}if(i){let n=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);n.length>0&&(r.geometries=n),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),c.length>0&&(r.images=c),h.length>0&&(r.shapes=h),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),m.length>0&&(r.nodes=m)}return r.object=a,r;function o(n){let l=[];for(let u in n){let c=n[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new C(0,1,0),Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,n=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,i),g=this._getHandJoint(l,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=u.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else n!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(n.matrix.fromArray(a.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,a.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(a.linearVelocity)):n.hasLinearVelocity=!1,a.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(a.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return o!==null&&(o.visible=r!==null),n!==null&&(n.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Lo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=yo(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Lo(s,a,e+1/3),this.g=Lo(s,a,e),this.b=Lo(s,a,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function i(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=Ih[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return rt.workingToColorSpace(ei.copy(this),e),Math.round(tt(ei.r*255,0,255))*65536+Math.round(tt(ei.g*255,0,255))*256+Math.round(tt(ei.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(ei.copy(this),t);let i=ei.r,r=ei.g,a=ei.b,s=Math.max(i,r,a),o=Math.min(i,r,a),n,l,u=(o+s)/2;if(o===s)n=0,l=0;else{let c=s-o;switch(l=u<=.5?c/(s+o):c/(2-s-o),s){case i:n=(r-a)/c+(r<a?6:0);break;case r:n=(a-i)/c+2;break;case a:n=(i-r)/c+4;break}n/=6}return e.h=n,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Wt){rt.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,r=ei.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Ss);let i=ka(Mr.h,Ss.h,t),r=ka(Mr.s,Ss.s,t),a=ka(Mr.l,Ss.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Se;Se.NAMES=Ih;var Sp=class Od{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Se(t),this.near=i,this.far=r}clone(){return new Od(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dh=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new C,sr=new C,Io=new C,nr=new C,ia=new C,ra=new C,Nh=new C,Do=new C,No=new C,zo=new C,Uo=new pt,ko=new pt,Oo=new pt,Fa=class Sa{constructor(t=new C,i=new C,r=new C){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Di.subVectors(t,i),a.cross(Di);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Di.subVectors(a,i),sr.subVectors(r,i),Io.subVectors(t,i);let o=Di.dot(Di),n=Di.dot(sr),l=Di.dot(Io),u=sr.dot(sr),c=sr.dot(Io),h=o*u-n*n;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-n*c)*d,m=(o*c-n*l)*d;return s.set(1-p-m,m,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(t,i,r,a,s,o,n,l){return this.getBarycoord(t,i,r,a,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(n,nr.z),l)}static getInterpolatedAttribute(t,i,r,a,s,o){return Uo.setScalar(0),ko.setScalar(0),Oo.setScalar(0),Uo.fromBufferAttribute(t,i),ko.fromBufferAttribute(t,r),Oo.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(Uo,s.x),o.addScaledVector(ko,s.y),o.addScaledVector(Oo,s.z),o}static isFrontFacing(t,i,r,a){return Di.subVectors(r,i),sr.subVectors(t,i),Di.cross(sr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Di.cross(sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Sa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return Sa.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return Sa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,o,n;ia.subVectors(a,r),ra.subVectors(s,r),Do.subVectors(t,r);let l=ia.dot(Do),u=ra.dot(Do);if(l<=0&&u<=0)return i.copy(r);No.subVectors(t,a);let c=ia.dot(No),h=ra.dot(No);if(c>=0&&h<=c)return i.copy(a);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),i.copy(r).addScaledVector(ia,o);zo.subVectors(t,s);let p=ia.dot(zo),m=ra.dot(zo);if(m>=0&&p<=m)return i.copy(s);let v=p*u-l*m;if(v<=0&&u>=0&&m<=0)return n=u/(u-m),i.copy(r).addScaledVector(ra,n);let g=c*m-p*h;if(g<=0&&h-c>=0&&p-m>=0)return Nh.subVectors(s,a),n=(h-c)/(h-c+(p-m)),i.copy(a).addScaledVector(Nh,n);let f=1/(g+v+d);return o=v*f,n=d*f,i.copy(r).addScaledVector(ia,o).addScaledVector(ra,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},or=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Ni):Ni.fromBufferAttribute(a,s),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),Ts.subVectors(this.max,Ba),aa.subVectors(e.a,Ba),sa.subVectors(e.b,Ba),na.subVectors(e.c,Ba),yr.subVectors(sa,aa),br.subVectors(na,sa),Fr.subVectors(aa,na);let t=[0,-yr.z,yr.y,0,-br.z,br.y,0,-Fr.z,Fr.y,yr.z,0,-yr.x,br.z,0,-br.x,Fr.z,0,-Fr.x,-yr.y,yr.x,0,-br.y,br.x,0,-Fr.y,Fr.x,0];return!Fo(t,aa,sa,na,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,aa,sa,na,Ts))?!1:(Es.crossVectors(yr,br),t=[Es.x,Es.y,Es.z],Fo(t,aa,sa,na,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lr=[new C,new C,new C,new C,new C,new C,new C,new C],Ni=new C,ws=new or,aa=new C,sa=new C,na=new C,yr=new C,br=new C,Fr=new C,Ba=new C,Ts=new C,Es=new C,Br=new C;function Fo(e,t,i,r,a){for(let s=0,o=e.length-3;s<=o;s+=3){Br.fromArray(e,s);let n=a.x*Math.abs(Br.x)+a.y*Math.abs(Br.y)+a.z*Math.abs(Br.z),l=t.dot(Br),u=i.dot(Br),c=r.dot(Br);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>n)return!1}return!0}var Ct=new C,As=new Qe,wp=0,lt=class extends kr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?bo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}},zh=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Uh=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ft=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tp=new or,Ga=new C,Bo=new C,Sr=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Bo)),this.expandByPoint(Ga.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ep=0,Ti=new Ye,Go=new Qt,oa=new C,_i=new or,Ha=new or,Ut=new C,Xt=class Fd extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wc(t)?Uh:zh)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new qe().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,i,r){return Ti.makeTranslation(t,i,r),this.applyMatrix4(Ti),this}scale(t,i,r){return Ti.makeScale(t,i,r),this.applyMatrix4(Ti),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let o=t[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let r=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let n=i[s];Ha.setFromBufferAttribute(n),this.morphTargetsRelative?(Ut.addVectors(_i.min,Ha.min),_i.expandByPoint(Ut),Ut.addVectors(_i.max,Ha.max),_i.expandByPoint(Ut)):(_i.expandByPoint(Ha.min),_i.expandByPoint(Ha.max))}_i.getCenter(r);let a=0;for(let s=0,o=t.count;s<o;s++)Ut.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(Ut));if(i)for(let s=0,o=i.length;s<o;s++){let n=i[s],l=this.morphTargetsRelative;for(let u=0,c=n.count;u<c;u++)Ut.fromBufferAttribute(n,u),l&&(oa.fromBufferAttribute(t,u),Ut.add(oa)),a=Math.max(a,r.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new lt(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let n=[],l=[],u=new Uint8Array(r.count);for(let R=0;R<r.count;R++)n[R]=new C,l[R]=new C;let c=new C,h=new C,d=new C,p=new Qe,m=new Qe,v=new Qe,g=new C,f=new C;function x(R,L,I){u[R]=u[L]=u[I]=1,c.fromBufferAttribute(r,R),h.fromBufferAttribute(r,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,L),v.fromBufferAttribute(s,I),h.sub(c),d.sub(c),m.sub(p),v.sub(p);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(N),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(N),n[R].add(g),n[L].add(g),n[I].add(g),l[R].add(f),l[L].add(f),l[I].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,L=w.length;R<L;++R){let I=w[R],N=I.start,G=I.count;for(let D=N,B=N+G;D<B;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new C,S=new C,A=new C,M=new C;function y(R){A.fromBufferAttribute(a,R),M.copy(A);let L=n[R];b.copy(L),b.sub(A.multiplyScalar(A.dot(L))).normalize(),S.crossVectors(M,L);let I=S.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,L=r.count;R<L;++R)u[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new lt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new C,s=new C,o=new C,n=new C,l=new C,u=new C,c=new C,h=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,m),s.fromBufferAttribute(i,v),o.fromBufferAttribute(i,g),c.subVectors(o,s),h.subVectors(a,s),c.cross(h),n.fromBufferAttribute(r,m),l.fromBufferAttribute(r,v),u.fromBufferAttribute(r,g),n.add(c),l.add(c),u.add(c),r.setXYZ(m,n.x,n.y,n.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),o.fromBufferAttribute(i,d+2),c.subVectors(o,s),h.subVectors(a,s),c.cross(h),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ut.fromBufferAttribute(t,i),Ut.normalize(),t.setXYZ(i,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function t(n,l){let u=n.array,c=n.itemSize,h=n.normalized,d=new u.constructor(l.length*c),p=0,m=0;for(let v=0,g=l.length;v<g;v++){n.isInterleavedBufferAttribute?p=l[v]*n.data.stride+n.offset:p=l[v]*c;for(let f=0;f<c;f++)d[m++]=u[p++]}return new lt(d,c,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Fd,r=this.index.array,a=this.attributes;for(let n in a){let l=a[n],u=t(l,r);i.setAttribute(n,u)}let s=this.morphAttributes;for(let n in s){let l=[],u=s[n];for(let c=0,h=u.length;c<h;c++){let d=u[c],p=t(d,r);l.push(p)}i.morphAttributes[n]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let n=0,l=o.length;n<l;n++){let u=o[n];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let u=r[l];t.data.attributes[l]=u.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(i))}let s=t.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(i));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ho=new C,Ap=new C,Rp=new qe,hr=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ho.subVectors(i,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ho),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rp.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pp=0,la=class extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=zr,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Vl,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let n=a[o];delete n.metadata,s.push(n)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ur=new C,Vo=new C,Rs=new C,Ps=new C,Cs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vo.copy(e).add(t).multiplyScalar(.5),Rs.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Vo);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Rs),o=Ps.dot(this.direction),n=-Ps.dot(Rs),l=Ps.lengthSq(),u=Math.abs(1-s*s),c,h,d,p;if(u>0)if(c=s*n-o,h=s*o-n,p=a*u,c>=0)if(h>=-p)if(h<=p){let m=1/u;c*=m,h*=m,d=c*(c+s*h+2*o)+h*(s*c+h+2*n)+l}else h=a,c=Math.max(0,-(s*h+o)),d=-c*c+h*(h+2*n)+l;else h=-a,c=Math.max(0,-(s*h+o)),d=-c*c+h*(h+2*n)+l;else h<=-p?(c=Math.max(0,-(-s*a+o)),h=c>0?-a:Math.min(Math.max(-a,-n),a),d=-c*c+h*(h+2*n)+l):h<=p?(c=0,h=Math.min(Math.max(-a,-n),a),d=h*(h+2*n)+l):(c=Math.max(0,-(s*a+o)),h=c>0?a:Math.min(Math.max(-a,-n),a),d=-c*c+h*(h+2*n)+l);else h=s>0?-a:a,c=Math.max(0,-(s*h+o)),d=-c*c+h*(h+2*n)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Vo).addScaledVector(Rs,h),d}intersectSphere(e,t){if(e.radius<0)return null;ur.subVectors(e.center,this.origin);let i=ur.dot(this.direction),r=ur.dot(ur)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,n=i+s;return n<0?null:o<0?this.at(n,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,n,l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(o=(e.min.z-h.z)*c,n=(e.max.z-h.z)*c):(o=(e.max.z-h.z)*c,n=(e.min.z-h.z)*c),i>n||o>r)||((o>i||i!==i)&&(i=o),(n<r||r!==r)&&(r=n),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,n=o.x,l=o.y,u=o.z,c=e.x-s.x,h=e.y-s.y,d=e.z-s.z,p=t.x-s.x,m=t.y-s.y,v=t.z-s.z,g=i.x-s.x,f=i.y-s.y,x=i.z-s.z,w=Math.abs(n),b=Math.abs(l),S=Math.abs(u),A,M,y,R,L,I,N,G,D,B,Y,U;if(w>=b&&w>=S?(y=n,I=c,D=p,U=g,n>=0?(A=l,M=u,R=h,L=d,N=m,G=v,B=f,Y=x):(A=u,M=l,R=d,L=h,N=v,G=m,B=x,Y=f)):b>=S?(y=l,I=h,D=m,U=f,l>=0?(A=u,M=n,R=d,L=c,N=v,G=p,B=x,Y=g):(A=n,M=u,R=c,L=d,N=p,G=v,B=g,Y=x)):(y=u,I=d,D=v,U=x,u>=0?(A=n,M=l,R=c,L=h,N=p,G=m,B=g,Y=f):(A=l,M=n,R=h,L=c,N=m,G=p,B=f,Y=g)),y===0)return null;let ee=A/y,j=M/y,K=1/y,ae=R-ee*I,Pe=L-j*I,Z=N-ee*D,ne=G-j*D,Ee=B-ee*U,Ue=Y-j*U,Fe=Ee*ne-Ue*Z,fe=ae*Ue-Pe*Ee,Ze=Z*Pe-ne*ae;if(r){if(Fe<0||fe<0||Ze<0)return null}else if((Fe<0||fe<0||Ze<0)&&(Fe>0||fe>0||Ze>0))return null;let ot=Fe+fe+Ze;if(ot===0)return null;let Be=K*(Fe*I+fe*D+Ze*U);return(ot>0?Be<0:Be>0)?null:this.at(Be/ot,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends la{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new Ye,Gr=new Cs,Ls=new Sr,Oh=new C,Is=new C,Ds=new C,Ns=new C,Wo=new C,zs=new C,Fh=new C,Us=new C,Q=class extends Qt{constructor(e=new Xt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){zs.set(0,0,0);for(let n=0,l=a.length;n<l;n++){let u=o[n],c=a[n];u!==0&&(Wo.fromBufferAttribute(c,e),s?zs.addScaledVector(Wo,u):zs.addScaledVector(Wo.sub(t),u))}t.add(zs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ls.copy(i.boundingSphere),Ls.applyMatrix4(a),Gr.copy(e.ray).recast(e.near),!(Ls.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Ls,Oh)===null||Gr.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(kh.copy(a).invert(),Gr.copy(e.ray).applyMatrix4(kh),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,n=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,h=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,m=h.length;p<m;p++){let v=h[p],g=s[v.materialIndex],f=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let w=f,b=x;w<b;w+=3){let S=o.getX(w),A=o.getX(w+1),M=o.getX(w+2);r=ks(this,g,e,i,l,u,c,S,A,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let f=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);r=ks(this,s,e,i,l,u,c,f,x,w),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(n!==void 0)if(Array.isArray(s))for(let p=0,m=h.length;p<m;p++){let v=h[p],g=s[v.materialIndex],f=Math.max(v.start,d.start),x=Math.min(n.count,Math.min(v.start+v.count,d.start+d.count));for(let w=f,b=x;w<b;w+=3){let S=w,A=w+1,M=w+2;r=ks(this,g,e,i,l,u,c,S,A,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(n.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let f=v,x=v+1,w=v+2;r=ks(this,s,e,i,l,u,c,f,x,w),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Cp(e,t,i,r,a,s,o,n){let l;if(t.side===si?l=r.intersectTriangle(o,s,a,!0,n):l=r.intersectTriangle(a,s,o,t.side===Nr,n),l===null)return null;Us.copy(n),Us.applyMatrix4(e.matrixWorld);let u=i.ray.origin.distanceTo(Us);return u<i.near||u>i.far?null:{distance:u,point:Us.clone(),object:e}}function ks(e,t,i,r,a,s,o,n,l,u){e.getVertexPosition(n,Is),e.getVertexPosition(l,Ds),e.getVertexPosition(u,Ns);let c=Cp(e,t,i,r,Is,Ds,Ns,Fh);if(c){let h=new C;Fa.getBarycoord(Fh,Is,Ds,Ns,h),a&&(c.uv=Fa.getInterpolatedAttribute(a,n,l,u,h,new Qe)),s&&(c.uv1=Fa.getInterpolatedAttribute(s,n,l,u,h,new Qe)),o&&(c.normal=Fa.getInterpolatedAttribute(o,n,l,u,h,new C),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:n,b:l,c:u,normal:new C,materialIndex:0};Fa.getNormal(Is,Ds,Ns,d.normal),c.face=d,c.barycoord=h}return c}var Va=new pt,Bh=new pt,Gh=new pt,Lp=new pt,Hh=new Ye,Os=new C,Xo=new Sr,Vh=new Ye,jo=new Cs,Wh=class extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new or),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Os),this.boundingBox.expandByPoint(Os)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sr),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Os),this.boundingSphere.expandByPoint(Os)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(r),e.ray.intersectsSphere(Xo)!==!1&&(Vh.copy(r).invert(),jo.copy(e.ray).applyMatrix4(Vh),!(this.boundingBox!==null&&jo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dc?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Bh.fromBufferAttribute(r.attributes.skinIndex,e),Gh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Va.copy(t),t.set(0,0,0,0)):(Va.set(t.x,t.y,t.z,1),t.set(0,0,0)),Va.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Gh.getComponent(a);if(s!==0){let o=Bh.getComponent(a);Hh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Lp.copy(Va).applyMatrix4(Hh),s)}}return t.isVector4&&(t.w=Va.w),t.applyMatrix4(this.bindMatrixInverse)}},qo=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yo=class extends mi{constructor(e=null,t=1,i=1,r,a,s,o,n,l=Vt,u=Vt,c,h){super(null,s,o,n,l,u,r,a,c,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xh=new Ye,Ip=new Ye,jh=class Bd{constructor(t=[],i=[]){this.uuid=Or(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Ye;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let n=t[s]?t[s].matrixWorld:Ip;Xh.multiplyMatrices(n,i[s]),Xh.toArray(r,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Bd(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Yo(i,t,t,Ci,Si);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let s=t.bones[r],o=i[s];o===void 0&&(ke("Skeleton: No bone found with UUID:",s),o=new qo),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,s=i.length;a<s;a++){let o=i[a];t.bones.push(o.uuid);let n=r[a];t.boneInverses.push(n.toArray())}return t}},ha=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ua=new Ye,qh=new Ye,Fs=[],Yh=new or,Dp=new Ye,Wa=new Q,Xa=new Sr,Gi=class extends Q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Yh.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Xa.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(Xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),e.ray.intersectsSphere(Xa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ua),qh.multiplyMatrices(i,ua),Wa.matrixWorld=qh,Wa.raycast(e,Fs);for(let s=0,o=Fs.length;s<o;s++){let n=Fs[s];n.instanceId=a,n.object=this,t.push(n)}Fs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(r*this.count),r,this.count,Un,Si));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,n=r*e;return a[n]=o,a.set(i,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hr=new Sr,Np=new Qe(.5,.5),Bs=new C,ja=class{constructor(e=new hr,t=new hr,i=new hr,r=new hr,a=new hr,s=new hr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],n=a[2],l=a[3],u=a[4],c=a[5],h=a[6],d=a[7],p=a[8],m=a[9],v=a[10],g=a[11],f=a[12],x=a[13],w=a[14],b=a[15];if(r[0].setComponents(l-s,d-u,g-p,b-f).normalize(),r[1].setComponents(l+s,d+u,g+p,b+f).normalize(),r[2].setComponents(l+o,d+c,g+m,b+x).normalize(),r[3].setComponents(l-o,d-c,g-m,b-x).normalize(),i)r[4].setComponents(n,h,v,w).normalize(),r[5].setComponents(l-n,d-h,g-v,b-w).normalize();else if(r[4].setComponents(l-n,d-h,g-v,b-w).normalize(),t===Li)r[5].setComponents(l+n,d+h,g+v,b+w).normalize();else if(t===Da)r[5].setComponents(n,h,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=Np.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Bs.x=r.normal.x>0?e.max.x:e.min.x,Bs.y=r.normal.y>0?e.max.y:e.min.y,Bs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kh=new Ye,zp=class Gd{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];Kh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new ja),r[a].setFromProjectionMatrix(Kh,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new ja),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Gd().copy(this)}},Up=class extends la{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jh=new Ye,Ko=new Cs,Gs=new Sr,Hs=new C,kp=class extends Qt{constructor(e=new Xt,t=new Up){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(r),Gs.radius+=a,e.ray.intersectsSphere(Gs)===!1)return;Jh.copy(r).invert(),Ko.copy(e.ray).applyMatrix4(Jh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),n=o*o,l=i.index,u=i.attributes.position;if(l!==null){let c=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let d=c,p=h;d<p;d++){let m=l.getX(d);Hs.fromBufferAttribute(u,m),Zh(Hs,m,n,r,e,t,this)}}else{let c=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let d=c,p=h;d<p;d++)Hs.fromBufferAttribute(u,d),Zh(Hs,d,n,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Zh(e,t,i,r,a,s,o){let n=Ko.distanceSqToPoint(e);if(n<i){let l=new C;Ko.closestPointToPoint(e,l),l.applyMatrix4(r);let u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;s.push({distance:u,distanceToRay:Math.sqrt(n),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $h=class extends mi{constructor(e=[],t=Yr,i,r,a,s,o,n,l,u){super(e,t,i,r,a,s,o,n,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends mi{constructor(e,t,i,r,a,s,o,n,l){super(e,t,i,r,a,s,o,n,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends mi{constructor(e,t,i=Oi,r,a,s,o=Vt,n=Vt,l,u=gr,c=1){if(u!==gr&&u!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:c};super(h,r,a,s,o,n,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qh=class extends da{constructor(e,t=Oi,i=Yr,r,a,s=Vt,o=Vt,n,l=gr){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,n,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eu=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Le=class Hd extends Xt{constructor(t=1,i=1,r=1,a=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:o};let n=this;a=Math.floor(a),s=Math.floor(s),o=Math.floor(o);let l=[],u=[],c=[],h=[],d=0,p=0;m("z","y","x",-1,-1,r,i,t,o,s,0),m("z","y","x",1,-1,r,i,-t,o,s,1),m("x","z","y",1,1,t,r,i,a,o,2),m("x","z","y",1,-1,t,r,-i,a,o,3),m("x","y","z",1,-1,t,i,r,a,s,4),m("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2));function m(v,g,f,x,w,b,S,A,M,y,R){let L=b/M,I=S/y,N=b/2,G=S/2,D=A/2,B=M+1,Y=y+1,U=0,ee=0,j=new C;for(let K=0;K<Y;K++){let ae=K*I-G;for(let Pe=0;Pe<B;Pe++){let Z=Pe*L-N;j[v]=Z*x,j[g]=ae*w,j[f]=D,u.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[f]=A>0?1:-1,c.push(j.x,j.y,j.z),h.push(Pe/M),h.push(1-K/y),U+=1}}for(let K=0;K<y;K++)for(let ae=0;ae<M;ae++){let Pe=d+ae+B*K,Z=d+ae+B*(K+1),ne=d+(ae+1)+B*(K+1),Ee=d+(ae+1)+B*K;l.push(Pe,Z,Ee),l.push(Z,ne,Ee),ee+=6}n.addGroup(p,ee,R),p+=ee,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hd(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vs=class Vd extends Xt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],o=[],n=[],l=[],u=new C,c=new Qe;o.push(0,0,0),n.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=i;h++,d+=3){let p=r+h/i*a;u.x=t*Math.cos(p),u.y=t*Math.sin(p),o.push(u.x,u.y,u.z),n.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=i;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(n,3)),this.setAttribute("uv",new ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vd(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class Wd extends Xt{constructor(t=1,i=1,r=1,a=32,s=1,o=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:n,thetaLength:l};let u=this;a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],p=[],m=0,v=[],g=r/2,f=0;x(),o===!1&&(t>0&&w(!0),i>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function x(){let b=new C,S=new C,A=0,M=(i-t)/r;for(let y=0;y<=s;y++){let R=[],L=y/s,I=L*(i-t)+t;for(let N=0;N<=a;N++){let G=N/a,D=G*l+n,B=Math.sin(D),Y=Math.cos(D);S.x=I*B,S.y=-L*r+g,S.z=I*Y,h.push(S.x,S.y,S.z),b.set(B,M,Y).normalize(),d.push(b.x,b.y,b.z),p.push(G,1-L),R.push(m++)}v.push(R)}for(let y=0;y<a;y++)for(let R=0;R<s;R++){let L=v[R][y],I=v[R+1][y],N=v[R+1][y+1],G=v[R][y+1];(t>0||R!==0)&&(c.push(L,I,G),A+=3),(i>0||R!==s-1)&&(c.push(I,N,G),A+=3)}u.addGroup(f,A,0),f+=A}function w(b){let S=m,A=new Qe,M=new C,y=0,R=b===!0?t:i,L=b===!0?1:-1;for(let N=1;N<=a;N++)h.push(0,g*L,0),d.push(0,L,0),p.push(.5,.5),m++;let I=m;for(let N=0;N<=a;N++){let G=N/a*l+n,D=Math.cos(G),B=Math.sin(G);M.x=R*B,M.y=g*L,M.z=R*D,h.push(M.x,M.y,M.z),d.push(0,L,0),A.x=D*.5+.5,A.y=B*.5*L+.5,p.push(A.x,A.y),m++}for(let N=0;N<a;N++){let G=S+N,D=I+N;b===!0?c.push(D,D+1,G):c.push(D+1,D,G),y+=3}u.addGroup(f,y,b===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jt=class Xd extends Ke{constructor(t=1,i=1,r=32,a=1,s=!1,o=0,n=Math.PI*2){super(0,t,i,r,a,s,o,n),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:n}}static fromJSON(t){return new Xd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tu=class jd extends Xt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let s=[],o=[];n(a),u(r),c(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function n(x){let w=new C,b=new C,S=new C;for(let A=0;A<i.length;A+=3)p(i[A+0],w),p(i[A+1],b),p(i[A+2],S),l(w,b,S,x)}function l(x,w,b,S){let A=S+1,M=[];for(let y=0;y<=A;y++){M[y]=[];let R=x.clone().lerp(b,y/A),L=w.clone().lerp(b,y/A),I=A-y;for(let N=0;N<=I;N++)N===0&&y===A?M[y][N]=R:M[y][N]=R.clone().lerp(L,N/I)}for(let y=0;y<A;y++)for(let R=0;R<2*(A-y)-1;R++){let L=Math.floor(R/2);R%2===0?(d(M[y][L+1]),d(M[y+1][L]),d(M[y][L])):(d(M[y][L+1]),d(M[y+1][L+1]),d(M[y+1][L]))}}function u(x){let w=new C;for(let b=0;b<s.length;b+=3)w.x=s[b+0],w.y=s[b+1],w.z=s[b+2],w.normalize().multiplyScalar(x),s[b+0]=w.x,s[b+1]=w.y,s[b+2]=w.z}function c(){let x=new C;for(let w=0;w<s.length;w+=3){x.x=s[w+0],x.y=s[w+1],x.z=s[w+2];let b=g(x)/2/Math.PI+.5,S=f(x)/Math.PI+.5;o.push(b,1-S)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let w=o[x+0],b=o[x+2],S=o[x+4],A=Math.max(w,b,S),M=Math.min(w,b,S);A>.9&&M<.1&&(w<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function p(x,w){let b=x*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function m(){let x=new C,w=new C,b=new C,S=new C,A=new Qe,M=new Qe,y=new Qe;for(let R=0,L=0;R<s.length;R+=9,L+=6){x.set(s[R+0],s[R+1],s[R+2]),w.set(s[R+3],s[R+4],s[R+5]),b.set(s[R+6],s[R+7],s[R+8]),A.set(o[L+0],o[L+1]),M.set(o[L+2],o[L+3]),y.set(o[L+4],o[L+5]),S.copy(x).add(w).add(b).divideScalar(3);let I=g(S);v(A,L+0,x,I),v(M,L+2,w,I),v(y,L+4,b,I)}}function v(x,w,b,S){S<0&&x.x===1&&(o[w]=x.x-1),b.x===0&&b.z===0&&(o[w]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jd(t.vertices,t.indices,t.radius,t.detail)}},iu=class qd extends tu{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new qd(t.radius,t.detail)}},Op=class Yd extends tu{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Yd(t.radius,t.detail)}},wr=class Kd extends Xt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,o=i/2,n=Math.floor(r),l=Math.floor(a),u=n+1,c=l+1,h=t/n,d=i/l,p=[],m=[],v=[],g=[];for(let f=0;f<c;f++){let x=f*d-o;for(let w=0;w<u;w++){let b=w*h-s;m.push(b,-x,0),v.push(0,0,1),g.push(w/n),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<n;x++){let w=x+u*f,b=x+u*(f+1),S=x+1+u*(f+1),A=x+1+u*f;p.push(w,b,A),p.push(b,S,A)}this.setIndex(p),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kd(t.width,t.height,t.widthSegments,t.heightSegments)}},Zo=class Jd extends Xt{constructor(t=.5,i=1,r=32,a=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:o},r=Math.max(3,r),a=Math.max(1,a);let n=[],l=[],u=[],c=[],h=t,d=(i-t)/a,p=new C,m=new Qe;for(let v=0;v<=a;v++){for(let g=0;g<=r;g++){let f=s+g/r*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/i+1)/2,m.y=(p.y/i+1)/2,c.push(m.x,m.y)}h+=d}for(let v=0;v<a;v++){let g=v*(r+1);for(let f=0;f<r;f++){let x=f+g,w=x,b=x+r+1,S=x+r+2,A=x+1;n.push(w,b,A),n.push(b,S,A)}}this.setIndex(n),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},kt=class Zd extends Xt{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,o=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:o,thetaLength:n},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+n,Math.PI),u=0,c=[],h=new C,d=new C,p=[],m=[],v=[],g=[];for(let f=0;f<=r;f++){let x=[],w=f/r,b=o+w*n,S=t*Math.cos(b),A=Math.sqrt(t*t-S*S),M=0;f===0&&o===0?M=.5/i:f===r&&l===Math.PI&&(M=-.5/i);for(let y=0;y<=i;y++){let R=y/i,L=a+R*s;h.x=-A*Math.cos(L),h.y=S,h.z=A*Math.sin(L),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(R+M,1-w),x.push(u++)}c.push(x)}for(let f=0;f<r;f++)for(let x=0;x<i;x++){let w=c[f][x+1],b=c[f][x],S=c[f+1][x],A=c[f+1][x+1];(f!==0||o>0)&&p.push(w,b,A),(f!==r-1||l<Math.PI)&&p.push(b,S,A)}this.setIndex(p),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Vr=class $d extends Xt{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2,o=0,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s,thetaStart:o,thetaLength:n},r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],h=[],d=new C,p=new C,m=new C;for(let v=0;v<=r;v++){let g=o+v/r*n;for(let f=0;f<=a;f++){let x=f/a*s;p.x=(t+i*Math.cos(g))*Math.cos(x),p.y=(t+i*Math.cos(g))*Math.sin(x),p.z=i*Math.sin(g),u.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),h.push(f/a),h.push(v/r)}}for(let v=1;v<=r;v++)for(let g=1;g<=a;g++){let f=(a+1)*v+g-1,x=(a+1)*(v-1)+g-1,w=(a+1)*(v-1)+g,b=(a+1)*v+g;l.push(f,x,b),l.push(x,w,b)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $d(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ca(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(ru(a))a.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(ru(a[0])){let s=[];for(let o=0,n=a.length;o<n;o++)s[o]=a[o].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function ni(e){let t={};for(let i=0;i<e.length;i++){let r=ca(e[i]);for(let a in r)t[a]=r[a]}return t}function ru(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Fp(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rt.workingColorSpace}var Bp={clone:ca,merge:ni},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dr=class extends la{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=Fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new C().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vp=class extends dr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends la{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends la{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wp=class extends la{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ws(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var qa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let n=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===n)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xp=class extends qa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],n=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case oh:a=e,o=2*t-i;break;case lh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(n===void 0)switch(this.getSettings_().endingEnd){case oh:s=e,n=2*i-t;break;case lh:s=1,n=i+r[1]-r[0];break;default:s=e-1,n=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(n-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,u=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),m=p*p,v=m*p,g=-h*v+2*h*m-h*p,f=(1+h)*v+(-1.5-2*h)*m+(-.5+h)*p+1,x=(-1-d)*v+(1.5+d)*m+.5*p,w=d*v-d*m;for(let b=0;b!==o;++b)a[b]=g*s[u+b]+f*s[l+b]+x*s[n+b]+w*s[c+b];return a}},jp=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,u=(i-t)/(r-t),c=1-u;for(let h=0;h!==o;++h)a[h]=s[l+h]*c+s[n+h]*u;return a}},qp=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yp=class extends qa{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=e*o,l=n-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(i-t)/(r-t),m=1-p;for(let v=0;v!==o;++v)a[v]=s[l+v]*m+s[n+v]*p;return a}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let m=s[l+p],v=s[n+p],g=d*h+p*2,f=c[g],x=c[g+1],w=e*h+p*2,b=u[w],S=u[w+1],A=Jp(i,t,f,b,r);a[p]=su(A,m,x,S,v)}return a}};function su(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function Kp(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function Jp(e,t,i,r,a){let s=(e-t)/(a-t);for(let o=0;o<8;o++){let n=su(s,t,i,r,a)-e;if(Math.abs(n)<1e-10)break;let l=Kp(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-n/l))}return s}var Hi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ws(e.settings)&&(i.settings={inTangents:pa(e.settings.inTangents,Array),outTangents:pa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ws(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ws(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let n=i[o];if(typeof n=="number"&&isNaN(n)){Ve("KeyframeTrack: Time is not a valid number.",this,o,n),e=!1;break}if(s!==null&&s>n){Ve("KeyframeTrack: Out of order keys.",this,o,n,s),e=!1;break}s=n}if(r!==void 0&&Xc(r))for(let o=0,n=r.length;o!==n;++o){let l=r[o];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_o,a=e.length-1,s=1;for(let o=1;o<a;++o){let n=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)n=!0;else{let c=o*i,h=c-i,d=c+i;for(let p=0;p!==i;++p){let m=t[c+p];if(m!==t[h+p]||m!==t[d+p]){n=!0;break}}}if(n){if(o!==s){e[s]=e[o];let c=o*i,h=s*i;for(let d=0;d!==i;++d)t[h+d]=t[c+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,n=s*i,l=0;l!==i;++l)t[n+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ws(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function nu(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function ou(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Hi.prototype.ValueTypeName="",Hi.prototype.TimeBufferType=Float32Array,Hi.prototype.ValueBufferType=Float32Array,Hi.prototype.DefaultInterpolation=vo;var Ya=class extends Hi{constructor(e,t,i){super(e,t,i)}};Ya.prototype.ValueTypeName="bool",Ya.prototype.ValueBufferType=Array,Ya.prototype.DefaultInterpolation=vs,Ya.prototype.InterpolantFactoryMethodLinear=void 0,Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Zp=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}};Zp.prototype.ValueTypeName="color";var $p=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}};$p.prototype.ValueTypeName="number";var Qp=class extends qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,n=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)$t.slerpFlat(a,0,s,l-o,s,l,n);return a}},lu=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Qp(this.times,this.values,this.getValueSize(),e)}};lu.prototype.ValueTypeName="quaternion",lu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Hi{constructor(e,t,i){super(e,t,i)}};Ka.prototype.ValueTypeName="string",Ka.prototype.ValueBufferType=Array,Ka.prototype.DefaultInterpolation=vs,Ka.prototype.InterpolantFactoryMethodLinear=void 0,Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends Hi{constructor(e,t,i,r){super(e,t,i,r)}};ef.prototype.ValueTypeName="vector";var Qo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(hu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!hu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function hu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var tf=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,n,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),n?n(u):u},this.setURLModifier=function(u){return n=u,this},this.addHandler=function(u,c){return l.push(u,c),this},this.removeHandler=function(u){let c=l.indexOf(u);return c!==-1&&l.splice(c,2),this},this.getHandler=function(u){for(let c=0,h=l.length;c<h;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new tf,el=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=new WeakMap,af=class extends el{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Qo.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let c=fa.get(s);c===void 0&&(c=[],fa.set(s,c)),c.push({onLoad:t,onError:r})}return s}let o=Na("img");function n(){u(),t&&t(this);let c=fa.get(this)||[];for(let h=0;h<c.length;h++){let d=c[h];d.onLoad&&d.onLoad(this)}fa.delete(this),a.manager.itemEnd(e)}function l(c){u(),r&&r(c),Qo.remove(`image:${e}`);let h=fa.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(c)}fa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",n,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",n,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qo.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},sf=class extends el{constructor(e){super(e)}load(e,t,i,r){let a=new mi,s=new af(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},tl=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uu=class extends tl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},il=new Ye,du=new C,cu=new C,pu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,n=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*s,0,0,.5*s+n,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+n,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xs=new C,js=new $t,Vi=new C,fu=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xs,js,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,js,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Xs,js,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,js,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new C,mu=new Qe,gu=new Qe,xi=class extends fu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(za*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let n=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/n,t-=s.offsetY*i/l,r*=s.width/n,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nf=class extends pu{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends tl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new nf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vu=class extends fu{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,n=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,n=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},of=class extends pu{constructor(){super(new vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lf=class extends tl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new of}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ma=-90,ga=1,rl=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xi(ma,ga,e,t);r.layers=this.layers,this.add(r);let a=new xi(ma,ga,e,t);a.layers=this.layers,this.add(a);let s=new xi(ma,ga,e,t);s.layers=this.layers,this.add(s);let o=new xi(ma,ga,e,t);o.layers=this.layers,this.add(o);let n=new xi(ma,ga,e,t);n.layers=this.layers,this.add(n);let l=new xi(ma,ga,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,n]=t;for(let l of t)this.remove(l);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,n,l,u]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hf=class extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},al="\\[\\]\\.:\\/",uf=new RegExp("["+al+"]","g"),sl="[^"+al+"]",df="[^"+al.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",sl),pf=/(WCOD+)?/.source.replace("WCOD",df),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),gf=new RegExp("^"+cf+pf+ff+mf+"$"),vf=["material","materials","bones","map"],_f=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class wa{constructor(t,i,r){this.path=i,this.parsedPath=r||wa.parseTrackName(i),this.node=wa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new wa.Composite(t,i,r):new wa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uf,"")}static parseTrackName(t){let i=gf.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);vf.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let o=0;o<s.length;o++){let n=s[o];if(n.name===i||n.uuid===i)return n;let l=r(n.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=wa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[a];if(o===void 0){let u=i.nodeName;Ve("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=_f,Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1),_u=new Ye,xf=class{constructor(e,t,i=0,r=1/0){this.ray=new Cs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_u),this}intersectObject(e,t=!0,i=[]){return nl(e,this,i,t),i.sort(xu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)nl(e[r],this,i,t);return i.sort(xu),i}};function xu(e,t){return e.distance-t.distance}function nl(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let s=e.children;for(let o=0,n=s.length;o<n;o++)nl(s[o],t,i,!0)}}var $1=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};function Mu(e,t,i,r){let a=Mf(r);switch(i){case rh:return e*t;case Un:return e*t/a.components*a.byteLength;case kn:return e*t/a.components*a.byteLength;case Ur:return e*t*2/a.components*a.byteLength;case On:return e*t*2/a.components*a.byteLength;case ah:return e*t*3/a.components*a.byteLength;case Ci:return e*t*4/a.components*a.byteLength;case Fn:return e*t*4/a.components*a.byteLength;case ds:case cs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ps:case fs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gn:case Vn:return Math.max(e,16)*Math.max(t,8)/4;case Bn:case Hn:return Math.max(e,8)*Math.max(t,8)/2;case Wn:case Xn:case qn:case Yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jn:case ms:case Kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Jn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $n:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Qn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case uo:case co:case po:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fo:case mo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gs:case go:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Mf(e){switch(e){case fi:case Ql:return{byteLength:1,components:1};case Ia:case eh:case Fi:return{byteLength:2,components:1};case Nn:case zn:return{byteLength:2,components:4};case Oi:case Dn:case Si:return{byteLength:4,components:1};case th:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yu(){let e=null,t=!1,i=null,r=null;function a(s,o){r=e.requestAnimationFrame(a),i(s,o)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function yf(e){let t=new WeakMap;function i(n,l){let u=n.array,c=n.usage,h=u.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,u,c),n.onUploadCallback();let p;if(u instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=e.HALF_FLOAT;else if(u instanceof Uint16Array)n.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=e.SHORT;else if(u instanceof Uint32Array)p=e.UNSIGNED_INT;else if(u instanceof Int32Array)p=e.INT;else if(u instanceof Int8Array)p=e.BYTE;else if(u instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:n.version,size:h}}function r(n,l,u){let c=l.array,h=l.updateRanges;if(e.bindBuffer(u,n),h.length===0)e.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],v=h[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let v=h[p];e.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)}function s(n){n.isInterleavedBufferAttribute&&(n=n.data);let l=t.get(n);l&&(e.deleteBuffer(l.buffer),t.delete(n))}function o(n,l){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let c=t.get(n);(!c||c.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let u=t.get(n);if(u===void 0)t.set(n,i(n,l));else if(u.version<n.version){if(u.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,n,l),u.version=n.version}}return{get:a,remove:s,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform float backgroundBlurriness;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:bf,alphahash_pars_fragment:Sf,alphamap_fragment:wf,alphamap_pars_fragment:Tf,alphatest_fragment:Ef,alphatest_pars_fragment:Af,aomap_fragment:Rf,aomap_pars_fragment:Pf,batching_pars_vertex:Cf,batching_vertex:Lf,begin_vertex:If,beginnormal_vertex:Df,bsdfs:Nf,iridescence_fragment:zf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Bf,color_fragment:Gf,color_pars_fragment:Hf,color_pars_vertex:Vf,color_vertex:Wf,common:Xf,defaultnormal_vertex:jf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Jf,colorspace_fragment:Zf,colorspace_pars_fragment:$f,envmap_fragment:Qf,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:s0,fog_fragment:n0,fog_pars_fragment:o0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:c0,lights_toon_fragment:f0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:x0,lights_fragment_begin:M0,lights_fragment_maps:y0,lights_fragment_end:b0,lightprobes_pars_fragment:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:P0,map_particle_fragment:C0,map_particle_pars_fragment:L0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:z0,morphnormal_vertex:U0,morphtarget_pars_vertex:k0,morphtarget_vertex:O0,normal_fragment_begin:F0,normal_fragment_maps:B0,normal_pars_fragment:G0,normal_pars_vertex:H0,normal_vertex:V0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:K0,packing:J0,premultiplied_alpha_fragment:Z0,project_vertex:$0,dithering_fragment:Q0,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:sm,shadowmask_pars_fragment:nm,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:cm,tonemapping_fragment:pm,tonemapping_pars_fragment:fm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:vm,uv_pars_vertex:_m,uv_vertex:xm,worldpos_vertex:Mm,background_vert:ym,background_frag:bm,backgroundCube_vert:Sm,backgroundCube_frag:wm,cube_vert:Tm,cube_frag:Em,depth_vert:Am,depth_frag:Rm,distance_vert:Pm,distance_frag:Cm,equirect_vert:Lm,equirect_frag:Im,linedashed_vert:Dm,linedashed_frag:Nm,meshbasic_vert:zm,meshbasic_frag:Um,meshlambert_vert:km,meshlambert_frag:Om,meshmatcap_vert:Fm,meshmatcap_frag:Bm,meshnormal_vert:Gm,meshnormal_frag:Hm,meshphong_vert:Vm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:jm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Km,points_frag:Jm,shadow_vert:Zm,shadow_frag:$m,sprite_vert:Qm,sprite_frag:eg},xe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Wi={basic:{uniforms:ni([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ni([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ni([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ni([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ni([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ni([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ni([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ni([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ni([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ni([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ni([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:ni([xe.common,xe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:ni([xe.lights,xe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Wi.physical={uniforms:ni([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ys={r:0,b:0,g:0},tg=new Ye,bu=new qe;bu.set(-1,0,0,0,1,0,0,0,1);function ig(e,t,i,r,a,s){let o=new Se(0),n=a===!0?0:1,l,u,c=null,h=0,d=null;function p(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let b=x.backgroundBlurriness>0;w=t.get(w,b)}return w}function m(x){let w=!1,b=p(x);b===null?g(o,n):b&&b.isColor&&(g(b,1),w=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(x,w){let b=p(w);b&&b.isCubeTexture?(u===void 0&&(u=new Q(new Le(1,1,1),new dr({name:"BackgroundCubeMaterial",uniforms:ca(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(bu),u.material.toneMapped=rt.getTransfer(b.colorSpace)!==dt,(c!==b||h!==b.version||d!==e.toneMapping)&&(u.material.needsUpdate=!0,c=b,h=b.version,d=e.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Q(new wr(2,2),new dr({name:"BackgroundMaterial",uniforms:ca(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||h!==b.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,c=b,h=b.version,d=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,w){x.getRGB(Ys,au(e)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,w,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,w=1){o.set(x),n=w,g(o,n)},getClearAlpha:function(){return n},setClearAlpha:function(x){n=x,g(o,n)},render:m,addToRenderList:v,dispose:f}}function rg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),s=a,o=!1;function n(I,N,G,D,B){let Y=!1,U=h(I,D,G,N);s!==U&&(s=U,u(s.object)),Y=p(I,D,G,B),Y&&m(I,D,G,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(I,N,G,D),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function u(I){return e.bindVertexArray(I)}function c(I){return e.deleteVertexArray(I)}function h(I,N,G,D){let B=D.wireframe===!0,Y=r[N.id];Y===void 0&&(Y={},r[N.id]=Y);let U=I.isInstancedMesh===!0?I.id:0,ee=Y[U];ee===void 0&&(ee={},Y[U]=ee);let j=ee[G.id];j===void 0&&(j={},ee[G.id]=j);let K=j[B];return K===void 0&&(K=d(l()),j[B]=K),K}function d(I){let N=[],G=[],D=[];for(let B=0;B<i;B++)N[B]=0,G[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:D,object:I,attributes:{},index:null}}function p(I,N,G,D){let B=s.attributes,Y=N.attributes,U=0,ee=G.getAttributes();for(let j in ee)if(ee[j].location>=0){let K=B[j],ae=Y[j];if(ae===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;U++}return s.attributesNum!==U||s.index!==D}function m(I,N,G,D){let B={},Y=N.attributes,U=0,ee=G.getAttributes();for(let j in ee)if(ee[j].location>=0){let K=Y[j];K===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),B[j]=ae,U++}s.attributes=B,s.attributesNum=U,s.index=D}function v(){let I=s.newAttributes;for(let N=0,G=I.length;N<G;N++)I[N]=0}function g(I){f(I,0)}function f(I,N){let G=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;G[I]=1,D[I]===0&&(e.enableVertexAttribArray(I),D[I]=1),B[I]!==N&&(e.vertexAttribDivisor(I,N),B[I]=N)}function x(){let I=s.newAttributes,N=s.enabledAttributes;for(let G=0,D=N.length;G<D;G++)N[G]!==I[G]&&(e.disableVertexAttribArray(G),N[G]=0)}function w(I,N,G,D,B,Y,U){U===!0?e.vertexAttribIPointer(I,N,G,B,Y):e.vertexAttribPointer(I,N,G,D,B,Y)}function b(I,N,G,D){v();let B=D.attributes,Y=G.getAttributes(),U=N.defaultAttributeValues;for(let ee in Y){let j=Y[ee];if(j.location>=0){let K=B[ee];if(K===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let ae=K.normalized,Pe=K.itemSize,Z=t.get(K);if(Z===void 0)continue;let ne=Z.buffer,Ee=Z.type,Ue=Z.bytesPerElement,Fe=Ee===e.INT||Ee===e.UNSIGNED_INT||K.gpuType===Dn;if(K.isInterleavedBufferAttribute){let fe=K.data,Ze=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ot=K.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Be=0;Be<j.locationSize;Be++)f(j.location+Be,fe.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Be=0;Be<j.locationSize;Be++)g(j.location+Be);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Be=0;Be<j.locationSize;Be++)w(j.location+Be,Pe/j.locationSize,Ee,ae,Ze*Ue,(ot+Pe/j.locationSize*Be)*Ue,Fe)}else{if(K.isInstancedBufferAttribute){for(let fe=0;fe<j.locationSize;fe++)f(j.location+fe,K.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<j.locationSize;fe++)g(j.location+fe);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let fe=0;fe<j.locationSize;fe++)w(j.location+fe,Pe/j.locationSize,Ee,ae,Pe*Ue,Pe/j.locationSize*fe*Ue,Fe)}}else if(U!==void 0){let ae=U[ee];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(j.location,ae);break;case 3:e.vertexAttrib3fv(j.location,ae);break;case 4:e.vertexAttrib4fv(j.location,ae);break;default:e.vertexAttrib1fv(j.location,ae)}}}}x()}function S(){R();for(let I in r){let N=r[I];for(let G in N){let D=N[G];for(let B in D){let Y=D[B];for(let U in Y)c(Y[U].object),delete Y[U];delete D[B]}}delete r[I]}}function A(I){if(r[I.id]===void 0)return;let N=r[I.id];for(let G in N){let D=N[G];for(let B in D){let Y=D[B];for(let U in Y)c(Y[U].object),delete Y[U];delete D[B]}}delete r[I.id]}function M(I){for(let N in r){let G=r[N];for(let D in G){let B=G[D];if(B[I.id]===void 0)continue;let Y=B[I.id];for(let U in Y)c(Y[U].object),delete Y[U];delete B[I.id]}}}function y(I){for(let N in r){let G=r[N],D=I.isInstancedMesh===!0?I.id:0,B=G[D];if(B!==void 0){for(let Y in B){let U=B[Y];for(let ee in U)c(U[ee].object),delete U[ee];delete B[Y]}delete G[D],Object.keys(G).length===0&&delete r[N]}}}function R(){L(),o=!0,s!==a&&(s=a,u(s.object))}function L(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:n,reset:R,resetDefaultState:L,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function ag(e,t,i){let r;function a(l){r=l}function s(l,u){e.drawArrays(r,l,u),i.update(u,r,1)}function o(l,u,c){c!==0&&(e.drawArraysInstanced(r,l,u,c),i.update(u,r,c))}function n(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,u,0,c);let h=0;for(let d=0;d<c;d++)h+=u[d];i.update(h,r,1)}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=n}function sg(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(M){return!(M!==Ci&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(M){let y=M===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==fi&&M!==Si&&!y&&r.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",c=l(u);c!==u&&(ke("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&h===!1;i.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:n,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:b,maxSamples:S,samples:A}}function ng(e){let t=this,i=null,r=0,a=!1,s=!1,o=new hr,n=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||r!==0||a;return a=d,r=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){i=c(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=e.get(h);if(!a||m===null||m.length===0||s&&!g)s?c(null):u();else{let x=s?0:r,w=x*4,b=f.clippingState||null;l.value=b,b=c(m,d,w,p);for(let S=0;S!==w;++S)b[S]=i[S];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(h,d,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=p+v*4,x=d.matrixWorldInverse;n.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,b=p;w!==v;++w,b+=4)o.copy(h[w]).applyMatrix4(x,n),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ol=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $h(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Le(5,5,5),a=new dr({name:"CubemapFromEquirect",uniforms:ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:jr});a.uniforms.tEquirect.value=t;let s=new Q(r,a),o=t.minFilter;return t.minFilter===mr&&(t.minFilter=ui),new rl(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Su=256,og=3,lg=20,wu=256,Tu=16,hg=3,ug=new C,dg=new Se,Eu=class Qd{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rl(1,10,null),this._boxMesh=new Q(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:o=256,position:n=ug}=s,l=this._renderer;this._setSize(o);let u=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(dg));let g=new rl(r,a,c);return g.position.copy(n),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,i)),this._applyPMREM(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Su,_h(t))}_fromTexture(t,i){t.mapping===Yr||t.mapping===La?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Au(t,!1,!1),r=Math.log2(t)-og;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Au(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,s=this._cubeCamera;a.material=r,s.renderTarget=t,s.activeMipmapLevel=i;let o=t.width>>i;t.viewport.set(0,0,o,o),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===Yr||t.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ru()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=pg());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/Tu);for(let o=0;o<=r;o++){let n=Qd.lodToRoughness(o,r);if(o>r-hg)s.roughness.value=n,this._renderCube(t,o,this._integrationMaterial);else{let l=n>0?Math.log2(i)+.5*Math.log2(6/(wu*Math.pow(n,4)))+.5:0;a.roughness.value=n,a.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=fg());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(s,0,r)}};function Au(e,t,i){return new ol(e,{minFilter:mr,generateMipmaps:t,type:Fi,colorSpace:_s,depthBuffer:i})}function Ja(e,t,i){return new dr({name:e,uniforms:t,vertexShader:Je.cube_vert,fragmentShader:i,side:si,blending:jr,depthTest:!1,depthWrite:!1})}function cg(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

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
	`)}function pg(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`)}function fg(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function Ru(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pu(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Pn||p===Cn)if(t.has(d)){let m=t.get(d).texture;return n(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new ol(m.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",u),n(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Pn||p===Cn,v=p===Yr||p===La;if(m||v){let g=i.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return r===null&&(r=new Eu(e)),g=m?r.fromEquirectangular(d,g):r.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||v&&x&&l(x)?(r===null&&(r=new Eu(e)),g=m?r.fromEquirectangular(d):r.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function n(d,p){return p===Pn?d.mapping=Yr:p===Cn&&(d.mapping=La),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=i.get(p);m!==void 0&&(i.delete(p),m.dispose())}function h(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:h}}function gg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ms("WebGLRenderer: "+r+" extension not supported."),a}}}function vg(e,t,i,r){let a={},s=new WeakMap,o=new FinalizationRegistry(m=>delete a[m]);function n(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",n),delete a[m.id],o.unregister(m);let v=s.get(m);v&&(t.remove(v),s.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,i.memory.geometries--}function u(m,v){return a[v.id]!==void 0||(v.addEventListener("dispose",n),a[v.id]=new WeakRef(v),o.register(v,v.id,v),i.memory.geometries++),v}function c(m){let v=m.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let x=v!==null?v.array.length:g.array.length/3-1,w=g.count>=65535?Uh:zh,b=new w(Math.ceil(x/3)*6,1),S=b.array;if(v!==null){let M=v.array;f=v.version;for(let y=0,R=0;y<x;y+=3){let L=M[y+0],I=M[y+1],N=M[y+2];S[R++]=L,S[R++]=I,S[R++]=I,S[R++]=N,S[R++]=N,S[R++]=L}}else{f=g.version;for(let M=0,y=0;M<x;M+=3){let R=M+0,L=M+1,I=M+2;S[y++]=R,S[y++]=L,S[y++]=L,S[y++]=I,S[y++]=I,S[y++]=R}}b.version=f;let A=s.get(m);A&&t.remove(A),s.set(m,b)}function d(m){let v=s.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(let m in a){let v=a[m].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function _g(e,t,i){let r;function a(h){r=h}let s,o;function n(h){s=h.type,o=h.bytesPerElement}function l(h,d){e.drawElements(r,d,s,h*o),i.update(d,r,1)}function u(h,d,p){p!==0&&(e.drawElementsInstanced(r,d,s,h*o,p),i.update(d,r,p))}function c(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,s,h,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v];i.update(m,r,1)}this.setMode=a,this.setIndex=n,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function xg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,o,n){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=n*(s/3);break;case e.LINES:i.lines+=n*(s/2);break;case e.LINE_STRIP:i.lines+=n*(s-1);break;case e.LINE_LOOP:i.lines+=n*s;break;case e.POINTS:i.points+=n*s;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Mg(e,t,i){let r=new WeakMap,a=new pt;function s(o,n,l){let u=o.morphTargetInfluences,c=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,h=c!==void 0?c.length:0,d=r.get(n);if(d===void 0||d.count!==h){let p=function(){y.dispose(),r.delete(n),n.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let m=n.morphAttributes.position!==void 0,v=n.morphAttributes.normal!==void 0,g=n.morphAttributes.color!==void 0,f=n.morphAttributes.position||[],x=n.morphAttributes.normal||[],w=n.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let S=n.attributes.position.count*b,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*A*4*h),y=new wh(M,S,A,h);y.type=Si,y.needsUpdate=!0;let R=b*4;for(let L=0;L<h;L++){let I=f[L],N=x[L],G=w[L],D=S*A*4*L;for(let B=0;B<I.count;B++){let Y=B*R;m===!0&&(a.fromBufferAttribute(I,B),M[D+Y+0]=a.x,M[D+Y+1]=a.y,M[D+Y+2]=a.z,M[D+Y+3]=0),v===!0&&(a.fromBufferAttribute(N,B),M[D+Y+4]=a.x,M[D+Y+5]=a.y,M[D+Y+6]=a.z,M[D+Y+7]=0),g===!0&&(a.fromBufferAttribute(G,B),M[D+Y+8]=a.x,M[D+Y+9]=a.y,M[D+Y+10]=a.z,M[D+Y+11]=G.itemSize===4?a.w:1)}}d={count:h,texture:y,size:new Qe(S,A)},r.set(n,d),n.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let p=0;for(let v=0;v<u.length;v++)p+=u[v];let m=n.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function yg(e,t,i,r,a){let s=new WeakMap;function o(u){let c=a.render.frame,h=u.geometry,d=t.get(u,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(i.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&i.update(u.instanceColor,e.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function n(){s=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:o,dispose:n}}var bg={[Xl]:"LINEAR_TONE_MAPPING",[jl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Rn]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function Sg(e,t,i,r,a,s){let o=new Bi(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n=null,l=null,u=null,c=new Xt;c.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ft([0,2,0,0,2,0],2));let h=new Vp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Q(c,h),p=new vu(-1,1,1,-1,0,1),m=null,v=null,g=!1,f,x=null,w=[],b=!1;this.setSize=function(S,A){o.setSize(S,A),n!==null&&n.setSize(S,A),l!==null&&l.setSize(S,A);for(let M=0;M<w.length;M++){let y=w[M];y.setSize&&y.setSize(S,A)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let A=o.width,M=o.height;w.length>0&&n===null&&(n=new Bi(A,M,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new Bi(A,M,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let y=a===!0&&w.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&u===null&&(u=new da(A,M),s===!0&&(u.format=vr,u.type=Kr)),o.dispose(),o.depthTexture=y?u:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<w.length;R++){let L=w[R];L.setSize&&L.setSize(A,M),y&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(u)}},this.begin=function(S,A){if(g||S.toneMapping===er&&w.length===0)return!1;if(x=A,A!==null){let M=A.width,y=A.height;(o.width!==M||o.height!==y)&&this.setSize(M,y)}return b===!1&&S.setRenderTarget(o),f=S.toneMapping,S.toneMapping=er,!0},this.hasRenderPass=function(){return b},this.end=function(S,A){S.toneMapping=f,g=!0;let M=o,y=n;for(let R=0;R<w.length;R++){let L=w[R];L.enabled!==!1&&(L.render(S,y,M,A),L.needsSwap!==!1&&(M=y,y=y===n?l:n))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,h.defines={},rt.getTransfer(m)===dt&&(h.defines.SRGB_TRANSFER="");let R=bg[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(x),S.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),n!==null&&n.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Cu=new mi,Lu=new da(1,1),Iu=new Qh(1),Du=new wh,Nu=new mp,zu=new $h,Uu=[],ku=[],Ou=new Float32Array(16),Fu=new Float32Array(9),Bu=new Float32Array(4);function va(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Uu[a];if(s===void 0&&(s=new Float32Array(a),Uu[a]=s),t!==0){r.toArray(s,0);for(let o=1,n=0;o!==t;++o)n+=i,e[o].toArray(s,n)}return s}function It(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Dt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Ks(e,t){let i=ku[t];i===void 0&&(i=new Int32Array(t),ku[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function wg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Tg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2fv(this.addr,t),Dt(i,t)}}function Eg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(It(i,t))return;e.uniform3fv(this.addr,t),Dt(i,t)}}function Ag(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4fv(this.addr,t),Dt(i,t)}}function Rg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Dt(i,t)}else{if(It(i,r))return;Bu.set(r),e.uniformMatrix2fv(this.addr,!1,Bu),Dt(i,r)}}function Pg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Dt(i,t)}else{if(It(i,r))return;Fu.set(r),e.uniformMatrix3fv(this.addr,!1,Fu),Dt(i,r)}}function Cg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(It(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Dt(i,t)}else{if(It(i,r))return;Ou.set(r),e.uniformMatrix4fv(this.addr,!1,Ou),Dt(i,r)}}function Lg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Ig(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2iv(this.addr,t),Dt(i,t)}}function Dg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3iv(this.addr,t),Dt(i,t)}}function Ng(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4iv(this.addr,t),Dt(i,t)}}function zg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Ug(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(It(i,t))return;e.uniform2uiv(this.addr,t),Dt(i,t)}}function kg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(It(i,t))return;e.uniform3uiv(this.addr,t),Dt(i,t)}}function Og(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(It(i,t))return;e.uniform4uiv(this.addr,t),Dt(i,t)}}function Js(e){return e.version===0&&(e.compareFunction=ch,e.needsUpdate=!0),e}function Fg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=Js(Lu):s=Cu,i.setTexture2D(t||s,a)}function Bg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Nu,a)}function Gg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Js(Iu):s=zu,i.setTextureCube(t||s,a)}function Hg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Du,a)}function Vg(e){switch(e){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Rg;case 35675:return Pg;case 35676:return Cg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ig;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return zg;case 36294:return Ug;case 36295:return kg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Wg(e,t){e.uniform1fv(this.addr,t)}function Xg(e,t){let i=va(t,this.size,2);e.uniform2fv(this.addr,i)}function jg(e,t){let i=va(t,this.size,3);e.uniform3fv(this.addr,i)}function qg(e,t){let i=va(t,this.size,4);e.uniform4fv(this.addr,i)}function Yg(e,t){let i=va(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Kg(e,t){let i=va(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Jg(e,t){let i=va(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Zg(e,t){e.uniform1iv(this.addr,t)}function $g(e,t){e.uniform2iv(this.addr,t)}function Qg(e,t){e.uniform3iv(this.addr,t)}function ev(e,t){e.uniform4iv(this.addr,t)}function tv(e,t){e.uniform1uiv(this.addr,t)}function iv(e,t){e.uniform2uiv(this.addr,t)}function rv(e,t){e.uniform3uiv(this.addr,t)}function av(e,t){e.uniform4uiv(this.addr,t)}function sv(e,t,i){let r=this.cache,a=t.length,s=Ks(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Dt(r,s));let o;this.type===e.SAMPLER_2D_SHADOW?o=Js(Lu):o=Cu;for(let n=0;n!==a;++n)i.setTexture2D(t[n]||o,s[n])}function nv(e,t,i){let r=this.cache,a=t.length,s=Ks(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Dt(r,s));for(let o=0;o!==a;++o)i.setTexture3D(t[o]||Nu,s[o])}function ov(e,t,i){let r=this.cache,a=t.length,s=Ks(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Dt(r,s));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Js(Iu):o=zu;for(let n=0;n!==a;++n)i.setTextureCube(t[n]||o,s[n])}function lv(e,t,i){let r=this.cache,a=t.length,s=Ks(i,a);It(r,s)||(e.uniform1iv(this.addr,s),Dt(r,s));for(let o=0;o!==a;++o)i.setTexture2DArray(t[o]||Du,s[o])}function hv(e){switch(e){case 5126:return Wg;case 35664:return Xg;case 35665:return jg;case 35666:return qg;case 35674:return Yg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Qg;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return iv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}var uv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},dv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},cv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},ll=/(\w+)(\])?(\[|\.)?/g;function Gu(e,t){e.seq.push(t),e.map[t.id]=t}function pv(e,t,i){let r=e.name,a=r.length;for(ll.lastIndex=0;;){let s=ll.exec(r),o=ll.lastIndex,n=s[1],l=s[2]==="]",u=s[3];if(l&&(n=n|0),u===void 0||u==="["&&o+2===a){Gu(i,u===void 0?new uv(n,e,t):new dv(n,e,t));break}else{let c=i.map[n];c===void 0&&(c=new cv(n),Gu(i,c)),i=c}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),n=e.getUniformLocation(t,o.name);pv(o,n,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],n=i[o.id];n.needsUpdate!==!1&&o.setValue(e,n.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Hu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var fv=37297,mv=0;function gv(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let o=a;o<s;o++){let n=o+1;r.push(`${n===t?">":" "} ${n}: ${i[o]}`)}return r.join(`
`)}var Vu=new qe;function vv(e){rt._getMatrix(Vu,rt.workingColorSpace,e);let t=`mat3( ${Vu.elements.map(i=>i.toFixed(4))} )`;switch(rt.getTransfer(e)){case xs:return[t,"LinearTransferOETF"];case dt:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Wu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+gv(e.getShaderSource(t),o)}else return a}function _v(e,t){let i=vv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[Xl]:"Linear",[jl]:"Reinhard",[ql]:"Cineon",[Rn]:"ACESFilmic",[Kl]:"AgX",[Jl]:"Neutral",[Yl]:"Custom"};function Mv(e,t){let i=xv[t];return i===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var $s=new C;function yv(){rt.getLuminanceCoefficients($s);let e=$s.x.toFixed(4),t=$s.y.toFixed(4),i=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Sv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function wv(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),o=s.name,n=1;s.type===e.FLOAT_MAT2&&(n=2),s.type===e.FLOAT_MAT3&&(n=3),s.type===e.FLOAT_MAT4&&(n=4),i[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:n}}return i}function Za(e){return e!==""}function Xu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ju(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(e){return e.replace(Tv,Ev)}function Ev(e,t){let i=Je[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hl(i)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(e){return e.replace(Av,Rv)}function Rv(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Yu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Pv={[ls]:"SHADOWMAP_TYPE_PCF",[Pa]:"SHADOWMAP_TYPE_VSM"};function Cv(e){return Pv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lv={[La]:"ENVMAP_MODE_REFRACTION"};function Iv(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Lv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dv={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Lc]:"ENVMAP_BLENDING_MIX",[Ic]:"ENVMAP_BLENDING_ADD"};function Nv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[e.combine]||"ENVMAP_BLENDING_NONE"}function zv(e,t,i,r){let a=e.getContext(),s=i.defines,o=i.vertexShader,n=i.fragmentShader,l=Cv(i),u=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Iv(i),h=Nv(i),d=bv(i),p=Sv(s),m=a.createProgram(),v,g,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Za).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Za).join(`
`),g.length>0&&(g+=`
`)):(v=[Yu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),g=[Yu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==er?"#define TONE_MAPPING":"",i.toneMapping!==er?Je.tonemapping_pars_fragment:"",i.toneMapping!==er?Mv("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,_v("linearToOutputTexel",i.outputColorSpace),yv(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Za).join(`
`)),o=hl(o),o=Xu(o,i),o=ju(o,i),n=hl(n),n=Xu(n,i),n=ju(n,i),o=qu(o),n=qu(n),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",i.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=f+v+o,w=f+g+n,b=Hu(a,a.VERTEX_SHADER,x),S=Hu(a,a.FRAGMENT_SHADER,w);a.attachShader(m,b),a.attachShader(m,S),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function A(L){if(e.debug.checkShaderErrors){let I=a.getProgramInfoLog(m)||"",N=a.getShaderInfoLog(b)||"",G=a.getShaderInfoLog(S)||"",D=I.trim(),B=N.trim(),Y=G.trim(),U=!0,ee=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,b,S);else{let j=Wu(a,b,"vertex"),K=Wu(a,S,"fragment");Ve("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+j+`
`+K)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(B===""||Y==="")&&(ee=!1);ee&&(L.diagnostics={runnable:U,programLog:D,vertexShader:{log:B,prefix:v},fragmentShader:{log:Y,prefix:g}})}a.deleteShader(b),a.deleteShader(S),M=new Zs(a,m),y=wv(a,m)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(m,fv)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var Uv=0,kv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ov(e),t.set(e,i)),i}},Ov=class{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}};function Fv(e){return e===Ur||e===ms||e===gs}function Bv(e,t,i,r,a,s){let o=new Ro,n=new kv,l=new Set,u=[],c=new Map,h=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,R,L,I,N){let G=L.fog,D=I.geometry,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=t.get(M.envMap||B,Y),ee=d[M.type],j=r.precision;M.precision!==null&&(j=r.getMaxPrecision(M.precision),j!==M.precision&&ke("WebGLProgram.getParameters:",M.precision,"not supported, using",j,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ae=K!==void 0?K.length:0,Pe=0;D.morphAttributes.position!==void 0&&(Pe=1),D.morphAttributes.normal!==void 0&&(Pe=2),D.morphAttributes.color!==void 0&&(Pe=3);let Z,ne,Ee,Ue;if(ee){let be=Wi[ee];Z=be.vertexShader,ne=be.fragmentShader}else{Z=M.vertexShader,ne=M.fragmentShader;let be=n.getVertexShaderStage(M),xt=n.getFragmentShaderStage(M);n.update(M,be,xt),Ee=be.id,Ue=xt.id}let Fe=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ze=I.isInstancedMesh===!0,ot=I.isBatchedMesh===!0,Be=!!M.map,Ft=!!M.matcap,ti=!!U,Bt=ti&&U.isPMREMTexture===!0,At=!!M.aoMap,oi=!!M.lightMap,pi=!!M.bumpMap&&M.wireframe===!1,Rt=!!M.normalMap,Yt=!!M.displacementMap,li=!!M.emissiveMap,hi=!!M.metalnessMap,Ai=!!M.roughnessMap,F=M.anisotropy>0,Ri=M.clearcoat>0,ct=M.diffuseRoughness>0,zt=M.dispersion>0,_e=M.retroreflectivity>0,gt=M.iridescence>0,Ge=M.sheen>0,Xe=M.transmission>0,Kt=F&&!!M.anisotropyMap,P=Ri&&!!M.clearcoatMap,T=Ri&&!!M.clearcoatNormalMap,V=Ri&&!!M.clearcoatRoughnessMap,re=ct&&!!M.diffuseRoughnessMap,J=gt&&!!M.iridescenceMap,me=gt&&!!M.iridescenceThicknessMap,de=Ge&&!!M.sheenColorMap,O=Ge&&!!M.sheenRoughnessMap,te=!!M.specularMap,Me=!!M.specularColorMap,z=!!M.specularIntensityMap,q=Xe&&!!M.transmissionMap,ie=Xe&&!!M.thicknessMap,oe=!!M.gradientMap,ge=!!M.alphaMap,ce=M.alphaTest>0,De=!!M.alphaHash,se=!!M.extensions,je=er;M.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(je=e.toneMapping);let He=Bt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,it={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:ne,defines:M.defines,customVertexShaderID:Ee,customFragmentShaderID:Ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:j,batching:ot,batchingColor:ot&&I._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&I.instanceColor!==null,instancingMorph:Ze&&I.morphTexture!==null,outputColorSpace:Fe===null?e.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Be,matcap:Ft,envMap:ti,envMapMode:ti&&U.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?He.length-1:null,envMapSize:Bt?He[0].width:null,aoMap:At,lightMap:oi,bumpMap:pi,normalMap:Rt,displacementMap:Yt,emissiveMap:li,normalMapObjectSpace:Rt&&M.normalMapType===Uc,normalMapTangentSpace:Rt&&M.normalMapType===xo,packedNormalMap:Rt&&M.normalMapType===xo&&Fv(M.normalMap.format),metalnessMap:hi,roughnessMap:Ai,anisotropy:F,anisotropyMap:Kt,clearcoat:Ri,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ct,diffuseRoughnessMap:re,dispersion:zt,retroreflection:_e,iridescence:gt,iridescenceMap:J,iridescenceThicknessMap:me,sheen:Ge,sheenColorMap:de,sheenRoughnessMap:O,specularMap:te,specularColorMap:Me,specularIntensityMap:z,transmission:Xe,transmissionMap:q,thicknessMap:ie,gradientMap:oe,opaque:M.transparent===!1&&M.blending===zr&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:ce,alphaHash:De,combine:M.combine,mapUv:Be&&p(M.map.channel),aoMapUv:At&&p(M.aoMap.channel),lightMapUv:oi&&p(M.lightMap.channel),bumpMapUv:pi&&p(M.bumpMap.channel),normalMapUv:Rt&&p(M.normalMap.channel),displacementMapUv:Yt&&p(M.displacementMap.channel),emissiveMapUv:li&&p(M.emissiveMap.channel),metalnessMapUv:hi&&p(M.metalnessMap.channel),roughnessMapUv:Ai&&p(M.roughnessMap.channel),anisotropyMapUv:Kt&&p(M.anisotropyMap.channel),clearcoatMapUv:P&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:O&&p(M.sheenRoughnessMap.channel),specularMapUv:te&&p(M.specularMap.channel),specularColorMapUv:Me&&p(M.specularColorMap.channel),specularIntensityMapUv:z&&p(M.specularIntensityMap.channel),transmissionMapUv:q&&p(M.transmissionMap.channel),thicknessMapUv:ie&&p(M.thicknessMap.channel),alphaMapUv:ge&&p(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Rt||F),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Be||ge),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Rt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Pe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:li&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===si,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(g(y,M),f(y,M),y.push(e.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function g(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapPMREM),M.push(y.envMapMaxLod),M.push(y.envMapSize),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.diffuseRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.numSunLights),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numSunLightShadows),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.numLightProbeGrids),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function f(M,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){let y=d[M.type],R;if(y){let L=Wi[y];R=Bp.clone(L.uniforms)}else R=M.uniforms;return R}function w(M,y){let R=c.get(y);return R!==void 0?++R.usedTimes:(R=new zv(e,y,M,a),u.push(R),c.set(y,R)),R}function b(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),c.delete(M.cacheKey),M.destroy()}}function S(M){n.remove(M)}function A(){n.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:b,releaseShaderCache:S,programs:u,dispose:A}}function Gv(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let n=e.get(o);return n===void 0&&(n={},e.set(o,n)),n}function r(o){e.delete(o)}function a(o,n,l){e.get(o)[n]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function Hv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Ku(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ju(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function n(d,p,m,v,g,f){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:f},e[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.materialVariant=o(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=f),t++,x}function l(d,p,m,v,g,f,x){x.reversedDepth===!0&&(g=-g);let w=n(d,p,m,v,g,f);m.transmission>0?r.push(w):m.transparent===!0?a.push(w):i.push(w)}function u(d,p,m,v,g,f){let x=n(d,p,m,v,g,f);m.transmission>0?r.unshift(x):m.transparent===!0?a.unshift(x):i.unshift(x)}function c(d,p){i.length>1&&i.sort(d||Hv),r.length>1&&r.sort(p||Ku),a.length>1&&a.sort(p||Ku)}function h(){for(let d=t,p=e.length;d<p;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:u,finish:h,sort:c}}function Vv(){let e=new WeakMap;function t(r,a){let s=e.get(r),o;return s===void 0?(o=new Ju,e.set(r,[o])):a>=s.length?(o=new Ju,s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function Wv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new C,color:new Se};break;case"SpotLight":i={position:new C,direction:new C,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new C,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new C,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=i,i}}}function Xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var jv=0;function qv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Yv(e){let t=new Wv,i=Xv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new C);let a=new C,s=new Ye,o=new Ye;function n(u){let c=0,h=0,d=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,x=0,w=0,b=0,S=0,A=0,M=0,y=0,R=0,L=0;u.sort(qv);for(let N=0,G=u.length;N<G;N++){let D=u[N],B=D.color,Y=D.intensity,U=D.distance,ee=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ur?ee=D.shadow.map.texture:ee=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=B.r*Y,h+=B.g*Y,d+=B.b*Y;else if(D.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(D.sh.coefficients[j],Y);L++}else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ae=i.get(D);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[m]=ae,r.sunShadowMap[m]=ee;let Pe=K.getViewportCount();for(let Z=0;Z<Pe;Z++)r.sunShadowMatrix[v+Z]=K.getMatrix(Z),r.sunShadowCascade[v+Z]=K._cascadeData[Z];v+=Pe,m++}r.sun[p]=j,p++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,ae=i.get(D);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,r.directionalShadow[g]=ae,r.directionalShadowMap[g]=ee,r.directionalShadowMatrix[g]=D.shadow.matrix,S++}r.directional[g]=j,g++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(B).multiplyScalar(Y),j.distance=U,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,r.spot[x]=j;let K=D.shadow;if(D.map&&(r.spotLightMap[y]=D.map,y++,K.updateMatrices(D),D.castShadow&&R++),r.spotLightMatrix[x]=K.matrix,D.castShadow){let ae=i.get(D);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,r.spotShadow[x]=ae,r.spotShadowMap[x]=ee,M++}x++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(B).multiplyScalar(Y),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),r.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let K=D.shadow,ae=i.get(D);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,ae.shadowCameraNear=K.camera.near,ae.shadowCameraFar=K.camera.far,r.pointShadow[f]=ae,r.pointShadowMap[f]=ee,r.pointShadowMatrix[f]=D.shadow.matrix,A++}r.point[f]=j,f++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(Y),j.groundColor.copy(D.groundColor).multiplyScalar(Y),r.hemi[b]=j,b++}}w>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=xe.LTC_FLOAT_1,r.rectAreaLTC2=xe.LTC_FLOAT_2):(r.rectAreaLTC1=xe.LTC_HALF_1,r.rectAreaLTC2=xe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=h,r.ambient[2]=d;let I=r.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==f||I.spotLength!==x||I.rectAreaLength!==w||I.hemiLength!==b||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==A||I.numSpotShadows!==M||I.numSpotMaps!==y||I.numLightProbes!==L)&&(r.sun.length=p,r.directional.length=g,r.spot.length=x,r.rectArea.length=w,r.point.length=f,r.hemi.length=b,r.sunShadow.length=m,r.sunShadowMap.length=m,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+y-R,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=L,I.sunLength=p,I.directionalLength=g,I.pointLength=f,I.spotLength=x,I.rectAreaLength=w,I.hemiLength=b,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=A,I.numSpotShadows=M,I.numSpotMaps=y,I.numLightProbes=L,r.version=jv++)}function l(u,c){let h=0,d=0,p=0,m=0,v=0,g=0,f=c.matrixWorldInverse;for(let x=0,w=u.length;x<w;x++){let b=u[x];if(b.isSunLight){let S=r.sun[h];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),h++}else if(b.isDirectionalLight){let S=r.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(f),d++}else if(b.isSpotLight){let S=r.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let S=r.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),o.identity(),s.copy(b.matrixWorld),s.premultiply(f),o.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let S=r.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let S=r.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),g++}}}return{setup:n,setupView:l,state:r}}function Zu(e){let t=new Yv(e),i=[],r=[],a=[];function s(h){c.camera=h,i.length=0,r.length=0,a.length=0}function o(h){h.isLightProbeGrid?a.push(h):i.push(h)}function n(h){r.push(h)}function l(){t.setup(i),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:n}}function Kv(e){let t=new WeakMap;function i(a,s=0){let o=t.get(a),n;return o===void 0?(n=new Zu(e),t.set(a,[n])):s>=o.length?(n=new Zu(e),o.push(n)):n=o[s],n}function r(){t=new WeakMap}return{get:i,dispose:r}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`,$v=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Qv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],$u=new Ye,$a=new C,ul=new C;function e1(e,t,i){let r=new ja,a=new Qe,s=new Qe,o=new pt,n=new $o,l=new Wp,u={},c=i.maxTextureSize,h={[Nr]:si,[si]:Nr,[Ht]:Ht},d=new dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Jv,fragmentShader:Zv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Q(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let f=this.type;this.render=function(A,M,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Fl&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let R=e.getRenderTarget(),L=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),N=e.state;N.setBlending(jr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=f!==this.type;G&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=A.length;D<B;D++){let Y=A[D],U=Y.shadow;if(U===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let ee=U.getFrameExtents();a.multiply(ee),s.copy(U.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/ee.x),a.x=s.x*ee.x,U.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/ee.y),a.y=s.y*ee.y,U.mapSize.y=s.y));let j=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=j,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Pa){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Bi(a.x,a.y,{format:Ur,type:Fi,minFilter:ui,magFilter:ui,generateMipmaps:!1}),U.map.texture.name=Y.name+".shadowMap",U.map.depthTexture=new da(a.x,a.y,Si),U.map.depthTexture.name=Y.name+".shadowMapDepth",U.map.depthTexture.format=gr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt}else Y.isPointLight?(U.map=new ol(a.x),U.map.depthTexture=new Qh(a.x,Oi)):(U.map=new Bi(a.x,a.y),U.map.depthTexture=new da(a.x,a.y,Oi)),U.map.depthTexture.name=Y.name+".shadowMap",U.map.depthTexture.format=gr,this.type===ls?(U.map.depthTexture.compareFunction=j?dh:uh,U.map.depthTexture.minFilter=ui,U.map.depthTexture.magFilter=ui):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Y.isPointLight!==!0&&U.updateMatrices(Y,y);let ae=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let Pe=0;Pe<K;Pe++){let Z=U.getCamera(Pe);if(Y.isPointLight){let ne=U.camera,Ee=U.matrix,Ue=Y.distance||ne.far;Ue!==ne.far&&(ne.far=Ue,ne.updateProjectionMatrix()),$a.setFromMatrixPosition(Y.matrixWorld),ne.position.copy($a),ul.copy(ne.position),ul.add($v[Pe]),ne.up.copy(Qv[Pe]),ne.lookAt(ul),ne.updateMatrixWorld(),Ee.makeTranslation(-$a.x,-$a.y,-$a.z),$u.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),U._frustum.setFromProjectionMatrix($u,ne.coordinateSystem,ne.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,Pe),e.clear();else{Pe===0&&(e.setRenderTarget(U.map),e.clear());let ne=U.getViewport(Pe);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),N.viewport(o)}r=U.getFrustum(Pe),b(M,y,Z,Y,ae,this.type)}U.isPointLightShadow!==!0&&this.type===Pa&&x(U,y),U.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(R,L,I)};function x(A,M){let y=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Bi(a.x,a.y,{format:Ur,type:Fi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(M,null,y,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(M,null,y,p,v,null)}function w(A,M,y,R){let L=null,I=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)L=I;else if(L=y.isPointLight===!0?l:n,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=L.uuid,G=M.uuid,D=u[N];D===void 0&&(D={},u[N]=D);let B=D[G];B===void 0&&(B=L.clone(),D[G]=B,M.addEventListener("dispose",S)),L=B}if(L.visible=M.visible,L.wireframe=M.wireframe,R===Pa?L.side=M.shadowSide!==null?M.shadowSide:M.side:L.side=M.shadowSide!==null?M.shadowSide:h[M.side],L.alphaMap=M.alphaMap,L.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,L.map=M.map,L.clipShadows=M.clipShadows,L.clippingPlanes=M.clippingPlanes,L.clipIntersection=M.clipIntersection,L.displacementMap=M.displacementMap,L.displacementScale=M.displacementScale,L.displacementBias=M.displacementBias,L.wireframeLinewidth=M.wireframeLinewidth,L.linewidth=M.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=e.properties.get(L);N.light=y}return L}function b(A,M,y,R,L,I){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Pa)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let G=t.update(A),D=A.material;if(Array.isArray(D)){let B=G.groups;for(let Y=0,U=B.length;Y<U;Y++){let ee=B[Y],j=D[ee.materialIndex];if(j&&j.visible){let K=w(A,j,R,I);A.onBeforeShadow(e,A,M,y,G,K,ee),e.renderBufferDirect(y,null,G,K,A,ee),A.onAfterShadow(e,A,M,y,G,K,ee)}}}else if(D.visible){let B=w(A,D,R,I);A.onBeforeShadow(e,A,M,y,G,B,null),e.renderBufferDirect(y,null,G,B,A,null),A.onAfterShadow(e,A,M,y,G,B,null)}}let N=A.children;for(let G=0,D=N.length;G<D;G++)b(N[G],M,y,R,L,I)}function S(A){A.target.removeEventListener("dispose",S);for(let M in u){let y=u[M],R=A.target.uuid;R in y&&(y[R].dispose(),delete y[R])}}}function t1(e,t){function i(){let z=!1,q=new pt,ie=null,oe=new pt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!z&&(e.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){z=ge},setClear:function(ge,ce,De,se,je){je===!0&&(ge*=se,ce*=se,De*=se),q.set(ge,ce,De,se),oe.equals(q)===!1&&(e.clearColor(ge,ce,De,se),oe.copy(q))},reset:function(){z=!1,ie=null,oe.set(-1,0,0,0)}}}function r(){let z=!1,q=!1,ie=null,oe=null,ge=null;return{setReversed:function(ce){if(q!==ce){let De=t.get("EXT_clip_control");ce?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),q=ce;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return q},setTest:function(ce){ce?fe(e.DEPTH_TEST):Ze(e.DEPTH_TEST)},setMask:function(ce){ie!==ce&&!z&&(e.depthMask(ce),ie=ce)},setFunc:function(ce){if(q&&(ce=Yc[ce]),oe!==ce){switch(ce){case yn:e.depthFunc(e.NEVER);break;case bn:e.depthFunc(e.ALWAYS);break;case Sn:e.depthFunc(e.LESS);break;case Ca:e.depthFunc(e.LEQUAL);break;case wn:e.depthFunc(e.EQUAL);break;case Tn:e.depthFunc(e.GEQUAL);break;case En:e.depthFunc(e.GREATER);break;case An:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=ce}},setLocked:function(ce){z=ce},setClear:function(ce){ge!==ce&&(ge=ce,q&&(ce=1-ce),e.clearDepth(ce))},reset:function(){z=!1,ie=null,oe=null,ge=null,q=!1}}}function a(){let z=!1,q=null,ie=null,oe=null,ge=null,ce=null,De=null,se=null,je=null;return{setTest:function(He){z||(He?fe(e.STENCIL_TEST):Ze(e.STENCIL_TEST))},setMask:function(He){q!==He&&!z&&(e.stencilMask(He),q=He)},setFunc:function(He,it,be){(ie!==He||oe!==it||ge!==be)&&(e.stencilFunc(He,it,be),ie=He,oe=it,ge=be)},setOp:function(He,it,be){(ce!==He||De!==it||se!==be)&&(e.stencilOp(He,it,be),ce=He,De=it,se=be)},setLocked:function(He){z=He},setClear:function(He){je!==He&&(e.clearStencil(He),je=He)},reset:function(){z=!1,q=null,ie=null,oe=null,ge=null,ce=null,De=null,se=null,je=null}}}let s=new i,o=new r,n=new a,l={},u=new WeakMap,c={},h={},d={},p=new WeakMap,m=[],v=null,g=!1,f=null,x=null,w=null,b=null,S=null,A=null,M=null,y=new Se(0,0,0),R=0,L=!1,I=null,N=null,G=null,D=null,B=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),U=ee>=1):j.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),U=ee>=2);let K=null,ae={},Pe=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ne=new pt().fromArray(Pe),Ee=new pt().fromArray(Z);function Ue(z,q,ie,oe){let ge=new Uint8Array(4),ce=e.createTexture();e.bindTexture(z,ce),e.texParameteri(z,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(z,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let De=0;De<ie;De++)z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?e.texImage3D(q,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ge):e.texImage2D(q+De,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ge);return ce}let Fe={};Fe[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),Fe[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Fe[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),n.setClear(0),fe(e.DEPTH_TEST),o.setFunc(Ca),pi(!1),Rt(Ol),fe(e.CULL_FACE),At(jr);function fe(z){c[z]!==!0&&(e.enable(z),c[z]=!0)}function Ze(z){c[z]!==!1&&(e.disable(z),c[z]=!1)}function ot(z,q){return d[z]!==q?(e.bindFramebuffer(z,q),d[z]=q,z===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=q),z===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=q),!0):!1}function Be(z,q){let ie=m,oe=!1;if(z){ie=p.get(q),ie===void 0&&(ie=[],p.set(q,ie));let ge=z.textures;if(ie.length!==ge.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,De=ge.length;ce<De;ce++)ie[ce]=e.COLOR_ATTACHMENT0+ce;ie.length=ge.length,oe=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,oe=!0);oe&&e.drawBuffers(ie)}function Ft(z){return v!==z?(e.useProgram(z),v=z,!0):!1}let ti={[qr]:e.FUNC_ADD,[fc]:e.FUNC_SUBTRACT,[mc]:e.FUNC_REVERSE_SUBTRACT};ti[gc]=e.MIN,ti[vc]=e.MAX;let Bt={[_c]:e.ZERO,[xc]:e.ONE,[Mc]:e.SRC_COLOR,[Hl]:e.SRC_ALPHA,[Ec]:e.SRC_ALPHA_SATURATE,[wc]:e.DST_COLOR,[bc]:e.DST_ALPHA,[yc]:e.ONE_MINUS_SRC_COLOR,[Vl]:e.ONE_MINUS_SRC_ALPHA,[Tc]:e.ONE_MINUS_DST_COLOR,[Sc]:e.ONE_MINUS_DST_ALPHA,[Ac]:e.CONSTANT_COLOR,[Rc]:e.ONE_MINUS_CONSTANT_COLOR,[Pc]:e.CONSTANT_ALPHA,[Cc]:e.ONE_MINUS_CONSTANT_ALPHA};function At(z,q,ie,oe,ge,ce,De,se,je,He){if(z===jr){g===!0&&(Ze(e.BLEND),g=!1);return}if(g===!1&&(fe(e.BLEND),g=!0),z!==pc){if(z!==f||He!==L){if((x!==qr||S!==qr)&&(e.blendEquation(e.FUNC_ADD),x=qr,S=qr),He)switch(z){case zr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bi:e.blendFunc(e.ONE,e.ONE);break;case Bl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Gl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",z);break}else switch(z){case zr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case bi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Bl:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",z);break}w=null,b=null,A=null,M=null,y.set(0,0,0),R=0,f=z,L=He}return}ge=ge||q,ce=ce||ie,De=De||oe,(q!==x||ge!==S)&&(e.blendEquationSeparate(ti[q],ti[ge]),x=q,S=ge),(ie!==w||oe!==b||ce!==A||De!==M)&&(e.blendFuncSeparate(Bt[ie],Bt[oe],Bt[ce],Bt[De]),w=ie,b=oe,A=ce,M=De),(se.equals(y)===!1||je!==R)&&(e.blendColor(se.r,se.g,se.b,je),y.copy(se),R=je),f=z,L=!1}function oi(z,q){z.side===Ht?Ze(e.CULL_FACE):fe(e.CULL_FACE);let ie=z.side===si;q&&(ie=!ie),pi(ie),z.blending===zr&&z.transparent===!1?At(jr):At(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let oe=z.stencilWrite;n.setTest(oe),oe&&(n.setMask(z.stencilWriteMask),n.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),n.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),li(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function pi(z){I!==z&&(z?e.frontFace(e.CW):e.frontFace(e.CCW),I=z)}function Rt(z){z!==dc?(fe(e.CULL_FACE),z!==N&&(z===Ol?e.cullFace(e.BACK):z===cc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ze(e.CULL_FACE),N=z}function Yt(z){z!==G&&(U&&e.lineWidth(z),G=z)}function li(z,q,ie){z?(fe(e.POLYGON_OFFSET_FILL),(D!==q||B!==ie)&&(D=q,B=ie,o.getReversed()&&(q=-q,ie=-ie),e.polygonOffset(q,ie))):Ze(e.POLYGON_OFFSET_FILL)}function hi(z){z?fe(e.SCISSOR_TEST):Ze(e.SCISSOR_TEST)}function Ai(z){z===void 0&&(z=e.TEXTURE0+Y-1),K!==z&&(e.activeTexture(z),K=z)}function F(z,q,ie){ie===void 0&&(K===null?ie=e.TEXTURE0+Y-1:ie=K);let oe=ae[ie];oe===void 0&&(oe={type:void 0,texture:void 0},ae[ie]=oe),(oe.type!==z||oe.texture!==q)&&(K!==ie&&(e.activeTexture(ie),K=ie),e.bindTexture(z,q||Fe[z]),oe.type=z,oe.texture=q)}function Ri(){let z=ae[K];z!==void 0&&z.type!==void 0&&(e.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ct(){try{e.compressedTexImage2D(...arguments)}catch(z){Ve("WebGLState:",z)}}function zt(){try{e.compressedTexImage3D(...arguments)}catch(z){Ve("WebGLState:",z)}}function _e(){try{e.texSubImage2D(...arguments)}catch(z){Ve("WebGLState:",z)}}function gt(){try{e.texSubImage3D(...arguments)}catch(z){Ve("WebGLState:",z)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(z){Ve("WebGLState:",z)}}function Xe(){try{e.compressedTexSubImage3D(...arguments)}catch(z){Ve("WebGLState:",z)}}function Kt(){try{e.texStorage2D(...arguments)}catch(z){Ve("WebGLState:",z)}}function P(){try{e.texStorage3D(...arguments)}catch(z){Ve("WebGLState:",z)}}function T(){try{e.texImage2D(...arguments)}catch(z){Ve("WebGLState:",z)}}function V(){try{e.texImage3D(...arguments)}catch(z){Ve("WebGLState:",z)}}function re(z){return h[z]!==void 0?h[z]:e.getParameter(z)}function J(z,q){h[z]!==q&&(e.pixelStorei(z,q),h[z]=q)}function me(z){ne.equals(z)===!1&&(e.scissor(z.x,z.y,z.z,z.w),ne.copy(z))}function de(z){Ee.equals(z)===!1&&(e.viewport(z.x,z.y,z.z,z.w),Ee.copy(z))}function O(z,q){let ie=u.get(q);ie===void 0&&(ie=new WeakMap,u.set(q,ie));let oe=ie.get(z);oe===void 0&&(oe=e.getUniformBlockIndex(q,z.name),e.uniformBlockBinding(q,oe,oe),ie.set(z,oe))}function te(z,q,ie){let oe=u.get(q).get(z);l[oe]!==ie&&(e.bindBufferBase(e.UNIFORM_BUFFER,oe,ie),l[oe]=ie)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},h={},K=null,ae={},d={},l={},p=new WeakMap,m=[],v=null,g=!1,f=null,x=null,w=null,b=null,S=null,A=null,M=null,y=new Se(0,0,0),R=0,L=!1,I=null,N=null,G=null,D=null,B=null,ne.set(0,0,e.canvas.width,e.canvas.height),Ee.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),n.reset()}return{buffers:{color:s,depth:o,stencil:n},enable:fe,disable:Ze,bindFramebuffer:ot,drawBuffers:Be,useProgram:Ft,setBlending:At,setMaterial:oi,setFlipSided:pi,setCullFace:Rt,setLineWidth:Yt,setPolygonOffset:li,setScissorTest:hi,activeTexture:Ai,bindTexture:F,unbindTexture:Ri,compressedTexImage2D:ct,compressedTexImage3D:zt,texImage2D:T,texImage3D:V,pixelStorei:J,getParameter:re,updateUBOMapping:O,uniformBlockBinding:te,texStorage2D:Kt,texStorage3D:P,texSubImage2D:_e,texSubImage3D:gt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Xe,scissor:me,viewport:de,reset:Me}}function i1(e,t,i,r,a,s,o){let n=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qe,c=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,T){return g?new OffscreenCanvas(P,T):Na("canvas")}function x(P,T,V){let re=1,J=Kt(P);if((J.width>V||J.height>V)&&(re=V/Math.max(J.width,J.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(re*J.width),de=Math.floor(re*J.height);d===void 0&&(d=f(me,de));let O=T?f(me,de):d;return O.width=me,O.height=de,O.getContext("2d").drawImage(P,0,0,me,de),ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+me+"x"+de+")."),O}else return"data"in P&&ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function w(P){return P.generateMipmaps}function b(P){e.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(P,T,V,re,J,me=!1){if(P!==null){if(e[P]!==void 0)return e[P];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let de;re&&(de=t.get("EXT_texture_norm16"),de||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=T;if(T===e.RED&&(V===e.FLOAT&&(O=e.R32F),V===e.HALF_FLOAT&&(O=e.R16F),V===e.UNSIGNED_BYTE&&(O=e.R8),V===e.UNSIGNED_SHORT&&de&&(O=de.R16_EXT),V===e.SHORT&&de&&(O=de.R16_SNORM_EXT)),T===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.R8UI),V===e.UNSIGNED_SHORT&&(O=e.R16UI),V===e.UNSIGNED_INT&&(O=e.R32UI),V===e.BYTE&&(O=e.R8I),V===e.SHORT&&(O=e.R16I),V===e.INT&&(O=e.R32I)),T===e.RG&&(V===e.FLOAT&&(O=e.RG32F),V===e.HALF_FLOAT&&(O=e.RG16F),V===e.UNSIGNED_BYTE&&(O=e.RG8),V===e.UNSIGNED_SHORT&&de&&(O=de.RG16_EXT),V===e.SHORT&&de&&(O=de.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RG8UI),V===e.UNSIGNED_SHORT&&(O=e.RG16UI),V===e.UNSIGNED_INT&&(O=e.RG32UI),V===e.BYTE&&(O=e.RG8I),V===e.SHORT&&(O=e.RG16I),V===e.INT&&(O=e.RG32I)),T===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RGB8UI),V===e.UNSIGNED_SHORT&&(O=e.RGB16UI),V===e.UNSIGNED_INT&&(O=e.RGB32UI),V===e.BYTE&&(O=e.RGB8I),V===e.SHORT&&(O=e.RGB16I),V===e.INT&&(O=e.RGB32I)),T===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(O=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(O=e.RGBA16UI),V===e.UNSIGNED_INT&&(O=e.RGBA32UI),V===e.BYTE&&(O=e.RGBA8I),V===e.SHORT&&(O=e.RGBA16I),V===e.INT&&(O=e.RGBA32I)),T===e.RGB&&(V===e.UNSIGNED_SHORT&&de&&(O=de.RGB16_EXT),V===e.SHORT&&de&&(O=de.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(O=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(O=e.R11F_G11F_B10F)),T===e.RGBA){let te=me?xs:rt.getTransfer(J);V===e.FLOAT&&(O=e.RGBA32F),V===e.HALF_FLOAT&&(O=e.RGBA16F),V===e.UNSIGNED_BYTE&&(O=te===dt?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&de&&(O=de.RGBA16_EXT),V===e.SHORT&&de&&(O=de.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(O=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(O=e.RGB5_A1)}return(O===e.R16F||O===e.R32F||O===e.RG16F||O===e.RG32F||O===e.RGBA16F||O===e.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function M(P,T){let V;return P?T===null||T===Oi||T===Kr?V=e.DEPTH24_STENCIL8:T===Si?V=e.DEPTH32F_STENCIL8:T===Ia&&(V=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===Kr?V=e.DEPTH_COMPONENT24:T===Si?V=e.DEPTH_COMPONENT32F:T===Ia&&(V=e.DEPTH_COMPONENT16),V}function y(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Vt&&P.minFilter!==ui?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);r.get(P).__ref=T,m.add(T),v.register(P,T,T)}function L(P){let T=r.get(P).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function I(P){G(P.target)}function N(P){D(P.target)}function G(P){P.removeEventListener("dispose",I),L(P),Y(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",N),L(P),ee(P)}function B(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):G(T))}m.clear(),h.clear()}function Y(P){let T=r.get(P);if(T.__webglInit===void 0)return;let V=P.source,re=p.get(V);if(re){let J=re[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&U(P),Object.keys(re).length===0&&p.delete(V)}r.remove(P)}function U(P){let T=r.get(P);e.deleteTexture(T.__webglTexture);let V=P.source,re=p.get(V);delete re[T.__cacheKey],o.memory.textures--}function ee(P){let T=r.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&G(V),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let me=0;me<T.__webglFramebuffer[J].length;me++)e.deleteFramebuffer(T.__webglFramebuffer[J][me]);else e.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)e.deleteFramebuffer(T.__webglFramebuffer[J]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=P.textures;for(let J=0,me=re.length;J<me;J++){let de=r.get(re[J]);de.__webglTexture&&(e.deleteTexture(de.__webglTexture),o.memory.textures--),r.remove(re[J])}r.remove(P)}let j=0;function K(){j=0}function ae(){return j}function Pe(P){j=P}function Z(){let P=j;return P>=a.maxTextures&&ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,P}function ne(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Ee(P,T){let V=r.get(P);if(P.isVideoTexture&&Ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let re=P.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{oi(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+T)}function Ue(P,T){let V=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){oi(V,P,T);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+T)}function Fe(P,T){let V=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){oi(V,P,T);return}i.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+T)}function fe(P,T){let V=r.get(P);if(P.version>0&&V.__version!==P.version){pi(V,P,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+T)}let Ze={[hs]:e.REPEAT,[tr]:e.CLAMP_TO_EDGE,[Ln]:e.MIRRORED_REPEAT},ot={[Vt]:e.NEAREST,[Nc]:e.NEAREST_MIPMAP_NEAREST,[us]:e.NEAREST_MIPMAP_LINEAR,[ui]:e.LINEAR,[In]:e.LINEAR_MIPMAP_NEAREST,[mr]:e.LINEAR_MIPMAP_LINEAR},Be={[Oc]:e.NEVER,[ch]:e.ALWAYS,[Fc]:e.LESS,[uh]:e.LEQUAL,[Bc]:e.EQUAL,[dh]:e.GEQUAL,[Gc]:e.GREATER,[Hc]:e.NOTEQUAL};function Ft(P,T){if(T.type===Si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ui||T.magFilter===In||T.magFilter===us||T.magFilter===mr||T.minFilter===ui||T.minFilter===In||T.minFilter===us||T.minFilter===mr)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,Ze[T.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,Ze[T.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,Ze[T.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,ot[T.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vt||T.minFilter!==us&&T.minFilter!==mr||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function ti(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),R(T));let re=T.source,J=p.get(re);J===void 0&&(J={},p.set(re,J));let me=ne(T);if(me!==P.__cacheKey){J[me]===void 0&&(J[me]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,V=!0),J[me].usedTimes++;let de=J[P.__cacheKey];de!==void 0&&(J[P.__cacheKey].usedTimes--,de.usedTimes===0&&U(T)),P.__cacheKey=me,P.__webglTexture=J[me].texture}return V}function Bt(P,T,V){return Math.floor(Math.floor(P/V)/T)}function At(P,T,V,re){let J=P.updateRanges;if(J.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,V,re,T.data);else{J.sort((Me,z)=>Me.start-z.start);let me=0;for(let Me=1;Me<J.length;Me++){let z=J[me],q=J[Me],ie=z.start+z.count,oe=Bt(q.start,T.width,4),ge=Bt(z.start,T.width,4);q.start<=ie+1&&oe===ge&&Bt(q.start+q.count-1,T.width,4)===oe?z.count=Math.max(z.count,q.start+q.count-z.start):(++me,J[me]=q)}J.length=me+1;let de=i.getParameter(e.UNPACK_ROW_LENGTH),O=i.getParameter(e.UNPACK_SKIP_PIXELS),te=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let Me=0,z=J.length;Me<z;Me++){let q=J[Me],ie=Math.floor(q.start/4),oe=Math.ceil(q.count/4),ge=ie%T.width,ce=Math.floor(ie/T.width),De=oe;i.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(e.UNPACK_SKIP_ROWS,ce),i.texSubImage2D(e.TEXTURE_2D,0,ge,ce,De,1,V,re,T.data)}P.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,de),i.pixelStorei(e.UNPACK_SKIP_PIXELS,O),i.pixelStorei(e.UNPACK_SKIP_ROWS,te)}}function oi(P,T,V){let re=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=e.TEXTURE_3D);let J=ti(P,T),me=T.source;i.bindTexture(re,P.__webglTexture,e.TEXTURE0+V);let de=r.get(me);if(me.version!==de.__version||J===!0){if(i.activeTexture(e.TEXTURE0+V),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let se=rt.getPrimaries(rt.workingColorSpace),je=T.colorSpace===_r?null:rt.getPrimaries(T.colorSpace),He=T.colorSpace===_r||se===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let O=x(T.image,!1,a.maxTextureSize);O=Xe(T,O);let te=s.convert(T.format,T.colorSpace),Me=s.convert(T.type),z=A(T.internalFormat,te,Me,T.normalized,T.colorSpace,T.isVideoTexture);Ft(re,T);let q,ie=T.mipmaps,oe=T.isVideoTexture!==!0,ge=de.__version===void 0||J===!0,ce=me.dataReady,De=y(T,O);if(T.isDepthTexture)z=M(T.format===vr,T.type),ge&&(oe?i.texStorage2D(e.TEXTURE_2D,1,z,O.width,O.height):i.texImage2D(e.TEXTURE_2D,0,z,O.width,O.height,0,te,Me,null));else if(T.isDataTexture)if(ie.length>0){oe&&ge&&i.texStorage2D(e.TEXTURE_2D,De,z,ie[0].width,ie[0].height);for(let se=0,je=ie.length;se<je;se++)q=ie[se],oe?ce&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,q.width,q.height,te,Me,q.data):i.texImage2D(e.TEXTURE_2D,se,z,q.width,q.height,0,te,Me,q.data);T.generateMipmaps=!1}else oe?(ge&&i.texStorage2D(e.TEXTURE_2D,De,z,O.width,O.height),ce&&At(T,O,te,Me)):i.texImage2D(e.TEXTURE_2D,0,z,O.width,O.height,0,te,Me,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&ge&&i.texStorage3D(e.TEXTURE_2D_ARRAY,De,z,ie[0].width,ie[0].height,O.depth);for(let se=0,je=ie.length;se<je;se++)if(q=ie[se],T.format!==Ci)if(te!==null)if(oe){if(ce)if(T.layerUpdates.size>0){let He=Mu(q.width,q.height,T.format,T.type);for(let it of T.layerUpdates){let be=q.data.subarray(it*He/q.data.BYTES_PER_ELEMENT,(it+1)*He/q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,it,q.width,q.height,1,te,be)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,O.depth,te,q.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,z,q.width,q.height,O.depth,0,q.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ce&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,O.depth,te,Me,q.data):i.texImage3D(e.TEXTURE_2D_ARRAY,se,z,q.width,q.height,O.depth,0,te,Me,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&ge&&i.texStorage2D(e.TEXTURE_2D,De,z,ie[0].width,ie[0].height);for(let se=0,je=ie.length;se<je;se++)q=ie[se],T.format!==Ci?te!==null?oe?ce&&i.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,q.width,q.height,te,q.data):i.compressedTexImage2D(e.TEXTURE_2D,se,z,q.width,q.height,0,q.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ce&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,q.width,q.height,te,Me,q.data):i.texImage2D(e.TEXTURE_2D,se,z,q.width,q.height,0,te,Me,q.data)}else if(T.isDataArrayTexture)if(oe){if(ge&&i.texStorage3D(e.TEXTURE_2D_ARRAY,De,z,O.width,O.height,O.depth),ce)if(T.layerUpdates.size>0){let se=Mu(O.width,O.height,T.format,T.type);for(let je of T.layerUpdates){let He=O.data.subarray(je*se/O.data.BYTES_PER_ELEMENT,(je+1)*se/O.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,O.width,O.height,1,te,Me,He)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,te,Me,O.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,z,O.width,O.height,O.depth,0,te,Me,O.data);else if(T.isData3DTexture)oe?(ge&&i.texStorage3D(e.TEXTURE_3D,De,z,O.width,O.height,O.depth),ce&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,te,Me,O.data)):i.texImage3D(e.TEXTURE_3D,0,z,O.width,O.height,O.depth,0,te,Me,O.data);else if(T.isFramebufferTexture){if(ge)if(oe)i.texStorage2D(e.TEXTURE_2D,De,z,O.width,O.height);else{let se=O.width,je=O.height;for(let He=0;He<De;He++)i.texImage2D(e.TEXTURE_2D,He,z,se,je,0,te,Me,null),se>>=1,je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let se=e.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),O.parentNode!==se){se.appendChild(O),h.add(T),se.onpaint=je=>{let He=je.changedElements;for(let it of h)He.includes(it.image)&&(it.needsUpdate=!0)},se.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,O);else{let je=e.RGBA,He=e.RGBA,it=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,je,He,it,O)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&ge){let se=Kt(ie[0]);i.texStorage2D(e.TEXTURE_2D,De,z,se.width,se.height)}for(let se=0,je=ie.length;se<je;se++)q=ie[se],oe?ce&&i.texSubImage2D(e.TEXTURE_2D,se,0,0,te,Me,q):i.texImage2D(e.TEXTURE_2D,se,z,te,Me,q);T.generateMipmaps=!1}else if(oe){if(ge){let se=Kt(O);i.texStorage2D(e.TEXTURE_2D,De,z,se.width,se.height)}ce&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,te,Me,O)}else i.texImage2D(e.TEXTURE_2D,0,z,te,Me,O);w(T)&&T.mipmapsAutoUpdate===!0&&b(re),de.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pi(P,T,V){if(T.image.length!==6)return;let re=ti(P,T),J=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+V);let me=r.get(J);if(J.version!==me.__version||re===!0){i.activeTexture(e.TEXTURE0+V);let de=rt.getPrimaries(rt.workingColorSpace),O=T.colorSpace===_r?null:rt.getPrimaries(T.colorSpace),te=T.colorSpace===_r||de===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Me=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,q=[];for(let be=0;be<6;be++)!Me&&!z?q[be]=x(T.image[be],!0,a.maxCubemapSize):q[be]=z?T.image[be].image:T.image[be],q[be]=Xe(T,q[be]);let ie=q[0],oe=s.convert(T.format,T.colorSpace),ge=s.convert(T.type),ce=A(T.internalFormat,oe,ge,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,se=me.__version===void 0||re===!0,je=J.dataReady,He=y(T,ie);Ft(e.TEXTURE_CUBE_MAP,T);let it;if(T.isDepthTexture){if(ce=M(T.format===vr,T.type),se)if(De)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ce,ie.width,ie.height);else for(let be=0;be<6;be++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ce,ie.width,ie.height,0,oe,ge,null)}else if(Me){De&&se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,He,ce,ie.width,ie.height);for(let be=0;be<6;be++){it=q[be].mipmaps;for(let xt=0;xt<it.length;xt++){let Mt=it[xt];T.format!==Ci?oe!==null?De?je&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt,0,0,Mt.width,Mt.height,oe,Mt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt,ce,Mt.width,Mt.height,0,Mt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt,0,0,Mt.width,Mt.height,oe,ge,Mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt,ce,Mt.width,Mt.height,0,oe,ge,Mt.data)}}}else{if(it=T.mipmaps,De&&se){it.length>0&&He++;let be=Kt(q[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,He,ce,be.width,be.height)}for(let be=0;be<6;be++)if(z){De?je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,q[be].width,q[be].height,oe,ge,q[be].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ce,q[be].width,q[be].height,0,oe,ge,q[be].data);for(let xt=0;xt<it.length;xt++){let Mt=it[xt].image[be].image;De?je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt+1,0,0,Mt.width,Mt.height,oe,ge,Mt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt+1,ce,Mt.width,Mt.height,0,oe,ge,Mt.data)}}else{De?je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,oe,ge,q[be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ce,oe,ge,q[be]);for(let xt=0;xt<it.length;xt++){let Mt=it[xt];De?je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt+1,0,0,oe,ge,Mt.image[be]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,xt+1,ce,oe,ge,Mt.image[be])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),me.__version=J.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,V,re,J,me){let de=s.convert(V.format,V.colorSpace),O=s.convert(V.type),te=A(V.internalFormat,de,O,V.normalized,V.colorSpace),Me=r.get(T),z=r.get(V);if(z.__renderTarget=T,!Me.__hasExternalTextures){let q=Math.max(1,T.width>>me),ie=Math.max(1,T.height>>me);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?i.texImage3D(J,me,te,q,ie,T.depth,0,de,O,null):i.texImage2D(J,me,te,q,ie,0,de,O,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),gt(T)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,J,z.__webglTexture,0,_e(T)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,J,z.__webglTexture,me),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Yt(P,T,V){if(e.bindRenderbuffer(e.RENDERBUFFER,P),T.depthBuffer){let re=T.depthTexture,J=re&&re.isDepthTexture?re.type:null,me=M(T.stencilBuffer,J),de=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;gt(T)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(T),me,T.width,T.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(T),me,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,me,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,P)}else{let re=T.textures;for(let J=0;J<re.length;J++){let me=re[J],de=s.convert(me.format,me.colorSpace),O=s.convert(me.type),te=A(me.internalFormat,de,O,me.normalized,me.colorSpace);gt(T)?n.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(T),te,T.width,T.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(T),te,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,te,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function li(P,T,V){let re=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(T.depthTexture);J.__renderTarget=T;let me=re?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),re?fe(T.depthTexture,0):Ee(T.depthTexture,0);let de=J.__webglTexture,O=_e(T),te=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,Me=T.depthTexture.format===vr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===gr)gt(T)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,te,de,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,Me,te,de,0);else if(T.depthTexture.format===vr)gt(T)?n.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,te,de,0,O):e.framebufferTexture2D(e.FRAMEBUFFER,Me,te,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hi(P){let T=r.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",J)};re.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=re}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)li(T.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?li(T.__webglFramebuffer[0],P,0):li(T.__webglFramebuffer,P,0);else if(V){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=e.createRenderbuffer(),Yt(T.__webglDepthbuffer[re],P,!1);else{let J=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Yt(T.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,J)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ai(P,T,V){let re=r.get(P);T!==void 0&&Rt(re.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&hi(P)}function F(P){let T=P.texture,V=r.get(P),re=r.get(T);P.addEventListener("dispose",N),R(P);let J=P.textures,me=P.isWebGLCubeRenderTarget===!0,de=J.length>1;if(de||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=T.version,o.memory.textures++),me){V.__webglFramebuffer=[];for(let O=0;O<6;O++)if(T.mipmaps.length>0){V.__webglFramebuffer[O]=[];for(let te=0;te<T.mipmaps.length;te++)V.__webglFramebuffer[O][te]=e.createFramebuffer()}else V.__webglFramebuffer[O]=e.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let O=0;O<T.mipmaps.length;O++)V.__webglFramebuffer[O]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(de)for(let O=0,te=J.length;O<te;O++){let Me=r.get(J[O]);Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture(),o.memory.textures++)}if(P.samples>0&&gt(P)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let O=0;O<J.length;O++){let te=J[O];V.__webglColorRenderbuffer[O]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[O]);let Me=s.convert(te.format,te.colorSpace),z=s.convert(te.type),q=A(te.internalFormat,Me,z,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),ie=_e(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,q,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+O,e.RENDERBUFFER,V.__webglColorRenderbuffer[O])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Yt(V.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),Ft(e.TEXTURE_CUBE_MAP,T);for(let O=0;O<6;O++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Rt(V.__webglFramebuffer[O][te],P,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,te);else Rt(V.__webglFramebuffer[O],P,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);w(T)?b(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(de){for(let O=0,te=J.length;O<te;O++){let Me=J[O],z=r.get(Me),q=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(q,z.__webglTexture),Ft(q,Me),Rt(V.__webglFramebuffer,P,Me,e.COLOR_ATTACHMENT0+O,q,0),w(Me)&&b(q)}i.unbindTexture()}else{let O=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(O,re.__webglTexture),Ft(O,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Rt(V.__webglFramebuffer[te],P,T,e.COLOR_ATTACHMENT0,O,te);else Rt(V.__webglFramebuffer,P,T,e.COLOR_ATTACHMENT0,O,0);w(T)?b(O):T.mipmaps.length>0&&e.texParameteri(O,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&hi(P)}function Ri(P){let T=P.textures;for(let V=0,re=T.length;V<re;V++){let J=T[V];if(w(J)&&J.mipmapsAutoUpdate===!0){let me=S(P),de=r.get(J).__webglTexture;i.bindTexture(me,de),b(me),i.unbindTexture()}}}let ct=[];function zt(P){if(P.samples>0){if(gt(P)===!1){let T=P.textures,V=P.width,re=P.height,J=e.COLOR_BUFFER_BIT,me=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=r.get(P),O=T.length>1;if(O)for(let te=0;te<T.length;te++)i.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let te=0;te<T.length;te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),O){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,de.__webglColorRenderbuffer[te]);let Me=r.get(T[te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,V,re,0,0,V,re,J,e.NEAREST),l===!0&&(ct.length=0,ct.push(e.COLOR_ATTACHMENT0+te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ct.push(me),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ct))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),O)for(let te=0;te<T.length;te++){i.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,de.__webglColorRenderbuffer[te]);let Me=r.get(T[te]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.TEXTURE_2D,Me,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function _e(P){return Math.min(a.maxSamples,P.samples)}function gt(P){let T=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(P){let T=o.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function Xe(P,T){let V=P.colorSpace,re=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==_s&&V!==_r&&(rt.getTransfer(V)===dt?(re!==Ci||J!==fi)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",V)),T}function Kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.getTextureUnits=ae,this.setTextureUnits=Pe,this.setTexture2D=Ee,this.setTexture2DArray=Ue,this.setTexture3D=Fe,this.setTextureCube=fe,this.rebindTextures=Ai,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ri,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=hi,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=gt,this.dispose=B}function r1(e,t){function i(r,a=_r){let s,o=rt.getTransfer(a);if(r===fi)return e.UNSIGNED_BYTE;if(r===Nn)return e.UNSIGNED_SHORT_4_4_4_4;if(r===zn)return e.UNSIGNED_SHORT_5_5_5_1;if(r===th)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===ih)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ql)return e.BYTE;if(r===eh)return e.SHORT;if(r===Ia)return e.UNSIGNED_SHORT;if(r===Dn)return e.INT;if(r===Oi)return e.UNSIGNED_INT;if(r===Si)return e.FLOAT;if(r===Fi)return e.HALF_FLOAT;if(r===rh)return e.ALPHA;if(r===ah)return e.RGB;if(r===Ci)return e.RGBA;if(r===gr)return e.DEPTH_COMPONENT;if(r===vr)return e.DEPTH_STENCIL;if(r===Un)return e.RED;if(r===kn)return e.RED_INTEGER;if(r===Ur)return e.RG;if(r===On)return e.RG_INTEGER;if(r===Fn)return e.RGBA_INTEGER;if(r===ds||r===cs||r===ps||r===fs)if(o===dt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ps)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bn||r===Gn||r===Hn||r===Vn)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===Bn)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Gn)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hn)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vn)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wn||r===Xn||r===jn||r===qn||r===Yn||r===ms||r===Kn)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===Wn||r===Xn)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===jn)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===qn)return s.COMPRESSED_R11_EAC;if(r===Yn)return s.COMPRESSED_SIGNED_R11_EAC;if(r===ms)return s.COMPRESSED_RG11_EAC;if(r===Kn)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Jn||r===Zn||r===$n||r===Qn||r===eo||r===to||r===io||r===ro||r===ao||r===so||r===no||r===oo||r===lo||r===ho)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===Jn)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Zn)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$n)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Qn)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===eo)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===to)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===io)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ro)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ao)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===so)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===no)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===oo)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===lo)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ho)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===uo||r===co||r===po)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===uo)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===co)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===po)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fo||r===mo||r===gs||r===go)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===fo)return s.COMPRESSED_RED_RGTC1_EXT;if(r===mo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===gs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===go)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Kr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,n1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dr({vertexShader:a1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o1=class extends kr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",n=1,l=null,u=null,c=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",v=new n1,g={},f=t.getContextAttributes(),x=null,w=null,b=[],S=[],A=new Qe,M=null,y=null,R=new xi;R.viewport=new pt;let L=new xi;L.viewport=new pt;let I=[R,L],N=new hf,G=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=b[Z];return ne===void 0&&(ne=new Co,b[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=b[Z];return ne===void 0&&(ne=new Co,b[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=b[Z];return ne===void 0&&(ne=new Co,b[Z]=ne),ne.getHandSpace()};function B(Z){let ne=S.indexOf(Z.inputSource);if(ne===-1)return;let Ee=b[ne];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,l||s),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",U);for(let Z=0;Z<b.length;Z++){let ne=S[Z];ne!==null&&(S[Z]=null,b[Z].disconnect(ne))}G=null,D=null,v.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(x),d=null,h=null,c=null,r=null,w=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),y!==null){let Z=y.camera;Z.fov=y.fov,Z.zoom=y.zoom,Z.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return c===null&&m&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",U),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Ee=null,Ue=null;f.depth&&(Ue=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=f.stencil?vr:gr,Ee=f.stencil?Kr:Oi);let Fe={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:a};c=this.getBinding(),h=c.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Bi(h.textureWidth,h.textureHeight,{format:Ci,type:fi,depthTexture:new da(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Bi(d.framebufferWidth,d.framebufferHeight,{format:Ci,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(n),l=null,s=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Z){for(let ne=0;ne<Z.removed.length;ne++){let Ee=Z.removed[ne],Ue=S.indexOf(Ee);Ue>=0&&(S[Ue]=null,b[Ue].disconnect(Ee))}for(let ne=0;ne<Z.added.length;ne++){let Ee=Z.added[ne],Ue=S.indexOf(Ee);if(Ue===-1){for(let fe=0;fe<b.length;fe++)if(fe>=S.length){S.push(Ee),Ue=fe;break}else if(S[fe]===null){S[fe]=Ee,Ue=fe;break}if(Ue===-1)break}let Fe=b[Ue];Fe&&Fe.connect(Ee)}}function ee(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ne=Z.near,Ee=Z.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),N.near=L.near=R.near=ne,N.far=L.far=R.far=Ee,(G!==N.near||D!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,D=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ue=Z.parent,Fe=N.cameras;ee(N,Ue);for(let fe=0;fe<Fe.length;fe++)ee(Fe[fe],Ue);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),y===null&&Z.isPerspectiveCamera&&(y={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,N,Ue)};function j(Z,ne,Ee){Ee===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ua*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return n},this.setFoveation=function(Z){n=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let K=null;function ae(Z,ne){if(u=ne.getViewerPose(l||s),p=ne,u!==null){let Ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Ue=!1;Ee.length!==N.cameras.length&&(N.cameras.length=0,Ue=!0);for(let fe=0;fe<Ee.length;fe++){let Ze=Ee[fe],ot=null;if(d!==null)ot=d.getViewport(Ze);else{let Ft=c.getViewSubImage(h,Ze);ot=Ft.viewport,fe===0&&(e.setRenderTargetTextures(w,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(w))}let Be=I[fe];Be===void 0&&(Be=new xi,Be.layers.enable(fe),Be.viewport=new pt,I[fe]=Be),Be.matrix.fromArray(Ze.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ze.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(ot.x,ot.y,ot.width,ot.height),fe===0&&(N.matrix.copy(Be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ue===!0&&N.cameras.push(Be)}let Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){c=i.getBinding();let fe=c.getDepthInformation(Ee[0]);fe&&fe.isValid&&fe.texture&&v.init(fe,r.renderState)}if(Fe&&Fe.includes("camera-access")&&m){e.state.unbindTexture(),c=i.getBinding();for(let fe=0;fe<Ee.length;fe++){let Ze=Ee[fe].camera;if(Ze){let ot=g[Ze];ot||(ot=new eu,g[Ze]=ot);let Be=c.getCameraImage(Ze);ot.sourceTexture=Be}}}}for(let Ee=0;Ee<b.length;Ee++){let Ue=S[Ee],Fe=b[Ee];Ue!==null&&Fe!==void 0&&Fe.update(Ue,ne,l||s)}K&&K(Z,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}let Pe=new yu;Pe.setAnimationLoop(ae),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},l1=new Ye,Qu=new qe;Qu.set(-1,0,0,0,1,0,0,0,1);function h1(e,t){function i(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function r(g,f){f.color.getRGB(g.fogColor.value,au(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,x,w,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,b)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&n(g,f)):f.isPointsMaterial?l(g,f,x,w):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,i(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===si&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,i(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===si&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,i(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,i(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=t.get(f),w=x.envMap,b=x.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform))}function n(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=w*.5,f.map&&(g.map.value=f.map,i(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,x){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===si&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let x=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function u1(e,t,i,r){let a={},s={};function o(x,w){let b=w.program;r.uniformBlockBinding(x,b,a[x.id])}function n(x,w){let b=a[x.id];b===void 0&&(m(x),b=l(x),a[x.id]=b,x.addEventListener("dispose",g));let S=w.program;r.updateUBOMapping(x,S);let A=t.render.frame;s[x.id]!==A&&(u(x),s[x.id]=A)}function l(x){let w=e.createBuffer(),b=x.__size,S=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,b,S),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function u(x){let w=a[x.id],b=x.uniforms,S=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let A=0,M=b.length;A<M;A++){let y=b[A];if(Array.isArray(y))for(let R=0,L=y.length;R<L;R++)c(y[R],A,R,S);else c(y,A,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(x,w,b,S){if(d(x,w,b,S)===!0){let A=x.__offset,M=x.value;if(Array.isArray(M)){let y=0;for(let R=0;R<M.length;R++){let L=M[R],I=v(L,!0);h(L,x.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,x.__data)}}function h(x,w,b){typeof x=="number"||typeof x=="boolean"?w[b]=x:x.isMatrix3?(w[b]=x.elements[0],w[b+1]=x.elements[1],w[b+2]=x.elements[2],w[b+3]=0,w[b+4]=x.elements[3],w[b+5]=x.elements[4],w[b+6]=x.elements[5],w[b+7]=0,w[b+8]=x.elements[6],w[b+9]=x.elements[7],w[b+10]=x.elements[8],w[b+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-b),b):x.toArray(w,b)}function d(x,w,b,S){let A=x.value,M=w+"_"+b;if(Array.isArray(A)){S[M]===void 0&&(S[M]=[]);let y=S[M],R=!1;for(let L=0;L<A.length;L++)p(A[L],y,L)===!0&&(R=!0);return R}return p(A,S,M)}function p(x,w,b){if(w[b]===void 0)return typeof x=="number"||typeof x=="boolean"?w[b]=x:ArrayBuffer.isView(x)?w[b]=x.slice():w[b]=x.clone(),!0;{let S=w[b];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return w[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let w=x.uniforms,b=0,S=16;for(let M=0,y=w.length;M<y;M++){let R=Array.isArray(w[M])?w[M]:[w[M]];for(let L=0,I=R.length;L<I;L++){let N=R[L],G=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(w[M])||Array.isArray(N.value),B=b;for(let U=0,ee=G.length;U<ee;U++){let j=G[U],K=v(j,D),ae=b%S,Pe=ae%K.boundary,Z=ae+Pe;b+=Pe,Z!==0&&S-Z<K.storage&&(b+=S-Z),U===0&&(B=b),b+=K.storage}let Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((b-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let A=b%S;return A>0&&(b+=S-A),x.__size=b,x.__cache={},this}function v(x,w){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(x){let w=x.target;w.removeEventListener("dispose",g),e.deleteBuffer(a[w.id]),delete a[w.id],delete s[w.id]}function f(){for(let x in a)e.deleteBuffer(a[x]);a={},s={}}return{bind:o,update:n,dispose:f}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function c1(){return Xi===null&&(Xi=new Yo(d1,16,16,Ur,Fi),Xi.name="DFG_LUT",Xi.minFilter=ui,Xi.magFilter=ui,Xi.wrapS=tr,Xi.wrapT=tr,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var p1=class{constructor(e={}){let{canvas:t=jc(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:h=!1,outputBufferType:d=fi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let m=d,v=new Set([Fn,On,kn]),g=new Set([fi,Oi,Ia,Kr,Nn,zn]),f=new Uint32Array(4),x=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},b=null,S=null,A=[],M=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,I=null,N=null,G=null,D=null;this._outputColorSpace=Wt;let B=0,Y=0,U=null,ee=-1,j=null,K=new pt,ae=new pt,Pe=null,Z=new Se(0),ne=0,Ee=t.width,Ue=t.height,Fe=1,fe=null,Ze=null,ot=new pt(0,0,Ee,Ue),Be=new pt(0,0,Ee,Ue),Ft=!1,ti=new ja,Bt=new zp,At=!1,oi=!1,pi=new Ye,Rt=new C,Yt=new pt,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hi=!1;function Ai(){return U===null?Fe:1}let F=i;function Ri(E,k){return t.getContext(E,k)}let ct,zt,_e,gt,Ge,Xe,Kt,P,T,V,re,J,me,de,O,te,Me,z,q,ie,oe,ge,ce;try{let E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:n,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",it,!1),F===null){let k="webgl2";if(F=Ri(k,E),F===null)throw Ri(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(E){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",it,!1),Ve("WebGLRenderer: "+E.message),E}function De(){ct=new gg(F),ct.init(),oe=new r1(F,ct),zt=new sg(F,ct,e,oe),_e=new t1(F,ct),zt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),N=F.createFramebuffer(),G=F.createFramebuffer(),D=F.createFramebuffer(),gt=new xg(F),Ge=new Gv,Xe=new i1(F,ct,_e,Ge,zt,oe,gt),Kt=new mg(R),P=new yf(F),ge=new rg(F,P),T=new vg(F,P,gt,ge),V=new yg(F,T,P,ge,gt),z=new Mg(F,zt,Xe),O=new ng(Ge),re=new Bv(R,Kt,ct,zt,ge,O),J=new h1(R,Ge),me=new Vv,de=new Kv(ct),Me=new ig(R,Kt,_e,V,p,n),te=new e1(R,V,zt),ce=new u1(F,gt,zt,_e),q=new ag(F,ct,gt),ie=new _g(F,ct,gt),gt.programs=re.programs,R.capabilities=zt,R.extensions=ct,R.properties=Ge,R.renderLists=me,R.shadowMap=te,R.state=_e,R.info=gt}m!==fi&&(y=new Sg(m,t.width,t.height,o,r,a));let se=new o1(R,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(E){E!==void 0&&(Fe=E,this.setSize(Ee,Ue,!1))},this.getSize=function(E){return E.set(Ee,Ue)},this.setSize=function(E,k,X=!0){if(se.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=E,Ue=k,t.width=Math.floor(E*Fe),t.height=Math.floor(k*Fe),X===!0&&(t.style.width=E+"px",t.style.height=k+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Ee*Fe,Ue*Fe).floor()},this.setDrawingBufferSize=function(E,k,X){Ee=E,Ue=k,Fe=X,t.width=Math.floor(E*X),t.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(m===fi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,k,X,W){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,k,X,W),_e.viewport(K.copy(ot).multiplyScalar(Ai()).round())},this.getScissor=function(E){return E.copy(Be)},this.setScissor=function(E,k,X,W){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,k,X,W),_e.scissor(ae.copy(Be).multiplyScalar(Ai()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){_e.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){Ze=E},this.getClearColor=function(E){return E.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,X=!0){let W=0;if(E){let H=!1;if(U!==null){let le=U.texture.format;H=v.has(le)}if(H){let le=U.texture.type,ve=g.has(le),pe=Me.getClearColor(),ye=Me.getClearAlpha(),Ne=pe.r,$e=pe.g,at=pe.b;ve?(f[0]=Ne,f[1]=$e,f[2]=at,f[3]=ye,F.clearBufferuiv(F.COLOR,0,f)):(x[0]=Ne,x[1]=$e,x[2]=at,x[3]=ye,F.clearBufferiv(F.COLOR,0,x))}else W|=F.COLOR_BUFFER_BIT}k&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",it,!1),Me.dispose(),me.dispose(),de.dispose(),Xe.dispose(),Ge.dispose(),Kt.dispose(),V.dispose(),T.dispose(),ge.dispose(),ce.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Sl),se.removeEventListener("sessionend",wl),Rr.stop()};function je(E){E.preventDefault(),mh("WebGLRenderer: Context Lost."),L=!0}function He(){mh("WebGLRenderer: Context Restored."),L=!1;let E=gt.autoReset,k=te.enabled,X=te.autoUpdate,W=te.needsUpdate,H=te.type;De(),gt.autoReset=E,te.enabled=k,te.autoUpdate=X,te.needsUpdate=W,te.type=H}function it(E){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function be(E){let k=E.target;k.removeEventListener("dispose",be),xt(k)}function xt(E){Mt(E),Ge.remove(E)}function Mt(E){let k=Ge.get(E).programs;k!==void 0&&(k.forEach(function(X){re.releaseProgram(X)}),E.isShaderMaterial&&re.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,W,H,le){k===null&&(k=li);let ve=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=ic(E,k,X,W,H);_e.setMaterial(W,ve);let ye=X.index,Ne=1;if(W.wireframe===!0){if(ye=T.getWireframeAttribute(X),ye===void 0)return;Ne=2}let $e=X.drawRange,at=X.attributes.position,Ae=$e.start*Ne,ht=($e.start+$e.count)*Ne;le!==null&&(Ae=Math.max(Ae,le.start*Ne),ht=Math.min(ht,(le.start+le.count)*Ne)),ye!==null?(Ae=Math.max(Ae,0),ht=Math.min(ht,ye.count)):at!=null&&(Ae=Math.max(Ae,0),ht=Math.min(ht,at.count));let Pt=ht-Ae;if(Pt<0||Pt===1/0)return;ge.setup(H,W,pe,X,ye);let mt,vt=q;if(ye!==null&&(mt=P.get(ye),vt=ie,vt.setIndex(mt)),H.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*Ai()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(H.isLine){let wt=W.linewidth;wt===void 0&&(wt=1),_e.setLineWidth(wt*Ai()),H.isLineSegments?vt.setMode(F.LINES):H.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else H.isPoints?vt.setMode(F.POINTS):H.isSprite&&vt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let wt=H._multiDrawStarts,Ce=H._multiDrawCounts,ii=H._multiDrawCount,Pr=ye?P.get(ye).bytesPerElement:1,Cr=Ge.get(W).currentProgram.getUniforms();for(let Jt=0;Jt<ii;Jt++)Cr.setValue(F,"_gl_DrawID",Jt),vt.render(wt[Jt]/Pr,Ce[Jt])}else if(H.isInstancedMesh)vt.renderInstances(Ae,Pt,H.count);else if(X.isInstancedBufferGeometry){let wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,wt);vt.renderInstances(Ae,Pt,Ce)}else vt.render(Ae,Pt)};function bl(E,k,X,W){I!==null&&E.isNodeMaterial&&I.setObject(W,E),At===!0&&O.setState(E,X,!1),E.transparent===!0&&E.side===Ht&&E.forceSinglePass===!1?(E.side=si,E.needsUpdate=!0,Ta(E,k,W),E.side=Nr,E.needsUpdate=!0,Ta(E,k,W),E.side=Ht):Ta(E,k,W)}this.compile=function(E,k,X=null){X===null&&(X=E),I!==null&&I.renderStart(E,k,X),S=de.get(X),S.init(k),M.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),oi=this.localClippingEnabled,At=O.init(this.clippingPlanes,oi),At===!0&&O.setGlobalState(this.clippingPlanes,k),I!==null&&te.render(S.state.shadowsArray,X,k);let W=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let le=H.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let pe=le[ve];bl(pe,X,k,H),W.add(pe)}else bl(le,X,k,H),W.add(le)}),S=M.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(E,k,X=null){let W=this.compile(E,k,X);return new Promise(H=>{function le(){if(W.forEach(function(ve){let pe=Ge.get(ve).currentProgram;(pe===void 0||pe.isReady())&&W.delete(ve)}),W.size===0){H(E);return}setTimeout(le,10)}ct.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let fn=null;function ec(E){fn&&fn(E)}function Sl(){Rr.stop()}function wl(){Rr.start()}let Rr=new yu;Rr.setAnimationLoop(ec),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(E){fn=E,se.setAnimationLoop(E),E===null?Rr.stop():Rr.start()},se.addEventListener("sessionstart",Sl),se.addEventListener("sessionend",wl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(E,k);let X=se.enabled===!0&&se.isPresenting===!0,W=y!==null&&(U===null||X)&&y.begin(R,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,U),S=de.get(E,M.length),S.init(k),S.state.textureUnits=Xe.getTextureUnits(),M.push(S),pi.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Bt.setFromArrayCamera(k):ti.setFromProjectionMatrix(pi,Li,k.reversedDepth),oi=this.localClippingEnabled,At=O.init(this.clippingPlanes,oi),b=me.get(E,A.length),b.init(),A.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let le=R.xr.getDepthSensingMesh();le!==null&&mn(le,k,-1/0,R.sortObjects)}mn(E,k,0,R.sortObjects),b.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(fe,Ze),hi=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,hi&&Me.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),At===!0&&O.beginShadows();let H=S.state.shadowsArray;if(te.render(H,E,k),At===!0&&O.endShadows(),(W&&y.hasRenderPass())===!1){let le=b.opaque,ve=b.transmissive;if(S.setupLights(),k.isArrayCamera){let pe=k.cameras;if(ve.length>0)for(let ye=0,Ne=pe.length;ye<Ne;ye++){let $e=pe[ye];El(le,ve,E,$e)}hi&&Me.render(E);for(let ye=0,Ne=pe.length;ye<Ne;ye++){let $e=pe[ye];Tl(b,E,$e,$e.viewport)}}else ve.length>0&&El(le,ve,E,k),hi&&Me.render(E),Tl(b,E,k)}U!==null&&Y===0&&(Xe.updateMultisampleRenderTarget(U),Xe.updateRenderTargetMipmap(U)),W&&y.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),ge.resetDefaultState(),ee=-1,j=null,M.pop(),M.length>0?(S=M[M.length-1],Xe.setTextureUnits(S.state.textureUnits),At===!0&&O.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,I!==null&&I.renderEnd()};function mn(E,k,X,W){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let le=k.isArrayCamera?Bt:ti;if(!E.frustumCulled||E.intersectsFrustum(le)){W&&Yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pi);let ve=V.update(E),pe=E.material;pe.visible&&b.push(E,ve,pe,X,Yt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let le=k.isArrayCamera?Bt:ti;if(!E.frustumCulled||E.intersectsFrustum(le)){let ve=V.update(E),pe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Yt.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Yt.copy(ve.boundingSphere.center)),Yt.applyMatrix4(E.matrixWorld).applyMatrix4(pi)),Array.isArray(pe)){let ye=ve.groups;for(let Ne=0,$e=ye.length;Ne<$e;Ne++){let at=ye[Ne],Ae=pe[at.materialIndex];Ae&&Ae.visible&&b.push(E,ve,Ae,X,Yt.z,at,k)}}else pe.visible&&b.push(E,ve,pe,X,Yt.z,null,k)}}}let H=E.children;for(let le=0,ve=H.length;le<ve;le++)mn(H[le],k,X,W)}function Tl(E,k,X,W){let{opaque:H,transmissive:le,transparent:ve}=E;S.setupLightsView(X),At===!0&&O.setGlobalState(R.clippingPlanes,X),W&&_e.viewport(K.copy(W)),H.length>0&&ss(H,k,X),le.length>0&&ss(le,k,X),ve.length>0&&ss(ve,k,X),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function El(E,k,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let at=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Bi(1,1,{generateMipmaps:!0,type:at?Fi:fi,minFilter:mr,samples:Math.max(4,zt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let H=S.state.transmissionRenderTarget[W.id],le=W.viewport||K;H.setSize(le.z*R.transmissionResolutionScale,le.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),pe=R.getActiveCubeFace(),ye=R.getActiveMipmapLevel();R.setRenderTarget(H),R.getClearColor(Z),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),hi&&Me.render(X);let Ne=R.toneMapping;R.toneMapping=er;let $e=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),At===!0&&O.setGlobalState(R.clippingPlanes,W),ss(E,X,W),Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H),ct.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ae=0,ht=k.length;Ae<ht;Ae++){let Pt=k[Ae],{object:mt,geometry:vt,material:wt,group:Ce}=Pt;if(wt.side===Ht&&mt.layers.test(W.layers)){let ii=wt.side;wt.side=si,wt.needsUpdate=!0,Al(mt,X,W,vt,wt,Ce),wt.side=ii,wt.needsUpdate=!0,at=!0}}at===!0&&(Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H))}R.setRenderTarget(ve,pe,ye),R.setClearColor(Z,ne),$e!==void 0&&(W.viewport=$e),R.toneMapping=Ne}function ss(E,k,X){let W=k.isScene===!0?k.overrideMaterial:null;for(let H=0,le=E.length;H<le;H++){let ve=E[H],{object:pe,geometry:ye,group:Ne}=ve,$e=ve.material;$e.allowOverride===!0&&W!==null&&($e=W),pe.layers.test(X.layers)&&Al(pe,k,X,ye,$e,Ne)}}function Al(E,k,X,W,H,le){I!==null&&H.isNodeMaterial&&I.setObject(E,H),E.onBeforeRender(R,k,X,W,H,le),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(R,k,X,W,E,le),H.transparent===!0&&H.side===Ht&&H.forceSinglePass===!1?(H.side=si,H.needsUpdate=!0,R.renderBufferDirect(X,k,W,H,E,le),H.side=Nr,H.needsUpdate=!0,R.renderBufferDirect(X,k,W,H,E,le),H.side=Ht):R.renderBufferDirect(X,k,W,H,E,le),E.onAfterRender(R,k,X,W,H,le)}function Rl(E){let k=0;for(let X of E)X.texture!==null&&k++;return k}function Ta(E,k,X){k.isScene!==!0&&(k=li);let W=Ge.get(E),H=S.state.lights,le=S.state.shadowsArray,ve=H.state.version,pe=re.getParameters(E,H.state,le,k,X,S.state.lightProbeGridArray),ye=re.getProgramCacheKey(pe),Ne=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=Kt.get(E.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",be),Ne=new Map,W.programs=Ne,W.programVariants=new Map);let at=Ne.get(ye);if(at!==void 0){if(W.currentProgram===at&&W.lightsStateVersion===ve)return Cl(E,pe),at}else pe.uniforms=re.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,X,pe),E.onBeforeCompile(pe,R),at=re.acquireProgram(pe,ye),Ne.set(ye,at),W.uniforms=pe.uniforms;let Ae=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=O.uniform),Cl(E,pe),W.needsLights=ac(E),W.lightsStateVersion=ve,W.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.lightProbe.value=H.state.probe,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),W.numLightProbeGrids=Rl(S.state.lightProbeGridArray),W.currentProgram=at,W.uniformsList=null,at}function tc(E,k,X,W,H){let le=Ge.get(E),ve=le.currentProgram.id+","+W+","+H,pe=le.programVariants.get(ve);return pe===void 0?(pe=Ta(E,k,X),le.programVariants.set(ve,pe)):(le.currentProgram=pe,le.uniformsList=null,le.outputColorSpace=W,le.toneMapping=H),pe}function Pl(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Zs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Cl(E,k){let X=Ge.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function ic(E,k,X,W,H){k.isScene!==!0&&(k=li),Xe.resetTextureUnits();let le=k.fog,ve=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,pe=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:rt.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=Kt.get(W.envMap||ve,ye),$e=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,mt=er;W.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(mt=R.toneMapping);let vt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=vt!==void 0?vt.length:0,Ce=Ge.get(W),ii=S.state.lights;if(At===!0&&(oi===!0||E!==j)){let _t=E===j&&W.id===ee;O.setState(W,E,_t)}let Pr=!1,Cr=!1;W.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==ii.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==Ne||W.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==O.numPlanes||Ce.numIntersection!==O.numIntersection)||Ce.vertexAlphas!==$e||Ce.vertexTangents!==at||Ce.morphTargets!==Ae||Ce.morphNormals!==ht||Ce.morphColors!==Pt||Ce.morphTargetsCount!==wt||Ce.numLightProbeGrids!==Rl(S.state.lightProbeGridArray)?Pr=!0:(Ce.outputColorSpace!==pe||Ce.toneMapping!==mt)&&(Cr=!0):(Pr=!0,Ce.__version=W.version);let Jt=Ce.currentProgram;(Pr===!0||Cr===!0)&&(Jt=Cr===!0?tc(W,k,H,pe,mt):Ta(W,k,H),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Jt,Ce));let ns=!1,fr=!1,Lr=!1,st=Jt.getUniforms(),Gt=Ce.uniforms;if(_e.useProgram(Jt.program)&&(ns=!0,fr=!0,Lr=!0),W.id!==ee&&(ee=W.id,fr=!0),ns||j!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),st.setValue(F,"projectionMatrix",E.projectionMatrix),st.setValue(F,"viewMatrix",E.matrixWorldInverse);let _t=st.map.cameraPosition;_t!==void 0&&_t.setValue(F,Rt.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&st.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&st.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,fr=!0,Lr=!0)}if(Ce.needsLights&&(ii.state.sunShadowMap.length>0&&st.setValue(F,"sunShadowMap",ii.state.sunShadowMap,Xe),ii.state.directionalShadowMap.length>0&&st.setValue(F,"directionalShadowMap",ii.state.directionalShadowMap,Xe),ii.state.spotShadowMap.length>0&&st.setValue(F,"spotShadowMap",ii.state.spotShadowMap,Xe),ii.state.pointShadowMap.length>0&&st.setValue(F,"pointShadowMap",ii.state.pointShadowMap,Xe)),H.isSkinnedMesh){st.setOptional(F,H,"bindMatrix"),st.setOptional(F,H,"bindMatrixInverse");let _t=H.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(F,"boneTexture",_t.boneTexture,Xe))}H.isBatchedMesh&&(st.setOptional(F,H,"batchingTexture"),st.setValue(F,"batchingTexture",H._matricesTexture,Xe),st.setOptional(F,H,"batchingIdTexture"),st.setValue(F,"batchingIdTexture",H._indirectTexture,Xe),st.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&st.setValue(F,"batchingColorTexture",H._colorsTexture,Xe));let Pi=X.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&z.update(H,X,Jt),(fr||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,st.setValue(F,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Gt.envMapIntensity.value=k.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=c1()),fr){if(st.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&rc(Gt,Lr),le&&W.fog===!0&&J.refreshFogUniforms(Gt,le),J.refreshMaterialUniforms(Gt,W,Fe,Ue,S.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let _t=w,ri=0;for(let $i of S.state.lightProbeGridArray)$i.texture!==null&&(_t.textures[ri]=$i.texture,_t.min[ri]=$i.boundingBox.min,_t.max[ri]=$i.boundingBox.max,_t.resolution[ri]=$i.resolution,ri++);for(let $i in _t)_t[$i].length=ri;Gt.probesSH.value=_t.textures,Gt.probesMin.value=_t.min,Gt.probesMax.value=_t.max,Gt.probesResolution.value=_t.resolution}Zs.upload(F,Pl(Ce),Gt,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zs.upload(F,Pl(Ce),Gt,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&st.setValue(F,"center",H.center),st.setValue(F,"modelViewMatrix",H.modelViewMatrix),st.setValue(F,"normalMatrix",H.normalMatrix),st.setValue(F,"modelMatrix",H.matrixWorld),W.uniformsGroups!==void 0){let _t=W.uniformsGroups;for(let ri=0,$i=_t.length;ri<$i;ri++){let Il=_t[ri];ce.update(Il,Jt),ce.bind(Il,Jt)}}return Jt}function rc(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function ac(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,k,X){let W=Ge.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=k,Ge.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let X=Ge.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,X=0){U=E,B=k,Y=X;let W=null,H=!1,le=!1;if(E){let ve=Ge.get(E);if(ve.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,ve.__webglFramebuffer),K.copy(E.viewport),ae.copy(E.scissor),Pe=E.scissorTest,_e.viewport(K),_e.scissor(ae),_e.setScissorTest(Pe),ee=-1;return}else if(ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(ve.__hasExternalTextures)Xe.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ne=E.depthTexture;if(ve.__boundDepthTexture!==Ne){if(Ne!==null&&Ge.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}let pe=E.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(le=!0);let ye=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ye[k])?W=ye[k][X]:W=ye[k],H=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?W=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(ye)?W=ye[X]:W=ye,K.copy(E.viewport),ae.copy(E.scissor),Pe=E.scissorTest}else K.copy(ot).multiplyScalar(Fe).floor(),ae.copy(Be).multiplyScalar(Fe).floor(),Pe=Ft;if(X!==0&&(W=N),_e.bindFramebuffer(F.FRAMEBUFFER,W)&&_e.drawBuffers(E,W),_e.viewport(K),_e.scissor(ae),_e.setScissorTest(Pe),H){let ve=Ge.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,X)}else if(le){let ve=k;for(let pe=0;pe<E.textures.length;pe++){let ye=Ge.get(E.textures[pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+pe,ye.__webglTexture,X,ve)}}else if(E!==null&&X!==0){let ve=Ge.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,X)}ee=-1};function Ll(E){let k=Ge.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=zt.textureFormatReadable(E.format),k.__typeReadable=zt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,X,W,H,le,ve,pe=0){if(!(E&&E.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve],Array.isArray(ye)&&(ye=ye[0])),ye){_e.bindFramebuffer(F.FRAMEBUFFER,ye);try{let Ne=E.textures[pe],$e=Ne.format,at=Ne.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);let Ae=Ll(Ne);if(Ae.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-W&&X>=0&&X<=E.height-H&&F.readPixels(k,X,W,H,oe.convert($e),oe.convert(at),le)}finally{let Ne=U!==null?Ge.get(U).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,W,H,le,ve,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve],Array.isArray(ye)&&(ye=ye[0])),ye)if(k>=0&&k<=E.width-W&&X>=0&&X<=E.height-H){_e.bindFramebuffer(F.FRAMEBUFFER,ye);let Ne=E.textures[pe],$e=Ne.format,at=Ne.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);let Ae=Ll(Ne);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,le.byteLength,F.STREAM_READ),F.readPixels(k,X,W,H,oe.convert($e),oe.convert(at),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Pt=U!==null?Ge.get(U).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Pt);let mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qc(F,mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,le),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,X=0){let W=Math.pow(2,-X),H=Math.floor(E.image.width*W),le=Math.floor(E.image.height*W),ve=k!==null?k.x:0,pe=k!==null?k.y:0;Xe.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,ve,pe,H,le),_e.unbindTexture()},this.copyTextureToTexture=function(E,k,X=null,W=null,H=0,le=0){let ve,pe,ye,Ne,$e,at,Ae,ht,Pt,mt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(X!==null)ve=X.max.x-X.min.x,pe=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,$e=X.min.y,at=X.isBox3?X.min.z:0;else{let st=Math.pow(2,-H);ve=Math.floor(mt.width*st),pe=Math.floor(mt.height*st),E.isDataArrayTexture?ye=mt.depth:E.isData3DTexture?ye=Math.floor(mt.depth*st):ye=1,Ne=0,$e=0,at=0}W!==null?(Ae=W.x,ht=W.y,Pt=W.z):(Ae=0,ht=0,Pt=0);let vt=oe.convert(k.format),wt=oe.convert(k.type),Ce;k.isData3DTexture?(Xe.setTexture3D(k,0),Ce=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),Ce=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),Ce=F.TEXTURE_2D),_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let ii=_e.getParameter(F.UNPACK_ROW_LENGTH),Pr=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),Cr=_e.getParameter(F.UNPACK_SKIP_PIXELS),Jt=_e.getParameter(F.UNPACK_SKIP_ROWS),ns=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),_e.pixelStorei(F.UNPACK_SKIP_ROWS,$e),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let fr=E.isDataArrayTexture||E.isData3DTexture,Lr=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let st=Ge.get(E),Gt=Ge.get(k),Pi=Ge.get(st.__renderTarget),_t=Ge.get(Gt.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Pi.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ri=0;ri<ye;ri++)fr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,H,at+ri),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,le,Pt+ri)),F.blitFramebuffer(Ne,$e,Ne+ve,$e+pe,Ae,ht,Ae+ve,ht+pe,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ge.has(E)){let st=Ge.get(E),Gt=Ge.get(k);_e.bindFramebuffer(F.READ_FRAMEBUFFER,G),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let Pi=0;Pi<ye;Pi++)fr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,st.__webglTexture,H,at+Pi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,st.__webglTexture,H),Lr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,le,Pt+Pi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,le),H!==0?F.blitFramebuffer(Ne,$e,Ne+ve,$e+pe,Ae,ht,Ae+ve,ht+pe,F.COLOR_BUFFER_BIT,F.NEAREST):Lr?F.copyTexSubImage3D(Ce,le,Ae,ht,Pt+Pi,Ne,$e,ve,pe):F.copyTexSubImage2D(Ce,le,Ae,ht,Ne,$e,ve,pe);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Lr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ce,le,Ae,ht,Pt,ve,pe,ye,vt,wt,mt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,le,Ae,ht,Pt,ve,pe,ye,vt,mt.data):F.texSubImage3D(Ce,le,Ae,ht,Pt,ve,pe,ye,vt,wt,mt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,le,Ae,ht,ve,pe,vt,wt,mt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,le,Ae,ht,mt.width,mt.height,vt,mt.data):F.texSubImage2D(F.TEXTURE_2D,le,Ae,ht,ve,pe,vt,wt,mt);_e.pixelStorei(F.UNPACK_ROW_LENGTH,ii),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pr),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Cr),_e.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,ns),le===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Ce),_e.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){B=0,Y=0,U=null,_e.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},ed=new sf,dl={};async function Qs(e,t){if(dl[e])return dl[e];let i=await(await fetch(`assets/m/${e}.json`)).json(),r=atob(i.b64),a=new Uint8Array(r.length);for(let w=0;w<r.length;w++)a[w]=r.charCodeAt(w);let s=a.buffer,o=new Uint32Array(s,0,4),n=o[0],l=o[1],u=o[2]===1,c=16,h=new Float32Array(s,c,n*3);c+=n*12;let d=new Float32Array(s,c,n*3);c+=n*12;let p=new Float32Array(s,c,n*2);c+=n*8;let m=u?new Uint32Array(s,c,l):new Uint16Array(s,c,l),v=new Xt;v.setAttribute("position",new lt(h.slice(),3)),v.setAttribute("normal",new lt(d.slice(),3)),v.setAttribute("uv",new lt(p.slice(),2)),v.setIndex(new lt(m.slice(),1));let[g,f]=await Promise.all([ed.loadAsync(`assets/m/${e}.webp`),ed.loadAsync(`assets/m/${e}_n.webp`).catch(()=>null)]);g.colorSpace=Wt,g.anisotropy=4;let x={geo:v,map:g,nmap:f};return dl[e]=x,t&&t(e),x}function _a(e,t,i=0){e.computeBoundingBox();let r=e.boundingBox,a=new C;r.getCenter(a),e.translate(-a.x,-r.min.y,-a.z),i&&e.rotateY(i),e.computeBoundingBox(),r=e.boundingBox;let s=t/(r.max.y-r.min.y);return e.scale(s,s,s),e.computeBoundingBox(),e.computeBoundingSphere(),e}var en=["hips","spine","chest","neck","head","clavL","uarmL","farmL","handL","clavR","uarmR","farmR","handR","ulegL","llegL","footL","ulegR","llegR","footR"],f1={spine:"hips",chest:"spine",neck:"chest",head:"neck",clavL:"chest",uarmL:"clavL",farmL:"uarmL",handL:"farmL",clavR:"chest",uarmR:"clavR",farmR:"uarmR",handR:"farmR",ulegL:"hips",llegL:"ulegL",footL:"llegL",ulegR:"hips",llegR:"ulegR",footR:"llegR"},m1=Object.fromEntries(en.map((e,t)=>[e,t])),Mi=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)};function g1(e){let t=e.attributes.position.array,i=t.length/3;e.computeBoundingBox();let r=e.boundingBox.max.y,a=0;for(let f=0;f<i;f++)a=Math.max(a,Math.abs(t[f*3]));let s=0,o=0;for(let f=0;f<i;f++)Math.abs(t[f*3])>a*.55&&(s+=t[f*3+1],o++);let n=s/o,l=[];for(let f=0;f<i;f++){let x=t[f*3+1];x>n-.17*r&&x<n-.08*r&&l.push(Math.abs(t[f*3]))}l.sort((f,x)=>f-x);let u=l[Math.floor(l.length*.92)]||.12*r,c=0,h=0;for(let f=0;f<i;f++){let x=t[f*3+1];x>.22*r&&x<.32*r&&(c+=Math.abs(t[f*3]),h++)}let d=Math.max(.045*r,Math.min(.09*r,c/h)),p=Math.min(.52*r,n*.68),m=u*1.02,v=a-.085*r,g=(m+v)/2;return{H:r,armY:n,torso:u,maxX:a,legX:d,j:{hips:[0,p,0],spine:[0,p+(n-p)*.35,0],chest:[0,p+(n-p)*.7,0],neck:[0,n+.035*r,0],head:[0,n+.075*r,0],clavL:[u*.25,n,0],uarmL:[m,n,0],farmL:[g,n,0],handL:[v,n,0],clavR:[-u*.25,n,0],uarmR:[-m,n,0],farmR:[-g,n,0],handR:[-v,n,0],ulegL:[d,p-.03*r,0],llegL:[d,.28*r,0],footL:[d,.055*r,0],ulegR:[-d,p-.03*r,0],llegR:[-d,.28*r,0],footR:[-d,.055*r,0]}}}function v1(e,t){let{j:i,H:r,armY:a,torso:s}=t,o=e.attributes.position.array,n=o.length/3,l=new Uint16Array(n*4),u=new Float32Array(n*4),c=i.hips[1];for(let h=0;h<n;h++){let d=o[h*3],p=o[h*3+1],m=Math.abs(d),v=d>=0?"L":"R",g={},f=(y,R)=>{R>.001&&(g[y]=(g[y]||0)+R)},x=1-Mi(.07*r,.13*r,Math.abs(p-a)),w=Mi(s*.85,s*1.25,m),b=x*w;if(b>0){let y=i["uarm"+v][0]*(d>=0?1:-1),R=Math.abs(i["farm"+v][0]),L=Math.abs(i["hand"+v][0]),I=Mi(R-.035*r,R+.035*r,m),N=Mi(L-.02*r,L+.02*r,m),G=Mi(Math.abs(y)-.02*r,Math.abs(y)+.06*r,m);f("chest",b*(1-G)*.5),f("clav"+v,b*(1-G)*.5),f("uarm"+v,b*G*(1-I)),f("farm"+v,b*I*(1-N)),f("hand"+v,b*N)}let S=1-b;if(S>0){let y=1-Mi(c-.06*r,c+.02*r,p);if(y>0){let L=i["lleg"+v][1],I=i["foot"+v][1],N=1-Mi(L-.04*r,L+.04*r,p),G=1-Mi(I-.01*r,I+.04*r,p),D=1-Mi(0,.025*r,m),B=v==="L"?"R":"L",Y=S*y*(1-N),U=S*y*N*(1-G),ee=S*y*G;f("uleg"+v,Y*(1-D*.5)),f("uleg"+B,Y*D*.5),f("lleg"+v,U),f("foot"+v,ee)}let R=S*(1-y);if(R>0){let L=i.spine[1],I=i.chest[1],N=i.neck[1],G=i.head[1],D=Mi(c,L,p),B=Mi(L,I,p),Y=Mi(N-.015*r,N+.01*r,p),U=Mi(N+.01*r,G+.01*r,p);f("hips",R*(1-D)),f("spine",R*D*(1-B)),f("chest",R*B*(1-Y)),f("neck",R*Y*(1-U)),f("head",R*U)}}let A=Object.entries(g).sort((y,R)=>R[1]-y[1]).slice(0,4),M=A.reduce((y,R)=>y+R[1],0)||1;A.length||A.push(["hips",1]),A.forEach(([y,R],L)=>{l[h*4+L]=m1[y],u[h*4+L]=R/M})}e.setAttribute("skinIndex",new lt(l,4)),e.setAttribute("skinWeight",new lt(u,4))}function _1(e){let t={};for(let r of en){let a=new qo;a.name=r,t[r]=a}for(let r of en){let a=new C(...e.j[r]),s=f1[r];s&&(a.sub(new C(...e.j[s])),t[s].add(t[r])),t[r].position.copy(a)}let i=en.map(r=>t[r]);return{bones:t,skeleton:new jh(i),root:t.hips}}var we=(e,t,i)=>new C(e,t,i).normalize(),Et=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)},cr=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r)),td={L:new C(1,0,0),R:new C(-1,0,0)},cl=new $t,id=new $t,Q1=new C,pr={relax:{L:[we(.18,-1,.02),we(.08,-1,.12)],R:[we(-.18,-1,.02),we(-.08,-1,.12)]},guard:{L:[we(.38,-.72,.42),we(-.32,.62,.72)],R:[we(-.38,-.72,.42),we(.32,.62,.72)]},rifle:{L:[we(.3,-.55,.78),we(-.62,.05,.78)],R:[we(-.42,-.72,.36),we(.12,.02,1)]},pistol:{L:[we(.2,-1,.05),we(.1,-1,.15)],R:[we(-.12,-.08,1),we(-.02,0,1)]},carry:{L:[we(.3,-.85,.35),we(-.2,.1,1)],R:[we(-.3,-.85,.35),we(.2,.1,1)]},heavy:{L:[we(.35,-.7,.55),we(-.55,-.15,.82)],R:[we(-.4,-.8,.25),we(.15,-.25,1)]}},rd=class{constructor(e,t,i={}){let r=e.geo.clone();_a(r,t),this.H=t;let a=g1(r);v1(r,a);let{bones:s,skeleton:o,root:n}=_1(a);this.b=s,this.info=a;let l=new ue({map:e.map,normalMap:e.nmap||null,roughness:.72,metalness:.05});this.mat=l;let u=new Wh(r,l);u.add(n),u.bind(o),u.castShadow=!0,u.frustumCulled=!1,this.mesh=u,this.group=new Oe,this.tilt=new Oe,this.group.add(this.tilt),this.tilt.add(u),this.hipY=s.hips.position.y,this.vel=new C,this.yaw=0,this.pose=i.pose||"relax",this.phase=Math.random()*6,this.run=0,this.t=Math.random()*10,this.legYaw=0,this.legDir=1,this.act=null,this.actT=0,this.actDur=.4,this.actSide=1,this.recoil=0,this.hit=0,this.down=0,this.downTgt=0,this.roll=-1,this.eat=0,this.arm={L:[pr.relax.L[0].clone(),pr.relax.L[1].clone()],R:[pr.relax.R[0].clone(),pr.relax.R[1].clone()]},this.flash=0,l.onBeforeCompile=c=>{c.uniforms.uFlash={value:0},this._u=c.uniforms,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlash;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.35,0.3), uFlash);`)}}attach(e,t="handR"){return this.b[t].add(e),e}play(e,t,i){this.act=e,this.actT=0,this.actDur=t,i!==void 0&&(this.actSide=i)}doRoll(){this.roll=0}hurt(){this.hit=1,this.flash=.8}update(e){this.t+=e;let t=this.b,i=this.H,r=this.vel.length(),a=Math.min(1,r/(3.2*i/1.75));this.run=cr(this.run,this.down>.2?0:a,9,e),this.down=cr(this.down,this.downTgt,this.downTgt>this.down?7:3.5,e),this.hit=cr(this.hit,0,7,e),this.recoil=cr(this.recoil,0,14,e),this.flash=cr(this.flash,0,10,e),this._u&&(this._u.uFlash.value=this.flash),this.act&&(this.actT+=e/this.actDur,this.actT>=1&&(this.act=null));let s=this.act?this.actT:0,o=1,n=0;if(r>.05){let S=Math.atan2(this.vel.x,this.vel.z)-this.yaw;S=Math.atan2(Math.sin(S),Math.cos(S));let A=Math.abs(S)>Math.PI*.6,M=A?Math.atan2(Math.sin(S+Math.PI),Math.cos(S+Math.PI)):S;this.legYaw=cr(this.legYaw,wi.clamp(M,-1,1),8,e),this.legDir=cr(this.legDir,A?-1:1,8,e)}else this.legYaw=cr(this.legYaw,0,5,e),this.legDir=cr(this.legDir,1,5,e);let l=1.35*i/1.75;this.phase+=e*(r/l)*Math.PI*(r>.05?1:0)*this.legDir;let u=this.phase,c=this.run,h=Math.sin(this.t*1.7),d=.62*c,p=1.15*c,m=(S,A)=>{let M=Math.sin(u+A),y=Math.cos(u+A),R=t["uleg"+S],L=t["lleg"+S],I=t["foot"+S];R.rotation.set(-d*M-.05*c,0,(S==="L"?1:-1)*.03),L.rotation.set(.08+p*Math.pow(Math.max(0,y*this.legDir),1.4)+.12*c,0,0),I.rotation.set(-(R.rotation.x+L.rotation.x)*.55,0,0)};m("L",0),m("R",Math.PI);let v=(Math.abs(Math.cos(u))-.6)*.07*i*c;t.hips.position.y=this.hipY+v-.012*i*(1-c)*(1+h)*.5,t.hips.rotation.set(0,this.legYaw,.05*Math.sin(u)*c+.015*Math.sin(this.t*.6)*(1-c));let g=.16*c*this.legDir;t.spine.rotation.set(g*.5+.02*h*(1-c),-this.legYaw*.5,-.03*Math.sin(u)*c),t.chest.rotation.set(g*.5-this.hit*.3+.015*h,-this.legYaw*.5,0),t.neck.rotation.set(-g*.6,0,0),t.head.rotation.set(.04*Math.sin(u*2)*c,.06*Math.sin(this.t*.4)*(1-c),0);let f=pr[this.pose]||pr.relax,x={L:[f.L[0].clone(),f.L[1].clone()],R:[f.R[0].clone(),f.R[1].clone()]};if(this.pose==="relax"){let S=Math.sin(u)*.55*c;x.L[0].set(.18,-1,S).normalize(),x.L[1].set(.08,-.9,S+.3*c).normalize(),x.R[0].set(-.18,-1,-S).normalize(),x.R[1].set(-.08,-.9,-S+.3*c).normalize()}let w=12,b=this.act;if(b==="punch"){let S=this.actSide>0?"L":"R",A=this.actSide,M=s<.3?Et(0,.3,s):1-Et(.45,1,s);x[S][0].lerp(we(.05*A,-.02,1),M).normalize(),x[S][1].lerp(we(-.02*A,.02,1),M).normalize(),t.chest.rotation.y+=-.45*A*M,t.spine.rotation.x+=.12*M,w=30}else if(b==="chop"){let S=Et(0,.32,s)*(1-Et(.32,.5,s)),A=Et(.32,.5,s)*(1-Et(.7,1,s));x.R[0].lerp(we(-.3,.92,-.15),S).lerp(we(-.15,-.35,.92),A).normalize(),x.R[1].lerp(we(-.1,.5,-.85),S).lerp(we(.05,-.75,.65),A).normalize(),t.chest.rotation.x+=-.2*S+.35*A,t.chest.rotation.y+=.25*S-.3*A,w=26}else if(b==="slam"){let S=Et(0,.4,s)*(1-Et(.4,.55,s)),A=Et(.4,.55,s)*(1-Et(.75,1,s));for(let M of["L","R"]){let y=M==="L"?1:-1;x[M][0].lerp(we(.18*y,.95,-.25),S).lerp(we(.12*y,-.35,.93),A).normalize(),x[M][1].lerp(we(-.12*y,.8,-.55),S).lerp(we(-.15*y,-.3,.95),A).normalize()}t.spine.rotation.x+=-.22*S+.5*A,w=24}else if(b==="cook"){let S=Et(0,.2,s)*(1-Et(.8,1,s));x.L[0].lerp(we(.3,-.45,.85),S).normalize(),x.L[1].lerp(we(-.35,.35,.87),S).normalize(),x.R[0].lerp(we(-.3,-.45,.85),S).normalize(),x.R[1].lerp(we(.35,.35,.87),S).normalize(),t.chest.rotation.x+=.08*S}else if(b==="throw"){let S=Et(0,.35,s)*(1-Et(.35,.5,s)),A=Et(.35,.5,s)*(1-Et(.7,1,s));x.R[0].lerp(we(-.45,.45,-.77),S).lerp(we(-.15,.3,.94),A).normalize(),x.R[1].lerp(we(-.15,.95,-.25),S).lerp(we(0,-.2,1),A).normalize(),x.L[0].lerp(we(.3,.1,.95),S).lerp(we(.3,-.9,-.2),A).normalize(),t.chest.rotation.y+=.55*S-.5*A,t.spine.rotation.x+=-.1*S+.2*A,w=24}else if(b==="eat"){let S=Et(0,.25,s)*(1-Et(.8,1,s));x.R[0].lerp(we(-.35,-.6,.72),S).normalize(),x.R[1].lerp(we(.55,.8,.2),S).normalize(),t.head.rotation.x+=.15*Math.sin(s*30)*S}else if(b==="wave"){let S=Et(0,.15,s)*(1-Et(.85,1,s));x.R[0].lerp(we(-.6,.6,.3),S).normalize(),x.R[1].lerp(we(-.1+.5*Math.sin(s*22),1,.1),S).normalize()}else if(b==="cheer"){let S=Et(0,.15,s)*(1-Et(.85,1,s));x.R[0].lerp(we(-.35,.9,.2),S).normalize(),x.R[1].lerp(we(-.1,1,.1),S).normalize(),x.L[0].lerp(we(.35,.9,.2),S).normalize(),x.L[1].lerp(we(.1,1,.1),S).normalize()}if(this.recoil>.01){for(let S of["L","R"])x[S][1].y+=this.recoil*.45,x[S][1].z-=this.recoil*.25,x[S][1].normalize(),x[S][0].y+=this.recoil*.15,x[S][0].normalize();t.chest.rotation.x-=this.recoil*.18}if(this.down>.01){let S=this.down;for(let A of["L","R"]){let M=A==="L"?1:-1;x[A][0].lerp(we(.9*M,.2,-.3),S).normalize(),x[A][1].lerp(we(.9*M,.35,-.2),S).normalize()}t.ulegL.rotation.x-=.2*S,t.ulegR.rotation.x-=.35*S,t.ulegL.rotation.z+=.18*S,t.ulegR.rotation.z-=.12*S,t.llegL.rotation.x+=.35*S,t.llegR.rotation.x+=.15*S,t.head.rotation.y+=.5*S}for(let S of["L","R"])for(let A=0;A<2;A++)this.arm[S][A].lerp(x[S][A],1-Math.exp(-w*e)).normalize();if(this._arms(),this.roll>=0){this.roll+=e/.45;let S=Math.min(1,this.roll),A=S*S*(3-2*S);this.tilt.position.set(0,i*.42,0),this.mesh.position.set(0,-i*.42,0),this.tilt.rotation.x=A*Math.PI*2;let M=Math.sin(S*Math.PI);t.ulegL.rotation.x-=1.4*M,t.ulegR.rotation.x-=1.4*M,t.llegL.rotation.x+=2*M,t.llegR.rotation.x+=2*M,t.spine.rotation.x+=.7*M,this.roll>=1&&(this.roll=-1,this.tilt.rotation.x=0,this.tilt.position.set(0,0,0),this.mesh.position.set(0,0,0))}else{let S=this.down;this.tilt.rotation.x=-1.48*S*S*(3-2*S),this.tilt.position.set(0,.05*i*S,-.12*i*S)}}_arms(){let e=this.b;for(let t of["L","R"]){let i=e["clav"+t],r=e["uarm"+t],a=e["farm"+t];i.rotation.set(0,0,0),cl.setFromUnitVectors(td[t],this.arm[t][0]),r.quaternion.copy(cl),id.setFromUnitVectors(td[t],this.arm[t][1]),a.quaternion.copy(cl).invert().multiply(id),e["hand"+t].rotation.set(0,0,0)}}muzzle(e,t){return(t||this.b.handR).getWorldPosition(e),e}},ji=(e,t,i)=>{let r=Math.min(1,Math.max(0,(i-e)/(t-e)));return r*r*(3-2*r)},Qa=12;function Wr(e,t){let i=t.attributes.position.array,r=i.length/3,a=t.boundingBox.max.y,s=new Float32Array(r),o=new Float32Array(r),n=[null],l={},u=(d,p,m)=>{l[p]||(l[p]=[]),l[p].push(d),s[d]=p,o[d]=m},c=d=>{let p=0,m=0,v=0;for(let g of d)p+=i[g*3],m+=i[g*3+1],v+=i[g*3+2];return[p/d.length,m/d.length,v/d.length]},h=d=>{for(let[p,m]of Object.entries(d))n[p]=m(l[p]?c(l[p]):[0,0,0])};if(e==="melo"){let d=.44*a;for(let m=0;m<r;m++){let v=i[m*3],g=i[m*3+1],f=i[m*3+2],x=1-ji(d-.06*a,d+.04*a,g);x>0&&u(m,1+(v>0?0:1)+(f>0?0:2),x)}let p=m=>v=>[[v[0],d,v[2]],[1,0,0],-.55,m,.06,1,.5,.05];h({1:p(0),2:p(.5),3:p(Math.PI),4:p(Math.PI+.5)})}else if(e==="seka"){let d=.6*a;for(let m=0;m<r;m++){let v=i[m*3],g=i[m*3+1],f=1-ji(d-.05*a,d+.03*a,g);f>0&&u(m,v>0?1:2,f)}let p=m=>v=>[[v[0],d,v[2]],[1,0,0],-.5,m,.12,1,.3,.04];h({1:p(0),2:p(Math.PI)})}else if(e==="wild"){let d=R=>{let L=[];for(let I=0;I<r;I++)R(i[I*3],i[I*3+1],i[I*3+2])&&L.push(I);return c(L)},p=d((R,L)=>L<.16*a&&R>.3*a),m=d((R,L)=>L<.16*a&&R<-.3*a),v=d((R,L)=>L<.12*a&&R>.05*a&&R<.27*a),g=d((R,L)=>L<.12*a&&R<-.05*a&&R>-.27*a),f=[.33*a,.76*a,p[2]*.3],x=[-.33*a,.76*a,m[2]*.3],w=[.15*a,.4*a,v[2]],b=[-.15*a,.4*a,g[2]],S=[[f,p,.17*a,1],[x,m,.17*a,2],[w,v,.12*a,3],[b,g,.12*a,4],[[0,.42*a,0],[0,.95*a,0],.3*a,0]],A=(R,L,I,N,G)=>{let D=G[0]-N[0],B=G[1]-N[1],Y=G[2]-N[2],U=((R-N[0])*D+(L-N[1])*B+(I-N[2])*Y)/(D*D+B*B+Y*Y),ee=Math.max(0,Math.min(1,U));return[Math.hypot(R-N[0]-D*ee,L-N[1]-B*ee,I-N[2]-Y*ee),U]};for(let R=0;R<r;R++){let L=i[R*3],I=i[R*3+1],N=i[R*3+2],G=9,D=0,B=0;for(let[Y,U,ee,j]of S){let[K,ae]=A(L,I,N,Y,U),Pe=K/ee;Pe<G&&(G=Pe,D=j,B=ae)}D>0&&u(R,D,D<=2?ji(-.02,.1,B):ji(-.05,.15,B))}let M=(R,L)=>()=>[L,[1,0,0],-.35,R,.06,1,-.5,.05],y=(R,L)=>()=>[L,[1,0,0],-.38,R,.07,1,.15,.03];h({1:M(0,f),2:M(.35,x),3:y(Math.PI,w),4:y(Math.PI+.35,b)})}else if(e==="luna"){for(let p=0;p<r;p++){let m=i[p*3],v=i[p*3+1],g=ji(.13*a,.22*a,Math.abs(m))*ji(.3*a,.42*a,v);g>.01&&u(p,m>0?1:2,g)}let d=p=>()=>[[.15*a*p,.52*a,.15*a],[0,0,1],.75*p,0,0,1,-.9*p,.35*p];h({1:d(1),2:d(-1)})}else if(e==="jet"){let d=0;for(let m=0;m<r;m++)d+=i[m*3+2];d/=r;for(let m=0;m<r;m++){let v=i[m*3],g=i[m*3+1],f=i[m*3+2]-d,x=(1-ji(.3*a,.4*a,g))*ji(-.68*a,-.58*a,f)*(1-ji(.95*a,1.05*a,f));x>.01&&u(m,1+(v>0?0:1)+(f>0?0:2),x)}let p=m=>v=>[[v[0],.38*a,v[2]],[1,0,0],-.75,m,.1,1,.15,.05];h({1:p(0),2:p(.6),3:p(Math.PI),4:p(Math.PI+.6)})}else if(e==="aspect"){let d=t.index.array,p=new Int32Array(r);for(let w=0;w<r;w++)p[w]=w;let m=w=>{for(;p[w]!==w;)p[w]=p[p[w]],w=p[w];return w},v=new Float32Array(r);for(let w=0;w<r;w++)v[w]=Math.hypot(i[w*3],i[w*3+2]);let g=.2*a;for(let w=0;w<d.length;w+=3)for(let b=0;b<3;b++){let S=d[w+b],A=d[w+(b+1)%3];if(v[S]>g&&v[A]>g){let M=m(S),y=m(A);M!==y&&(p[M]=y)}}let f={};for(let w=0;w<r;w++)if(v[w]>g){let b=m(w);(f[b]||(f[b]=[])).push(w)}for(let w of Object.values(f)){let b=w.slice().sort((y,R)=>v[y]-v[R]).slice(0,Math.max(3,w.length*.1|0)),S=0,A=0;for(let y of b)S+=i[y*3],A+=i[y*3+2];let M=Math.floor((Math.atan2(A,S)+Math.PI)/(Math.PI*2)*8+.5)%8;for(let y of w)u(y,1+M,ji(g,.27*a,v[y]))}let x={};for(let w=0;w<8;w++){let b=w/8*Math.PI*2-Math.PI;x[1+w]=()=>[[Math.cos(b)*.2*a,.55*a,Math.sin(b)*.2*a],[0,1,0],.22,w%2*Math.PI+(w<4?0:Math.PI),.18*a,1,.08,.03]}h(x)}return t.setAttribute("aPart",new lt(s,1)),t.setAttribute("aW",new lt(o,1)),n}function tn(e,t,i){let r=[],a=[],s=[],o=[];for(let n=0;n<Qa;n++){let l=t[n];r.push(new C(...l?l[0]:[0,0,0])),a.push(new C(...l?l[1]:[1,0,0]).normalize()),s.push(new pt(l?l[2]:0,l?l[3]:0,l?l[4]:0,l?l[5]:1)),o.push(new pt(l?l[6]:0,l?l[7]:0,0,0))}e.onBeforeCompile=n=>{Object.assign(n.uniforms,{uPiv:{value:r},uAx:{value:a},uPrm:{value:s},uPrm2:{value:o},uTime:e.userData.time}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aPart; attribute float aW; attribute vec4 iA; attribute vec4 iB;
uniform vec3 uPiv[${Qa}]; uniform vec3 uAx[${Qa}]; uniform vec4 uPrm[${Qa}]; uniform vec4 uPrm2[${Qa}]; uniform float uTime;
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
gl_FragColor.rgb += vec3(1.0,0.75,0.2) * vIB.x * 0.25 * (0.6 + 0.4*sin(uTime*6.0 + vIB.z*20.0));`))},e.customProgramCacheKey=()=>"en"+(i?"d":"c")+e.userData.key}var ad=class{constructor(e,t,i,r,a){let s=t.geo.clone();_a(s,i.h,i.yaw||0),this.type=e,this.def=i,this.cap=r,this.J=Wr(e,s);let o=new ha(new Float32Array(r*4),4),n=new ha(new Float32Array(r*4),4);o.setUsage(ir),n.setUsage(ir),s.setAttribute("iA",o),s.setAttribute("iB",n),this.iA=o,this.iB=n;let l=new ue({map:t.map,normalMap:t.nmap||null,roughness:.45,metalness:.35});l.userData.time=a,l.userData.key=e,tn(l,this.J,!1);let u=new $o({depthPacking:hh});u.userData.time=a,u.userData.key=e,tn(u,this.J,!0);let c=new Gi(s,l,r);c.instanceMatrix.setUsage(ir),c.customDepthMaterial=u,c.castShadow=!0,c.receiveShadow=!1,c.frustumCulled=!1,c.count=0,this.mesh=c,this.list=[],this.geoH=s.boundingBox.max.y}},sd=new Ye,nd=new $t,od=new vi(0,0,0,"YXZ"),ld=new C,hd=new C;function x1(e){let t=e.list,i=e.iA.array,r=e.iB.array,a=Math.min(t.length,e.cap);for(let s=0;s<a;s++){let o=t[s];od.set(o.pitch,o.yaw,o.roll),nd.setFromEuler(od),ld.set(o.x,o.y+o.bob,o.z);let n=o.scale*o.grow;hd.set(n*(1+o.squash*.25),n*(1-o.squash),n*(1+o.squash*.25)),sd.compose(ld,nd,hd),e.mesh.setMatrixAt(s,sd),i[s*4]=o.phase,i[s*4+1]=o.run,i[s*4+2]=o.atk,i[s*4+3]=o.flash,r[s*4]=o.gold?1:0,r[s*4+1]=0,r[s*4+2]=o.seed,r[s*4+3]=0}e.mesh.count=a,e.mesh.instanceMatrix.needsUpdate=!0,e.iA.needsUpdate=!0,e.iB.needsUpdate=!0}function rn(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),s={},o={},n=e[0].morphTargetsRelative,l=new Xt;l.morphTargetsRelative=n;let u=0;for(let c=0;c<e.length;++c){let h=e[c],d=0,p=0;if(i!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(n!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(i)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(i){let c=0,h=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=e[d].attributes.position.count}l.setIndex(h)}for(let c in s){let h=ud(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in o){let h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let p=[];for(let v=0;v<o[c].length;++v)p.push(o[c][v][d]);let m=ud(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function ud(e){let t,i,r,a=-1,s=0;for(let u=0;u<e.length;++u){let c=e[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*i}let o=new t(s),n=new lt(o,i,r),l=0;for(let u=0;u<e.length;++u){let c=e[u];if(c.isInterleavedBufferAttribute){let h=l/i;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<i;m++){let v=c.getComponent(d,m);n.setComponent(d+h,m,v)}}else o.set(c.array,l);l+=c.count*i}return a!==void 0&&(n.gpuType=a),n}var et=(e,t)=>e+Math.random()*(t-e);function pl(e,t,i=1){let r=document.createElement("canvas");r.width=r.height=e;let a=r.getContext("2d"),s=a.createImageData(e,e);for(let n=0;n<e;n++)for(let l=0;l<e;l++){let[u,c,h]=t(l/e,n/e),d=(n*e+l)*4;s.data[d]=u,s.data[d+1]=c,s.data[d+2]=h,s.data[d+3]=255}a.putImageData(s,0,0);let o=new Jo(r);return o.wrapS=o.wrapT=hs,o.repeat.set(i,i),o.colorSpace=Wt,o.anisotropy=8,o}function dd(e){let t=new Float32Array(4096),i=e;for(let a=0;a<t.length;a++)i=i*16807%2147483647,t[a]=i/2147483647;let r=(a,s)=>t[(s%64+64)%64*64+(a%64+64)%64];return(a,s,o)=>{let n=a*o,l=s*o,u=Math.floor(n),c=Math.floor(l),h=n-u,d=l-c,p=h*h*(3-2*h),m=d*d*(3-2*d),v=r(u,c),g=r(u+1,c),f=r(u,c+1),x=r(u+1,c+1);return v+(g-v)*p+(f-v)*m+(v-g-f+x)*p*m}}var xa=class{constructor(e){this.r=e;let t=this.scene=new Dh;t.fog=new Sp(12572904,45,110),this.hemi=new uu(13625087,5925690,1.1),t.add(this.hemi);let i=this.sun=new lf(16773590,2.4);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let r=i.shadow.camera;r.left=-34,r.right=34,r.top=34,r.bottom=-34,r.near=1,r.far=140,i.shadow.bias=-6e-4,i.shadow.normalBias=.03,t.add(i),t.add(i.target),this.houseLight=new qs(16756832,0,14,1.6),this.houseLight.position.set(0,2.2,2.8+.6),t.add(this.houseLight),this._sky(),this._ground(),this._forest(),this._props(),this.walls=[],this._walls(),this._house(),this.gear=new Oe,t.add(this.gear)}_sky(){let e=new kt(300,32,16);this.skyU={top:{value:new Se(5941224)},bot:{value:new Se(14479359)},sunDir:{value:new C(0,1,0)},sunCol:{value:new Se(16773312)}};let t=new dr({side:si,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sunDir; uniform vec3 sunCol; varying vec3 vP;
        void main(){ float h = max(vP.y,0.0); vec3 c = mix(bot, top, pow(h,0.55)); float d = max(dot(vP, sunDir),0.0);
        c += sunCol * (pow(d, 400.0)*2.0 + pow(d, 8.0)*0.35); gl_FragColor = vec4(c,1.0); }`});this.sky=new Q(e,t),this.scene.add(this.sky)}_ground(){let e=dd(7),t=dd(31),i=pl(512,(v,g)=>{let f=e(v,g,8)*.6+e(v,g,32)*.4,x=t(v,g,64);return[52+f*40+x*18,96+f*50+x*22,38+f*22]},30),r=pl(512,(v,g)=>{let f=e(v,g,16)*.5+t(v,g,48)*.5;return[118+f*50,96+f*40,70+f*30]},14),a=new wr(240,240,160,160);a.rotateX(-Math.PI/2);let s=a.attributes.position,o=new Float32Array(s.count);for(let v=0;v<s.count;v++){let g=s.getX(v),f=s.getZ(v),x=Math.hypot(g,f),w=1-wi.smoothstep(x,13,16),b=Math.atan2(f,g);for(let S=0;S<4;S++){let A=Math.abs(Math.atan2(Math.sin(b-S*Math.PI/2),Math.cos(b-S*Math.PI/2)))*x;x>12&&x<70&&(w=Math.max(w,(1-wi.smoothstep(A,1.6,3.4))*.85))}w=Math.min(1,w+(e(g/60+2,f/60,4)-.6)*.5*(x<30?1:0)),o[v]=Math.max(0,Math.min(1,w)),x>34&&s.setY(v,(t(g/80+5,f/80,3)-.5)*2.5*wi.smoothstep(x,34,60))}a.setAttribute("aDirt",new lt(o,1)),a.computeVertexNormals();let n=new ue({map:i,roughness:.95});n.onBeforeCompile=v=>{v.uniforms.dirtMap={value:r},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute float aDirt; varying float vDirt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDirt = aDirt;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D dirtMap; varying float vDirt;`).replace("#include <map_fragment>",`#include <map_fragment>
vec4 dc = texture2D(dirtMap, vMapUv*0.47); diffuseColor.rgb = mix(diffuseColor.rgb, dc.rgb, vDirt);`)};let l=new Q(a,n);l.receiveShadow=!0,this.scene.add(l),this.ground=l;let u=new jt(.12,.45,4,1,!0);u.translate(0,.22,0);let c=new ue({color:6131516,roughness:1,side:Ht}),h=2600,d=new Gi(u,c,h),p=new Ye,m=0;for(;m<h;){let v=et(15,44),g=et(0,Math.PI*2),f=!1;for(let x=0;x<4;x++)Math.abs(Math.atan2(Math.sin(g-x*Math.PI/2),Math.cos(g-x*Math.PI/2)))*v<3.5&&(f=!0);f||(p.compose(new C(Math.cos(g)*v,0,Math.sin(g)*v),new $t().setFromEuler(new vi(et(-.2,.2),et(0,6),et(-.2,.2))),new C(1,et(.6,1.5),1)),d.setMatrixAt(m++,p))}this.scene.add(d)}_forest(){let e=new Ke(.18,.28,2.4,6);e.translate(0,1.2,0);let t=new jt(1.9,3.6,7);t.translate(0,3.4,0);let i=new jt(1.45,2.8,7);i.translate(0,4.9,0);let r=new jt(.95,2,7);r.translate(0,6.2,0);let a=rn([t,i,r]),s=new ue({color:5914672,roughness:1}),o=new ue({color:3107642,roughness:.9,flatShading:!0}),n=new Op(2.1,1);n.translate(0,3.8,0);let l=new ue({color:5212730,roughness:.9,flatShading:!0}),u=420,c=new Gi(e,s,u),h=new Gi(a,o,u),d=new Gi(n,l,u),p=0,m=0,v=new Ye,g=new Se;for(let b=0;b<u;b++){let S,A,M=!1;for(let R=0;R<30&&!M;R++){S=36+Math.pow(Math.random(),.7)*60,A=et(0,Math.PI*2),M=!0;for(let L=0;L<4;L++)Math.abs(Math.atan2(Math.sin(A-L*Math.PI/2),Math.cos(A-L*Math.PI/2)))*S<5+S*.05&&(M=!1)}let y=et(.8,1.5);v.compose(new C(Math.cos(A)*S,-.2,Math.sin(A)*S),new $t().setFromEuler(new vi(0,et(0,6),0)),new C(y,y*et(.85,1.25),y)),c.setMatrixAt(b,v),Math.random()<.65?(h.setMatrixAt(p,v),g.setHSL(et(.28,.36),et(.35,.55),et(.22,.32)),h.setColorAt(p++,g)):(d.setMatrixAt(m,v),g.setHSL(et(.2,.3),et(.4,.6),et(.28,.4)),d.setColorAt(m++,g))}h.count=p,d.count=m;for(let b of[c,h,d])b.castShadow=!0,b.receiveShadow=!0,this.scene.add(b);let f=new iu(1,0),x=new ue({color:9079428,roughness:.9,flatShading:!0}),w=new Gi(f,x,60);for(let b=0;b<60;b++){let S=et(20,60),A=et(0,6.28),M=et(.3,1.2);v.compose(new C(Math.cos(A)*S,M*.2,Math.sin(A)*S),new $t().setFromEuler(new vi(et(0,3),et(0,3),0)),new C(M*1.3,M*.7,M)),w.setMatrixAt(b,v)}w.castShadow=w.receiveShadow=!0,this.scene.add(w)}_props(){let e=new Oe,t=document.createElement("canvas");t.width=512,t.height=160;let i=t.getContext("2d");i.fillStyle="#e8e4da",i.fillRect(0,0,512,160),i.fillStyle="#2b3a55",i.font="bold 84px sans-serif",i.textAlign="center",i.fillText("인공 Co.",256,110),i.strokeStyle="rgba(40,30,20,0.55)",i.lineWidth=6,i.beginPath(),i.moveTo(340,0),i.lineTo(300,70),i.lineTo(360,160),i.stroke();let r=new Jo(t);r.colorSpace=Wt;let a=new Q(new Le(3.2,1,.12),[0,0,0,0,new ue({map:r}),new ue({color:5592405})].map(l=>l||new ue({color:7829367})));a.position.set(-5.2,1.7,-6.6),a.rotation.set(.05,.55,-.22),a.castShadow=!0,e.add(a);for(let l of[-1,1]){let u=new Q(new Ke(.06,.06,1.8),new ue({color:6710886,metalness:.6}));u.position.set(-5.2+l*1.2*Math.cos(.55),.8,-6.6-l*1.2*Math.sin(.55)),u.rotation.z=l*.12,u.castShadow=!0,e.add(u)}let s=new ue({color:8093574,metalness:.7,roughness:.45}),o=new ue({color:10187591,roughness:.85}),n=[[6.5,-5.5],[7.5,4.8],[-7.8,3.5],[-3,8],[4,8.5],[-8.5,-3.5]];for(let[l,u]of n)for(let c=0;c<5;c++){let h=Math.random()<.45,d=new Q(h?new Le(.8,.8,.8):new Le(et(.3,1.1),et(.15,.5),et(.3,.9)),h?o:s);d.position.set(l+et(-1,1),h?.4:et(.1,.5),u+et(-1,1)),d.rotation.set(h?0:et(-.5,.5),et(0,3),h?0:et(-.4,.4)),d.castShadow=d.receiveShadow=!0,e.add(d)}this.scene.add(e)}_walls(){let e=s=>{let o=[],n=Math.PI*2/8,l=9;for(let u=0;u<l;u++){let c=-n/2+(u+.5)*n/l,h;if(s===0){h=new Ke(.17,.2,et(1.4,1.75),6),h.translate(0,.75,0);let d=new jt(.17,.35,6);d.translate(0,1.6,0),h=rn([h.toNonIndexed(),d.toNonIndexed()])}else h=new Le(.32,s===1?1.5:1.75,he*n/l+.05,1,1,1),h.translate(0,s===1?.75:.875,0),h=h.toNonIndexed();if(h.rotateY(-c),h.translate(Math.cos(c)*he,0,Math.sin(c)*he),o.push(h),s===0&&u%3===1){let d=new Le(.12,.14,he*n*.36);d.translate(.18,1.05,0),d.rotateY(-c),d.translate(Math.cos(c)*he,0,Math.sin(c)*he),o.push(d.toNonIndexed())}if(s>=1&&u%2===0){let d=new Le(.42,s===1?1.6:1.9,.16);d.translate(0,s===1?.8:.95,0),d.rotateY(-c),d.translate(Math.cos(c)*(he+.02),0,Math.sin(c)*(he+.02)),o.push(d.toNonIndexed())}}return rn(o)};this.wallGeo=[e(0),e(1),e(2),e(2)];let t=pl(256,(s,o)=>{let n=.5+.5*Math.sin(o*90+Math.sin(s*9)*3);return[120+n*40,84+n*28,52+n*18]},2);this.wallMat=[new ue({map:t,roughness:.9}),new ue({color:9278620,metalness:.7,roughness:.45}),new ue({color:6055536,metalness:.85,roughness:.3}),new ue({color:14725184,metalness:.95,roughness:.25,emissive:3810304})];let i=new iu(.35,0);this.rubbleMat=new ue({color:7035464,roughness:1,flatShading:!0});let r=new jt(.07,.6,4);r.rotateZ(-Math.PI/2),r.translate(.3,0,0);let a=new ue({color:10133670,metalness:.8,roughness:.3});for(let s=0;s<8;s++){let o=(s+.5)*Math.PI/4,n=new Oe;n.rotation.y=-o,this.scene.add(n);let l=new Q(this.wallGeo[0],this.wallMat[0]);l.castShadow=l.receiveShadow=!0,n.add(l);let u=new Oe;for(let h=0;h<9;h++){let d=new Q(i,this.rubbleMat),p=et(-.35,.35);d.position.set(Math.cos(p)*he+et(-.6,.6),.1,Math.sin(p)*he),d.scale.setScalar(et(.6,1.4)),d.rotation.set(et(0,3),et(0,3),0),d.castShadow=!0,u.add(d)}u.visible=!1,n.add(u);let c=new Oe;for(let h=0;h<14;h++){let d=-.36+h*.055,p=new Q(r,a);p.position.set(Math.cos(d)*(he+.12),.5+h%2*.5,Math.sin(d)*(he+.12)),p.rotation.y=-d,p.rotation.z=et(-.15,.15),c.add(p)}c.visible=!1,n.add(c),this.walls.push({i:s,a:o,pivot:n,mesh:l,rubble:u,spikes:c,hp:1,max:1,shake:0,rebuild:0})}}setWallTier(e,t){for(let i of this.walls)i.mesh.geometry=this.wallGeo[Math.min(2,e)],i.mesh.material=t?this.wallMat[3]:this.wallMat[Math.min(2,e)]}_house(){let e=new Oe,t=new ue({color:14273456,roughness:.9}),i=new ue({color:10238766,roughness:.7}),r=new Q(new Le(4.6,2.6,4.2),t);r.position.y=1.3,e.add(r);let a=new Q(new jt(3.7,1.8,4),i);a.position.y=3.5,a.rotation.y=Math.PI/4,a.scale.set(1,1,.92),e.add(a);let s=new Q(new Le(1,1.8,.1),new ue({color:7029801}));s.position.set(0,.9,2.11),e.add(s);let o=this.winMat=new ue({color:3359829,emissive:16752704,emissiveIntensity:0});for(let[u,c,h]of[[-1.5,2.11,0],[1.5,2.11,0],[2.31,0,Math.PI/2],[-2.31,0,Math.PI/2]]){let d=new Q(new Le(.8,.7,.08),o);d.position.set(u,1.6,c),d.rotation.y=h,e.add(d)}let n=new Q(new kt(.12),new ue({color:16772812,emissive:16755285,emissiveIntensity:0}));n.position.set(.75,2.05,2.2),e.add(n),this.lamp=n;let l=new Q(new Le(.5,1.4,.5),new ue({color:8022618}));l.position.set(1.2,3.9,-.8),e.add(l),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.house=e,this.scene.add(e),this.doorRing=new Q(new Zo(.7,.95,40),new yt({color:16765024,transparent:!0,opacity:0,depthWrite:!1})),this.doorRing.rotation.x=-Math.PI/2,this.doorRing.position.set(0,.04,2.8+1.2),this.scene.add(this.doorRing)}setTime(e,t,i=0){let r=wi.lerp(-.25,Math.PI+.25,wi.clamp(e,0,1)),a=new C(Math.cos(r)*.75,Math.max(.18,Math.sin(r))*.95,-.45).normalize();this.sunDir=a;let s=wi.smoothstep(e,.8,1),o=1-wi.smoothstep(e,0,.15),n=new Se(16774108).lerp(new Se(16763024),o*.6).lerp(new Se(16742970),s).lerp(new Se(6981320),t);this.sun.color.copy(n),this.sun.intensity=wi.lerp(2.5,1.6,s)*(1-t*.78);let l=new Se(5218022).lerp(new Se(6979536),o*.4).lerp(new Se(3882886),s).lerp(new Se(461602),t),u=new Se(14085375).lerp(new Se(16767408),o*.6).lerp(new Se(16747082),s).lerp(new Se(1712192),t);this.skyU.top.value.copy(l),this.skyU.bot.value.copy(u),this.skyU.sunCol.value.copy(n).multiplyScalar(1-t),this.skyU.sunDir.value.copy(a),this.scene.fog.color.copy(u).lerp(l,.25),this.hemi.color.copy(new Se(13625087).lerp(new Se(16757642),s*.6).lerp(new Se(4872848),t)),this.hemi.groundColor.copy(new Se(5925690).lerp(new Se(1843248),t)),this.hemi.intensity=wi.lerp(1.15,.55,t),this.r.toneMappingExposure=wi.lerp(1,.85,t);let c=wi.smoothstep(i,0,1);this.houseLight.intensity=c*30,this.winMat.emissiveIntensity=c*2.2,this.lamp.material.emissiveIntensity=c*3}follow(e){this.sun.position.set(e.x+this.sunDir.x*60,this.sunDir.y*60,e.z+this.sunDir.z*60),this.sun.target.position.set(e.x,0,e.z)}},Ie=(e,t)=>e+Math.random()*(t-e),cd=new Ye,pd=new $t,fd=new C,md=new C,gd=new vi(0,0,0,"YXZ"),vd=class{constructor(e,t,i){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.age=new Float32Array(t),this.c0=new Float32Array(t*4),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t);let r=new Xt;this.aPos=new lt(this.pos,3),this.aCol=new lt(this.col,4),this.aSize=new lt(this.size,1);for(let s of[this.aPos,this.aCol,this.aSize])s.setUsage(ir);r.setAttribute("position",this.aPos),r.setAttribute("color",this.aCol),r.setAttribute("size",this.aSize);let a=new dr({transparent:!0,depthWrite:!1,blending:i?bi:zr,uniforms:{scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:i?"varying vec4 vC; void main(){ vec2 d = gl_PointCoord-0.5; float r = length(d)*2.0; float a = smoothstep(1.0,0.0,r); a*=a; gl_FragColor = vec4(vC.rgb*a*vC.a, 1.0); }":"varying vec4 vC; void main(){ vec2 d = gl_PointCoord-0.5; float r = length(d)*2.0; float a = smoothstep(1.0,0.55,r); gl_FragColor = vec4(vC.rgb, vC.a*a); }"});this.mat=a,this.obj=new kp(r,a),this.obj.frustumCulled=!1,e.add(this.obj)}add(e,t,i,r,a,s,o,n,l,u,c,h,d,p=0,m=0){if(this.n>=this.max)return;let v=this.n++;this.pos.set([e,t,i],v*3),this.vel.set([r,a,s],v*3),this.life[v]=o,this.age[v]=0,this.c0.set([n,l,u,c],v*4),this.s0[v]=h,this.s1[v]=d,this.grav[v]=p,this.drag[v]=m}update(e){let t=0;for(let i=0;i<this.n;i++){let r=this.age[i]+e;if(r>=this.life[i])continue;let a=r/this.life[i];t!==i&&(this.pos.copyWithin(t*3,i*3,i*3+3),this.vel.copyWithin(t*3,i*3,i*3+3),this.c0.copyWithin(t*4,i*4,i*4+4),this.life[t]=this.life[i],this.s0[t]=this.s0[i],this.s1[t]=this.s1[i],this.grav[t]=this.grav[i],this.drag[t]=this.drag[i]),this.age[t]=r;let s=Math.exp(-this.drag[t]*e);this.vel[t*3]*=s,this.vel[t*3+1]=this.vel[t*3+1]*s-this.grav[t]*e,this.vel[t*3+2]*=s,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.pos[t*3+1]<.02&&(this.pos[t*3+1]=.02,this.vel[t*3+1]*=-.3),this.size[t]=this.s0[t]+(this.s1[t]-this.s0[t])*a;let o=1-a*a;this.col[t*4]=this.c0[t*4],this.col[t*4+1]=this.c0[t*4+1],this.col[t*4+2]=this.c0[t*4+2],this.col[t*4+3]=this.c0[t*4+3]*o,t++}this.n=t,this.obj.geometry.setDrawRange(0,t),this.aPos.needsUpdate=this.aCol.needsUpdate=this.aSize.needsUpdate=!0}},fl=class{constructor(e,t,i,r,a){this.mesh=new Gi(t,i,r),this.mesh.instanceMatrix.setUsage(ir),this.mesh.castShadow=!!a,this.mesh.frustumCulled=!1,this.mesh.count=0,this.list=[],this.max=r,e.add(this.mesh),this.col=new Se}add(e){return this.list.length>=this.max&&this.list.shift(),this.list.push(e),e}write(){let e=this.list;for(let t=0;t<e.length;t++){let i=e[t];gd.set(i.rx,i.ry,i.rz),pd.setFromEuler(gd),fd.set(i.x,i.y,i.z);let r=i.s*(i.fade??1);md.set(r*(i.sx||1),r*(i.sy||1),r*(i.sz||1)),cd.compose(fd,pd,md),this.mesh.setMatrixAt(t,cd),i.color!==void 0&&this.mesh.instanceColor!==void 0&&(this.col.setHex(i.color),this.mesh.setColorAt(t,this.col))}this.mesh.count=e.length,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},M1=class{constructor(e,t){this.scene=e,this.cam=t,this.add=new vd(e,6e3,!0),this.smoke=new vd(e,2500,!1);let i=new Le(1,1,1),r=new ue({roughness:.5,metalness:.5});this.debris=new fl(e,i,r,900,!0),this.debris.mesh.setColorAt(0,new Se(1,1,1));let a=new Ke(.16,.16,.05,14);a.rotateX(Math.PI/2);let s=new ue({color:16762938,metalness:1,roughness:.25,emissive:5912576,emissiveIntensity:.8});this.coins=new fl(e,a,s,700,!1);let o=new Le(1,1,1);this.bulletMat=new yt({color:16777215,transparent:!0,blending:bi,depthWrite:!1}),this.bullets=new fl(e,o,this.bulletMat,900,!1),this.bullets.mesh.setColorAt(0,new Se(1,1,1)),this.beams=[],this.beamGeo=new Ke(1,1,1,10,1,!0),this.beamGeo.rotateX(Math.PI/2),this.beamGeo.translate(0,0,.5),this.rings=[],this.ringGeo=new Zo(.82,1,56),this.ringGeo.rotateX(-Math.PI/2),this.discGeo=new Vs(1,48),this.discGeo.rotateX(-Math.PI/2),this.nums=[],this.numLayer=document.getElementById("nums"),this.shake=0,this.stop=0,this.lights=[];for(let n=0;n<6;n++){let l=new qs(16755285,0,10,2);e.add(l),this.lights.push({l,t:0,d:.1,i0:0})}}flashLight(e,t,i,r,a,s,o=10){let n=this.lights[0];for(let l of this.lights)if(l.t<=0){n=l;break}else l.t<n.t&&(n=l);n.l.position.set(e,t,i),n.l.color.setHex(r),n.l.distance=o,n.t=s,n.d=s,n.i0=a}muzzle(e,t,i=16760928,r=1){this.add.add(e.x,e.y,e.z,t.x*2,0,t.z*2,.06,1,.85,.5,1,.9*r,.3*r);for(let a=0;a<4;a++)this.add.add(e.x,e.y,e.z,t.x*Ie(4,9)+Ie(-2,2),Ie(0,2),t.z*Ie(4,9)+Ie(-2,2),.12,1,.75,.35,1,.18*r,.02);this.flashLight(e.x,e.y,e.z,i,6*r,.06,7)}sparks(e,t,i=[1,.8,.4],r=7,a=.16){for(let s=0;s<t;s++){let o=Ie(0,6.28),n=Ie(-.2,1);this.add.add(e.x,e.y,e.z,Math.cos(o)*r*Ie(.3,1),n*r*.8,Math.sin(o)*r*Ie(.3,1),Ie(.15,.4),i[0],i[1],i[2],1,a,.02,14,2)}}explode(e,t=1,i=[1,.6,.2]){let r=t;this.add.add(e.x,e.y+.3,e.z,0,.5,0,.18,1,.95,.75,1,2.5*r,4.5*r);for(let a=0;a<14*r;a++){let s=Ie(0,6.28),o=Ie(2,7)*r;this.add.add(e.x,e.y+.3,e.z,Math.cos(s)*o,Ie(1,5)*r,Math.sin(s)*o,Ie(.25,.5),i[0],i[1]*Ie(.7,1),i[2],1,Ie(.8,1.5)*r,.2,2,3)}for(let a=0;a<10*r;a++){let s=Ie(0,6.28),o=Ie(1,3)*r;this.smoke.add(e.x,e.y+.4,e.z,Math.cos(s)*o,Ie(.8,2.5),Math.sin(s)*o,Ie(.7,1.4),.25,.23,.22,.55,Ie(.8,1.4)*r,Ie(2,3.5)*r,-.5,1.8)}this.sparks(e,Math.round(18*r),[1,.8,.35],11*Math.sqrt(r),.15),this.ring(e.x,e.z,.3,3.2*r,.35,16756816,.8),this.flashLight(e.x,e.y+1,e.z,16751168,30*r,.25,9*r+4)}dust(e,t=6,i=1){for(let r=0;r<t;r++){let a=Ie(0,6.28);this.smoke.add(e.x,.15,e.z,Math.cos(a)*Ie(1,3)*i,Ie(.3,1.2),Math.sin(a)*Ie(1,3)*i,Ie(.5,.9),.55,.48,.38,.5,.6*i,1.8*i,-.2,2.5)}}debrisBurst(e,t,i,r=.2,a=6){for(let s=0;s<t;s++){let o=Ie(0,6.28),n=Ie(.3,1);this.debris.add({x:e.x+Ie(-.3,.3),y:e.y+Ie(0,.5),z:e.z+Ie(-.3,.3),vx:Math.cos(o)*a*Ie(.3,1),vy:n*a*1.1,vz:Math.sin(o)*a*Ie(.3,1),rx:Ie(0,6),ry:Ie(0,6),rz:Ie(0,6),wx:Ie(-12,12),wz:Ie(-12,12),s:r*Ie(.5,1.4),sx:Ie(.6,1.6),sy:Ie(.4,1),sz:Ie(.6,1.4),life:Ie(1.6,2.6),age:0,color:i,fade:1})}}coinBurst(e,t,i,r){let a=[];for(let s=0;s<t;s++){let o=Ie(0,6.28),n=Ie(1.5,r?6:3.5);a.push(this.coins.add({x:e.x,y:e.y+.6,z:e.z,vx:Math.cos(o)*n,vy:Ie(5,r?11:8),vz:Math.sin(o)*n,rx:Ie(0,6),ry:Ie(0,6),rz:0,s:1,value:i/t,age:0,pull:!1,spin:Ie(8,16)}))}return a}bullet(e){return e.s=1,e.rx=e.rx||0,e.ry=e.ry||0,e.rz=e.rz||0,this.bullets.add(e)}beam(e,t,i,r,a,s=1){let o=new yt({color:r,transparent:!0,opacity:s,blending:bi,depthWrite:!1}),n=new Q(this.beamGeo,o);n.position.copy(e),n.lookAt(t);let l=e.distanceTo(t);n.scale.set(i,i,l),this.scene.add(n),this.beams.push({mesh:n,t:a,d:a,w:i,o:s})}zap(e,t,i=10476799,r=.06){let a=e.clone(),s=6;for(let o=1;o<=s;o++){let n=o/s,l=e.clone().lerp(t,n);o<s&&(l.x+=Ie(-.5,.5),l.y+=Ie(-.3,.3),l.z+=Ie(-.5,.5)),this.beam(a,l,r,i,.14),a=l}this.flashLight(t.x,t.y,t.z,i,8,.1,6)}ring(e,t,i,r,a,s,o=.9,n=!1,l=.06){let u=new yt({color:s,transparent:!0,opacity:o,depthWrite:!1,blending:n?zr:bi,side:Ht}),c=new Q(n?this.discGeo:this.ringGeo,u);c.position.set(e,l,t),c.scale.setScalar(i),this.scene.add(c);let h={mesh:c,t:a,d:a,r0:i,r1:r,op:o,fill:n};return this.rings.push(h),h}num(e,t,i){this.nums.length>60&&this.nums.shift().el.remove();let r=document.createElement("div");r.className="dn "+(i||""),r.textContent=t,this.numLayer.appendChild(r),this.nums.push({el:r,p:e.clone().add(new C(Ie(-.3,.3),0,Ie(-.3,.3))),t:0,vy:i==="crit"?3.2:2.4})}kick(e){this.shake=Math.min(1.2,this.shake+e)}hitstop(e){this.stopCD>0&&e<.1||(e=Math.min(e,.12),this.stop=Math.max(this.stop,e),this.stopCD=e+.4)}update(e,t,i){this.add.update(e),this.smoke.update(e);let r=this.debris.list;for(let s=r.length-1;s>=0;s--){let o=r[s];o.age+=e,o.vy-=22*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.rx+=o.wx*e,o.rz+=o.wz*e,o.y<o.s*.3&&(o.y=o.s*.3,o.vy*=-.35,o.vx*=.6,o.vz*=.6,o.wx*=.6,o.wz*=.6),o.fade=o.age>o.life-.5?Math.max(0,(o.life-o.age)/.5):1,o.age>o.life&&r.splice(s,1)}this.debris.write();for(let s of this.beams){s.t-=e;let o=Math.max(0,s.t/s.d);s.mesh.material.opacity=s.o*o,s.mesh.scale.x=s.mesh.scale.y=s.w*(.4+.6*o)}this.beams=this.beams.filter(s=>s.t<=0?(this.scene.remove(s.mesh),s.mesh.material.dispose(),!1):!0);for(let s of this.rings){s.t-=e;let o=1-Math.max(0,s.t/s.d);s.r1!==s.r0&&s.mesh.scale.setScalar(s.r0+(s.r1-s.r0)*(1-(1-o)*(1-o))),s.hold||(s.mesh.material.opacity=s.op*(1-o))}this.rings=this.rings.filter(s=>s.t<=0&&!s.hold?(this.scene.remove(s.mesh),s.mesh.material.dispose(),!1):!0);for(let s of this.lights)s.t>0?(s.t-=e,s.l.intensity=s.i0*Math.max(0,s.t/s.d)):s.l.intensity=0;let a=new C;this.nums=this.nums.filter(s=>{if(s.t+=e,s.t>.85)return s.el.remove(),!1;s.p.y+=s.vy*e,s.vy-=4*e,a.copy(s.p).project(this.cam);let o=(a.x*.5+.5)*t,n=(-a.y*.5+.5)*i,l=s.t<.1?.6+s.t*6:1.2-Math.min(.35,s.t*.3);return s.el.style.transform=`translate(${o}px,${n}px) translate(-50%,-50%) scale(${l})`,s.el.style.opacity=s.t>.6?(.85-s.t)/.25:1,!0})}clearAll(){this.add.n=0,this.smoke.n=0,this.debris.list.length=0,this.coins.list.length=0,this.bullets.list.length=0;for(let e of this.beams)this.scene.remove(e.mesh);this.beams=[];for(let e of this.rings)this.scene.remove(e.mesh);this.rings=[];for(let e of this.nums)e.el.remove();this.nums=[]}},Re={gun:new ue({color:2764083,metalness:.8,roughness:.35}),gun2:new ue({color:4869976,metalness:.7,roughness:.4}),wood:new ue({color:8014374,roughness:.6}),brass:new ue({color:13214026,metalness:.9,roughness:.3}),steel:new ue({color:14212578,metalness:1,roughness:.15}),red:new ue({color:14169130,roughness:.5}),green:new ue({color:3920234,roughness:.4,emissive:670228}),pink:new ue({color:16740277,roughness:.35}),cyan:new ue({color:4251903,roughness:.2,emissive:37056,emissiveIntensity:.8}),white:new ue({color:15921902,roughness:.4}),brick:new ue({color:11817774,roughness:.9}),mesh:new ue({color:2857546,roughness:.7,transparent:!0,opacity:.92,side:Ht})},nt=(e,t,i,r,a=0,s=0,o=0)=>{let n=new Q(new Le(e,t,i),r);return n.position.set(a,s,o),n.castShadow=!0,n},yi=(e,t,i,r=0,a=0,s=0,o=10)=>{let n=new Q(new Ke(e,e,t,o),i);return n.rotation.x=Math.PI/2,n.position.set(r,a,s),n.castShadow=!0,n};function Ei(e,t,i=0){let r=new Oe;e.position.z=-i,r.add(e),r.rotation.y=-Math.PI/2;let a=new Qt;a.position.set(0,.03,t-i),r.add(a),r.userData.muzzle=a;let s=new Oe;return s.add(r),s.position.set(-.07,-.02,0),s.userData.muzzle=a,s}function qi(e){let t=new Oe;if(e==="pistol")return t.add(nt(.045,.06,.22,Re.gun,0,.04,.06),nt(.04,.11,.05,Re.gun2,0,-.03,-.02)),Ei(t,.18);if(e==="smg")return t.add(nt(.06,.08,.36,Re.gun,0,.03,.1),nt(.04,.16,.04,Re.gun2,0,-.06,.12),nt(.04,.1,.05,Re.gun2,0,-.03,-.03),yi(.015,.12,Re.gun,0,.04,.33)),Ei(t,.4);if(e==="shotgun")return t.add(nt(.06,.07,.42,Re.gun,0,.04,.16),yi(.024,.55,Re.gun2,0,.06,.3),nt(.07,.06,.18,Re.wood,0,.01,.28),nt(.05,.1,.26,Re.wood,0,-.02,-.14)),Ei(t,.58);if(e==="rifle")return t.add(nt(.06,.09,.5,Re.gun,0,.03,.12),nt(.05,.15,.06,Re.gun2,0,-.07,.15),nt(.05,.1,.22,Re.gun,0,0,-.18),yi(.016,.22,Re.gun,0,.04,.45),nt(.03,.04,.1,Re.gun2,0,.1,.1)),Ei(t,.56);if(e==="lmg")return t.add(nt(.08,.11,.62,Re.gun,0,.03,.15),nt(.12,.12,.12,Re.gun2,.06,-.05,.1),yi(.024,.35,Re.gun2,0,.04,.6),nt(.06,.1,.22,Re.gun,0,0,-.2)),Ei(t,.78);if(e==="minigun"){let i=new Oe;for(let a=0;a<6;a++){let s=a/6*Math.PI*2;i.add(yi(.017,.6,Re.gun2,Math.cos(s)*.045,Math.sin(s)*.045,0))}i.position.set(0,.04,.45),t.add(i,nt(.15,.15,.3,Re.gun,0,.03,.05),nt(.1,.12,.12,Re.red,.1,-.05,0)),t.userData.spin=i;let r=Ei(t,.78);return r.userData.spin=i,r}if(e==="robert")return t.add(nt(.05,.07,.75,Re.wood,0,0,.12),yi(.018,.7,Re.gun,0,.04,.55),nt(.03,.05,.2,Re.brass,0,.07,.15),yi(.025,.22,Re.gun2,0,.11,.18)),Ei(t,.9,.05);if(e==="cleaver")return t.add(nt(.035,.035,.14,Re.wood,0,0,0),nt(.012,.16,.26,Re.steel,0,.05,.19)),Ei(t,.3);if(e==="swatter"){let i=yi(.016,1.1,Re.red,0,0,.5),r=new Q(new wr(.7,.55),Re.mesh);r.position.set(0,0,1.3),r.rotation.y=Math.PI/2,r.castShadow=!0;let a=new Q(new Vr(.33,.015,6,24),Re.red);a.scale.set(1,.82,1),a.position.copy(r.position),a.rotation.y=Math.PI/2,t.add(i,r,a);let s=Ei(t,1.3);return s.userData.head=r,s}if(e==="cooker"){let i=new Oe,r=new Q(new Ke(.2,.19,.24,20),Re.white),a=new Q(new kt(.2,20,8,0,Math.PI*2,0,Math.PI/2),Re.white);a.position.y=.12,a.scale.y=.45;let s=nt(.06,.03,.04,Re.red,0,0,.19);return i.add(r,a,s),i.position.set(-.05,.12,.25),i.traverse(o=>o.castShadow=!0),i}if(e==="toy"){t.add(nt(.07,.09,.26,Re.pink,0,.03,.06),nt(.05,.12,.06,Re.cyan,0,-.05,-.01),yi(.03,.1,Re.cyan,0,.04,.24,12));let i=new Q(new Vr(.05,.012,6,16),Re.green);return i.position.set(0,.04,.16),t.add(i),Ei(t,.3)}if(e==="brick"){let i=nt(.2,.08,.1,Re.brick);return i.position.set(-.08,0,.04),i}return t}var Er={brick:()=>nt(.3,.12,.15,Re.brick),pipe:()=>yi(.05,.9,Re.gun2),cement:()=>nt(.4,.15,.28,Re.white),shell:()=>{let e=new Q(new kt(.15,8,6),Re.gun);return e.castShadow=!0,e},missile:()=>{let e=new Oe;return e.add(yi(.06,.5,Re.white),nt(.18,.02,.1,Re.red,0,0,-.2)),e}},Nt=(e,t)=>e+Math.random()*(t-e),an=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),zi=(e,t={})=>new ue(Object.assign({color:e,metalness:.6,roughness:.4},t)),bt={dark:zi(3356735),mid:zi(6976124),red:zi(12597547),yel:zi(15844367,{metalness:.3}),glow:new yt({color:16732208})},sn=e=>(e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),e),y1=class{constructor(e){this.g=e,this.root=e.world.gear,this.glues=[]}clear(){for(;this.root.children.length;)this.root.remove(this.root.children[0])}setup(e){this.clear(),this.S=e;let t=this.g;this.turrets=[],this.mortars=[],this.flames=[],this.lights=[],this.drones=[],this.towers=[],this.mines=[],this.glues=[];let i=(o,n,l)=>{let u=new Oe;u.position.set(o,0,n),u.add(new Q(new Ke(.55,.7,.5,10),bt.dark)),u.children[0].position.y=.25;let c=new Oe;if(c.position.y=.75,u.add(c),c.add(new Q(new Le(.7,.45,.7),l==="flame"?bt.red:l==="mortar"?bt.mid:bt.yel)),l==="mg")for(let h of[-.14,.14]){let d=new Q(new Ke(.05,.05,.9,8),bt.dark);d.rotation.x=Math.PI/2,d.position.set(h,.02,.6),c.add(d)}if(l==="flame"){let h=new Q(new Ke(.1,.16,.7,10),bt.dark);h.rotation.x=Math.PI/2,h.position.set(0,0,.6),c.add(h)}if(l==="mortar"){let h=new Q(new Ke(.16,.18,.9,12),bt.dark);h.rotation.x=-.9,h.position.set(0,.25,.2),c.add(h)}return this.root.add(sn(u)),{base:u,head:c,x:o,z:n,cd:Nt(0,1),yaw:0,kind:l,recoil:0}},r=(o,n,l=0)=>Array.from({length:o},(u,c)=>{let h=l+c/o*Math.PI*2;return[Math.cos(h)*n,Math.sin(h)*n]});if(r(e.turrets,4.6,.4).forEach(([o,n])=>this.turrets.push(i(o,n,"mg"))),r(e.mortar,3.6,3.6).forEach(([o,n])=>this.mortars.push(i(o,n,"mortar"))),r(e.flame,8.2,.785).forEach(([o,n])=>this.flames.push(i(o,n,"flame"))),e.towers&&r(4,he+.2,0).forEach(([o,n])=>{let l=new Oe;l.position.set(o,0,n);for(let[h,d]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]]){let p=new Q(new Le(.18,3.2,.18),zi(8018490,{metalness:0}));p.position.set(h,1.6,d),l.add(p)}let u=new Q(new Le(1.7,.2,1.7),zi(9071178,{metalness:0}));u.position.y=3.2,l.add(u);let c=new Q(new jt(1.4,.9,4),bt.red);c.position.y=4.4,c.rotation.y=Math.PI/4,l.add(c),this.root.add(sn(l)),this.towers.push({x:o,z:n,cd:Nt(0,1),top:new C(o,3.6,n)})}),e.railcannon){let o=new Oe;o.position.set(0,4.3,0);let n=new Q(new Le(.6,.5,.6),bt.dark);o.add(n);let l=new Q(new Le(.25,.25,2.4),bt.mid);l.position.z=1.2;let u=new Q(new Vr(.22,.05,6,12),new yt({color:6344959}));u.position.z=1.6;let c=new Oe;c.add(l,u),c.position.y=.3,o.add(c),this.root.add(sn(o)),this.rail={r:o,head:c,cd:3,yaw:0,coil:u}}else this.rail=null;this.airT=15;let a=e.searchlight?1+(e.searchlight2?1:0):0;for(let o=0;o<a;o++){let n=e.lightWide?.32:.18,l=26,u=new Xt;u.setAttribute("position",new ft([0,0,0,Math.sin(-n)*l,0,Math.cos(-n)*l,Math.sin(n)*l,0,Math.cos(n)*l],3));let c=new Q(u,new yt({color:16774592,transparent:!0,opacity:.22,blending:bi,depthWrite:!1,side:Ht}));c.position.set(0,.07,0),this.root.add(c);let h=new Q(new Ke(.25,.35,.5,10),bt.dark);h.position.set(o?-1:1,4.1,0),this.root.add(h),this.lights.push({m:c,a:o*Math.PI,w:n,len:l})}let s=e.drone+e.droneGun+(e.droneMissile?1:0);for(let o=0;o<s;o++){let n=new Oe;n.add(new Q(new Le(.5,.15,.5),o<e.drone?bt.yel:bt.dark));for(let[l,u]of[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]]){let c=new Q(new Ke(.18,.18,.02,10),new yt({color:13421772,transparent:!0,opacity:.5}));c.position.set(l,.1,u),n.add(c)}this.root.add(sn(n)),this.drones.push({o:n,kind:o<e.drone?"supply":e.droneMissile&&o===s-1?"missile":"gun",a:o/s*Math.PI*2,cd:Nt(2,5),x:0,z:0})}if(e.mines){let o=new Ke(.28,.32,.12,10),n=zi(4872762);for(let l=0;l<e.mines;l++){let u=Nt(0,Math.PI*2),c=Nt(he+2,he+8),h=new Q(o,n);h.position.set(Math.cos(u)*c,.06,Math.sin(u)*c);let d=new Q(new kt(.05),bt.glow);d.position.y=.08,h.add(d),this.root.add(h),this.mines.push({m:h,x:h.position.x,z:h.position.z,led:d})}}if(this.spikeDps=e.spikes?10*e.spikes*e.trapDmg:0,e.spikes){let o=new jt(.06,.35,4),n=700,l=new Gi(o,zi(10133670,{metalness:.9}),n),u=new Ye;for(let c=0;c<n;c++){let h=Nt(0,Math.PI*2),d=Nt(he+1,he+3.5);u.compose(new C(Math.cos(h)*d,.12,Math.sin(h)*d),new $t().setFromEuler(new vi(Nt(-.3,.3),0,Nt(-.3,.3))),new C(1,Nt(.7,1.3),1)),l.setMatrixAt(c,u)}this.root.add(l)}if(e.glue)for(let o=0;o<4;o++){let n=o*Math.PI/2;this.addGlue(Math.cos(n)*(he+5),Math.sin(n)*(he+5),2.6*Math.sqrt(e.glue),1e9,!0)}if(e.wire){let o=new Q(new Vr(he+1.4,.06,4,120),zi(8947848));o.rotation.x=Math.PI/2,o.position.y=.5,this.root.add(o);let n=o.clone();n.position.y=.9,this.root.add(n)}this.lightningT=1.5}addGlue(e,t,i,r,a){let s=new Q(new Vs(i,28),new ue({color:a&&this.S?.glueShock?6979536:12560480,roughness:.2,metalness:.1,transparent:!0,opacity:.75}));s.rotation.x=-Math.PI/2,s.position.set(e,.03,t),this.root.add(s),this.glues.push({m:s,x:e,z:t,r:i,life:r,t:0})}glueAt(e){if(e.def.fly)return!1;for(let t of this.glues)if((e.x-t.x)**2+(e.z-t.z)**2<t.r*t.r)return!0;if(this.S.wire){let t=Math.hypot(e.x,e.z);if(Math.abs(t-(he+1.4))<.8)return!0}return!1}update(e){let t=this.g,i=this.S;if(!i||t.state!=="day"&&t.state!=="clear"){this._idle(e);return}let r=15*i.turretRange,a=(o,n,l)=>{let u=Math.atan2(n.x-o.x,n.z-o.z);return o.yaw+=an(u,o.yaw)*(1-Math.exp(-l*e)),o.head&&(o.head.rotation.y=o.yaw),Math.abs(an(u,o.yaw))<.25};for(let o of this.turrets){o.cd-=e,o.recoil*=Math.exp(-12*e),o.head.position.y=.75,o.head.children[0].position.z=-o.recoil*.15;let n=t.nearest(o.x,o.z,r);if(n&&a(o,n,10)&&o.cd<=0){o.cd=.22/i.turretRate,o.recoil=1;let l=Math.sin(o.yaw),u=Math.cos(o.yaw);t.bullet(o.x+l*.9,o.z+u*.9,l,u,9*i.turretDmg,{from:"gear",color:16769152,pierce:i.turretPierce?2:0,y:.8,gear:!0}),t.fx.muzzle(new C(o.x+l,.8,o.z+u),new C(l,0,u),16765040,.6),t.au.play("shot_turret",{vol:.3})}}for(let o of this.mortars){if(o.cd-=e,o.cd>0)continue;let n=t.ens.filter(c=>Math.hypot(c.x,c.z)<30&&Math.hypot(c.x,c.z)>6);if(!n.length)continue;let l=n[Math.random()*n.length|0];o.cd=3,o.yaw=Math.atan2(l.x-o.x,l.z-o.z),o.head.rotation.y=o.yaw,t.au.play("mortar",{vol:.5}),t.fx.smoke.add(o.x,1.2,o.z,0,2,0,.8,.6,.6,.6,.6,.5,1.5);let u={x:l.x+l.vx*1.2,z:l.z+l.vz*1.2};t.lob(Er.shell(),new C(o.x,1.2,o.z),u,1.2,9,c=>{if(i.cluster)for(let h=0;h<5;h++)setTimeout(()=>t.blast(c.x1+Nt(-3,3),c.z1+Nt(-3,3),2,35*i.turretDmg,"gear"),h*70);else t.blast(c.x1,c.z1,3,60*i.turretDmg,"gear")},3)}for(let o of this.flames){let n=t.nearest(o.x,o.z,7);if(!n)continue;a(o,n,6),o.cd-=e;let l=Math.sin(o.yaw),u=Math.cos(o.yaw);for(let c=0;c<3;c++)t.fx.add.add(o.x+l*.9,.8,o.z+u*.9,l*Nt(7,11)+Nt(-1.5,1.5),Nt(-.5,1),u*Nt(7,11)+Nt(-1.5,1.5),Nt(.4,.6),1,Nt(.4,.7),i.flameDmg>1?1:.15,1,.3,1.4,-1,2);if(o.cd<=0){o.cd=.25,Math.random()<.3&&t.au.play("flame",{vol:.25});for(let c of t.near(o.x+l*3.5,o.z+u*3.5,3.5))t.hurt(c,40*.25*i.flameDmg*i.turretDmg,{from:"gear",noNum:!0,quiet:!0,fire:6})}}for(let o of this.towers){o.cd-=e;let n=t.nearest(o.x,o.z,18);if(!n||o.cd>0)continue;o.cd=.5;let l=n.x-o.x,u=n.z-o.z,c=Math.hypot(l,u)||1;t.bullet(o.x,o.z,l/c,u/c,22,{from:"gear",y:3.4,color:16765056,gear:!0}),t.au.play("shot_turret",{vol:.25,rate:.8})}if(this.rail){let o=this.rail;o.cd-=e;let n=t.nearest(0,0,32);if(n&&(o.yaw+=an(Math.atan2(n.x,n.z),o.yaw)*(1-Math.exp(-3*e)),o.head.rotation.y=o.yaw),o.coil.material.color.setHSL(.55,1,.4+.3*Math.max(0,1-o.cd/6)),o.cd<=0&&n){o.cd=6;let l=Math.sin(o.yaw),u=Math.cos(o.yaw),c=new C(l*2.5,4.6,u*2.5),h=new C(l*45,1,u*45);t.fx.beam(c,h,.45,6344959,.45),t.fx.beam(c,h,.15,16777215,.45),t.au.play("rail",{vol:.8}),t.fx.kick(.3);for(let d of[...t.ens]){let p=d.x*l+d.z*u;p<2||p>45||Math.abs(d.x*u-d.z*l)<d.def.hitR+.5&&t.hurt(d,220*i.turretDmg,{from:"gear",kx:l,kz:u,kb:5})}}}if(i.airstrike&&t.state==="day"&&(this.airT-=e,this.airT<=0)){this.airT=30,t.au.play("whistle",{vol:.8}),t.ui.toast("폭격 요청!");for(let o=0;o<8;o++){let n=t.ens[Math.random()*t.ens.length|0];if(!n)break;let l=n.x,u=n.z;t.lob(Er.missile(),new C(l+20,30,u-10),{x:l,y:0,z:u},.9+o*.12,0,c=>t.blast(c.x1,c.z1,3.2,120,"gear"),0,!0)}}if(i.lightning&&(this.lightningT-=e,this.lightningT<=0)){this.lightningT=1.5;let o=0;for(let n of[...t.ens])if(!(n.inside||n.def.fly)&&Math.hypot(n.x,n.z)<he+n.r+.4&&o<10){o++;let l=Math.atan2(n.z,n.x);t.fx.zap(new C(Math.cos(l)*he,1.6,Math.sin(l)*he),new C(n.x,.8,n.z)),t.hurt(n,40,{from:"gear",quiet:!0,shock:2})}o&&t.au.play("zap",{vol:.5})}for(let o of this.lights){o.a+=e*.35,o.m.rotation.y=o.a;for(let n of t.ens){let l=Math.atan2(n.x,n.z);Math.hypot(n.x,n.z)<o.len&&Math.abs(an(l,o.a))<o.w&&(n.slow=Math.min(n.slow,i.searchlight>1?.35:.6),n.slowT=.2,i.lightBurn&&Math.random()<e*4&&t.hurt(n,8,{from:"gear",noNum:!0,quiet:!0}))}}let s=t.hero;this.drones.forEach((o,n)=>{o.a+=e*.8;let l=s.x+Math.cos(o.a)*3,u=s.z+Math.sin(o.a)*3;if(o.x+=(l-o.x)*(1-Math.exp(-3*e)),o.z+=(u-o.z)*(1-Math.exp(-3*e)),o.o.position.set(o.x,5+Math.sin(t.timeU.value*2+n)*.2,o.z),o.o.rotation.y+=e*2,o.cd-=e,o.kind==="supply"&&o.cd<=0){o.cd=i.droneFast?10:20;let c=new Q(new Le(.5,.4,.5),zi(16777215,{metalness:0})),h=new Q(new Le(.52,.12,.2),bt.red);if(c.add(h),c.position.set(o.x,3,o.z),t.scene.add(c),t.pickups.push({mesh:c,x:o.x,z:o.z,t:0,heal:35*(i.droneBig?2:1)}),i.droneRepair)for(let d of t.world.walls)d.hp>0&&(d.hp=Math.min(d.max,d.hp+d.max*.08))}if(o.kind==="gun"&&o.cd<=0){let c=t.nearest(o.x,o.z,12);if(c){o.cd=.3;let h=c.x-o.x,d=c.z-o.z,p=Math.hypot(h,d)||1;t.bullet(o.x,o.z,h/p,d/p,12,{from:"gear",y:2.6,color:10477823,gear:!0}),t.au.play("shot_turret",{vol:.15,rate:1.4})}}if(o.kind==="missile"&&o.cd<=0){let c=1+(i.droneMissile>1?2:0);for(let h=0;h<c;h++){let d=t.ens[Math.random()*t.ens.length|0];if(!d)break;o.cd=4,t.lob(Er.missile(),new C(o.x,3,o.z),{x:d.x,z:d.z},.8,3,p=>t.blast(p.x1,p.z1,2.4,70,"gear"),0,!0)}}});for(let o of this.mines)if(!o.dead){o.led.visible=Math.sin(t.timeU.value*8+o.x)>0;for(let n of t.near(o.x,o.z,.9))if(!n.def.fly){this.mineBoom(o);break}}if(this.spikeDps&&(this.spT=(this.spT||0)-e,this.spT<=0)){this.spT=.3;for(let o of t.ens){if(o.def.fly)continue;let n=Math.hypot(o.x,o.z);n>he+1&&n<he+3.5&&t.hurt(o,this.spikeDps*.3,{from:"gear",noNum:!0,quiet:!0})}}if(i.wire&&(this.wT=(this.wT||0)-e,this.wT<=0)){this.wT=.4;for(let o of t.ens){let n=Math.hypot(o.x,o.z);!o.def.fly&&Math.abs(n-(he+1.4))<.8&&t.hurt(o,4*i.wire*i.trapDmg,{from:"gear",noNum:!0,quiet:!0})}}if(i.glueShock&&(this.gT=(this.gT||0)-e,this.gT<=0)){this.gT=.8;for(let o of this.glues)for(let n of t.near(o.x,o.z,o.r))Math.random()<.3&&t.fx.zap(new C(o.x,.2,o.z),new C(n.x,.6,n.z),10476799,.03),t.hurt(n,10*i.trapDmg,{from:"gear",noNum:!0,quiet:!0})}for(let o of this.glues)o.t+=e,o.t>o.life&&(o.dead=!0,this.root.remove(o.m));this.glues=this.glues.filter(o=>!o.dead)}mineBoom(e){let t=this.g,i=this.S;if(!e.dead&&(e.dead=!0,this.root.remove(e.m),t.au.play("mine",{vol:.7}),t.blast(e.x,e.z,i.mineBig?5:2.6,120*i.trapDmg,"gear"),i.mineChain))for(let r of this.mines)!r.dead&&Math.hypot(r.x-e.x,r.z-e.z)<6&&setTimeout(()=>this.mineBoom(r),120)}_idle(e){for(let t of this.lights||[])t.a+=e*.2,t.m.rotation.y=t.a}},$=(e,t)=>e+Math.random()*(t-e),nn=(e,t,i)=>Math.max(t,Math.min(i,e)),ze=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r)),di=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),_d={melo:15253536,seka:3829680,wild:13115422,luna:8077247,jet:4763872,aspect:2236966},xd="smash_em_all_v1";function es(){return{day:1,gold:0,grade:0,gradeNodes:0,bought:[],joined:[],downed:[],pendingJoin:[],storySeen:!1,bestCombo:0,totalKills:0,garden:0,settings:{master:.9,bgm:.7,sfx:.9,shake:1,quality:"auto",sens:1}}}var We=class{constructor(e,t,i,r){this.ui=t,this.au=i,this.inp=r;let a=this.r=new p1({canvas:e,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(2,window.devicePixelRatio)),a.shadowMap.enabled=!0,a.shadowMap.type=Fl,a.toneMapping=Rn,a.outputColorSpace=Wt,this.cam=new xi(60,1,.06,400),this.world=new xa(a),this.scene=this.world.scene,this.fx=new M1(this.scene,this.cam),this.timeU={value:0},this.state="load",this.save=this.loadSave(),on(this.save.cycle||1,this.save),this.nodes=is(this.save.cycle||1);for(let s of this.nodes)s.gradeTo&&s.gradeTo<=this.save.grade&&!this.save.bought.includes(s.id)&&this.save.bought.push(s.id);this.ray=new xf,this.plane=new hr(new C(0,1,0),-1),this.camPos=new C(0,20,18),this.camLook=new C,this.camYaw=0,this.camPitch=.12,this.aim=new C(0,1,6),this.slow=1,window.addEventListener("resize",()=>this.resize()),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.W=e,this.H=t,this.r.setSize(e,t),this.cam.aspect=e/t,this.cam.fov=e/t<1.5?66:60,this.cam.updateProjectionMatrix()}loadSave(){try{let e=JSON.parse(localStorage.getItem(xd));if(e&&e.day)return Object.assign(es(),e)}catch{}return es()}writeSave(){try{localStorage.setItem(xd,JSON.stringify(this.save))}catch{}}resetSave(){let e=this.save.settings;this.save=es(),this.save.settings=e,this.writeSave()}async load(e){let t=["hero","robert","mandu","chunja","taesik","alien",...vn],i=0,r={};await Promise.all(t.map(async s=>{r[s]=await Qs(s),i++,e(i/t.length)})),this.kinds={};for(let s of vn){let o=new ad(s,r[s],ut[s],Math.ceil(ut[s].cap*2.4),this.timeU);this.kinds[s]=o,this.scene.add(o.mesh)}this.humans={};for(let s of["hero",...yd]){let o=ai[s],n=new rd(r[o.model],o.h,{pose:s==="hero"?"guard":"relax"});this.humans[s]=n,n.group.visible=!1,this.scene.add(n.group)}let a=this.humans;this.props={robert:a.robert.attach(qi("robert")),mandu:a.mandu.attach(qi("cleaver")),chunja:a.chunja.attach(qi("swatter")),cooker:a.chunja.attach(qi("cooker"),"chest"),alien:a.alien.attach(qi("toy")),brick:a.taesik.attach(qi("brick"))},this.props.cooker.visible=!1,a.robert.pose="rifle",a.alien.pose="pistol",this.gear=new y1(this),this.scene.add(this.cam),this.applyQuality(),this.r.compile(this.scene,this.cam)}applyQuality(){let e=this.save.settings.quality,t=e==="low"||e==="auto"&&/Mobi|Android|iPhone|iPad/.test(navigator.userAgent);this.r.shadowMap.enabled=e!=="low",this.world.sun.shadow.mapSize.set(t?1024:2048,t?1024:2048),this.r.setPixelRatio(Math.min(t?1.25:e==="high"?2:1.6,window.devicePixelRatio)),this.resize()}stats(){let e={weapon:0,dmgMul:1,rateMul:1,crit:.05,critMul:2,knock:1,relMul:1,infAmmo:0,bulletSize:1,pierce:0,split:1,boom:0,boomDmg:1,ricochet:0,fire:0,shock:0,barrage:0,beam:0,hpMul:1,rollCharges:1,speedMul:1,rollShock:0,rollShockDmg:1,fireTrail:0,rollCD:1.5,rollIframe:.3,fireRing:0,rollDist:1,shield:0,regenMul:1,rage:0,leech:0,regenDelay:5,shieldBlast:0,armor:0,rageSpeed:0,undying:0,frenzy:0,allyDmg:1,allyHp:1,allyRate:1,mark:0,robPierce:0,allyFrenzy:0,manduSpin:0,robCrit:0,chunjaBig:0,taesikBundle:0,manduTaunt:0,alienChain:0,chunjaBomb:0,taesikSlow:0,robDouble:0,herbMul:1,herbThrow:0,corpseBlast:0,reviveFull:0,cheer:0,allyArmor:0,fastRevive:0,allyRegen:0,auraArmor:0,reviveInv:0,reviveBlast:0,allOut:0,herbGarden:0,wallTier:0,thorns:0,wallRegen:0,rebuild:0,houseHp:1,wallHp:1,rebuildFast:0,wallGold:0,thornBurst:0,wallArmor:0,antiRam:0,spikes:0,mines:0,glue:0,mineBig:0,wire:0,mineChain:0,glueShock:0,trapDmg:1,towers:0,lightning:0,turrets:0,mortar:0,turretRate:1,flame:0,turretDmg:1,turretPierce:0,turretRange:1,cluster:0,flameDmg:1,searchlight:0,drone:0,droneGun:0,searchlight2:0,droneMissile:0,droneFast:0,lightBurn:0,droneBig:0,lightWide:0,droneRepair:0,railcannon:0,airstrike:0,magnet:0,comboTime:2,fountain:0,goldMul:1,comboCap:.4,comboStep:0,settleMul:1,goldRain:0,bigGold:0,coinBlast:0,safeMul:1,clearMul:1,goldBot:0,jackpot:0,jackpotBig:0,goldBotMul:1,herbGold:0,goldHerb:0,goldSpread:0,critGold:0,lottery:0,goldRush:0,interest:0};for(let t of this.save.bought){let i=this.nodes[t];if(i)for(let[r,a]of Object.entries(i.fx))r==="weapon"?e.weapon=Math.max(e.weapon,a):r==="rollCD"||r==="regenDelay"||r==="relMul"?e[r]=r==="rollCD"?e[r]*(1+a):e[r]+a:e[r]=(e[r]??0)+a}return e.rollCD=Math.max(.35,e.rollCD),e.relMul=Math.max(.3,e.relMul),e}startDay(){let e=this.save;this.S=this.stats();let t=this.S;this.fx.clearAll(),this.ens=[],this.proj=[],this.herbs=[],this.fires=[],this.pickups=[];for(let n of Object.values(this.kinds))n.list=[],n.mesh.count=0;this.slow=1,this.defT=0,this.defDone=!1,this.t=0,this.spawnI=0,this.dayGold=0,this.kills={},this.combo=0,this.comboT=0,this.maxCombo=0,this.wallLost=!1,this.herbPity=0,this.dusk=!1,this.aspectOn=!1,this.coinChain=0,this.coinChainT=0,this.skillUse={barrage:3,allOut:2,goldRush:1},this.beamCD=0,this.barrageT=0,this.allOutT=0,this.goldRushT=0;let i=this.plan=_n(e.day,e.grade);this.schedule=this.makeSchedule(i);let r=t.wallTier;this.world.setWallTier(r,t.wallGold);let a=500*Math.pow(2,Math.min(2,r))*t.wallHp;for(let n of this.world.walls)n.max=a,n.hp=a,n.mesh.visible=!0,n.rubble.visible=!1,n.spikes.visible=t.thorns>0,n.rebuild=0,n.mesh.scale.set(1,1,1);this.houseMax=900*Math.pow(2,t.houseHp-1)*1,this.houseHp=this.houseMax,this.gear.setup(t);let s=this.humans,o=this.hero={id:"hero",h:s.hero,x:0,z:2.8+3,yaw:0,vx:0,vz:0,max:100*t.hpMul,hp:100*t.hpMul,rollN:t.rollCharges,rollT:0,rollCDT:0,inv:0,shield:t.shield,shieldT:0,regenT:0,ammo:0,relT:0,fireT:0,spin:0,side:1,herb:0,undyUsed:!1,down:!1,trailT:0};this.setWeapon(t.weapon),s.hero.group.visible=!0,s.hero.downTgt=0,s.hero.down=0,this.allies=[];for(let n of Ir){let l=s[n];if(l.group.visible=!1,!e.joined.includes(n))continue;let u=ai[n],c=u.hp*t.allyHp,h=e.downed.includes(n),d={id:n,d:u,h:l,x:Math.cos(u.slot)*4,z:2.8+3+Math.sin(u.slot)*3,yaw:0,vx:0,vz:0,hp:h?0:c,max:c,down:h,cd:$(0,1),tgt:null,tgtT:0,hist:[],delay:$(.2,.5),wob:$(0,6),frenzy:0,inv:0,healT:6,reviveT:0};if(h){let p=Ir.indexOf(n);d.x=-3.6+p*1.8,d.z=-2.8-1.6,d.yaw=Math.PI,l.down=1,l.downTgt=1}else l.down=0,l.downTgt=0;l.group.visible=!0,this.allies.push(d)}t.herbGarden&&(e.garden=(e.garden||0)+1),e.garden>0&&this.allies.some(n=>n.down)&&(this.spawnHerb(1.5,2.8+2.5),e.garden--),this.camYaw=0,this.camPitch=.12,this.view=this.save.settings.view||"tps",this.syncHuman(o,0);for(let n of this.allies)this.syncHuman(n,0);this.world.setTime(0,0,0),this.state="intro",this.introT=0,this.ui.hudShow(!0),this.ui.prompt(null),this.au.bgm(null),this.au.play("j_morning",{vol:.8,vary:0}),this.ui.banner(`${e.day}일차`,e.day===1&&!e.storySeen?"":`등급 ${["0","I","II","III","IV","V","VI","VII","VIII","IX","X"][e.grade]||e.grade}`),this.skillsHud()}setWeapon(e){let t=this.hero,i=this.wpn=Ea[e];this.heroGun&&(this.heroGun.parent.remove(this.heroGun),this.heroGun=null),i.melee||(this.heroGun=this.humans.hero.attach(qi(i.id))),this.humans.hero.pose=i.melee?"guard":i.pose,t.ammo=i.mag||0,this.buildViewModel()}buildViewModel(){this.vm&&this.cam.remove(this.vm);let e=this.wpn,t=new Oe,i=new ue({color:2829875,roughness:.8}),r=new ue({color:14198920,roughness:.7}),a=s=>{let o=new Oe,n=new Q(new Ke(.032,.04,.34,10),i);n.rotation.x=Math.PI/2-.35,n.position.set(0,-.055,.16);let l=new Q(new Le(.065,.06,.075),r);return l.position.z=-.01,o.add(n,l),o.userData.side=s,o};if(e.melee){let s=a(1),o=a(-1);t.add(s,o),t.userData.fists=[s,o]}else{let s=qi(e.id);s.rotation.set(0,-Math.PI/2,0),s.position.set(0,0,0);let o=new Oe;o.add(s);let n=a(-1);if(n.position.set(.02,-.07,.06),o.add(n),e.pose!=="pistol"){let h=a(1);h.rotation.y=.5,h.position.set(-.08,-.07,-.22),o.add(h)}let l=new or().setFromObject(s),u=Math.max(.2,l.max.z-l.min.z),c=Math.min(.62,.4/u);o.position.set(.16,-.15-(u>.7?.03:0),-.4),o.scale.setScalar(c),o.rotation.y=.04,t.add(o),t.userData.holder=o,t.userData.muzzle=s.userData.muzzle,t.userData.spin=s.userData.spin}t.traverse(s=>{s.isMesh&&(s.castShadow=!1,s.renderOrder=5,!e.melee&&s.material&&s.material.color&&s.material.color.getHex()===14169130&&(s.visible=!1))}),this.vm=t,this.cam.add(t),t.visible=this.view==="fps"}setView(e){this.view=e,this.save.settings.view=e,this.writeSave(),this.vm&&(this.vm.visible=e==="fps"&&this.state!=="join"),this.ui.toast(e==="fps"?"1인칭 시점":"3인칭 시점")}updViewModel(e){let t=this.vm;if(!t)return;let i=this.view==="fps"&&(this.state==="day"||this.state==="clear");t.visible=i,this.humans.hero.mesh.visible=!i||this.state==="defeat";{let n=this.cam.position,l=new C;this.cam.getWorldDirection(l);for(let u of this.allies){let c=u.h.mat,h=1;if(i){let p=u.x-n.x,m=u.z-n.z,v=Math.hypot(p,m),g=(p*l.x+m*l.z)/(v||1);v<3.2&&g>.5&&(h=.25+.75*Math.max(0,(v-1.2)/2))}u.op=ze(u.op??1,h,10,e);let d=u.op<.98;c.transparent!==d&&(c.transparent=d,c.needsUpdate=!0),c.opacity=u.op,c.depthWrite=!d}}if(!i)return;let r=this.hero,a=Math.hypot(r.vx,r.vz),s=this.timeU.value;this.vmKick=(this.vmKick||0)*Math.exp(-14*e);let o=Math.min(1,a/5);if(t.position.set(Math.sin(s*7)*.012*o,Math.abs(Math.cos(s*7))*-.014*o-(r.rollT>0?.25:0),this.vmKick*.06),t.rotation.set(this.vmKick*.08,0,Math.sin(s*3.5)*.01*o),t.userData.spin&&r.spin&&(t.userData.spin.rotation.z+=e*40*r.spin),t.userData.fists){let n=this.vmPunch;for(let l of t.userData.fists){let u=n&&n.side===l.userData.side?Math.sin(Math.min(1,n.t/.22)*Math.PI):0;l.position.z=-.5-u*.28,l.position.x=l.userData.side*-.17+l.userData.side*u*.13,l.position.y=-.2+u*.1+Math.sin(s*2+l.userData.side)*.006}n&&(n.t+=e)}}makeSchedule(e){let t=this.save.grade,i=this.save.day,r=vn.filter(x=>ut[x].grade<=t&&x!=="aspect"),a=r.reduce((x,w)=>ut[w].grade>ut[x].grade?w:x,"melo"),s=!this.save.seen||!this.save.seen.includes(a),o=r.reduce((x,w)=>x+ut[w].w,0),n=()=>{if(s&&a!=="melo"&&Math.random()<.4)return a;let x=Math.random()*o;for(let w of r)if(x-=ut[w].w,x<=0)return w;return"melo"},l=[],u=[2,0,4,6];for(let x=0;x<Math.min(4,e.dirs+(this.S&&this.S.hordeDir||0));x++)l.push(u[x]);let c=[],h=[.1,.12,.13,.15,.18,.22],d=this.S||{},p=Math.round(e.n*(1+(d.horde||0))),m=Math.round(p*.72),v=p-m,g=()=>l[Math.floor(Math.random()*l.length)];h.forEach((x,w)=>{let b=Math.round(m*x/.9*(1+(d.waveMul||0))*(w===5?1+(d.duskMul||0):1));for(let S=0;S<b;S++)c.push({t:w*30+1+$(0,5),type:n(),dir:g()})});for(let x=0;x<v;x++)c.push({t:$(4,176),type:n(),dir:g()});if(d.packs){let x=c.length;for(let w=0;w<x;w++)if(Math.random()<d.packs){let b=c[w];b.pack=!0;let S=(d.packBig?5+d.packBig*2:2)+Math.floor(Math.random()*3);for(let A=0;A<S;A++)c.push({t:b.t+$(0,.8),type:b.type,dir:b.dir,pack:!0})}}let f=(x,w,b)=>{for(let S=0;S<w;S++){let A=15+140*(S+.5)/w+$(-4,4),M=g();for(let y=0;y<b;y++)c.push({t:A+$(0,1.5),type:x,dir:M,pack:!0})}};if(d.meloRush&&f("melo",d.meloRush,30),d.sekaRush&&r.includes("seka")&&f("seka",d.sekaRush,20),t>=6){let x=this.save.aspectDay||(this.save.aspectDay=i),w=1+Math.floor((i-x)/3);for(let b=0;b<w;b++)c.push({t:140+b*8,type:"aspect",dir:l[b%l.length]})}return this.save.seen=Array.from(new Set([...this.save.seen||[],...r])),c.sort((x,w)=>x.t-w.t)}spawn(e,t,i){let r=ut[e],a=this.kinds[e];if(this.ens.filter(c=>c.type===e).length>=Math.min(a.cap,r.cap*(1+(this.S.capMul||0))))return null;let s=t*Math.PI/4+$(-.2,.2),o=i?i.r:50+$(-3,4),n=this.plan.scale,l=e!=="aspect"&&Math.random()<this.S.goldBot||this.goldRushT>0,u={type:e,k:a,def:r,x:i?i.x:Math.cos(s)*o,z:i?i.z:Math.sin(s)*o,y:0,yaw:s+Math.PI,vx:0,vz:0,kbx:0,kbz:0,hp:r.hp*n,max:r.hp*n,spd:r.spd*$(.92,1.08),r:r.r,phase:$(0,6),run:0,atk:0,flash:0,gold:l,seed:Math.random(),scale:$(.93,1.07),grow:0,squash:0,bob:0,pitch:0,roll:0,inside:!1,cd:$(.3,1),st:"move",stT:0,tgt:null,slow:1,burn:0,mark:0,sndT:$(0,2),id:Math.random(),age:0,beh:r.beh||e};return r.fly&&(u.y=r.fly),this.ens.push(u),e==="aspect"&&(this.au.play("aspect_cry",{vol:1}),this.aspectOn||ts()===2||(this.aspectOn=!0,this.au.bgm("aspect",1.5)),this.fx.kick(.4)),u}update(e){let t=Math.min(.05,e);this.timeU.value+=t,this.fx.stopCD>0&&(this.fx.stopCD-=t),this.fx.stop>0&&(this.fx.stop-=t,t*=.05),t*=this.slow;let i=this.state;i==="intro"&&this.updIntro(t),(i==="day"||i==="clear"||i==="intro"||i==="join")&&this.updPlay(t),i==="defeat"&&(this.defT+=e,this.slow=Math.max(.15,1-this.defT),this.updPlay(t),this.defT>2.6&&!this.defDone&&(this.defDone=!0,this.endDay(!0))),i!=="settle"?(this.fx.update(t,this.W,this.H),this.render(e)):this.renderInterior(e)}updIntro(e){if(this.introT+=e,this.introT>2.6&&this.state==="intro"){let t=this.save;if(!t.storySeen){this.inp.unlock(),this.state="story",this.ui.dialog(Ul,"",!0).then(()=>{t.storySeen=!0,this.writeSave(),this.beginFight()});return}if(t.pendingJoin.length){this.startJoin(t.pendingJoin.shift());return}this.beginFight()}}beginFight(){this.inp.lock(),this.state="day",this.au.bgm("day",2),this.ui.toast(this.plan.dirs>1?`오늘은 ${this.plan.dirs}방향에서 몰려옵니다`:"숲에서 로봇들이 몰려옵니다")}startJoin(e){let t=this.humans[e],i=ai[e];this.state="join",this.inp.unlock(),this.save.joined.push(e),this.writeSave();let r=i.hp*this.S.allyHp,a={id:e,d:i,h:t,x:0,z:30,yaw:Math.PI,vx:0,vz:0,hp:r,max:r,down:!1,cd:1,tgt:null,tgtT:0,hist:[],delay:$(.2,.5),wob:$(0,6),frenzy:0,inv:0,healT:6,reviveT:0,joining:!0};t.down=0,t.downTgt=0,t.group.visible=!0,this.allies.push(a),this.joinA=a,this.joinT=0,this.au.bgm("title",1),this.ui.toast(`${i.name} (${i.role})`)}updPlay(e){let t=this.S,i=this.hero;(this.state==="day"||this.state==="clear")&&(this.t+=e);let r=nn(this.t/180,0,1);if(this.state==="day"&&!this.dusk&&this.t>150&&(this.dusk=!0,this.au.play("j_dusk",{vol:.7,vary:0}),this.ui.toast("해가 집니다. 마지막 공세!")),this.nightK=ze(this.nightK||0,this.state==="clear"?1:0,.8,e),this.world.setTime(this.state==="intro"?.03:r,this.nightK*.75,this.nightK),this.state==="day"){for(;this.spawnI<this.schedule.length&&this.schedule[this.spawnI].t<=this.t;){let a=this.schedule[this.spawnI++],s=this.spawn(a.type,a.dir);s&&a.pack&&(s.pack=!0)}this.t>=180&&this.spawnI>=this.schedule.length&&this.ens.length===0&&this.dayClear()}this.beamCD=Math.max(0,this.beamCD-e),this.barrageT=Math.max(0,this.barrageT-e),this.allOutT=Math.max(0,this.allOutT-e),this.goldRushT>0&&(this.goldRushT-=e),this.comboT-=e,this.comboT<=0&&this.combo>0&&(this.combo=0),this.coinChainT-=e,this.coinChainT<=0&&(this.coinChain=0),this.buildGrid(),this.state==="join"?this.updJoin(e):this.state!=="defeat"&&this.updHero(e),this.updAllies(e),this.updEnemies(e),this.updProj(e),this.updPickups(e),this.updFires(e),this.gear.update(e),this.updWalls(e);for(let a of Object.values(this.kinds))a.list.length=0;for(let a of this.ens)a.k.list.push(a);for(let a of Object.values(this.kinds))x1(a);this.updExtra(e),this.updCoins(e),this.updViewModel(e),this.hudTick(e)}buildGrid(){let e=this.grid=new Map;for(let t of this.ens){let i=(Math.floor(t.x/4)+64)*256+(Math.floor(t.z/4)+64),r=e.get(i);r||e.set(i,r=[]),r.push(t)}}near(e,t,i,r=[]){r.length=0;let a=Math.floor((e-i)/4),s=Math.floor((e+i)/4),o=Math.floor((t-i)/4),n=Math.floor((t+i)/4);for(let l=a;l<=s;l++)for(let u=o;u<=n;u++){let c=this.grid.get(((l|0)+64)*256+((u|0)+64));if(c){for(let h of c)if(h.hp>0){let d=h.x-e,p=h.z-t;d*d+p*p<(i+h.def.hitR)*(i+h.def.hitR)&&r.push(h)}}}return r}nearest(e,t,i,r){let a=null,s=i*i;for(let o of this.ens){if(o.hp<=0||r&&!r(o))continue;let n=(o.x-e)**2+(o.z-t)**2;n<s&&(s=n,a=o)}return a}updHero(e){let t=this.hero,i=this.S,r=this.inp,a=this.humans.hero;if(t.down)return;let s=.0024*(this.save.settings.sens||1);r.viewPressed&&(r.viewPressed=!1,this.setView(this.view==="fps"?"tps":"fps"));let o=this.view==="fps";if(this.camYaw-=r.lookX*s,this.camPitch=nn(this.camPitch+r.lookY*s,o?-1.2:-.5,o?1.2:.75),r.lookX=r.lookY=0,this.updAim(),r.touch&&r.fire&&this.aimEnemy){let M=Math.atan2(this.aimEnemy.x-t.x,this.aimEnemy.z-t.z);this.camYaw+=di(M,this.camYaw)*(1-Math.exp(-4*e))}let n=this.aim.x-t.x,l=this.aim.z-t.z,u=i.rage&&t.hp<t.max*.3,c=i.frenzy&&this.combo>=50,h=5.2*i.speedMul*(u&&i.rageSpeed?1.4:1)*(c?1.3:1),d=this.camYaw,p=Math.sin(d),m=Math.cos(d),v=-Math.cos(d),g=Math.sin(d),f=v*r.mx-p*r.mz,x=g*r.mx-m*r.mz,w=Math.hypot(f,x);if(w>1&&(f/=w,x/=w),t.rollCDT-=e,t.rollCDT<=0&&t.rollN<i.rollCharges&&(t.rollN++,t.rollCDT=i.rollCD),r.rollPressed&&t.rollN>0&&t.rollT<=0){t.rollN--,t.rollCDT<=0&&(t.rollCDT=i.rollCD),t.rollT=.42,t.inv=Math.max(t.inv,i.rollIframe+.12);let M=w>.1?Math.atan2(f,x):t.yaw;t.rdx=Math.sin(M),t.rdz=Math.cos(M),a.doRoll(),this.au.play("roll",{vol:.7}),this.fx.dust({x:t.x,z:t.z},6,.8)}if(r.rollPressed=!1,t.rollT>0){t.rollT-=e;let M=11*i.rollDist;t.vx=t.rdx*M,t.vz=t.rdz*M,t.rollT<=0&&(i.rollShock&&this.shock(t.x,t.z,3*i.rollShock,25*i.rollShockDmg),i.fireRing&&this.addFire(t.x,t.z,3.2,2.5,30))}else t.vx=ze(t.vx,f*h,14,e),t.vz=ze(t.vz,x*h,14,e);t.x+=t.vx*e,t.z+=t.vz*e,this.collideHuman(t),t.yaw+=di(this.camYaw,t.yaw)*(1-Math.exp(-25*e)),i.fireTrail&&Math.hypot(t.vx,t.vz)>2&&(t.trailT-=e,t.trailT<=0&&(t.trailT=.12,this.addFire(t.x,t.z,.9,2.2,12*i.fireTrail))),t.regenT-=e,t.regenT<=0&&t.hp<t.max&&(t.hp=Math.min(t.max,t.hp+8*i.regenMul*e)),t.inv-=e,i.shield&&t.shield<i.shield&&(t.shieldT+=e,t.shieldT>20&&(t.shieldT=0,t.shield++,this.au.play("shield",{vol:.4,rate:1.4})));let b=this.wpn;t.fireT-=e;let S=r.fire&&t.rollT<=0,A=i.rateMul*(u?2:1)*(c?1.4:1);b.spin&&(t.spin=ze(t.spin,S?1:0,S?3:2,e),this.heroGun?.userData.spin&&(this.heroGun.userData.spin.rotation.z+=e*40*t.spin)),t.relT>0&&(t.relT-=e,t.relT<=0&&(t.ammo=b.mag)),r.reloadPressed&&!b.melee&&t.ammo<b.mag&&t.relT<=0&&(t.relT=b.rel*i.relMul,this.au.play("reload")),r.reloadPressed=!1,S&&t.fireT<=0&&t.relT<=0&&(!b.spin||t.spin>.8)&&(t.fireT=b.int/A,b.melee?this.punch(t):this.shoot(t)),this.interact(e);for(let M of["s1","s2","s3","s4"])r[M]&&(r[M]=!1,this.useSkill(M));if(this.barrageT>0&&(this.bT=(this.bT||0)-e,this.bT<=0)){this.bT=.03;let M=this.timeU.value*9;for(let y=0;y<2;y++){let R=M+y*Math.PI;this.bullet(t.x,t.z,Math.sin(R),Math.cos(R),30*i.dmgMul,{color:16751165,pierce:2})}this.au.play("shot_smg",{vol:.35})}this.syncHuman(t,e),a.pose=b.melee?"guard":b.pose,u&&(a.flash=Math.max(a.flash,.25+.15*Math.sin(this.timeU.value*10))),c&&Math.random()<e*30&&this.fx.add.add(t.x+$(-.4,.4),$(.3,1.6),t.z+$(-.4,.4),0,$(2,4),0,.4,1,.5,.15,1,.5,.1)}syncHuman(e,t){let i=e.h;i.group.position.set(e.x,e.fy||0,e.z),i.group.rotation.y=e.yaw,i.yaw=e.yaw,i.vel.set(e.vx,0,e.vz),t&&i.update(t)}collideHuman(e){let t=Math.hypot(e.x,e.z);t>he+15&&(e.x*=(he+15)/t,e.z*=(he+15)/t);let i=2.6,r=2.4;if(Math.abs(e.x)<i&&Math.abs(e.z)<r){let a=i-Math.abs(e.x),s=r-Math.abs(e.z);a<s?e.x=Math.sign(e.x||1)*i:e.z=Math.sign(e.z||1)*r}}punch(e){let t=this.humans.hero,i=this.S;e.side=-e.side,t.play("punch",.28,e.side),this.vmPunch={side:e.side,t:0},this.au.play("whoosh",{vol:.35,rate:1.4});let r=Math.sin(this.camYaw),a=Math.cos(this.camYaw),s=e.x+r*1.1,o=e.z+a*1.1,n=0;for(let l of this.near(s,o,1.1)){if(l.def.fly)continue;let u=Math.random()<i.crit;this.hurt(l,this.wpn.dmg*i.dmgMul*(u?i.critMul:1)*this.cheerMul(),{crit:u,from:"hero",kx:r,kz:a,kb:7*i.knock}),n++}n&&(this.au.play("punch",{vol:.9}),this.fx.kick(.12),this.fx.hitstop(.035),this.fx.sparks({x:s,y:.8,z:o},8,[1,.9,.6],6))}cheerMul(){let e=this.S;if(!e.cheer)return 1;let t=this.hero;return this.allies.some(i=>!i.down&&Math.hypot(i.x-t.x,i.z-t.z)<6)?1+e.cheer:1}shoot(e){let t=this.wpn,i=this.S,r=this.humans.hero;if(e.ammo<=0&&!i.infAmmo){e.relT=t.rel*i.relMul,this.au.play("reload");return}i.infAmmo||e.ammo--;let a=new C;((this.view==="fps"?this.vm?.userData.muzzle:null)||this.heroGun?.userData.muzzle||r.b.handR).getWorldPosition(a),this.view==="fps"&&(this.vmKick=1);let s=this.aim3||this.aim,o=s.x-a.x,n=(this.aim3?s.y:a.y)-a.y,l=s.z-a.z,u=Math.hypot(o,l);u<.6&&(o=Math.sin(this.camYaw),l=Math.cos(this.camYaw),n=-Math.tan(this.camPitch),u=1);let c=Math.atan2(o,l),h=Math.atan2(n,u),d=i.split,p=t.pellets||1,m=t.dmg*i.dmgMul*this.cheerMul();for(let g=0;g<d;g++){let f=d>1?(g/(d-1)-.5)*.32*(d-1)/2:0;for(let x=0;x<p;x++){let w=t.spread*(p>1?1:1+e.spin*.3),b=c+f+(Math.random()-.5)*w,S=h+(Math.random()-.5)*w*.6,A=Math.random()<i.crit;this.bullet(a.x,a.z,Math.sin(b)*Math.cos(S),Math.cos(b)*Math.cos(S),m*(A?i.critMul:1),{crit:A,pierce:i.pierce+(t.pierce||0),blast:t.blast,splash:t.splash,homing:i.homing,shatter:i.shatter,freeze:i.freeze,curse:i.curse,color:t.color,ric:i.ricochet,fire:i.fire,shock:i.shock,from:"hero",size:i.bulletSize,y:a.y,dy:Math.sin(S),h3:!0})}}r.recoil=Math.min(1,r.recoil+(t.id==="shotgun"?.9:t.id==="minigun"?.12:t.id==="pistol"?.45:.3));let v=new C(Math.sin(c),0,Math.cos(c));this.fx.muzzle(a,v,16760928,t.id==="shotgun"?1.5:t.id==="minigun"?.8:1),this.fx.kick(t.id==="shotgun"?.16:t.id==="pistol"?.05:.035),Math.random()<.7&&this.fx.debris.add({x:a.x-v.x*.3,y:a.y,z:a.z-v.z*.3,vx:v.z*$(2,4)+$(-1,1),vy:$(2,4),vz:-v.x*$(2,4),rx:0,ry:0,rz:0,wx:$(-20,20),wz:$(-20,20),s:.05,sx:.6,sy:.6,sz:1.6,life:1.2,age:0,color:14198842,fade:1}),this.au.play(t.snd||"shot_"+t.id,{vol:t.id==="minigun"?.55:.8})}bullet(e,t,i,r,a,s={}){let o=s.spd||72,n=this.fx.bullet({x:e,y:s.y||1.15,z:t,vx:i*o,vy:(s.dy||0)*o,vz:r*o,h3:s.h3,dmg:a,life:s.life||.42,ry:Math.atan2(i,r),sx:.07*(s.size||1),sy:.07*(s.size||1),sz:1.4,color:s.color||(s.crit?16773232:16756816),pierce:s.pierce||0,blast:s.blast,splash:s.splash,homing:s.homing,shatter:s.shatter,freeze:s.freeze,curse:s.curse,ric:s.ric||0,fire:s.fire||0,shock:s.shock||0,from:s.from||"hero",crit:s.crit,hit:[],gear:s.gear,slowHit:s.slowHit});return s.dy&&(n.rx=-Math.asin(nn(s.dy,-1,1))),n}hurt(e,t,i={}){if(!(e.hp<=0)){if(i.from!=="hero"&&e.mark>0&&(t*=1.4),i.from==="hero"&&this.S.mark&&(e.mark=3),e.curseT>0&&(t*=1+(e.curseK||.25)),e.type==="terra"&&e.st==="die"&&(t=0),e.hp-=t,e.flash=1,i.kb){let r=i.kb*(e.def.kbr??(e.beh==="aspect"?.05:e.beh==="wild"?.35:1));e.kbx+=(i.kx||0)*r,e.kbz+=(i.kz||0)*r}if(i.fire&&(e.burn=Math.max(e.burn,3),e.burnD=i.fire),!i.noNum&&i.from!=="gear"&&this.fx.num(new C(e.x,(e.def.fly||0)+e.def.hitY+.8,e.z),Math.round(t),i.crit?"crit":i.from==="hero"?"":"ally"),i.from==="hero"&&this.ui.hitMark(i.crit),i.crit?(this.au.play("crit",{vol:.6}),this.fx.hitstop(.02),this.S.critGold&&this.dropCoins(e,1,1)):i.quiet||this.au.play("hit"+(1+(Math.random()*3|0)),{vol:.35}),i.quiet||this.fx.sparks({x:e.x,y:(e.def.fly||0)+e.def.hitY,z:e.z},i.crit?10:4,i.crit?[1,1,.5]:[1,.75,.35],6),i.shock){let r=i.shock,a=new C(e.x,1,e.z);for(let s of this.near(e.x,e.z,4))s===e||r<=0||(r--,this.fx.zap(a,new C(s.x,1,s.z)),this.hurt(s,t*.5,{from:i.from,quiet:!0}));i.shock&&this.au.play("zap",{vol:.3})}e.hp<=0&&this.kill(e,i)}}kill(e,t={}){if(e.type==="terra"){e.st!=="die"&&(e.hp=1e-9,e.st="die",e.stT=0,e.warn&&(e.warn.hold=!1,e.warn.t=0),this.au.play("terra_death",{vol:1,vary:0}),this.fx.kick(1.5));return}this.onKill2(e,t);let i=this.S,r=e.def;e.hp=0;let a=this.ens.indexOf(e);a>=0&&this.ens.splice(a,1),this.kills[e.type]=(this.kills[e.type]||0)+1,this.save.totalKills++;let s=e.def.ks!==void 0?e.def.ks:e.type==="aspect"?3:e.type==="wild"?1.6:e.type==="jet"||e.type==="seka"?1.1:.85,o={x:e.x,y:(r.fly||0)+r.hitY*.8,z:e.z};this.fx.explode(o,s*.75,e.gold?[1,.85,.3]:[1,.6,.2]),this.fx.debrisBurst(o,Math.round(8*s+4),e.gold?16762938:_d[e.type],.16*Math.sqrt(s),6*Math.sqrt(s)),this.au.play(s>=3?"boom_huge":s>=1.5?"kill_l":s>=1?"kill_m":"kill_s",{vol:s>=1.5?1:.6}),s>=1.5&&(this.fx.kick(s>=3?1:.3),this.fx.hitstop(s>=3?.18:.045)),this.combo++,this.comboT=i.comboTime+2*(i.comboTime>2,0),this.maxCombo=Math.max(this.maxCombo,this.combo),[10,25,50,100,150,200].includes(this.combo)&&(this.au.play("combo",{vol:.6}),this.ui.comboPop(this.combo),i.goldRain&&this.combo%50===0&&this.goldRain());let n=r.gold*this.plan.scale*Aa(this.save.grade)*i.goldMul*this.comboMult()*this.killGoldMul(e,t);e.gold&&(n*=10*i.goldBotMul),e.pack&&i.packGold&&(n*=1+i.packGold),i.bigGold&&(e.type==="wild"||e.type==="aspect")&&(n*=2),this.goldRushT>0&&(n*=3);let l=Math.min(12,Math.max(1,Math.round(Math.sqrt(n)*1.2)));if(this.fx.coinBurst(o,i.fountain?l+3:l,n,i.fountain),i.jackpot&&Math.random()<i.jackpot&&this.jackpot(e),t.from==="hero"||t.from==="ally"||t.from==="gear"){if(i.boom&&t.from==="hero"&&!t.chain){let u=i.boom;this.fx.ring(e.x,e.z,.3,u,.3,16752704,.9);for(let c of this.near(e.x,e.z,u))this.hurt(c,18*i.boomDmg*i.dmgMul,{from:"hero",chain:!0,quiet:!0,kx:c.x-e.x,kz:c.z-e.z,kb:3})}if(i.leech&&t.from==="hero"&&(this.hero.hp=Math.min(this.hero.max,this.hero.hp+i.leech)),i.allyFrenzy&&t.from==="hero")for(let u of this.allies)u.frenzy=2}if(e.gold&&i.goldSpread)for(let u of this.near(e.x,e.z,4))u.type!=="aspect"&&(u.gold=!0);if(e.gold&&i.goldHerb&&this.allies.some(u=>u.down)&&this.spawnHerb(e.x,e.z),this.allies.some(u=>u.down)){let u=r.herb*i.herbMul+this.herbPity;this.herbs.length>0||this.hero.herb>0||(Math.random()<u?(this.herbPity=0,this.spawnHerb(e.x,e.z),i.herbGold&&this.fx.coinBurst(o,8,50,!0)):this.herbPity+=r.herb*.3)}}comboMult(){let e=this.combo,t=this.S,i=0;for(let r of[10,25,50,100])e>=r&&i++;return 1+Math.min(t.comboCap,i*(.1+t.comboStep))}dropCoins(e,t,i){this.fx.coinBurst({x:e.x,y:.5,z:e.z},t,i,!1)}jackpot(e){let t=this.S,i=30*Aa(this.save.grade)*(1+t.jackpotBig)*this.plan.scale;this.fx.coinBurst({x:e.x,y:1,z:e.z},24,i,!0),this.ui.toast("잭팟!"),this.au.play("combo",{rate:1.3})}goldRain(){let e=this.hero;for(let t=0;t<30;t++)this.fx.coins.add({x:e.x+$(-8,8),y:$(8,14),z:e.z+$(-8,8),vx:0,vy:0,vz:0,rx:$(0,6),ry:0,rz:0,s:1,value:2*Aa(this.save.grade),age:0,pull:!1,spin:10});this.ui.toast("금화 비!")}shock(e,t,i,r){this.fx.ring(e,t,.3,i,.35,10475775,1),this.fx.dust({x:e,z:t},10,i/2),this.au.play("wild_slam",{vol:.5,rate:1.4});for(let a of this.near(e,t,i)){let s=Math.hypot(a.x-e,a.z-t)||1;this.hurt(a,r*this.S.dmgMul,{from:"hero",kx:(a.x-e)/s,kz:(a.z-t)/s,kb:14,quiet:!0})}}addFire(e,t,i,r,a){this.fires.push({x:e,z:t,r:i,life:r,t:0,dps:a,tick:0})}updFires(e){for(let t of this.fires){if(t.t+=e,t.tick-=e,Math.random()<e*30*t.r){let i=$(0,6.28),r=$(0,t.r);this.fx.add.add(t.x+Math.cos(i)*r,.1,t.z+Math.sin(i)*r,0,$(1.5,3),0,$(.3,.6),1,$(.35,.6),.1,1,$(.4,.7),.05)}if(t.tick<=0){t.tick=.25;for(let i of this.near(t.x,t.z,t.r))i.def.fly||this.hurt(i,t.dps*.25*this.S.dmgMul,{from:"hero",noNum:!0,quiet:!0})}}this.fires=this.fires.filter(t=>t.t<t.life)}updProj(e){let t=this.fx.bullets.list;for(let i=t.length-1;i>=0;i--){let r=t[i];r.life-=e,r.homing&&r.from==="hero"&&this.homing(r,e);let a=r.x+r.vx*e,s=r.z+r.vz*e,o=r.y+(r.vy||0)*e,n=r.life<=0;if(r.h3&&o<.03){let l=(r.y-.03)/Math.max(1e-4,r.y-o);this.fx.sparks({x:r.x+(a-r.x)*l,y:.05,z:r.z+(s-r.z)*l},3,[1,.85,.5],3),n=!0}if(!n&&r.from!=="enemy"){let l=(r.x+a)/2,u=(r.z+s)/2,c=Math.hypot(a-r.x,s-r.z);for(let h of this.near(l,u,c/2+.5)){if(r.hit.includes(h))continue;let d=h.x-r.x,p=h.z-r.z,m=a-r.x,v=s-r.z,g=m*m+v*v||1,f=nn((d*m+p*v)/g,0,1),x=r.x+m*f-h.x,w=r.z+v*f-h.z;if(x*x+w*w>h.def.hitR*h.def.hitR)continue;if(r.h3){let S=r.y+(o-r.y)*f,A=h.def.fly?h.y:0;if(S<A-.25||S>A+Math.max(h.def.h,h.def.hitY*2)+.3)continue}r.hit.push(h),this.bulletFx(r,h);let b=Math.hypot(r.vx,r.vz);if(this.hurt(h,r.dmg,{crit:r.crit,from:r.from,kx:r.vx/b,kz:r.vz/b,kb:r.from==="hero"?2.2*this.S.knock:1,fire:r.fire,shock:r.shock,quiet:r.gear}),r.slowHit&&(h.slow=Math.min(h.slow,.5)),r.pierce>0){r.pierce--;continue}if(r.ric>0){r.ric--;let S=this.nearest(h.x,h.z,9,A=>!r.hit.includes(A));if(S){let A=Math.hypot(S.x-h.x,S.z-h.z)||1;r.x=h.x,r.z=h.z,r.vx=(S.x-h.x)/A*b,r.vz=(S.z-h.z)/A*b,r.vy=0,r.rx=0,r.y=(S.def.fly?S.y:0)+S.def.hitY,r.ry=Math.atan2(r.vx,r.vz),r.life=.3,this.fx.sparks({x:h.x,y:1,z:h.z},5,[1,1,.6],5),n=!1;break}}n=!0;break}}if(n){t.splice(i,1);continue}r.x=a,r.z=s,r.vy&&(r.y=o)}this.fx.bullets.write();for(let i of this.proj){i.t+=e;let r=Math.min(1,i.t/i.dur);i.mesh.position.set(i.x0+(i.x1-i.x0)*r,i.y0+(i.y1-i.y0)*r+i.arc*4*r*(1-r),i.z0+(i.z1-i.z0)*r),i.mesh.rotation.x+=e*(i.spin||0),i.mesh.rotation.z+=e*(i.spin||0)*.6,i.missile&&Math.random()<.8&&this.fx.smoke.add(i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,0,.3,0,.6,.8,.8,.8,.6,.3,.9),r>=1&&(i.done=!0,this.scene.remove(i.mesh),i.hit(i))}this.proj=this.proj.filter(i=>!i.done)}lob(e,t,i,r,a,s,o=8,n){e.position.copy(t),this.scene.add(e),this.proj.push({mesh:e,x0:t.x,y0:t.y,z0:t.z,x1:i.x,y1:i.y||.2,z1:i.z,dur:r,arc:a,hit:s,t:0,spin:o,missile:n})}blast(e,t,i,r,a,s={}){this.fx.explode({x:e,y:.3,z:t},i/2.4,s.color),this.au.play(i>3?"boom":"kill_m",{vol:.7}),this.fx.kick(Math.min(.4,i*.06));for(let o of this.near(e,t,i)){if(o.def.fly&&!s.air)continue;let n=Math.hypot(o.x-e,o.z-t)||1;this.hurt(o,r*(1+(this.S.boomAll||0))*(this.S.boomBig&&o.def.h>2.5?2:1),{from:a,kx:(o.x-e)/n,kz:(o.z-t)/n,kb:s.kb?14:6,quiet:!0,boom:s.boom}),s.boom&&this.S.boomSlow&&(o.slow=Math.min(o.slow,.5),o.slowT=2),s.slow&&(o.slow=Math.min(o.slow,.45),o.slowT=s.slow)}}updEnemies(e){let t=this.hero,i=this.S,r=this.world.walls,a=[t,...this.allies].filter(o=>!o.down&&!o.joining),s=this.timeU.value;this.sndThrottle=(this.sndThrottle||0)-e;for(let o=this.ens.length-1;o>=0;o--){let n=this.ens[o];if(n.hp<=0)continue;let l=n.def;if(n.age+=e,n.grow=Math.min(1,n.grow+e*3),n.squash=ze(n.squash,0,10,e),n.flash=ze(n.flash,0,14,e),n.mark-=e,n.cd-=e,n.stT+=e,n.slowT>0?n.slowT-=e:n.slow=ze(n.slow,1,3,e),n.burn>0&&(n.burn-=e,n.burnTick=(n.burnTick||0)-e,n.burnTick<=0&&(n.burnTick=.33,this.hurt(n,n.burnD*.33*i.dmgMul,{from:"hero",noNum:!0,quiet:!0}),Math.random()<.6&&this.fx.add.add(n.x,l.hitY,n.z,0,2,0,.4,1,.5,.1,1,.6,.1),n.hp<=0)))continue;if(l.cust){this.custEnemy(n,e,a);continue}if(n.stunT>0){n.atk=ze(n.atk,0,6,e),n.vx*=.8,n.vz*=.8;continue}let u=Math.hypot(n.x,n.z),c=Math.atan2(n.z,n.x),h=Math.floor((c+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8,d=r[h],p=0,m=0,v=null,g=null,f=null,x=1e9;for(let U of a){let ee=Math.hypot(U.x-n.x,U.z-n.z);ee<x&&(x=ee,f=U)}if(i.manduTaunt){let U=this.allies.find(ee=>ee.id==="mandu"&&!ee.down);U&&Math.hypot(U.x-n.x,U.z-n.z)<6&&(f=U,x=Math.hypot(U.x-n.x,U.z-n.z))}if(n.beh==="luna")v="human",g=f;else if(f&&x<n.r+2.6&&(n.inside||u>he||f.x*f.x+f.z*f.z>he*he))v="human",g=f;else if(n.beh==="aspect"){let U=d.hp>0&&!n.inside?u-he:1e9,ee=Math.max(0,u-2.8-2);f&&x<Math.min(U,ee)+2?(v="human",g=f):U<1e9?v="wall":v="house"}else if(n.inside)f&&x<9?(v="human",g=f):v="house";else{let U=d;if(n.beh==="jet")for(let ee of[-1,1]){let j=r[(h+ee+8)%8];j.hp<=0&&(U=j)}v=U.hp>0?"wall":"gap",g=U}if(v==="human")p=g.x,m=g.z;else if(v==="wall")p=Math.cos(c)*(he+n.r*.7),m=Math.sin(c)*(he+n.r*.7);else if(v==="gap"){let U=g.a+di(c,g.a)*.4;p=Math.cos(U)*(he-3),m=Math.sin(U)*(he-3)}else p=0,m=0;n.beh==="budge"&&v==="wall"&&(p=Math.cos(c)*(he-3),m=Math.sin(c)*(he-3)),n.fearT>0&&(n.fearT-=e,p=n.x*3,m=n.z*3,v=null);let w=p-n.x,b=m-n.z,S=Math.hypot(w,b)||1,A=v==="human"?n.r+.9:v==="wall"?.35:v==="house"?2.8+n.r+.6:0;n.beh==="aspect"&&(A+=1.5);let M=n.spd*n.slow*(this.gear.glueAt(n)?.5:1),y=w/S,R=b/S,L=1;if(n.beh==="luna"){let U=2.6+Math.sin(s*3+n.seed*9)*.3;if(n.st==="move")n.y=ze(n.y,U,4,e),g&&S<7&&n.cd<=0&&(n.st="dive",n.stT=0,n.dx0=g.x,n.dz0=g.z,this.sndThrottle<=0&&(this.au.play("luna_dive",{vol:.5}),this.sndThrottle=.3));else if(n.st==="dive"){L=2.2,y=n.dx0-n.x,R=n.dz0-n.z;let ee=Math.hypot(y,R)||1;y/=ee,R/=ee,n.y=ze(n.y,.9,7,e),n.atk=ze(n.atk,1,10,e),n.pitch=ze(n.pitch,.5,8,e),(ee<1||n.stT>1.4)&&(g&&Math.hypot(g.x-n.x,g.z-n.z)<1.5&&this.hitHuman(g,l.atk*this.plan.scale**.5,n),n.st="rise",n.stT=0,n.cd=l.rate)}else n.st==="rise"&&(L=.8,y=-y,R=-R,n.y=ze(n.y,U,3,e),n.atk=ze(n.atk,0,6,e),n.pitch=ze(n.pitch,-.2,5,e),n.stT>.7&&(n.st="move"));n.st==="move"&&(n.pitch=ze(n.pitch,.1,4,e),n.atk=ze(n.atk,0,6,e),S<4&&(L=.5)),n.run=1,n.phase+=e*(n.st==="dive"?4:11),Math.random()<e*.5&&this.sndThrottle<=0&&(this.au.play("luna_flap",{vol:.25}),this.sndThrottle=.15)}else if(n.st==="windup")L=0,n.atk=n.beh==="wild"?Math.sin(n.stT*22)*.9:ze(n.atk,-1,6,e),n.beh==="aspect"&&(n.pitch=ze(n.pitch,-.25,4,e)),n.stT>(n.beh==="aspect"?1.2:.6)&&(n.st="charge",n.stT=0,n.beh==="wild"&&(n.cx=y,n.cz=R));else if(n.st==="charge")n.beh==="wild"?(L=2.6,y=n.cx,R=n.cz,n.atk=-.6,n.pitch=ze(n.pitch,.25,8,e),(S<A+.4||n.stT>1.2)&&(this.slam(n,v,g,2.4,l.atk*this.plan.scale**.5),n.st="move",n.cd=l.rate,n.atk=.8)):(L=0,n.pitch=ze(n.pitch,.35,18,e),n.stT>.18&&(this.slam(n,v,g,3.6,l.atk*this.plan.scale**.5),n.st="move",n.cd=l.rate,n.warn&&(n.warn.t=0,n.warn.hold=!1,n.warn=null)));else if(n.pitch=ze(n.pitch,n.beh==="jet"?.06:0,5,e),S<=A+.05){if(L=0,n.beh==="wild"&&n.cd<=0)n.st="windup",n.stT=0,this.au.play("wild_roar",{vol:.6});else if(n.beh==="aspect"&&n.cd<=0){n.st="windup",n.stT=0;let U=n.x+y*3,ee=n.z+R*3;n.warn=this.fx.ring(U,ee,3.6,3.6,1.4,16719904,.35,!0),n.warn.hold=!0}else if(n.cd<=0&&n.beh!=="wild"&&n.beh!=="aspect"){n.cd=l.rate*$(.85,1.15);let U=l.atk*this.plan.scale**.5;v==="human"?this.hitHuman(g,U,n):v==="wall"?this.hitWall(g,U,n):v==="house"&&this.hitHouse(U,n),n.squash=.12,n.atkPulse=1,n.beh==="jet"&&this.sndThrottle<=0&&(this.au.play("jet_bite",{vol:.35}),this.sndThrottle=.08)}n.atkPulse=ze(n.atkPulse||0,0,8,e),n.beh==="melo"?n.atk=Math.sin(s*14+n.seed*9)*.7:n.beh==="seka"?n.pitch=ze(n.pitch,.25*n.atkPulse,12,e):n.beh==="jet"?(n.atk=Math.sin(s*28)*.3,n.pitch=.1+Math.sin(s*30)*.06,n.roll=Math.sin(s*25)*.18):n.atk=ze(n.atk,0,6,e)}else n.atk=ze(n.atk,0,6,e),n.roll=ze(n.roll,0,6,e);let I=0,N=0;for(let U of this.near(n.x,n.z,n.r+.6)){if(U===n||(U.def.fly?1:0)!=(l.fly?1:0))continue;let ee=n.x-U.x,j=n.z-U.z,K=Math.hypot(ee,j)||.01,ae=n.r+U.r-K;if(ae>0){let Pe=U.type==="aspect"?2:n.beh==="aspect"?.1:1;I+=ee/K*ae*Pe,N+=j/K*ae*Pe}}let G=y*M*L,D=R*M*L;n.vx=ze(n.vx,G,n.beh==="jet"?5:8,e),n.vz=ze(n.vz,D,n.beh==="jet"?5:8,e),n.x+=(n.vx+n.kbx)*e+I*6*e,n.z+=(n.vz+n.kbz)*e+N*6*e,n.kbx=ze(n.kbx,0,7,e),n.kbz=ze(n.kbz,0,7,e);let B=Math.hypot(n.x,n.z);if(!l.fly){let U=Math.atan2(n.z,n.x),ee=Math.floor((U+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;if(n.inside)B>he+.5&&(n.inside=!1);else if(B<he+n.r*.7&&r[ee].hp>0&&!(n.beh==="budge"&&this.climb(n,e,B))){let j=(he+n.r*.7)/B;n.x*=j,n.z*=j}else B<he-.6&&(n.inside=!0);if(Math.abs(n.x)<2.3+n.r&&Math.abs(n.z)<2.1+n.r){let j=2.3+n.r-Math.abs(n.x),K=2.1+n.r-Math.abs(n.z);j<K?n.x=Math.sign(n.x)*(2.3+n.r):n.z=Math.sign(n.z)*(2.1+n.r)}}let Y=Math.hypot(n.vx,n.vz);if(n.beh!=="luna"){n.run=ze(n.run,Math.min(1,Y/(n.spd*.5)),8,e);let U={melo:1,seka:1.8,wild:2,jet:2.4,aspect:3.2}[n.beh]||l.h;n.phase+=e*Y/U*Math.PI*2*(n.beh==="melo"?.7:.5)}if(Y>.3||n.st==="charge"||n.beh==="luna"){let U=Math.atan2(n.vx,n.vz);n.yaw+=di(U,n.yaw)*(1-Math.exp(-(n.beh==="aspect"?2:9)*e))}else if(v){let U=Math.atan2(p-n.x,m-n.z);n.yaw+=di(U,n.yaw)*(1-Math.exp(-6*e))}if(n.beh==="melo"){let U=Math.abs(Math.sin(n.phase*.5));n.bob=U*.38*n.run,n.pitch=-Math.cos(n.phase*.5)*.18*n.run*Math.sign(Math.sin(n.phase*.5)),n.run>.5&&U<.08&&!n.landed&&(n.landed=!0,n.squash=.18,this.sndThrottle<=0&&Math.random()<.3&&(this.au.play("melo_hop",{vol:.2}),this.sndThrottle=.05)),U>.3&&(n.landed=!1)}else n.beh==="seka"?(n.bob=Math.abs(Math.cos(n.phase))*.12*n.run,n.roll=Math.sin(n.phase)*.06*n.run):n.beh==="wild"?(n.bob=Math.abs(Math.sin(n.phase))*.1*n.run,n.roll=Math.sin(n.phase)*.05*n.run):n.beh==="jet"?(n.bob=Math.abs(Math.sin(n.phase))*.08*n.run,n.st!=="charge"&&n.run>.5&&(n.pitch=.06+Math.sin(n.phase*2)*.05)):n.beh==="aspect"?(n.bob=Math.abs(Math.sin(n.phase*2))*.12*n.run,n.sndT-=e,n.run>.4&&n.sndT<=0&&(n.sndT=.55,this.au.play("aspect_step",{vol:.5}),this.fx.kick(.04))):n.beh==="luna"&&(n.bob=0);l.fly===void 0&&!n.climbing&&(n.y=0)}}slam(e,t,i,r,a){let s=e.x+Math.sin(e.yaw)*(e.beh==="aspect"?3:1.4),o=e.z+Math.cos(e.yaw)*(e.beh==="aspect"?3:1.4);this.au.play(e.beh==="aspect"?"aspect_slam":"wild_slam",{vol:.9}),this.fx.kick(e.beh==="aspect"?.9:.35),this.fx.dust({x:s,z:o},14,e.beh==="aspect"?2.2:1.2),this.fx.ring(s,o,.5,r,.4,16765088,.7),t==="wall"||t==="gap"?this.hitWall(i||this.world.walls[0],a*(this.S.antiRam?.5:1)*2,e):t==="house"&&this.hitHouse(a*(this.S.antiRam?.5:1),e);for(let n of[this.hero,...this.allies]){if(n.down||n.joining)continue;let l=Math.hypot(n.x-s,n.z-o);l<r&&(this.hitHuman(n,a,e),n.vx+=(n.x-s)/(l||1)*10,n.vz+=(n.z-o)/(l||1)*10)}if(e.beh==="aspect"){let n=Math.atan2(o,s),l=Math.floor((n+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;Math.hypot(s,o)<he+3.5&&Math.hypot(s,o)>he-3.5&&this.hitWall(this.world.walls[l],a*2*(this.S.antiRam?.5:1),e)}}hitHuman(e,t,i){if(i&&i.weakT>0&&(t*=.6),e===this.hero&&!e.down&&e.rollT<=0&&e.inv<=0){let a=this.S;if(a.dodge&&Math.random()<a.dodge){this.fx.num(new C(e.x,2.2,e.z),"회피","heal");return}a.thornsBody&&i&&i.hp>0&&this.hurt(i,30*a.dmgMul,{from:"hero",quiet:!0}),a.secondWind&&!e.swUsed&&e.hp-t<e.max*.2&&e.hp-t>0&&(e.swUsed=!0,setTimeout(()=>{e.hp=Math.max(e.hp,e.max*.5),this.ui.toast("기사회생!"),this.fx.ring(e.x,e.z,.3,3,.6,8257456,1)},0))}let r=this.S;if(!(e.down||e.inv>0))if(e===this.hero){if(e.rollT>0)return;if(e.shield>0){e.shield--,e.inv=.4,this.au.play("shield"),this.fx.ring(e.x,e.z,.5,2.5,.35,8442111,1),r.shieldBlast&&this.shock(e.x,e.z,3.5,30);return}let a=1-r.armor;r.auraArmor&&this.allies.some(s=>!s.down&&Math.hypot(s.x-e.x,s.z-e.z)<6)&&(a-=r.auraArmor),e.hp-=t*Math.max(.2,a),e.regenT=r.regenDelay,e.inv=.25,this.humans.hero.hurt(),this.au.play("hurt",{vol:.8}),this.fx.kick(.25),this.ui.hurtFlash(),e.hp<=0&&(r.undying&&!e.undyUsed?(e.undyUsed=!0,e.hp=e.max*.5,e.inv=2,this.shock(e.x,e.z,6,120),this.ui.toast("불사!"),this.fx.explode({x:e.x,y:1,z:e.z},2,[1,.8,.3])):this.defeat("주인공이 쓰러졌습니다"))}else e.hp-=t*(1-r.allyArmor),e.h.hurt(),e.hp<=0&&this.downAlly(e)}downAlly(e){e.down=!0,e.hp=0,e.h.downTgt=1,e.tgt=null,this.au.play("downed",{vol:.8}),this.ui.toast(`${e.d.name}이(가) 쓰러졌습니다 — 약초를 찾아 주세요`),this.S.corpseBlast&&this.blast(e.x,e.z,4,150*this.S.allyDmg,"ally")}hitWall(e,t,i){if(i&&i.weakT>0&&(t*=.6),e.hp<=0)return;let r=this.S;if(e.hp-=t*(1-r.wallArmor),e.shake=1,this.wallLost=this.wallLost||!1,r.thorns&&i&&(this.hurt(i,r.thorns*r.trapDmg,{from:"gear",noNum:!0,quiet:!0}),r.thornBurst&&Math.random()<.3&&this.fx.sparks({x:i.x,y:.8,z:i.z},5,[.8,.8,.8],5)),(this.sndW===void 0||this.timeU.value-this.sndW>.12)&&(this.sndW=this.timeU.value,this.au.play("wall_hit",{vol:.35})),i&&Math.random()<.3&&this.fx.debrisBurst({x:i.x*.95,y:.8,z:i.z*.95},2,r.wallTier?9080984:9069632,.1,3),e.hp<=0){e.hp=0,this.wallLost=!0,e.mesh.visible=!1,e.rubble.visible=!0,e.spikes.visible=!1,this.au.play("wall_break",{vol:1}),this.fx.kick(.5);let a=Math.cos(e.a)*he,s=Math.sin(e.a)*he;this.fx.debrisBurst({x:a,y:1,z:s},30,r.wallTier?9080984:9069632,.25,7),this.fx.dust({x:a,z:s},16,2),this.ui.toast("방벽이 뚫렸습니다!",!0),r.rebuild&&(e.rebuild=r.rebuildFast?5:10)}}hitHouse(e){this.S.houseShock&&this.timeU.value-(this.hsT||0)>3&&(this.hsT=this.timeU.value,this.shock(0,0,8,150)),this.houseHp-=e,this.houseShake=1,(!this.sndH||this.timeU.value-this.sndH>.2)&&(this.sndH=this.timeU.value,this.au.play("house_hit",{vol:.6}),this.ui.toast("집이 공격당하고 있습니다!",!0)),this.houseHp<=0&&(this.houseHp=0,this.defeat("집이 무너졌습니다"))}updWalls(e){let t=this.S;for(let i of this.world.walls){i.shake=ze(i.shake,0,10,e);let r=i.hp/i.max;if(i.mesh.position.set(Math.sin(this.timeU.value*60)*.04*i.shake,0,0),i.mesh.visible&&(i.mesh.scale.y=.75+.25*Math.max(.2,r)),this.state==="day"&&t.wallRegen&&i.hp>0&&(i.hp=Math.min(i.max,i.hp+i.max*.002*t.wallRegen*e)),i.hp<=0&&i.rebuild>0&&(i.rebuild-=e,i.rebuild<=0)){i.hp=i.max*.6,i.mesh.visible=!0,i.rubble.visible=!1,i.spikes.visible=t.thorns>0,this.fx.dust({x:Math.cos(i.a)*he,z:Math.sin(i.a)*he},12,2),this.au.play("seka_step",{rate:.6});for(let a of this.ens){if(!a.inside&&!a.def.fly)continue;let s=Math.hypot(a.x,a.z);if(s>he-1&&s<he+1){let o=(he+a.r+.2)/s;a.x*=o,a.z*=o,a.inside=!1}}}}this.houseShake=ze(this.houseShake||0,0,10,e),this.world.house.position.x=Math.sin(this.timeU.value*70)*.05*this.houseShake}defeat(e){this.state!=="defeat"&&(this.state="defeat",this.defT=0,this.defDone=!1,this.defReason=e,this.humans.hero.downTgt=this.hero.hp<=0?1:0,this.hero.down=this.hero.hp<=0,this.au.bgm(null,.8),this.au.play("j_defeat",{vary:0}),this.ui.banner("패배",e))}dayClear(){this.state="clear",this.au.bgm(null,2),this.au.play("j_clear",{vary:0}),this.ui.banner("오늘 하루 완료!","집으로 들어가 잠을 자세요");for(let e of this.fx.coins.list)e.pull=!0;this.world.doorRing.material.opacity=.9}updAllies(e){let t=this.hero,i=this.S,r=this.timeU.value,a=this.inp.fire?{x:this.aim.x,z:this.aim.z}:{x:t.x+Math.sin(t.yaw)*6,z:t.z+Math.cos(t.yaw)*6};this.allyAim=a;for(let s of this.allies){let o=s.h,n=s.d;if(s.joining){this.syncHuman(s,e);continue}if(s.inv-=e,s.frenzy-=e,s.down){s.vx=s.vz=0,this.syncHuman(s,e);continue}for(i.allyRegen&&(s.hp=Math.min(s.max,s.hp+s.max*.015*e)),s.hist.push({t:r,x:t.x,z:t.z});s.hist.length>2&&s.hist[1].t<r-s.delay;)s.hist.shift();let l=s.hist[0];if(s.tgtT-=e,!(L=>L&&L.hp>0&&Math.hypot(L.x-a.x,L.z-a.z)<10)(s.tgt)||s.tgtT<=0){let L=null,I=1e9;for(let N of this.near(a.x,a.z,10)){let G=Math.hypot(N.x-a.x,N.z-a.z);if(G>10)continue;let D=G;N.st==="dive"||N.type!=="wild"&&Math.hypot(N.x-t.x,N.z-t.z)<N.r+3?D-=100:Math.hypot(N.x,N.z)<he+N.r+.6&&(D-=50),D<I&&(I=D,L=N)}L!==s.tgt?(s.tgt=L,s.tgtT=.8):s.tgtT=.3}let u=Math.hypot(s.x-t.x,s.z-t.z),c=Math.PI/2-t.yaw+n.slot+Math.sin(r*.37+s.wob)*.3,h=l.x+Math.cos(c)*5,d=l.z+Math.sin(c)*5,p={robert:16,mandu:1.7,chunja:2.4,taesik:11,alien:12}[s.id]??ai[s.id].range;if(s.tgt){let L=Math.hypot(s.tgt.x-s.x,s.tgt.z-s.z);L>p?(h=s.tgt.x-(s.tgt.x-s.x)/L*p*.8,d=s.tgt.z-(s.tgt.z-s.z)/L*p*.8):p>5&&(h=s.x,d=s.z)}let m=h-t.x,v=d-t.z,g=Math.hypot(m,v)||1;g>8.5&&(h=t.x+m/g*8.5,d=t.z+v/g*8.5),g<3&&(h=t.x+m/g*3,d=t.z+v/g*3),u>14&&(h=t.x,d=t.z,s.tgt=null);for(let L of this.allies)if(L!==s&&!L.down){let I=s.x-L.x,N=s.z-L.z,G=Math.hypot(I,N);G<2&&G>.01&&(h+=I/G*(2-G)*2,d+=N/G*(2-G)*2)}let f=h-s.x,x=d-s.z,w=Math.hypot(f,x),b=5.2*i.speedMul*1.4,S=u>9?Math.max(8,b*1.5):Math.max(5.6,b*1.08),A=w>.6?Math.min(S,w*3):0;s.vx=ze(s.vx,w>.01?f/w*A:0,10,e),s.vz=ze(s.vz,w>.01?x/w*A:0,10,e),s.x+=s.vx*e,s.z+=s.vz*e,this.collideHuman(s);let M=s.tgt?Math.atan2(s.tgt.x-s.x,s.tgt.z-s.z):Math.hypot(s.vx,s.vz)>.5?Math.atan2(s.vx,s.vz):t.yaw;s.yaw+=di(M,s.yaw)*(1-Math.exp(-10*e)),s.cd-=e*(s.frenzy>0||this.allOutT>0?2:1)*i.allyRate,s.tgt&&s.cd<=0&&u<=14&&this.allyAttack(s),s.id==="chunja"&&(s.healT-=e,s.healT<=0&&[t,...this.allies].some(L=>!L.down&&L.hp<L.max*.8)&&(s.healT=12,this.cook(s))),this.allOutT>0&&Math.random()<e*20&&this.fx.add.add(s.x,$(.2,1.5),s.z,0,2,0,.4,.3,.7,1,1,.4,.1),this.syncHuman(s,e);let y=Math.hypot(s.x-this.cam.position.x,s.z-this.cam.position.z),R=Math.min(1,Math.max(.25,(y-1.2)/2));s.h.mat.transparent=R<1,s.h.mat.opacity=R,s.h.mat.depthWrite=R>=1}}allyAttack(e){let t=this.S,i=e.tgt,r=e.h,a=t.allyDmg*(this.allOutT>0?1.6:1),s=Math.hypot(i.x-e.x,i.z-e.z),o=(i.x-e.x)/(s||1),n=(i.z-e.z)/(s||1);if(e.id==="robert"){if(s>16)return;e.cd=1.3;let l=t.robDouble?2:1;for(let u=0;u<l;u++)setTimeout(()=>{if(e.down)return;let c=new C;this.props.robert.userData.muzzle.getWorldPosition(c);let h=Math.random()<(t.robCrit?.4:.1),d=this.bullet(c.x,c.z,o,n,24*a*(h?2:1),{from:"ally",crit:h,pierce:t.robPierce?3:0,spd:95,life:.3,color:16773296,size:1.3,y:c.y});r.recoil=1,this.fx.muzzle(c,new C(o,0,n),16773296,1.2),this.au.play("shot_robert",{vol:.55})},u*140)}else if(e.id==="mandu"){if(s>2.4)return;e.cd=.85,r.play("chop",.45),setTimeout(()=>{if(e.down)return;this.au.play("cleaver",{vol:.7});let l=e.x+Math.sin(e.yaw)*1.2,u=e.z+Math.cos(e.yaw)*1.2,c=t.manduSpin?2.6:1.4;t.manduSpin&&this.fx.ring(e.x,e.z,.5,2.6,.25,16777215,.6);for(let h of this.near(t.manduSpin?e.x:l,t.manduSpin?e.z:u,c))h.def.fly||this.hurt(h,20*a,{from:"ally",kx:h.x-e.x,kz:h.z-e.z,kb:2});this.fx.sparks({x:l,y:.9,z:u},6,[1,1,1],5)},200)}else if(e.id==="chunja"){if(s>3.2)return;e.cd=2.4,r.play("slam",.75),setTimeout(()=>{if(e.down)return;let l=t.chunjaBig?2:1,u=e.x+Math.sin(e.yaw)*2.2*Math.sqrt(l),c=e.z+Math.cos(e.yaw)*2.2*Math.sqrt(l);this.au.play("swatter",{vol:.9}),this.fx.kick(.15),this.fx.dust({x:u,z:c},10,1.2*l),this.fx.ring(u,c,.4,2.4*l,.3,9437087,.7);for(let h of this.near(u,c,2.4*l))this.hurt(h,45*a,{from:"ally",quiet:!0}),h.squash=.4,h.slow=.3,h.slowT=.6},330),this.props.chunja.userData.head&&this.props.chunja.scale.setScalar(t.chunjaBig?1.6:1)}else if(e.id==="taesik"){if(s>12)return;e.cd=1.2,r.play("throw",.55),setTimeout(()=>{if(e.down)return;this.au.play("throw",{vol:.6});let l=t.taesikBundle?3:1;for(let u=0;u<l;u++){let c=["brick","pipe","cement"][Math.random()*3|0],h=Er[c](),d={x:i.x+(u?$(-2,2):0)+i.vx*.5,y:.2,z:i.z+(u?$(-2,2):0)+i.vz*.5};this.lob(h,new C(e.x,1.8,e.z),d,.55+s*.02,2.5,p=>{this.au.play("brick",{vol:.6}),this.fx.debrisBurst({x:p.x1,y:.3,z:p.z1},6,c==="cement"?15263968:c==="pipe"?6711920:11817774,.12,4),this.fx.dust({x:p.x1,z:p.z1},5,.8);for(let m of this.near(p.x1,p.z1,1.7))this.hurt(m,40*a,{from:"ally",kx:m.x-p.x1,kz:m.z-p.z1,kb:3,quiet:!0});t.taesikSlow&&this.gear.addGlue(p.x1,p.z1,1.6,4)})}},260),this.props.brick.visible=!0,setTimeout(()=>this.props.brick.visible=!0,900)}else if(e.id==="alien"){if(s>12)return;e.cd=.5,r.recoil=.6;let l=new C;this.props.alien.userData.muzzle.getWorldPosition(l),this.au.play("laser",{vol:.45});let u=l.clone(),c=i,h=[],d=3+t.alienChain,p=22*a;for(let m=0;m<d&&c;m++){let v=new C(c.x,(c.def.fly||0)+c.def.hitY,c.z);this.fx.beam(u,v,.07,[8257434,16740312,6349055][m%3],.18),this.fx.sparks(v,6,[.6,1,.8],4,.18),this.hurt(c,p,{from:"ally",quiet:m>0}),h.push(c),p*=.7,u=v,c=this.nearest(c.x,c.z,6,g=>!h.includes(g)),m>=0&&m<2&&t.alienChain}}}cook(e){let t=this.S;e.h.play("cook",1.6),this.props.cooker.visible=!0,this.props.chunja.visible=!1,this.au.play("ricecooker",{vol:.8}),setTimeout(()=>{if(this.props.cooker.visible=!1,this.props.chunja.visible=!0,!e.down){for(let i of[this.hero,...this.allies])if(!(i.down||Math.hypot(i.x-e.x,i.z-e.z)>9)){i.hp=Math.min(i.max,i.hp+i.max*.3),this.fx.ring(i.x,i.z,.3,1.6,.6,8257456,.9);for(let r=0;r<10;r++)this.fx.add.add(i.x+$(-.5,.5),$(.2,1.6),i.z+$(-.5,.5),0,$(1,2.5),0,.8,.5,1,.6,1,.3,.05)}if(this.fx.num(new C(e.x,2.3,e.z),"밥 먹고 힘내!","heal"),t.chunjaBomb)for(let i of this.near(e.x,e.z,4))this.hurt(i,50*t.allyDmg,{from:"ally"});for(let i=0;i<16;i++)this.fx.smoke.add(e.x,1.2,e.z,$(-1,1),$(1,3),$(-1,1),1.2,.95,.95,.95,.5,.4,1.6,-.3,1)}},1100)}spawnHerb(e,t){if(this.herbs.length>0)return;{let s=Math.hypot(e,t)||1,o=he+15-2.5;s>o&&(e*=o/s,t*=o/s);let n=Math.hypot(e,t);if(n<2.8+2){let l=4.8/(n||1);e=(e||1)*l,t*=l}}let i=new Oe,r=new ue({color:4776048,emissive:1739322,emissiveIntensity:1.2});for(let s=0;s<5;s++){let o=new Q(new kt(.16,8,6),r);o.scale.set(.5,.15,1.2);let n=s/5*Math.PI*2;o.position.set(Math.cos(n)*.15,.25+s*.03,Math.sin(n)*.15),o.rotation.y=-n,o.rotation.z=.5,i.add(o)}let a=new Q(new Ke(.3,.45,6,16,1,!0),new yt({color:7208858,transparent:!0,opacity:.25,blending:bi,depthWrite:!1,side:Ht}));a.position.y=3,i.add(a),i.position.set(e,0,t),this.scene.add(i),this.herbs.push({g:i,x:e,z:t,t:0,beam:a}),this.au.play("herb_drop",{vol:.9}),this.ui.toast("약초가 떨어졌습니다!")}updPickups(e){let t=this.hero;for(let i of this.herbs)i.t+=e,i.g.rotation.y+=e*1.5,i.g.position.y=.1+Math.sin(i.t*3)*.08,i.beam.material.opacity=.18+Math.sin(i.t*4)*.08,t.herb<1&&!t.down&&Math.hypot(i.x-t.x,i.z-t.z)<1.9&&(t.herb=1,i.dead=!0,this.scene.remove(i.g),this.au.play("herb_pick"),this.ui.toast("약초를 주웠습니다. 쓰러진 동료에게 가져가세요"));this.herbs=this.herbs.filter(i=>!i.dead),this.downMarks||(this.downMarks={});for(let i of this.allies){let r=this.downMarks[i.id];if(!r&&i.down){r=new Oe;let a=new Q(new Ke(.35,.6,14,16,1,!0),new yt({color:16743004,transparent:!0,opacity:.3,blending:bi,depthWrite:!1,side:Ht}));a.position.y=7;let s=new Q(new Zo(.7,.95,32),new yt({color:16752768,transparent:!0,opacity:.7,blending:bi,depthWrite:!1,side:Ht}));s.rotation.x=-Math.PI/2,s.position.y=.06,r.add(a,s),r.userData={pil:a,ring:s},this.scene.add(r),this.downMarks[i.id]=r}if(r&&(r.visible=i.down,i.down)){let a=this.timeU.value;r.position.set(i.x,0,i.z),r.userData.pil.material.opacity=.22+Math.sin(a*3)*.08;let s=1+a*.8%1*.8;r.userData.ring.scale.setScalar(s),r.userData.ring.material.opacity=.8*(1-a*.8%1)}}for(let i in this.downMarks)this.allies.some(r=>r.id===i&&r.down)||(this.downMarks[i].visible=!1);for(let i of this.pickups)i.t+=e,i.mesh.position.y=Math.max(.3,i.mesh.position.y-e*4),i.mesh.rotation.y+=e,!t.down&&Math.hypot(i.x-t.x,i.z-t.z)<1.4&&(i.dead=!0,this.scene.remove(i.mesh),t.hp=Math.min(t.max,t.hp+i.heal),this.au.play("herb_pick",{rate:.8}),this.fx.ring(t.x,t.z,.3,1.5,.5,8257456),this.fx.num(new C(t.x,2.2,t.z),"+"+Math.round(i.heal),"heal")),i.t>20&&(i.dead=!0,this.scene.remove(i.mesh));this.pickups=this.pickups.filter(i=>!i.dead)}interact(e){let t=this.hero,i=this.S,r=this.inp,a=null,s=null;if(t.herb>0){let o=null,n=i.herbThrow?8:1.9;for(let l of this.allies)if(l.down){let u=Math.hypot(l.x-t.x,l.z-t.z);u<n&&(n=u,o=l)}o&&(a=`${o.d.name}에게 약초 먹이기`,s=()=>this.revive(o))}if(!s&&this.state==="clear"&&Math.hypot(t.x,t.z-(2.8+1.2))<1.8&&(a="집에 들어가 잠자기",s=()=>this.sleep()),this.ui.prompt(a,r.touch),s&&r.use){this.useT=(this.useT||0)+e;let o=a.startsWith("집")?.15:i.fastRevive?.3:1;this.ui.useProg(this.useT/o),this.useT>=o&&(this.useT=0,r.use=!1,s())}else this.useT=0,this.ui.useProg(0)}revive(e){let t=this.S;this.hero.herb=0,e.down=!1,e.hp=e.max*(t.reviveFull?1:.5),e.h.downTgt=0,e.h.play("eat",.8),e.inv=t.reviveInv?3:.5,this.au.play("revive"),this.fx.ring(e.x,e.z,.3,2.5,.8,8257456,1);for(let i=0;i<20;i++)this.fx.add.add(e.x+$(-.6,.6),$(.2,1.8),e.z+$(-.6,.6),0,$(1,3),0,1,.5,1,.6,1,.35,.05);this.fx.num(new C(e.x,2.3,e.z),"부활!","heal"),this.save.downed=this.save.downed.filter(i=>i!==e.id),t.reviveBlast&&this.shock(e.x,e.z,4,40)}updCoins(e){let t=this.hero,i=this.S,r=this.fx.coins.list,a=i.magnet?16:5;for(let s=r.length-1;s>=0;s--){let o=r[s];if(o.age+=e,o.ry+=o.spin*e,!o.pull)o.vy-=24*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.y<.1&&(o.y=.1,o.vy*=-.4,o.vx*=.6,o.vz*=.6,o.spin*=.7),o.age>.35&&Math.hypot(o.x-t.x,o.z-t.z)<a&&(o.pull=!0);else{let n=t.x-o.x,l=1.1-o.y,u=t.z-o.z,c=Math.hypot(n,l,u)||1,h=8+Math.min(2.5,o.pt=(o.pt||0)+e)*14,d=Math.min(c,h*e);if(o.x+=n/c*d,o.y+=l/c*d,o.z+=u/c*d,c<.6||d>=c-.001){if(r.splice(s,1),this.dayGold+=o.value,this.coinChain++,this.coinChainT=.6,this.au.play("coin",{vol:.35,rate:1+Math.min(.9,this.coinChain*.025),vary:.02}),this.ui.goldBump(),i.coinBlast&&Math.random()<.15){let p=this.nearest(t.x,t.z,6);p&&this.blast(p.x,p.z,1.6,25,"hero")}continue}}}this.fx.coins.write()}skillList(){let e=this.S,t=[];return e.barrage&&t.push({k:"s1",name:"탄막 폭풍",key:"1",n:this.skillUse.barrage,ready:this.skillUse.barrage>0&&this.barrageT<=0}),e.beam&&t.push({k:"s2",name:"관통 빔",key:"2",cd:this.beamCD/20,ready:this.beamCD<=0}),e.allOut&&this.allies.length&&t.push({k:"s3",name:"총공격",key:"3",n:this.skillUse.allOut,ready:this.skillUse.allOut>0&&this.allOutT<=0}),e.goldRush&&t.push({k:"s4",name:"골드 러시",key:"4",n:this.skillUse.goldRush,ready:this.skillUse.goldRush>0&&this.goldRushT<=0}),t}skillsHud(){this.ui.skills(this.skillList())}useSkill(e){let t=this.S,i=this.hero;if(!(this.state!=="day"&&this.state!=="clear")){if(e==="s1"&&t.barrage&&this.skillUse.barrage>0&&this.barrageT<=0)this.skillUse.barrage--,this.barrageT=10,this.ui.toast("탄막 폭풍!"),this.au.play("combo");else if(e==="s2"&&t.beam&&this.beamCD<=0){this.beamCD=20;let r=this.camYaw,a=Math.sin(r),s=Math.cos(r),o=new C(i.x+a,1.2,i.z+s),n=new C(i.x+a*40,1.2,i.z+s*40);this.fx.beam(o,n,.6,16765056,.5),this.fx.beam(o,n,.25,16777215,.5),this.au.play("rail"),this.fx.kick(.6),this.fx.hitstop(.06);for(let l of[...this.ens]){let u=l.x-i.x,c=l.z-i.z,h=u*a+c*s;h<0||h>40||Math.abs(u*s-c*a)<l.def.hitR+.6&&this.hurt(l,300*t.dmgMul,{from:"hero",crit:!0,kx:a,kz:s,kb:8})}}else if(e==="s3"&&t.allOut&&this.skillUse.allOut>0&&this.allOutT<=0){this.skillUse.allOut--,this.allOutT=10,this.ui.toast("총공격!"),this.au.play("grade_up",{vol:.6});for(let r of this.allies)r.down||r.h.play("cheer",.6)}else if(e==="s4"&&t.goldRush&&this.skillUse.goldRush>0&&this.goldRushT<=0){this.skillUse.goldRush--,this.goldRushT=30;for(let r of this.ens)r.type!=="aspect"&&(r.gold=!0);this.ui.toast("골드 러시! 30초간 금화 3배"),this.au.play("combo",{rate:.8})}this.skillsHud()}}updJoin(e){let t=this.joinA,i=this.hero;this.joinT+=e;let r=i.x+1.6,a=i.z+2.2,s=r-t.x,o=a-t.z,n=Math.hypot(s,o);n>.5?(t.vx=s/n*3.2,t.vz=o/n*3.2,t.yaw=Math.atan2(s,o)):(t.vx=t.vz=0,t.yaw+=di(Math.atan2(i.x-t.x,i.z-t.z),t.yaw)*.1),t.x+=t.vx*e,t.z+=t.vz*e,i.yaw+=di(Math.atan2(t.x-i.x,t.z-i.z),i.yaw)*.08,i.vx=i.vz=0,this.syncHuman(i,e),n<=.5&&!this.joinTalk&&(this.joinTalk=!0,t.h.play("wave",1.2),this.ui.dialog(xn[t.id],t.d.name).then(()=>{t.joining=!1,this.joinTalk=!1,this.au.play("grade_up",{vol:.6}),this.ui.toast(`${t.d.name} 합류!`),this.save.pendingJoin.length?this.startJoin(this.save.pendingJoin.shift()):this.beginFight()}))}sleep(){this.state==="clear"&&(this.state="sleep",this.ui.fade(!0),setTimeout(()=>this.endDay(!1),900))}endDay(e){let t=this.S,i=this.save;this.state="settle",this.inp.unlock();for(let o of this.fx.coins.list)this.dayGold+=o.value;this.fx.coins.list.length=0;let r=[],a=Object.entries(this.kills).map(([o,n])=>({t:o,name:ut[o].name,n})),s=Math.round(this.dayGold);if(r.push({label:"처치 금화",v:s}),e)r[0].v=Math.round(s*.5),r[0].label="처치 금화 (패배 50%)",s=r[0].v;else{let o=Math.round(this.maxCombo*.6*Aa(i.grade)*t.settleMul);if(o&&r.push({label:`최고 콤보 ${this.maxCombo}`,v:o}),!this.wallLost){let u=Math.round(s*.15*t.safeMul*t.settleMul);r.push({label:"방벽 무사 보너스",v:u})}let n=Math.round(i.day*5*t.clearMul*t.settleMul);r.push({label:"하루 완주 보너스",v:n});let l=r.reduce((u,c)=>u+c.v,0);t.lottery&&Math.random()<.1&&(r.push({label:"복권 당첨! ×2",v:l}),l*=2),t.interest&&i.gold>0&&r.push({label:"복리 이자 10%",v:Math.round(i.gold*t.interest)}),s=r.reduce((u,c)=>u+c.v,0)}i.gold+=s,i.bestCombo=Math.max(i.bestCombo,this.maxCombo),i.downed=this.allies.filter(o=>o.down).map(o=>o.id),e||i.day++,this.writeSave();for(let o of this.allies)o.h.group.visible=!1;this.ui.hudShow(!1),this.ui.prompt(null),this.au.bgm("sleep",1.5),this.ui.settle({day:e?i.day:i.day-1,defeat:e,reason:this.defReason,kills:a,lines:r,total:s,gold:i.gold}).then(()=>this.openTree())}openTree(){this.au.bgm("tree",1.2),this.ui.fade(!1),this.ui.tree(this).then(()=>{this.writeSave(),this.ui.fade(!0),setTimeout(()=>{this.ui.fade(!1),this.startDay()},600)})}canBuy(e){let t=this.save;return t.bought.includes(e.id)?"owned":t.grade<e.minGrade?"grade":e.req.length===0||(e.anyReq?e.req.some(i=>t.bought.includes(i)):e.req.some(i=>t.bought.includes(i)))?t.gold<this.costOf(e)?"gold":"ok":"locked"}costOf(e){return e.gradeTo?Math.round(e.cost):hc(e,this.save.bought.filter(t=>!(this.nodes[t]&&this.nodes[t].gradeTo)).length)}buy(e){if(this.canBuy(e)!=="ok")return!1;let t=this.save;if(t.gold-=this.costOf(e),t.bought.push(e.id),e.gradeTo&&t.grade<e.gradeTo){t.grade=e.gradeTo;let i=Ir.find(r=>ai[r].grade===t.grade);i&&!t.joined.includes(i)&&!t.pendingJoin.includes(i)&&t.pendingJoin.push(i),this.au.play("grade_up")}return this.writeSave(),this.au.play("ui_node"),!0}hudTick(e){if(this.hudT=(this.hudT||0)-e,this.hudT>0)return;this.hudT=.05;let t=this.hero;this.ui.hud({t:this.t,day:this.save.day,gold:this.dayGold,combo:this.combo,comboK:this.comboT/this.S.comboTime,comboMult:this.comboMult(),hp:t.hp/t.max,shield:t.shield,herb:t.herb,ammo:this.wpn.melee?null:this.S.infAmmo?"∞":`${t.ammo}/${this.wpn.mag}`,reload:t.relT>0,weapon:this.wpn.name,roll:t.rollN,rollMax:this.S.rollCharges,allies:this.allies.filter(i=>!i.joining).map(i=>({id:i.id,name:i.d.name,hp:i.hp/i.max,down:i.down})),walls:this.world.walls.map(i=>i.hp/i.max),house:this.houseHp/this.houseMax,state:this.state,yaw:this.camYaw,hx:t.x,hz:t.z,ens:this.ens,view:this.view}),this.skillsHud()}tpsPose(e,t){let i=this.hero,r=this.camYaw,a=this.camPitch,s=4.4;if(this.view==="fps"){let p=new C(Math.sin(r)*Math.cos(a),-Math.sin(a),Math.cos(r)*Math.cos(a)),m=this.humans.hero,v=m.H*.93+(m.b.hips.position.y-m.hipY)-(i.rollT>0?.6:0);e.set(i.x+Math.sin(r)*.12,v,i.z+Math.cos(r)*.12),t.copy(e).addScaledVector(p,10);return}let o=Math.sin(r),n=Math.cos(r),l=-Math.cos(r),u=Math.sin(r),c=new C(i.x+l*.72,1.72,i.z+u*.72),h=new C(o*Math.cos(a),-Math.sin(a),n*Math.cos(a)),d=s;for(let p=1;p<=12;p++){let m=s*p/12,v=c.x-h.x*m,g=c.y-h.y*m,f=c.z-h.z*m;if(Math.abs(v)<2.6&&Math.abs(f)<2.4&&g<4.6||g<.35){d=Math.max(.8,m-.4);break}}e.copy(c).addScaledVector(h,-d),t.copy(c).addScaledVector(h,10)}updAim(){let e=this.cam.position,t=new C;this.cam.getWorldDirection(t);let i=null,r=60;for(let s of this.ens){let o=(s.def.fly?s.y:0)+s.def.hitY,n=s.def.hitR+.25,l=s.x-e.x,u=o-e.y,c=s.z-e.z,h=l*t.x+u*t.y+c*t.z;if(h<2||h>r)continue;let d=l-t.x*h,p=u-t.y*h,m=c-t.z*h;d*d+p*p+m*m<n*n&&(r=h,i=s)}if(this.aimEnemy=i,this.aim3||(this.aim3=new C),i){this.aim.set(i.x,1,i.z),this.aim3.copy(e).addScaledVector(t,r);return}let a=t.y<-.01?-e.y/t.y:60;if((a<0||a>60)&&(a=60),this.aim3.copy(e).addScaledVector(t,a),a<60){let s=t.y<-.01?(.9-e.y)/t.y:40;this.aim.set(e.x+t.x*s,1,e.z+t.z*s)}else this.aim.set(e.x+t.x*40,1,e.z+t.z*40);Math.hypot(this.aim.x-this.hero.x,this.aim.z-this.hero.z)<3&&this.aim.set(this.hero.x+Math.sin(this.camYaw)*8,1,this.hero.z+Math.cos(this.camYaw)*8)}render(e){let t=this.hero||{x:0,z:0},i=this.state==="day"||this.state==="clear"||this.state==="defeat",r=new C,a=new C,s,o,n=6;if(this.hero&&(i||this.state==="intro"))if(this.tpsPose(r,a),this.state==="intro"){let h=Math.min(1,(this.introT||0)/2.6),d=h*h*(3-2*h),p=new C(Math.sin((1-d)*2.2)*26,24,26),m=new C(0,0,0);s=p.lerp(r,d),o=m.lerp(a,d),n=30}else s=r,o=a,n=this.view==="fps"?1e3:30,this.terraCam>0&&(n=this.terraShot(s,o,e));else if(this.state==="join"&&this.joinA)[s,o,n]=this.joinCam();else{let h=this.timeU.value*.05;o=new C(0,1,0),s=new C(Math.sin(h)*30,16,Math.cos(h)*30),n=4}let l=1-Math.exp(-n*e);this.camPos.lerp(s,l),this.camLook.lerp(o,l);let u=this.fx.shake*this.fx.shake*(this.save.settings.shake??1);this.fx.shake=ze(this.fx.shake,0,5,e);let c=this.timeU.value;this.cam.position.set(this.camPos.x+Math.sin(c*47)*u*.6,this.camPos.y+Math.sin(c*39)*u*.4,this.camPos.z+Math.cos(c*43)*u*.6),this.cam.lookAt(this.camLook),this.world.follow(this.hero&&i?new C(t.x,0,t.z):new C(0,0,0)),this.world.sky.position.copy(this.cam.position),this.r.render(this.scene,this.cam)}},he=12,Md=1,ts=()=>Md;(()=>{for(let e of Ra){let t=[e.root,...e.A.flat(),...e.Bv.flat(),...e.ends];for(let i of t){let r=i.fx;e.id==="horde"&&(r.horde&&(r.horde=+(r.horde*.5).toFixed(3),i.desc=i.desc.replace(/\d+% 더 많이/,Math.round(r.horde*100)+"% 더 많이")),r.waveMul&&(r.waveMul=+(r.waveMul*.5).toFixed(2),i.desc=i.desc.replace(/\+\d+%/,"+"+Math.round(r.waveMul*100)+"%")),r.capMul&&(r.capMul=+(r.capMul*.5).toFixed(2),i.desc=i.desc.replace(/\+\d+%/,"+"+Math.round(r.capMul*100)+"%")),r.duskMul===1&&(r.duskMul=.5,i.desc="노을 마지막 공세의 적이 1.5배가 됩니다."),r.duskMul===2&&(r.duskMul=1,i.desc="노을 마지막 공세의 적이 2배가 됩니다."),r.goldMul&&r.horde&&(i.desc=`적이 ${Math.round(r.horde*100)}% 더 많이 몰려오고, 모든 금화 +20%.`)),e.id==="base"&&(i.name==="강화 장갑"&&(r.wallHp=.35,i.desc="방벽 체력 +35%."),i.name==="합금 방벽"&&(r.wallHp=.4,i.desc="방벽 체력 +40%, 금빛 장갑으로 바뀝니다."),i.name==="철벽"&&(r.wallArmor=.15,i.desc="방벽이 받는 피해 -15%."))}}})();var e_=_n;_n=function(e,t){if(ts()===2){let a=Math.round(44*Math.pow(1.11,e-1)*(1+t*.035)),s=Math.pow(1.06,e-1)*1.15,o=e<=2?2:e<=4?3:4;return{n:a,scale:s,dirs:o}}let i=Math.round(40*Math.pow(1.12,e-1)*(t>=7?1+(t-6)*.08:1)),r=Math.pow(1.06,e-1);return{n:i,scale:r,dirs:e<=2?1:e<=4?2:e<=6?3:4}},(()=>{let e=["XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"];for(let t of e)ki.push(t)})(),Object.assign(ut,{budge:{name:"벗지",h:.95,hp:70,spd:7.2,atk:9,rate:.7,gold:6,r:.6,hitY:.5,hitR:.7,herb:.015,grade:5,w:3,cap:110,beh:"budge",cyc:2,ks:.9},megaton:{name:"메간톤",h:3.1,hp:900,spd:2.9,atk:55,rate:2.2,gold:22,r:1.5,hitY:1.6,hitR:1.55,herb:.05,grade:8,w:1.2,cap:36,beh:"wild",cyc:2,ks:2.2,kbr:.2},sapphire:{name:"사파이어",h:1.3,hp:260,spd:5.2,atk:26,rate:3.2,gold:16,r:1.4,hitY:.6,hitR:1.5,herb:.03,grade:10,w:1,cap:22,fly:6,beh:"sapphire",cyc:2,cust:1,ks:1.8},sinep:{name:"시네프",h:2.4,hp:110,spd:4.6,atk:4,rate:1.7,gold:7,r:.6,hitY:1.6,hitR:.75,herb:.02,grade:6,w:3,cap:70,beh:"seka",gun:1,cyc:2,ks:1.1},kemel:{name:"케멜",h:2,hp:380,spd:2.4,atk:30,rate:1.4,gold:12,r:1.25,hitY:1,hitR:1.3,herb:.03,grade:4,w:2,cap:50,beh:"melo",cyc:2,ks:1.6,kbr:.4},fusion:{name:"융합체",h:7,hp:9e3,spd:2.05,atk:190,rate:4.2,gold:260,r:3.2,hitY:3.4,hitR:3.2,herb:.3,grade:12,w:0,cap:4,beh:"aspect",limp:1,cyc:2,ks:3.5,kbr:.05},terra:{name:"테라",h:35.2,hp:2e5,spd:.8,atk:99999,rate:7,gold:8e3,r:5,hitY:16,hitR:5.5,herb:0,grade:99,w:0,cap:1,beh:"terra",cyc:2,cust:1,kbr:0,ks:0}});var b1=["melo","seka","wild","luna","jet","aspect","kemel","budge","sinep","megaton","sapphire","fusion"],ml={melo:0,seka:0,wild:1,luna:2,jet:3,kemel:4,budge:5,sinep:6,aspect:7,megaton:8,sapphire:10,fusion:12},gl={melo:10,seka:7,wild:2,luna:3,jet:2.5,kemel:2.2,budge:3,sinep:3,aspect:0,megaton:1.1,sapphire:.9,fusion:0};Object.assign(_d,{budge:1710618,megaton:9055838,sapphire:2978047,sinep:15132390,kemel:14705688,fusion:5911098,terra:3355443}),Object.assign(ai,{napoleon:{name:"안드로 존슨 마르크 나폴레옹",short:"나폴레옹",model:"napoleon",h:1.8,hp:140,role:"흑마법사",grade:0,slot:-1.05,range:11},hakchun:{name:"유학춘",model:"hakchun",h:1.72,hp:130,role:"빛 마법 교수",grade:2,slot:1.05,range:9},dojeok:{name:"김도적",model:"dojeok",h:1.76,hp:150,role:"관통 표창",grade:5,slot:-1.75,range:12},gul:{name:"링강굴",model:"gul",h:1.95,hp:360,role:"단검 탱커",grade:8,slot:.45,range:2.2},tiglers:{name:"티글러스",model:"tiglers",h:1.92,hp:220,role:"활공 창술사",grade:15,slot:1.75,range:6}});var yd=["robert","mandu","chunja","taesik","alien"],bd=["napoleon","hakchun","dojeok","gul","tiglers"];Object.assign(kl,{napoleon:"마",hakchun:"학",dojeok:"도",gul:"굴",tiglers:"티"}),Ea.push({id:"plasma",snd:"laser",name:"플라즈마 소총",dmg:34,int:.09,spread:.025,mag:60,rel:1.5,pose:"rifle",pierce:2,color:6346751,splash:1.3}),Ea.push({id:"rocket",snd:"shot_lmg",name:"로켓 미니건",dmg:30,int:.075,spread:.07,mag:200,rel:2.6,pose:"heavy",spin:.3,blast:2.2,color:16747586}),Object.assign(xn,{napoleon:["실례하오. 안드로 존슨 마르크 나폴레옹이라 하오.","당신 회사가 하룻밤 새 무너졌다는 소문을 듣고 이상하다 싶었지.","조사해 보니 원흉은 이 로봇 놈들의 본진이더군. 영국 런던 근처에 있소.","솔직히 말하겠소. 지금 이 작은 기지만으로는 당신이 당한 적 로봇 전체에 복수할 수 없소.","본진 가까이로 기지를 옮겨 함께 뿌리를 뽑읍시다."],hakchun:["허허, 나폴레옹. 제자가 이런 데서 싸우고 있었구먼.","나는 런던에서 마법학교를 하는 유학춘일세.","...춘자 그 사람이랑은 학교 일 때문에 따로 산 지 오래지. 아들놈 얼굴도 못 본 지 한참이고.","이 안경으로 쏘는 빛 맛 좀 보여 주지. 쇳덩어리들은 빛에 약하거든."],dojeok:["스승님! 유학춘 스승님이 여기 계시다고 해서 왔습니다.","김도적입니다. 예전엔 프랑스 은행 금고를 털려다... 그 자리에서 자수했죠.","새 출발하려고 모은 돈으로 산 집을, 저 로봇들이 눈앞에서 잿더미로 만들었습니다.","스승님 마법 덕분에 정신 차렸습니다. 표창 솜씨는 아직 녹슬지 않았어요."],gul:["도적아! 편지 한 장 남기고 사라지면 어떡해!","링강굴이다. 성이 링강, 이름이 굴. 도적이랑은 군대 짱친이지.","자수할 때 혼자 튀어서 미안했다... 그래서 보석금은 내가 냈잖아.","런던을 다 뒤졌다. 이 단검으로 고철들 다 썰어 주마."],tiglers:["...도와주시오. 나는 티글러스.","사이버 코퍼레이션. 놈들의 공장에서 생체실험을 당해 몸 대부분이 기계가 됐소.","들으시오. 놈들 사이엔 최종병기가 있소. 거대한 개체, '테라'.","연구소에서 연구하던 개체들이 테라 몸속 에너지가 폭주하면서 시설이 무너졌고, 그 틈에 놈들이 탈출한 거요. 그게 모든 일의 전말이오.","곧 대재앙이 올 거요. 끝없는 물량이 밀려오고, 마지막엔 테라가 나타날 거요.","나는 이곳을 지키겠소. 함께 싸웁시다."]});var S1="나폴레옹과 함께 런던의 적 본진 근처로 기지를 옮길까요?",Sd="정말 프레스티지를 하시겠습니까? 그동안의 모든 것이 초기화되지만 새로운 적과 동료들이 추가로 등장합니다",w1=["이탈리아, 인공 Co. 터의 작은 기지.","로버트박, 김만두, 박춘자, 왕태식, 깔롱쌀롱 2세에게 이탈리아 기지를 맡겼다.","그리고 나폴레옹과 단둘이 영국으로 건너왔다.","런던. 적 로봇 본진이 코앞인 곳에 새 기지를 세운다.","맨주먹부터 다시. 이번엔 뿌리를 뽑는다."],T1=[["티글러스","오늘이오. 땅이 울리는 게 느껴지오. 놈이 온다."],["나폴레옹","끝없이 몰려올 거요. 그래도 여기서 물러서면 런던 전체가 끝이오."],["유학춘","허허, 늙은이 마지막 수업이라 치지. 다들 내 빛 뒤에 서게."],["김도적","이번엔 도망 안 칩니다. 끝까지 던질 겁니다."],["링강굴","도적이가 안 튄다는데 내가 튀냐. 썰어 버리자고."],["주인공","...좋아. 오늘 전부 끝낸다."]],E1=["테라가 무너졌다.","놈의 몸속 에너지 폭주가 멎자, 런던 하늘을 덮던 먹구름이 걷히기 시작했다.","적 로봇 본진은 이제 우두머리를 잃었다.","인공 Co.의 복수는, 여기서 끝났다."],vl=[{id:"shoot2",name:"사격",base:34,color:"#ff8a3d",sub:["총기","탄환"],root:_("권총","맨주먹 대신 권총을 듭니다.",{weapon:1}),A:[[_("기관단총","총이 기관단총으로 바뀝니다.",{weapon:2})],[_("산탄총","총이 산탄총으로 바뀝니다. 한 번에 7발.",{weapon:3}),_("묵직한 탄","총알 피해 +25%, 맞은 적이 크게 밀려납니다.",{dmgMul:.25,knock:.5})],[_("돌격소총","총이 돌격소총으로 바뀝니다.",{weapon:4}),_("속사","연사 속도 +25%.",{rateMul:.25}),_("약점 조준","치명타 확률 +8%.",{crit:.08})],[_("경기관총","총이 경기관총으로 바뀝니다.",{weapon:5}),_("강철 탄두","총알 피해 +30%.",{dmgMul:.3}),_("급소 파괴","치명타 피해 2배 → 3배.",{critMul:1}),_("빠른 장전","재장전 시간 절반.",{relMul:-.5})],[_("미니건","총이 미니건으로 바뀝니다.",{weapon:6}),_("과열 사격","연사 속도 +30%.",{rateMul:.3}),_("철갑탄","총알 피해 +35%.",{dmgMul:.35}),_("사냥꾼의 눈","치명타 확률 +10%.",{crit:.1}),_("무한 탄띠","재장전 없이 계속 쏩니다.",{infAmmo:1})]],Bv:[[_("굵은 총알","총알이 굵고 밝아지며 피해 +20%.",{bulletSize:.5,dmgMul:.2})],[_("유도탄","총알이 가까운 적 쪽으로 휘어 날아갑니다.",{homing:1}),_("관통탄","총알이 적 1마리를 꿰뚫습니다.",{pierce:1})],[_("분열탄","총알이 맞은 자리에서 작은 탄 3개로 쪼개집니다.",{shatter:1}),_("얼음탄","맞은 적이 얼어붙어 40% 느려집니다.",{freeze:1}),_("두 갈래 탄","총알이 2갈래로 갈라집니다.",{split:1})],[_("강한 유도","유도탄이 훨씬 세게 꺾입니다.",{homing:1}),_("세 갈래 탄","총알이 3갈래로 갈라집니다.",{split:1}),_("도탄","총알이 맞은 뒤 다음 적으로 튑니다.",{ricochet:1}),_("전기탄","맞은 적 주변 3마리에게 번개가 튑니다.",{shock:3})],[_("대분열","분열탄이 5개로 쪼개집니다.",{shatter:1}),_("빙결 폭발","얼어붙은 적이 죽으면 얼음 파편이 터집니다.",{freezeBurst:1}),_("네 갈래 탄","총알이 4갈래로 갈라집니다.",{split:1}),_("이중 도탄","도탄 +1.",{ricochet:1}),_("화염탄","맞은 적에 불이 붙습니다.",{fire:10})]],ends:[_("플라즈마 소총","총이 플라즈마 소총으로 바뀝니다. 탄이 2마리를 꿰뚫고 맞은 자리가 터집니다.",{weapon:7}),_("관통 빔","스킬 버튼: 일직선의 모든 적을 꿰뚫는 빔. 20초마다.",{beam:1})]},{id:"boom",name:"폭발",base:38,color:"#ff5a2a",sub:["투척","폭파"],root:_("수류탄","8초마다 적이 가장 몰린 곳에 수류탄을 자동으로 던집니다.",{grenade:1}),A:[[_("빠른 투척","수류탄 간격 8초 → 5초.",{grenadeFast:1})],[_("집속 수류탄","수류탄이 작은 폭탄 4개로 흩어집니다.",{grenadeCluster:1}),_("두 개씩","수류탄을 2개씩 던집니다.",{grenadeN:1})],[_("소이 수류탄","터진 자리에 불바다가 남습니다.",{napalm:1}),_("큰 수류탄","수류탄 폭발 범위 +50%.",{grenadeBig:1}),_("연속 투척","수류탄 간격 -30%.",{grenadeFast:1})],[_("세 개씩","수류탄을 3개씩 던집니다.",{grenadeN:1}),_("충격 수류탄","수류탄이 적을 멀리 날려 버립니다.",{grenadeKb:1}),_("지옥불","불바다 피해 2배.",{napalm:1}),_("고폭약","수류탄 피해 2배.",{grenadeDmg:1})],[_("수류탄 비","수류탄을 5개씩 던집니다.",{grenadeN:2}),_("연쇄 집속","집속탄이 한 번 더 흩어집니다.",{grenadeCluster:1}),_("초고폭약","수류탄 피해 +100%.",{grenadeDmg:1}),_("거대 수류탄","폭발 범위 +50%.",{grenadeBig:1}),_("폭탄광","모든 폭발 피해 +30%.",{boomAll:.3})]],Bv:[[_("연쇄 폭발","처치한 적이 터지며 주변에 피해를 줍니다.",{boom:2.2})],[_("큰 폭발","연쇄 폭발 범위 +50%.",{boom:1.1}),_("폭발 강화","연쇄 폭발 피해 2배.",{boomDmg:1})],[_("화약 냄새","폭발에 맞은 적이 2초간 느려집니다.",{boomSlow:1}),_("초대형 폭발","연쇄 폭발 범위 +60%.",{boom:1.6}),_("폭발 강화 II","연쇄 폭발 피해 +100%.",{boomDmg:1})],[_("C4","방벽 앞에 C4가 깔려 적이 몰리면 터집니다. 하루 6번.",{c4:6}),_("파편","폭발이 파편 8개를 흩뿌립니다.",{shrapnel:1}),_("폭풍","폭발이 적을 크게 밀어냅니다.",{grenadeKb:1}),_("폭발 강화 III","연쇄 폭발 피해 +100%.",{boomDmg:1})],[_("C4 추가","C4 +6번.",{c4:6}),_("집중 포화","큰 적에게 폭발 피해 2배.",{boomBig:1}),_("파편 폭풍","파편 2배.",{shrapnel:1}),_("폭발 반지름","모든 폭발 범위 +25%.",{boom:1}),_("폭발 중독","폭발로 처치하면 금화 +30%.",{boomGold:.3})]],ends:[_("로켓 미니건","총이 로켓 미니건으로 바뀝니다. 모든 탄이 폭발합니다.",{weapon:8}),_("궤도 폭격","하루 세 번, 적이 가장 많은 곳에 하늘에서 거대한 포격이 떨어집니다.",{orbital:1})]},{id:"surv2",name:"생존",base:30,color:"#5ad17a",sub:["기동","버티기"],root:_("강철 체력","주인공 체력 +50%.",{hpMul:.5}),A:[[_("구르기 2연속","구르기를 연속 2번 할 수 있습니다.",{rollCharges:1})],[_("질주","이동 속도 +20%.",{speedMul:.2}),_("돌진 구르기","구르며 지나친 적이 다칩니다.",{dashStrike:1})],[_("구르기 충격파","구르기가 끝날 때 주변 적을 날려 버립니다.",{rollShock:1}),_("가벼운 몸","구르기 대기 시간 -40%.",{rollCD:-.4}),_("불꽃 발자국","달린 자리에 불꽃 길이 남습니다.",{fireTrail:1})],[_("거대 충격파","충격파 범위 2배.",{rollShock:1}),_("칼날 구르기","돌진 구르기 피해 3배.",{dashStrike:2}),_("잔상","구르기 무적 시간 +0.3초.",{rollIframe:.3}),_("구르기 3연속","구르기 +1회.",{rollCharges:1})],[_("번개 걸음","이동 속도 +20%.",{speedMul:.2}),_("충격파 피해","충격파 피해 3배.",{rollShockDmg:2}),_("불의 고리","구르기 끝에 불꽃 고리가 퍼집니다.",{fireRing:1}),_("순간 회피","구르기 대기 시간 -30%.",{rollCD:-.3}),_("질풍","구르기 거리 +50%.",{rollDist:.5})]],Bv:[[_("보호막","20초마다 피해를 1번 막는 보호막.",{shield:1})],[_("빠른 회복","체력 회복 속도 2배.",{regenMul:1}),_("두꺼운 피부","주인공 체력 +40%.",{hpMul:.4})],[_("기사회생","하루 한 번, 체력이 20% 아래로 떨어지면 즉시 50% 회복.",{secondWind:1}),_("이중 보호막","보호막 2겹.",{shield:1}),_("가시 갑옷","주인공을 때린 적이 피해를 돌려받습니다.",{thornsBody:1})],[_("흡혈","적을 처치할 때마다 체력 2 회복.",{leech:2}),_("즉시 회복","피격 후 회복 대기 5초 → 2초.",{regenDelay:-3}),_("반사 보호막","보호막이 깨질 때 주변 적을 날립니다.",{shieldBlast:1}),_("강철 뼈","받는 피해 -20%.",{armor:.2})],[_("삼중 보호막","보호막 3겹.",{shield:1}),_("대흡혈","흡혈 3배.",{leech:4}),_("불굴","받는 피해 -20%.",{armor:.2}),_("거인의 체력","주인공 체력 +60%.",{hpMul:.6}),_("분노","체력이 30% 아래면 붉게 빛나며 공격 속도 2배.",{rage:1})]],ends:[_("불사","하루 한 번, 쓰러지면 폭발과 함께 일어납니다.",{undying:1}),_("폭주","콤보 50부터 몸에 불꽃을 두르고 공격·이동이 폭주합니다.",{frenzy:1})]},{id:"ally2",name:"동료",base:34,color:"#4fb6ff",sub:["협공","지원"],root:_("팀워크","조력자 공격력·체력 +30%.",{allyDmg:.3,allyHp:.3}),A:[[_("나폴레옹: 저주 전염","나폴레옹의 저주가 주변 적에게 옮겨 갑니다.",{napSpread:1})],[_("유학춘: 넓은 빛","유학춘의 빛줄기가 두꺼워져 여러 적을 함께 밀어냅니다.",{hakWide:1}),_("김도적: 표창 3개","김도적이 표창을 3개씩 부채꼴로 던집니다.",{dojeokFan:1})],[_("링강굴: 회오리 베기","링강굴이 단검을 휘둘러 주변 전체를 벱니다.",{gulSpin:1}),_("맹공","조력자 공격력 +40%.",{allyDmg:.4}),_("티글러스: 급강하","티글러스가 하늘에서 내리꽂혀 충격파를 일으킵니다.",{tigDive:1})],[_("나폴레옹: 큰 포션","나폴레옹의 포션 버프가 2배 강해집니다.",{napPotion:1}),_("김도적: 부메랑 표창","표창이 날아갔다가 되돌아오며 한 번 더 벱니다.",{dojeokBack:1}),_("링강굴: 도발","링강굴 근처 적이 링강굴만 노립니다.",{gulTaunt:1}),_("총동원","조력자 공격 속도 +30%.",{allyRate:.3})],[_("유학춘: 눈부신 빛","유학춘의 빛에 오래 닿은 적이 2초간 멈춰 섭니다.",{hakStun:1}),_("티글러스: 창의 파동","티글러스의 창이 휘두를 때마다 파동이 뻗어 나갑니다.",{tigWave:1}),_("나폴레옹: 저주 폭발","저주에 걸린 적이 죽으면 검은 불꽃이 터집니다.",{napBurst:1}),_("김도적: 무한 관통","표창이 끝없이 꿰뚫습니다.",{dojeokPierce:1}),_("전우애","조력자 공격력 +50%.",{allyDmg:.5})]],Bv:[[_("약초 2배","약초가 나올 확률 2배.",{herbMul:1})],[_("약초 던지기","멀리서도 약초를 던져 살릴 수 있습니다.",{herbThrow:1}),_("질긴 동료","조력자 체력 +50%.",{allyHp:.5})],[_("복수의 폭발","조력자가 쓰러진 자리에서 큰 폭발.",{corpseBlast:1}),_("든든한 부활","부활 체력 50% → 100%.",{reviveFull:1}),_("약초 3배","약초 확률 +100%.",{herbMul:1})],[_("응원","조력자가 근처에 있으면 주인공 공격력 +15%.",{cheer:.15}),_("철벽 동료","조력자 받는 피해 -30%.",{allyArmor:.3}),_("빠른 부활","약초 먹이는 시간 1초 → 0.3초.",{fastRevive:1}),_("자가 회복","조력자가 천천히 체력을 회복합니다.",{allyRegen:1})],[_("보호 오라","조력자 근처에서 주인공 받는 피해 -20%.",{auraArmor:.2}),_("강철 동료","조력자 체력 +80%.",{allyHp:.8}),_("약초 4배","약초 확률 +100%.",{herbMul:1}),_("부활 무적","부활 직후 3초 무적.",{reviveInv:1}),_("함성","조력자가 부활할 때 주변 적을 날립니다.",{reviveBlast:1})]],ends:[_("총공격","스킬 버튼: 조력자 전원 10초 폭주. 하루 2번.",{allOut:1}),_("약초 정원","기지에 약초가 자라 매일 아침 1개 수확합니다.",{herbGarden:1})]},{id:"base2",name:"기지",base:30,color:"#c9a36b",sub:["요새","증축"],root:_("철 방벽","방벽이 나무에서 철로 바뀌며 체력 2배.",{wallTier:1}),A:[[_("가시 방벽","방벽에 가시가 돋아 부딪힌 적이 다칩니다.",{thorns:6})],[_("강철 방벽","방벽이 강철 장갑으로 바뀌며 체력 2배.",{wallTier:1}),_("낮 수리","낮 동안 방벽이 조금씩 저절로 수리됩니다.",{wallRegen:1})],[_("재건","부서진 방벽이 10초 뒤 다시 솟습니다.",{rebuild:1}),_("긴 가시","가시 피해 3배.",{thorns:12}),_("튼튼한 집","집 체력 2배.",{houseHp:1})],[_("빠른 수리","방벽 수리 속도 3배.",{wallRegen:2}),_("강화 장갑","방벽 체력 +35%.",{wallHp:.35}),_("빠른 재건","재건 시간 10초 → 5초.",{rebuildFast:1}),_("요새 집","집 체력 2배.",{houseHp:1})],[_("합금 방벽","방벽 체력 +40%, 금빛 장갑으로 바뀝니다.",{wallHp:.4,wallGold:1}),_("가시 폭풍","가시가 찌를 때 파편이 튑니다.",{thornBurst:1}),_("철벽","방벽이 받는 피해 -15%.",{wallArmor:.15}),_("충격 흡수","와일드·메간톤·어스팩트 박치기 피해 절반.",{antiRam:1}),_("요새화","방벽 위에 망루 4개가 서서 적을 쏩니다.",{towers:1})]],Bv:[[_("기지 증축 I","방벽을 2m 바깥으로 넓혀 다시 쌓고, 집에 2층을 올립니다.",{expand:1})],[_("넓은 마당","기지 안 이동 속도 +15%.",{yardSpeed:.15}),_("보급 창고","집 옆 창고에서 30초마다 회복 상자가 나옵니다.",{depot:1})],[_("기지 증축 II","방벽을 2m 더 넓히고, 집 네 모서리에 감시 기둥을 세웁니다.",{expand:1}),_("이중 방벽","방벽 체력 +30%.",{wallHp:.3}),_("큰 창고","회복 상자 회복량 2배.",{depotBig:1})],[_("감시탑","집 지붕에 감시탑이 서서 저격합니다.",{sniperTower:1}),_("집 체력","집 체력 +60%.",{houseHp:.6}),_("기지 증축 III","방벽을 2m 더 넓히고, 집에 3층과 깃발을 올립니다.",{expand:1}),_("방벽 무장","방벽 체력 +30%.",{wallHp:.3})],[_("기지 증축 IV","방벽을 2m 더 넓히고 성벽 탑 8개를 세웁니다.",{expand:1}),_("성벽 탑 포격","성벽 탑이 포탄을 쏩니다.",{wallTowers:1}),_("감시탑 연사","감시탑 연사 2배.",{sniperTower:1}),_("철옹성","방벽이 받는 피해 -20%.",{wallArmor:.2}),_("집 강화","집 체력 2배.",{houseHp:1})]],ends:[_("번개 울타리","방벽에 번개가 흘러 닿는 적이 연쇄 감전됩니다.",{lightning:1}),_("요새 심장","집이 공격받으면 주변에 충격파를 뿜습니다.",{houseShock:1})]},{id:"trap2",name:"함정",base:28,color:"#9fd34a",sub:["지뢰","장치"],root:_("가시 덫","방벽 앞에 가시 덫이 깔립니다.",{spikes:1}),A:[[_("지뢰밭","방벽 앞에 지뢰가 깔립니다. 매일 아침 다시 깔림.",{mines:8})],[_("지뢰 2배","지뢰 +8개.",{mines:8}),_("대형 지뢰","지뢰 폭발 범위 2배.",{mineBig:1})],[_("연쇄 지뢰","지뢰가 터지면 옆 지뢰도 터집니다.",{mineChain:1}),_("지뢰 3배","지뢰 +8개.",{mines:8}),_("낮 보충","한낮에 지뢰가 다시 깔립니다.",{mineRefill:1})],[_("지뢰 4배","지뢰 +8개.",{mines:8}),_("얼음 지뢰","지뢰가 터지면 주변이 얼어붙습니다.",{mineIce:1}),_("독 가시","가시 덫 피해 2배.",{spikes:1}),_("함정 장인","모든 함정 피해 +50%.",{trapDmg:.5})],[_("지뢰 5배","지뢰 +8개.",{mines:8}),_("강철 가시","가시 덫 피해 2배.",{spikes:1}),_("지뢰 대폭발","지뢰 피해 2배.",{mineDmg:1}),_("함정 명인","모든 함정 피해 +50%.",{trapDmg:.5}),_("두 번 보충","지뢰 보충이 하루 두 번.",{mineRefill:1})]],Bv:[[_("끈끈이 웅덩이","방벽 앞 웅덩이에서 적이 느려집니다.",{glue:1})],[_("철조망","방벽 앞 철조망이 적을 붙잡습니다.",{wire:1}),_("넓은 웅덩이","끈끈이 웅덩이 2배.",{glue:1})],[_("회전 톱날","방벽 바깥을 톱날 2개가 돌며 적을 갈아 버립니다.",{saws:2}),_("전기 웅덩이","웅덩이에 전기가 흐릅니다.",{glueShock:1}),_("면도날 철조망","철조망 피해 3배.",{wire:1})],[_("톱날 4개","회전 톱날 +2.",{saws:2}),_("구덩이","방벽 앞에 구덩이 4개가 파여 작은 적이 빠집니다.",{pits:1}),_("빠른 톱날","톱날 속도 2배.",{sawFast:1}),_("톱날 피해","톱날 피해 2배.",{sawDmg:1})],[_("톱날 6개","회전 톱날 +2.",{saws:2}),_("깊은 구덩이","구덩이가 커지고 큰 적도 한동안 빠집니다.",{pits:1}),_("불타는 톱날","톱날에 불이 붙습니다.",{sawFire:1}),_("톱날 폭풍","톱날 피해 +100%.",{sawDmg:1}),_("덫 사냥","함정으로 처치하면 금화 +50%.",{trapGold:.5})]],ends:[_("레이저 울타리","방벽 바깥 둘레에 레이저가 흘러 지나가는 적을 지집니다.",{laserFence:1}),_("지뢰 융단","지뢰가 2배로 깔리고 터질 때 불바다가 남습니다.",{mineCarpet:1})]},{id:"gear2",name:"설비",base:44,color:"#b98cff",sub:["포탑","지원 장비"],root:_("기관총 포탑","집 앞에 기관총 포탑 1대가 섭니다.",{turrets:1}),A:[[_("포탑 2대","기관총 포탑이 2대가 됩니다.",{turrets:1})],[_("박격포 포탑","광역 폭발 박격포 포탑이 섭니다.",{mortar:1}),_("포탑 연사","포탑 연사 +40%.",{turretRate:.4})],[_("레이저 포탑","레이저 포탑이 서서 적을 꿰뚫는 광선을 쏩니다.",{laserT:1}),_("화염 포탑","불을 뿜는 화염 포탑이 섭니다.",{flame:1}),_("포탑 화력","포탑 피해 +50%.",{turretDmg:.5})],[_("테슬라 탑","번개 탑이 서서 여러 적을 한꺼번에 감전시킵니다.",{tesla:1}),_("레이저 포탑 2대","레이저 포탑 +1.",{laserT:1}),_("포탑 4대","기관총 포탑이 4대가 됩니다.",{turrets:2}),_("포탑 사거리","포탑 사거리 +40%.",{turretRange:.4})],[_("테슬라 탑 2개","테슬라 탑 +1.",{tesla:1}),_("집속탄","박격포가 작은 폭탄 5개로 흩어집니다.",{cluster:1}),_("포탑 과부하","포탑 연사 +60%.",{turretRate:.6}),_("포탑 강철탄","포탑 피해 +80%.",{turretDmg:.8}),_("포탑 6대","기관총 포탑 +2.",{turrets:2})]],Bv:[[_("탐조등","탐조등 빛에 닿은 적이 느려집니다.",{searchlight:1})],[_("보급 드론","드론이 회복 상자를 떨어뜨립니다.",{drone:1}),_("강한 빛","탐조등 감속 2배.",{searchlight:1})],[_("전투 드론","드론이 적에게 총을 쏩니다.",{droneGun:1}),_("드론 2대","보급 드론 +1.",{drone:1}),_("탐조등 2개","탐조등 +1.",{searchlight2:1})],[_("미사일 드론","드론이 미사일을 쏩니다.",{droneMissile:1}),_("빠른 보급","보급 간격 절반.",{droneFast:1}),_("레이저 탐조등","탐조등 빛이 적을 태웁니다.",{lightBurn:1}),_("드론 3대","전투 드론 +1.",{droneGun:1})],[_("드론 편대","전투 드론 +2.",{droneGun:2}),_("큰 보급 상자","회복 상자 회복량 2배.",{droneBig:1}),_("태양 탐조등","탐조등 빛 2배 넓게.",{lightWide:1}),_("유도 미사일","미사일 +2발.",{droneMissile:2}),_("정비 드론","드론이 방벽도 고칩니다.",{droneRepair:1})]],ends:[_("거대 포대","집 지붕 위 레일캐논이 일직선을 꿰뚫습니다.",{railcannon:1}),_("폭격 요청","30초마다 하늘에서 미사일 비가 쏟아집니다.",{airstrike:1})]},{id:"econ2",name:"경제",base:28,color:"#ffd23a",sub:["수확","행운"],root:_("금화 자석","금화 흡수 범위가 화면 절반까지 넓어집니다.",{magnet:1}),A:[[_("긴 콤보","콤보 유지 시간 2배.",{comboTime:2})],[_("금화 분수","처치할 때 금화가 분수처럼 터지며 +20%.",{fountain:1,goldMul:.2}),_("콤보 보상","콤보 금화 배율 상한 +40% → +80%.",{comboCap:.4})],[_("두둑한 주머니","모든 금화 +25%.",{goldMul:.25}),_("콤보 장인","콤보 단계마다 금화 배율 +5% 더.",{comboStep:.05}),_("정산 보너스","정산 보너스 2배.",{settleMul:1})],[_("금화 비","50콤보마다 하늘에서 금화가 쏟아집니다.",{goldRain:1}),_("부자","모든 금화 +30%.",{goldMul:.3}),_("끝없는 콤보","콤보 유지 시간 +2초.",{comboTime:2}),_("보너스 사냥","큰 적 금화 2배.",{bigGold:1})],[_("황금 손","모든 금화 +40%.",{goldMul:.4}),_("콤보 왕","콤보 금화 배율 상한 +80%.",{comboCap:.8}),_("금화 폭죽","금화를 먹을 때 주변 적이 터집니다.",{coinBlast:1}),_("무사 보너스","방벽 무사 보너스 2배.",{safeMul:1}),_("대풍년","하루 완주 보너스 3배.",{clearMul:2})]],Bv:[[_("금빛 로봇","가끔 금빛 로봇이 나타납니다. 금화 10배.",{goldBot:.02})],[_("잭팟","처치할 때 1% 확률로 금화 비가 쏟아집니다.",{jackpot:.01}),_("금빛 행렬","금빛 로봇 확률 2배.",{goldBot:.02})],[_("큰 잭팟","잭팟 금화 2배.",{jackpotBig:1}),_("행운","잭팟 확률 2배.",{jackpot:.01}),_("금빛 대장","금빛 로봇 금화 20배.",{goldBotMul:1})],[_("금빛 무리","금빛 로봇 확률 +4%.",{goldBot:.04}),_("대박","잭팟 확률 +2%.",{jackpot:.02}),_("황금 약초","약초가 나올 때 금화도 50개.",{herbGold:1}),_("보물 로봇","금빛 로봇이 약초도 떨어뜨립니다.",{goldHerb:1})],[_("금빛 폭발","금빛 로봇이 터지며 주변도 금빛으로 물듭니다.",{goldSpread:1}),_("초대박","잭팟 금화 3배.",{jackpotBig:1}),_("황금 시대","금빛 로봇 확률 +5%.",{goldBot:.05}),_("행운의 여신","치명타 때 금화 +1.",{critGold:1}),_("복권","정산 때 10% 확률로 그날 금화 2배.",{lottery:1})]],ends:[_("골드 러시","하루 한 번, 30초간 모든 적이 금빛. 스킬 버튼.",{goldRush:1}),_("복리","정산 때 남은 금화에 10% 이자가 붙습니다.",{interest:.1})]},{id:"horde2",name:"물량",base:22,color:"#ff5d73",sub:["방향","무리"],root:_("부르는 소리","적이 10% 더 많이 몰려옵니다.",{horde:.1}),A:[[_("대각선 길","대각선 방향에서도 적이 몰려옵니다(+1방향).",{hordeDir:1})],[_("밀물","적이 10% 더 많이 몰려옵니다.",{horde:.1}),_("또 다른 길","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1})],[_("큰 물결","큰 물결의 적 수 +25%.",{waveMul:.25}),_("떼거리","적이 12% 더 많이 몰려옵니다.",{horde:.12}),_("세 번째 대각선","적이 한 방향에서 더 몰려옵니다.",{hordeDir:1})],[_("해일","큰 물결의 적 수 +30%.",{waveMul:.3}),_("인해전술","적이 12% 더 많이 몰려옵니다.",{horde:.12}),_("팔방","적이 8방향 모두에서 몰려옵니다.",{hordeDir:1}),_("만원","한꺼번에 나와 있을 수 있는 적 수 +20%.",{capMul:.2})],[_("범람","적이 15% 더 많이 몰려옵니다.",{horde:.15}),_("대해일","큰 물결의 적 수 +40%.",{waveMul:.4}),_("쇄도","노을 마지막 공세의 적이 1.5배가 됩니다.",{duskMul:.5}),_("끝없는 행렬","적이 15% 더 많이 몰려옵니다.",{horde:.15}),_("포화","한꺼번에 나와 있을 수 있는 적 수 +20%.",{capMul:.2})]],Bv:[[_("무리 짓기","적이 가끔 3~5마리씩 한 덩어리로 몰려옵니다.",{packs:.04})],[_("큰 무리","무리로 오는 일이 더 잦아집니다.",{packs:.04}),_("떼 사냥","무리로 온 적을 잡으면 금화 +50%.",{packGold:.5})],[_("멜로 떼","하루 세 번, 멜로 30마리가 한꺼번에 뛰어듭니다.",{meloRush:3}),_("벗지 떼","하루 두 번, 벗지 15마리가 기어 옵니다.",{budgeRush:2}),_("떼 보상","무리로 온 적의 금화 +50%.",{packGold:.5})],[_("대무리","무리가 6~10마리로 커집니다.",{packBig:1}),_("케멜 떼","하루 두 번, 케멜 8마리가 쿵쿵 몰려옵니다.",{kemelRush:2}),_("무리의 시대","무리로 오는 일이 더 잦아집니다.",{packs:.05}),_("떼 잔치","무리로 온 적의 금화 +100%.",{packGold:1})],[_("떼부자","무리로 온 적의 금화 +100%.",{packGold:1}),_("온통 무리","무리로 오는 일이 더 잦아집니다.",{packs:.06}),_("세카 떼","하루 두 번, 세카 20마리가 달려옵니다.",{sekaRush:2}),_("멜로 홍수","멜로 떼가 하루 네 번 더 옵니다.",{meloRush:4}),_("거대 무리","무리가 한층 더 커집니다.",{packBig:1})]],ends:[_("대군세","적이 40% 더 많이 몰려오고, 모든 금화 +20%.",{horde:.4,goldMul:.2}),_("노을의 쇄도","노을 마지막 공세의 적이 2배가 됩니다.",{duskMul:1})]},{id:"magic",name:"흑마법",base:40,color:"#9b5cff",sub:["주술","강령"],minGrade:1,root:_("저주 탄환","주인공 총알에 맞은 적이 저주에 걸려 받는 피해 +20%.",{curse:1}),A:[[_("어둠의 구슬","어둠의 구슬 2개가 주인공 주위를 돌며 적을 벱니다.",{orbs:2})],[_("구슬 4개","어둠의 구슬 +2.",{orbs:2}),_("생명 흡수","저주 걸린 적을 잡으면 체력 3 회복.",{lifeDrain:3})],[_("운석","15초마다 적이 몰린 곳에 운석이 떨어집니다.",{meteor:1}),_("깊은 저주","저주 피해 증가 +20% → +40%.",{curse:1}),_("구슬 가속","구슬이 2배 빨리 돕니다.",{orbFast:1})],[_("운석 비","운석이 3개씩 떨어집니다.",{meteor:1}),_("구슬 6개","어둠의 구슬 +2.",{orbs:2}),_("저주 전염","저주 걸린 적이 죽으면 주변에 저주가 옮습니다.",{curseSpread:1}),_("큰 구슬","구슬 피해 2배.",{orbDmg:1})],[_("거대 운석","운석 범위·피해 2배.",{meteorBig:1}),_("영혼 폭풍","처치한 적의 영혼이 다른 적에게 날아가 꽂힙니다.",{soulStorm:1}),_("구슬 8개","어둠의 구슬 +2.",{orbs:2}),_("저주 강화","저주 피해 증가 +20% 더.",{curse:1}),_("흡수 강화","생명 흡수 2배.",{lifeDrain:3})]],Bv:[[_("느려지는 주문","주인공 주변 6m 안의 적이 20% 느려집니다.",{slowAura:.2})],[_("검은 번개","10초마다 가장 강한 적에게 검은 번개가 떨어집니다.",{darkBolt:1}),_("짙은 주문","느려지는 주문 +15%.",{slowAura:.15})],[_("번개 연쇄","검은 번개가 5마리에게 튑니다.",{darkBolt:1}),_("공포","콤보 25마다 주변 적이 3초간 겁먹고 도망칩니다.",{fear:1}),_("마나 장전","재장전 시간 -30%.",{relMul:-.3})],[_("빠른 번개","검은 번개 간격 절반.",{darkBoltFast:1}),_("영혼 수확","처치할 때 금화 +10%.",{goldMul:.1}),_("깊은 공포","공포 범위 2배.",{fear:1}),_("시간 늦추기","느려지는 주문 +15%.",{slowAura:.15})],[_("천둥 마법","검은 번개 피해 3배.",{darkBoltDmg:2}),_("저주 영역","느려지는 주문 범위 2배.",{slowWide:1}),_("영혼 수확 II","처치할 때 금화 +15%.",{goldMul:.15}),_("마력 폭주","연사 속도 +25%.",{rateMul:.25}),_("공포 군단","공포 때 적끼리 부딪혀 다칩니다.",{fearDmg:1})]],ends:[_("블랙홀","30초마다 적이 몰린 곳에 블랙홀이 열려 적을 빨아들입니다.",{blackHole:1}),_("영혼 군단","처치한 적 10마리마다 유령 병사가 일어나 함께 싸웁니다.",{ghosts:1})]},{id:"london",name:"런던",base:42,color:"#e84a5f",sub:["거리","명소"],minGrade:3,root:_("이층 버스","25초마다 빨간 이층 버스가 한 길을 따라 돌진해 적을 들이받습니다.",{bus:1}),A:[[_("버스 증편","버스 간격 25초 → 18초.",{busFast:1})],[_("블랙캡 택시","택시가 15초마다 방벽 바깥을 한 바퀴 돌며 적을 칩니다.",{taxi:1}),_("단단한 버스","버스 피해 2배.",{busDmg:1})],[_("두 대씩","버스가 두 길로 동시에 달립니다.",{busN:1}),_("택시 2대","택시 +1.",{taxi:1}),_("경적","버스·택시에 맞은 적이 멀리 날아갑니다.",{busKb:1})],[_("2층 사격","버스 2층에서 승객들이 총을 쏩니다.",{busGun:1}),_("빠른 택시","택시 간격 절반.",{taxiFast:1}),_("버스 폭발","버스가 달린 끝에서 터집니다.",{busBoom:1}),_("만원 버스","버스 피해 +100%.",{busDmg:1})],[_("세 대씩","버스가 세 길로 달립니다.",{busN:1}),_("택시 3대","택시 +1.",{taxi:1}),_("철갑 버스","버스 피해 +100%.",{busDmg:1}),_("심야 버스","노을 이후 버스 간격 절반.",{busNight:1}),_("요금 징수","버스로 처치하면 금화 +50%.",{busGold:.5})]],Bv:[[_("근위병 포탑","집 앞에 근위병 포탑 2대가 섭니다.",{guards:2})],[_("빅벤 종","60초마다 빅벤 종이 울려 모든 적이 2초간 멈춥니다.",{bigBen:1}),_("근위병 정렬","근위병 포탑 +2.",{guards:2})],[_("티타임","100콤보마다 주인공과 조력자 체력 30% 회복.",{teaTime:1}),_("우중 전투","비 때문에 적이 10% 느려집니다.",{rainSlow:.1}),_("근위병 정예","근위병 포탑 피해 2배.",{guardDmg:1})],[_("빅벤 진동","종이 울릴 때 적이 피해도 받습니다.",{bigBenDmg:1}),_("빠른 종","종 간격 60초 → 40초.",{bigBenFast:1}),_("근위병 연사","근위병 연사 2배.",{guardRate:1}),_("짙은 안개","적이 주인공을 늦게 알아챕니다(적 공격 속도 -15%).",{fog:.15})],[_("대영제국","모든 공격 피해 +20%.",{dmgMul:.2,allyDmg:.2}),_("긴 종소리","종에 멈추는 시간 2초 → 4초.",{bigBenLong:1}),_("근위대","근위병 포탑 +2.",{guards:2}),_("폭우","적이 10% 더 느려집니다.",{rainSlow:.1}),_("홍차의 힘","티타임 회복이 50%로 늘어납니다.",{teaTime:1})]],ends:[_("버스 대행진","버스가 12초마다 모든 길로 달립니다.",{busParade:1}),_("타워 브리지","60초마다 하늘에서 거대한 다리 상판이 떨어져 한 줄을 쓸어버립니다.",{bridge:1})]},{id:"mech",name:"강화복",base:48,color:"#7fd8d0",sub:["무장","장갑"],minGrade:6,root:_("어깨 미사일","4초마다 어깨에서 미사일 2발이 가까운 적에게 날아갑니다.",{shoulder:1}),A:[[_("미사일 4발","어깨 미사일 +2발.",{shoulder:1})],[_("빠른 장전 미사일","미사일 간격 4초 → 2.5초.",{shoulderFast:1}),_("과부하","연사 속도 +25%.",{rateMul:.25})],[_("미사일 6발","어깨 미사일 +2발.",{shoulder:1}),_("소이 미사일","미사일 자리에 불이 붙습니다.",{shoulderFire:1}),_("조준 보정","치명타 확률 +10%.",{crit:.1})],[_("미사일 8발","어깨 미사일 +2발.",{shoulder:1}),_("고폭 미사일","미사일 피해 2배.",{shoulderDmg:1}),_("초과부하","연사 속도 +30%.",{rateMul:.3}),_("급소 계산","치명타 피해 +100%.",{critMul:1})],[_("미사일 폭풍","어깨 미사일 +4발.",{shoulder:2}),_("클러스터 미사일","미사일이 작은 탄으로 흩어집니다.",{shoulderCluster:1}),_("고폭 미사일 II","미사일 피해 +100%.",{shoulderDmg:1}),_("화력 집중","총알 피해 +40%.",{dmgMul:.4}),_("자동 조준","치명타 확률 +10%.",{crit:.1})]],Bv:[[_("제트 구르기","구르기가 제트 분사로 바뀌어 더 멀리 날아가며 불꽃을 남깁니다.",{jetRoll:1})],[_("외골격","받는 피해 -15%.",{armor:.15}),_("착지 충격","제트 구르기 끝에 충격파가 터집니다.",{rollShock:1})],[_("장갑판","주인공 체력 +60%.",{hpMul:.6}),_("반응 장갑","피격 때 20% 확률로 피해를 무시합니다.",{dodge:.2}),_("강화 다리","이동 속도 +20%.",{speedMul:.2})],[_("자가 수리","체력 회복 속도 2배.",{regenMul:1}),_("두꺼운 장갑","받는 피해 -15%.",{armor:.15}),_("부스터","구르기 +1회.",{rollCharges:1}),_("충격 흡수 장갑","보호막 +1.",{shield:1})],[_("티타늄 몸","주인공 체력 +80%.",{hpMul:.8}),_("완벽 회피","반응 장갑 확률 +15%.",{dodge:.15}),_("초부스터","구르기 대기 시간 -40%.",{rollCD:-.4}),_("강철 의지","받는 피해 -15%.",{armor:.15}),_("에너지 방패","보호막 +1.",{shield:1})]],ends:[_("어깨 포","3초마다 어깨 포가 일직선으로 꿰뚫는 포탄을 쏩니다.",{shoulderCannon:1}),_("강화복 완성","체력 2배, 총알 피해 +50%, 몸이 금속 장갑으로 빛납니다.",{exo:1,hpMul:1,dmgMul:.5})]}],A1=[[0,1,0,0],[3,1,1,0],[1,2,0,1],[4,2,1,0],[6,2,0,1],[2,3,1,2],[5,3,0,0],[8,3,1,1],[9,3,0,2],[10,4,1,3],[11,4,0,1],[7,4,1,2],[0,4,0,0],[3,5,1,4],[4,5,0,2],[1,5,1,1],[6,5,0,3],[2,5,0,0],[8,5,1,2],[9,5,0,4]],R1=e=>Math.round([70,200,450,850,1400,2200,3200,4500,6200,8300,11e3,14200,18e3,22500,28e3,34500,42e3,51e3,61e3,73e3][e]??73e3*Math.pow(1.2,e-19)),wd=e=>({1:"와일드 등장",2:"유학춘 합류 · 루나 등장",3:"제트 등장",4:"케멜 등장",5:"김도적 합류 · 벗지 등장",6:"시네프 등장",7:"어스팩트가 주기적으로 나타남",8:"링강굴 합류 · 메간톤 등장",10:"사파이어 등장",12:"융합체 등장",15:"티글러스 합류"})[e]||(e===0?"시작":"적이 더 많고 단단해짐"),P1=[0,0,2,5,9,13,17];function C1(e,t,i,r,a){let s=[],o=l=>(l.id=s.length,s.push(l),l);e.forEach((l,u)=>{let c=o({...l.root,br:u,lv:0,sub:-1,idx:0,req:[]}),h=[],d=l.A.length;[l.A,l.Bv].forEach((p,m)=>{let v=[c];p.forEach((g,f)=>{v=g.map((x,w)=>{let b=f===0?[c.id]:[v[Math.min(w,v.length-1)].id,v[Math.max(0,w-1)].id].filter((S,A,M)=>M.indexOf(S)===A);return o({...x,br:u,lv:f+1,sub:m,idx:w,req:b})})}),h.push(v)}),l.ends.forEach((p,m)=>o({...p,br:u,lv:d+1,sub:m,idx:0,req:h[m].map(v=>v.id),anyReq:!0,end:!0}))});for(let l of s){let u=e[l.br];l.cost=u.base*Math.pow(1.7,l.lv)*(1+.3*l.idx)*(l.end?2.5:1),l.minGrade=Math.max(u.minGrade||0,a[l.lv])}let n=(l,u,c,h)=>s.find(d=>d.br===l&&d.lv===u&&d.sub===c&&d.idx===h&&!d.end);return t.forEach(([l,u,c,h],d)=>{let p=d+1,m=n(l,u,c,h);o({name:`등급 ${ki[p]}`,desc:`등급이 ${ki[p]}로 오릅니다. ${r(p)}. 금화 배율도 오릅니다.`,fx:{gradeTo:p},br:l,lv:u+.5,sub:c,idx:h,req:[m.id],gradeTo:p,cost:i(p-1),minGrade:p-1,gparent:m.id})}),s}var Td=null,Ed=null;function is(e){return e===2?Ed||(Ed=C1(vl,A1,R1,wd,P1)):Td||(Td=lc())}function on(e,t){Md=e,Qi=e===2?vl:Ra,Ir=e===2?bd.slice():yd.slice(),e===1&&t&&t.joined.includes("napoleon")&&Ir.push("napoleon"),ai.napoleon.slot=e===1?2.45:-1.05}gn.push("terra_roar","terra_step","terra_swing","terra_slam","terra_rise","terra_death","thunder","rain","magic","potion","glasses","shuriken","dagger","spear","missile","gatling","skitter"),Object.assign(Dl,{gatling:5,skitter:3,shuriken:4,terra_step:2});function Yi(e,t,i){let r=document.createElement("canvas"),a=e.image;return r.width=t||a.width,r.height=i||a.height,r.getContext("2d").drawImage(a,0,0,r.width,r.height),r}function Ma(e,t){let i=e.getContext("2d"),r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s+=4){let o=t(a[s],a[s+1],a[s+2]);a[s]=o[0],a[s+1]=o[1],a[s+2]=o[2]}return i.putImageData(r,0,0),e}function Ui(e){let t=new Jo(e);return t.colorSpace=Wt,t.anisotropy=4,t}var ln=(e,t,i)=>.3*e+.59*t+.11*i,Ot=e=>Math.max(0,Math.min(255,e));function hn(e,t,i,r){let a=e.width,s=e.height,o=document.createElement("canvas");o.width=a,o.height=s+i;let n=o.getContext("2d");n.drawImage(e,0,0),r(n,0,s,a,i);let l=null;if(t){l=document.createElement("canvas"),l.width=a,l.height=s+i;let c=l.getContext("2d");c.drawImage(t,0,0),c.fillStyle="rgb(128,128,255)",c.fillRect(0,s,a,i)}let u=s/(s+i);return{c:o,n:l,k:u,rect:(c,h)=>[c,.02*(1-u),h,(1-u)*.98]}}function Ad(e,t,i,r,a){let s=e.attributes.uv;for(let o=0;o<s.count;o++)s.setXY(o,s.getX(o)*t+r,s.getY(o)*i+a);return s.needsUpdate=!0,e}function un(e,t){return Ad(e,1,t,0,1-t)}function ya(e,t){let i=e.attributes.uv;for(let r=0;r<i.count;r++)i.setXY(r,t[0]+(t[2]-t[0])*i.getX(r),t[1]+(t[3]-t[1])*i.getY(r));return e}function ci(e,t=0,i=0){let r=e.attributes.position.count;return e.setAttribute("aPart",new lt(new Float32Array(r).fill(t),1)),e.setAttribute("aW",new lt(new Float32Array(r).fill(i),1)),e}function Rd(e){for(let t of Object.keys(e.attributes))["position","normal","uv","aPart","aW"].includes(t)||e.deleteAttribute(t);if(e.morphAttributes={},!e.index){let t=e.attributes.position.count,i=new Uint32Array(t);for(let r=0;r<t;r++)i[r]=r;e.setIndex(new lt(i,1))}return e}function L1(e,t){let i=e.index.array,r=[],a=e.attributes.aPart.array;for(let s=0;s<i.length;s+=3){let o=a[i[s]],n=a[i[s+1]],l=a[i[s+2]];t(o)&&t(n)&&t(l)&&r.push(i[s],i[s+1],i[s+2])}return e.setIndex(new lt(new Uint32Array(r),1)),e}function ba(e,t,i,r,a,s,o,n){let l=Object.create(ad.prototype);t.computeBoundingBox(),t.computeBoundingSphere(),l.type=e,l.def=s,l.cap=o,l.J=i;let u=new ha(new Float32Array(o*4),4),c=new ha(new Float32Array(o*4),4);u.setUsage(ir),c.setUsage(ir),t.setAttribute("iA",u),t.setAttribute("iB",c),l.iA=u,l.iB=c;let h=new ue({map:r,normalMap:a||null,roughness:s.rough??.45,metalness:s.metal??.35});h.userData.time=n,h.userData.key=e,tn(h,i,!1);let d=new $o({depthPacking:hh});d.userData.time=n,d.userData.key=e,tn(d,i,!0);let p=new Gi(t,h,o);return p.instanceMatrix.setUsage(ir),p.customDepthMaterial=d,p.castShadow=!0,p.receiveShadow=!1,p.frustumCulled=!1,p.count=0,l.mesh=p,l.list=[],l.geoH=t.boundingBox.max.y,l}function rs(e,t,i,r=0){let a=e[t].geo.clone();return _a(a,i,r),a}function Ar(e,t,i,r,a,s,o,n=0,l=0,u=0){let c=new Le(e,t,i);return ya(c,o),c.rotateX(n),c.rotateY(l),c.rotateZ(u),c.translate(r,a,s),c}function as(e){let t=e.map(r=>Rd((r.index,r))),i=rn(t);return i.computeBoundingBox(),i.computeBoundingSphere(),i}function I1(e,t){let i={},r=a=>Math.ceil(ut[a].cap*2.4);{let a=ut.budge.h,s=rs(e,"aspect",a),o=Wr("aspect",s);L1(s,d=>d<.5||Math.round(d)%2===1);let n=Ma(Yi(e.aspect.map,512,512),(d,p,m)=>{let v=ln(d,p,m)*.55;return[v,v,v*1.05]}),l=hn(n,Yi(e.aspect.nmap||e.aspect.map,512,512),64,(d,p,m,v,g)=>{d.fillStyle="#141416",d.fillRect(0,m,v,g);for(let f=0;f<12;f++)d.fillStyle=`rgba(80,80,90,${.2+Math.random()*.3})`,d.fillRect(Math.random()*v,m+Math.random()*g,30,3);d.fillStyle="#ff3030",d.fillRect(v*.55,m+g*.35,v*.08,g*.25),d.fillRect(v*.72,m+g*.35,v*.08,g*.25)});un(s,l.k);let u=l.rect(.5,.85),c=Ar(.4*a,.34*a,.4*a,0,.72*a,.4*a,u);ci(c);let h=as([s,c]);i.budge=ba("budge",h,o,Ui(l.c),Ui(l.n),ut.budge,r("budge"),t)}{let a=ut.megaton.h,s=rs(e,"wild",a),o=Wr("wild",s),n=s.attributes.position;for(let m=0;m<n.count;m++){let v=n.getY(m)/a,g=1+.18*Math.max(0,Math.min(1,(v-.45)/.4));n.setX(m,n.getX(m)*g),n.setZ(m,n.getZ(m)*(1+.08*g-.08))}s.computeVertexNormals();let l=Ma(Yi(e.wild.map,512,512),(m,v,g)=>m>v*1.6&&m>90?[Ot(m*.62+20),Ot(v*.4+8),Ot(g*.4+10)]:[Ot(m*.8+25),Ot(v*.85+28),Ot(g*.9+34)]),u=hn(l,Yi(e.wild.nmap||e.wild.map,512,512),96,(m,v,g,f,x)=>{let w=m.createLinearGradient(0,g,0,g+x);w.addColorStop(0,"#9aa3ad"),w.addColorStop(1,"#5c636b"),m.fillStyle=w,m.fillRect(0,g,f*.5,x),m.fillStyle="#6f777f",m.fillRect(f*.5,g,f*.5,x);for(let b=0;b<10;b++)m.fillStyle="#3a3f45",m.beginPath(),m.arc(f*.03+b*f*.05,g+x*.12,3,0,7),m.fill();m.strokeStyle="#151515",m.lineWidth=3;for(let b=0;b<3;b++){m.beginPath();let S=f*(.6+b*.12),A=g+4;m.moveTo(S,A);for(let M=0;M<6;M++)S+=(Math.random()-.5)*18,A+=x/6,m.lineTo(S,A);m.stroke()}});un(s,u.k);let c=u.rect(.02,.48),h=u.rect(.52,.98),d=[s];for(let m of[-1,1])d.push(ci(Ar(.32*a,.12*a,.36*a,m*.38*a,.8*a,0,c,0,0,m*-.35)));d.push(ci(Ar(.46*a,.26*a,.08*a,0,.6*a,.27*a,c,-.15))),d.push(ci(Ar(.28*a,.1*a,.3*a,0,.93*a,.04*a,h,.1)));for(let m of[-1,1])d.push(ci(Ar(.06*a,.16*a,.06*a,m*.14*a,.98*a,.12*a,h,.4,0,m*.5)));let p=as(d);i.megaton=ba("megaton",p,o,Ui(u.c),Ui(u.n),Object.assign({metal:.6,rough:.35},ut.megaton),r("megaton"),t)}{let a=ut.sinep.h,s=rs(e,"seka",a),o=Wr("seka",s),n=Ma(Yi(e.seka.map,512,512),(p,m,v)=>{let g=ln(p,m,v);return v>p*1.3?[Ot(g*1.9+70),Ot(g*1.9+72),Ot(g*1.9+78)]:[g*.7,g*.72,g*.78]}),l=hn(n,Yi(e.seka.nmap||e.seka.map,512,512),64,(p,m,v,g,f)=>{p.fillStyle="#2c2f35",p.fillRect(0,v,g*.5,f),p.fillStyle="#e8eaee",p.fillRect(g*.5,v,g*.5,f),p.fillStyle="#ff8a2a",p.fillRect(g*.5,v+f*.4,g*.5,f*.15)});un(s,l.k);let u=l.rect(.02,.48),c=l.rect(.52,.98),h=[s];o[3]=[[.2*a,.66*a,0],[1,0,0],0,0,0,1,.06,.02],o[4]=[[-.2*a,.66*a,0],[1,0,0],0,0,0,1,.06,.02];for(let p of[-1,1]){let m=p>0?3:4;h.push(ci(Ar(.07*a,.07*a,.07*a,p*.19*a,.66*a,0,c),m,1)),h.push(ci(Ar(.05*a,.05*a,.22*a,p*.26*a,.62*a,.05*a,c,0,0,0),m,1)),h.push(ci(Ar(.09*a,.09*a,.12*a,p*.26*a,.6*a,.17*a,c),m,1));for(let v=0;v<4;v++){let g=v/4*Math.PI*2,f=new Ke(.012*a,.012*a,.2*a,6);ya(f,u),f.rotateX(Math.PI/2),f.translate(p*.26*a+Math.cos(g)*.025*a,.6*a+Math.sin(g)*.025*a,.32*a),h.push(ci(f,m,1))}}let d=as(h);i.sinep=ba("sinep",d,o,Ui(l.c),Ui(l.n),ut.sinep,r("sinep"),t)}{let a=ut.kemel.h,s=a/1.28,o=e.melo.geo.clone();_a(o,s,0);let n=Wr("melo",o),l=o.attributes.position,u=.44*s;for(let h=0;h<l.count;h++){let d=l.getY(h);d>u&&(l.setY(h,u+(d-u)*1.5),l.setX(h,l.getX(h)*.88))}o.computeVertexNormals(),o.computeBoundingBox();let c=Ma(Yi(e.melo.map,512,512),(h,d,p)=>h>150&&d>120&&p<120?[Ot(h*.95),Ot(d*.62),Ot(p*.25+10)]:[h*.8,d*.75,p*.7]);i.kemel=ba("kemel",Rd(o),n,Ui(c),e.melo.nmap,ut.kemel,r("kemel"),t)}{let a=ut.sapphire.h,s=rs(e,"luna",a*.9),o=Wr("luna",s),n=Ma(Yi(e.luna.map,512,512),(v,g,f)=>{let x=ln(v,g,f);return v>g*1.15&&f>g*1.2?[Ot(x*.25+10),Ot(x*.75+40),Ot(x*1.5+90)]:[x*.85,x*.9,x*1.05]}),l=hn(n,Yi(e.luna.nmap||e.luna.map,512,512),64,(v,g,f,x,w)=>{let b=v.createLinearGradient(0,f,x*.5,f+w);b.addColorStop(0,"#7fd9ff"),b.addColorStop(.5,"#2f7dff"),b.addColorStop(1,"#103a9a"),v.fillStyle=b,v.fillRect(0,f,x*.5,w),v.fillStyle="#1b2a44",v.fillRect(x*.5,f,x*.5,w),v.fillStyle="#58c8ff";for(let S=0;S<6;S++)v.fillRect(x*.52+S*x*.08,f+w*.45,x*.05,w*.1)});un(s,l.k);let u=l.rect(.02,.48),c=l.rect(.52,.98),h=[s],d=new kt(.5*a,4,2);ya(d,u),d.scale(1,.8,1.5),d.translate(0,.6*a,.05*a),h.push(ci(d));let p=3/2;for(let v of[-1,1]){let g=new Le(p,.05*a,.55*a);ya(g,c),g.translate(v*p/2,0,0),g.rotateY(v*-.28),g.translate(v*.1,.58*a,-.08*a),h.push(ci(g));let f=new Le(.04*a,.35*a,.3*a);ya(f,c),f.translate(v*(p-.05),.68*a,-.3*a),h.push(ci(f));let x=new Ke(.06*a,.06*a,.5*a,8);ya(x,c),x.rotateX(Math.PI/2),x.translate(v*.55,.5*a,.2*a),h.push(ci(x))}let m=as(h);i.sapphire=ba("sapphire",m,o,Ui(l.c),Ui(l.n),Object.assign({metal:.7,rough:.25},ut.sapphire),r("sapphire"),t)}{let a=ut.fusion.h,s=512,o=document.createElement("canvas"),n=document.createElement("canvas");o.width=n.width=s*3,o.height=n.height=s*2;let l=o.getContext("2d"),u=n.getContext("2d"),c={wild:[0,0],aspect:[1,0],jet:[2,0],luna:[0,1],seka:[1,1],melo:[2,1]};for(let[f,[x,w]]of Object.entries(c)){let b=Ma(Yi(e[f].map,s,s),(S,A,M)=>{let y=ln(S,A,M);return[Ot(S*.6+y*.25),Ot(A*.55+y*.2),Ot(M*.55+y*.2)]});l.drawImage(b,x*s,w*s),e[f].nmap?u.drawImage(e[f].nmap.image,x*s,w*s,s,s):(u.fillStyle="rgb(128,128,255)",u.fillRect(x*s,w*s,s,s))}l.strokeStyle="rgba(255,60,30,0.5)",l.lineWidth=4;for(let f=0;f<40;f++)l.beginPath(),l.moveTo(Math.random()*s*3,Math.random()*s*2),l.lineTo(Math.random()*s*3,Math.random()*s*2),l.stroke();let h=(f,x)=>{let[w,b]=c[x];return Ad(f,1/3,1/2,w/3,(1-b)/2)},d=rs(e,"wild",a*.78),p=Wr("wild",d);h(d,"wild");let m=(f,x,w)=>{let b=e[f].geo.clone();return _a(b,x,0),h(b,f),w(b),ci(b),b},v=[d];v.push(m("jet",a*.16,f=>{f.rotateY(0),f.rotateX(-.25),f.translate(0,a*.68,a*.28)})),v.push(m("luna",a*.22,f=>{f.scale(1.6,1,1.2),f.rotateX(-.5),f.translate(0,a*.62,-a*.22)})),v.push(m("melo",a*.13,f=>{f.rotateZ(.5),f.translate(a*.3,a*.76,0)})),v.push(m("seka",a*.42,f=>{f.rotateZ(-1.9),f.rotateY(.4),f.translate(-a*.36,a*.66,a*.05)})),v.push(m("aspect",a*.3,f=>{f.rotateX(.9),f.translate(0,a*.62,-a*.25)}));let g=as(v);i.fusion=ba("fusion",g,p,Ui(o),Ui(n),Object.assign({metal:.45,rough:.5},ut.fusion),r("fusion"),t)}return i}pr.staff={L:[we(.18,-1,.02),we(.08,-1,.12)],R:[we(-.5,-.55,.67),we(-.05,0,1)]},pr.spear={L:[we(.35,-.6,.7),we(-.5,.05,.86)],R:[we(-.35,-.75,.55),we(.1,-.1,1)]},pr.blade={L:[we(.25,-.95,.15),we(.1,-.9,.4)],R:[we(-.3,-.8,.5),we(-.05,-.3,.95)]};function Pd(e,t,i){e.computeBoundingBox();let r=e.boundingBox,a=new C;r.getCenter(a);let s=t.clone(),o=i/(r.max.y-r.min.y);return s.translate(-a.x,-r.min.y,-a.z),s.scale(o,o,o),s.computeBoundingSphere(),s}function D1(e,t,i,r){let a=new Q(i,r),s=e.info.j[t];return a.position.set(-s[0],-s[1],-s[2]),a.castShadow=!0,e.b[t].add(a),a}function Xr(e){let t=new Oe;if(e==="spear"){let i=new Q(new Ke(.025,.025,2.4,8),Re.gun2);i.rotation.x=Math.PI/2,i.position.z=.5;let r=new Q(new jt(.07,.42,4),new ue({color:9101311,emissive:3377407,emissiveIntensity:1.2,metalness:.9,roughness:.2}));r.rotation.x=Math.PI/2,r.position.z=1.9;let a=new Q(new Vr(.06,.015,6,12),new yt({color:6346751}));a.position.z=1.62,t.add(i,r,a),t.userData.tip=r}else if(e==="dagger"){let i=new Q(new Le(.05,.22,1.25),Re.steel);i.position.z=.75;let r=new Q(new jt(.11,.3,4),Re.steel);r.rotation.x=Math.PI/2,r.position.z=1.5,r.scale.set(.45,1,1);let a=new Q(new Le(.08,.36,.06),Re.brass),s=new Q(new Le(.06,.07,.3),Re.wood);a.position.z=.1,s.position.z=-.08,t.add(i,r,a,s)}else if(e==="shuriken"){let i=new ue({color:10066329,metalness:1,roughness:.2});for(let r=0;r<4;r++){let a=new Q(new jt(.06,.24,3),i);a.rotation.z=r*Math.PI/2,a.position.set(Math.cos(r*Math.PI/2+Math.PI/2)*.1,Math.sin(r*Math.PI/2+Math.PI/2)*.1,0),a.scale.z=.15,t.add(a)}t.add(new Q(new Ke(.05,.05,.03,10),i).rotateX(Math.PI/2))}else if(e==="potion"){let i=new Q(new kt(.1,10,8),new ue({color:10173695,emissive:6304255,emissiveIntensity:.8,transparent:!0,opacity:.85})),r=new Q(new Ke(.03,.04,.08,8),Re.white);r.position.y=.11,t.add(i,r)}else if(e==="orb"){t.add(new Q(new kt(.11,12,10),new yt({color:7341311})));let i=new Q(new kt(.19,12,10),new yt({color:5570815,transparent:!0,opacity:.22,blending:bi,depthWrite:!1}));t.add(i)}return t.traverse(i=>i.isMesh&&(i.castShadow=!0)),t}function N1(e,t,i){let r=ai[e],a=new rd(t[r.model],r.h,{pose:"relax"});if(a.group.visible=!1,e==="napoleon"){let s=Pd(t.napoleon.geo,i.napoleon_staff.geo,r.h);a.staff=D1(a,"handR",s,a.mat),a.pose="staff";let o=new Q(new kt(.07,10,8),new yt({color:11896063})),n=s.boundingBox||(s.computeBoundingBox(),s.boundingBox);o.position.set((n.min.x+n.max.x)/2,n.max.y-.05,(n.min.z+n.max.z)/2),a.staff.add(o),a.staffOrb=o}else if(e==="tiglers"){a.wings=[];for(let[s,o]of[["tiglers_wl",1],["tiglers_wr",-1]]){let n=Pd(t.tiglers.geo,i[s].geo,r.h),l=a.info.j.chest,u=new Oe,c=o*.09*r.h,h=.78*r.h,d=-.06*r.h;u.position.set(c-l[0],h-l[1],d-l[2]),a.b.chest.add(u);let p=new Q(n,a.mat);p.position.set(-c,-h,-d),p.castShadow=!0,u.add(p),u.userData.sd=o,a.wings.push(u)}a.prop=a.attach(Xr("spear")),a.prop.position.set(-.02,0,0),a.pose="spear"}else if(e==="gul")a.prop=a.attach(Xr("dagger")),a.prop.rotation.y=-Math.PI/2+.2,a.pose="blade";else if(e==="dojeok")a.prop=a.attach(Xr("shuriken")),a.prop.scale.setScalar(.8),a.prop.position.set(-.05,0,.05);else if(e==="hakchun"){let s=new Q(new kt(.035,8,6),new yt({color:16777130})),o=a.info.j.head;for(let n of[-1,1]){let l=s.clone();l.position.set(n*.035,.065*r.h/1.72,.1*r.h/1.72),a.b.head.add(l)}a.eyes=!0}return a}function z1(e,t){for(let i of e.allies){let r=i.h;if(i.id==="tiglers"&&r.wings){let a=Math.hypot(i.vx,i.vz),s=i.down?0:Math.min(1,a/4+(i.dive>0?1:.35));i.fy=ze(i.fy||0,i.down?0:(i.dive>0?3*Math.sin(Math.min(1,i.dive/.6)*Math.PI):.35+.15*Math.sin(e.timeU.value*2.5))*s,6,t);let o=Math.sin(e.timeU.value*(a>2?9:4))*(.25+.35*s);for(let n of r.wings)n.rotation.set(.1,n.userData.sd*(.25-.2*s),n.userData.sd*(o-.1));i.dive>0&&(i.dive-=t)}i.id==="napoleon"&&r.staffOrb&&r.staffOrb.scale.setScalar(1+.25*Math.sin(e.timeU.value*6))}}function _l(e,t,i=4,r=.25){t.curseT=Math.max(t.curseT||0,i),t.curseK=Math.max(t.curseK||0,r),t.slow=Math.min(t.slow,.75),t.slowT=Math.max(t.slowT||0,i*.5)}function t_(e,t,i,r,a,s,o,n=0){e.lob(t,i,r,a,s,o,n)}We.prototype.allyAttack2=function(e){let t=this.S,i=e.tgt,r=e.h,a=this.potionT>0?1.15+(t.napPotion?.15:0):1,s=t.allyDmg*(this.allOutT>0?1.6:1)*a,o=Math.hypot(i.x-e.x,i.z-e.z),n=(i.x-e.x)/(o||1),l=(i.z-e.z)/(o||1);if(e.id==="napoleon"){if(o>12)return;e.cd=1.1,r.play("throw",.5),setTimeout(()=>{if(e.down)return;let u=new C;r.staffOrb?r.staffOrb.getWorldPosition(u):u.set(e.x,1.8,e.z),this.au.play("magic",{vol:.5});let c=Xr("orb");this.lob(c,u,{x:i.x,y:(i.def.fly?i.y:0)+i.def.hitY,z:i.z},.35+o*.02,.6,h=>{this.fx.ring(h.x1,h.z1,.3,2.2,.4,9116415,.8),this.fx.sparks({x:h.x1,y:h.y1,z:h.z1},10,[.6,.3,1],5);for(let d of this.near(h.x1,h.z1,t.napSpread?2.4:1.2))_l(this,d,4,.25),this.hurt(d,26*s,{from:"ally",quiet:!0}),d.curseBy=t.napBurst?1:0},6)},220)}else if(e.id==="hakchun"){if(o>10)return;e.cd=2.2,e.beamT=1.4,e.beamTgt=i,this.au.play("glasses",{vol:.5})}else if(e.id==="dojeok"){if(o>13)return;e.cd=.95,r.play("throw",.45),setTimeout(()=>{if(e.down)return;this.au.play("shuriken",{vol:.5});let u=t.dojeokFan?3:1;for(let c=0;c<u;c++){let h=Math.atan2(n,l)+(u>1?(c-1)*.22:0);this.shuriken(e.x,e.z,Math.sin(h),Math.cos(h),30*s,t.dojeokPierce?99:4,t.dojeokBack)}},180)}else if(e.id==="gul"){if(o>2.6)return;e.cd=1,r.play("chop",.5),setTimeout(()=>{if(e.down)return;this.au.play("dagger",{vol:.7});let u=e.x+Math.sin(e.yaw)*1.4,c=e.z+Math.cos(e.yaw)*1.4,h=t.gulSpin?3:1.8;t.gulSpin&&this.fx.ring(e.x,e.z,.5,3,.3,14540253,.6);for(let d of this.near(t.gulSpin?e.x:u,t.gulSpin?e.z:c,h))d.def.fly||this.hurt(d,42*s,{from:"ally",kx:d.x-e.x,kz:d.z-e.z,kb:3});this.fx.sparks({x:u,y:1,z:c},8,[1,1,1],6)},220)}else if(e.id==="tiglers"){if(o>7)return;if(e.cd=t.tigDive&&Math.random()<.3?2.6:1.1,e.cd>2&&t.tigDive){e.dive=.6,this.au.play("whoosh",{vol:.6,rate:.7}),setTimeout(()=>{if(!e.down){this.fx.ring(i.x,i.z,.5,4,.4,6346751,.9),this.fx.dust({x:i.x,z:i.z},10,1.5),this.fx.kick(.2),this.au.play("wild_slam",{vol:.6,rate:1.2});for(let u of this.near(i.x,i.z,4))this.hurt(u,70*s,{from:"ally",kx:u.x-i.x,kz:u.z-i.z,kb:8,quiet:!0});e.x+=(i.x-e.x)*.6,e.z+=(i.z-e.z)*.6}},500);return}r.play("chop",.4),this.au.play("spear",{vol:.6}),setTimeout(()=>{if(e.down)return;let u=3.2;for(let c of this.near(e.x+n*1.8,e.z+l*1.8,2.2))this.hurt(c,38*s,{from:"ally",kx:n,kz:l,kb:4});if(t.tigWave){let c=new C(e.x,1.3,e.z),h=new C(e.x+n*9,1.3,e.z+l*9);this.fx.beam(c,h,.25,6346751,.25,.7);for(let d of[...this.ens]){let p=d.x-e.x,m=d.z-e.z,v=p*n+m*l;v>0&&v<9&&Math.abs(p*l-m*n)<d.def.hitR+.5&&this.hurt(d,25*s,{from:"ally",quiet:!0})}}this.fx.sparks({x:e.x+n*u,y:1.2,z:e.z+l*u},6,[.5,.9,1],6)},160)}},We.prototype.shuriken=function(e,t,i,r,a,s,o){let n=Xr("shuriken");n.position.set(e,1.3,t),this.scene.add(n),(this.stars||(this.stars=[])).push({m:n,x:e,z:t,dx:i,dz:r,dmg:a,pierce:s,back:o,t:0,hit:[],ret:!1,x0:e,z0:t})};function U1(e,t){if(e.stars){for(let i of e.stars){i.t+=t;let r=22;i.x+=i.dx*r*t,i.z+=i.dz*r*t,i.m.position.set(i.x,1.3,i.z),i.m.rotation.set(Math.PI/2,0,i.t*30);for(let a of e.near(i.x,i.z,.8))if(!i.hit.includes(a)&&(i.hit.push(a),e.hurt(a,i.dmg,{from:"ally",kx:i.dx,kz:i.dz,kb:1.5,quiet:i.hit.length>1}),i.pierce--,i.pierce<=0)){i.dead=!0;break}i.t>.75&&!i.ret&&i.back&&(i.ret=!0,i.dx=-i.dx,i.dz=-i.dz,i.hit=[],i.t=.4),i.t>1.1&&(i.dead=!0),i.dead&&e.scene.remove(i.m)}e.stars=e.stars.filter(i=>!i.dead)}}function k1(e,t){let i=e.S;e.potionT=Math.max(0,(e.potionT||0)-t);for(let r of e.allies){if(r.down||r.joining){r.beamT=0;continue}if(r.id==="hakchun"&&r.beamT>0){r.beamT-=t;let a=r.beamTgt;if(!a||a.hp<=0){r.beamT=0;continue}let s=new C;r.h.b.head.getWorldPosition(s),s.y+=.06;let o=new C(a.x,(a.def.fly?a.y:0)+a.def.hitY,a.z);if(r.bt=(r.bt||0)-t,r.bt<=0){r.bt=.08;let n=i.hakWide?.22:.12;e.fx.beam(s,o,n,16775360,.12,.8),e.fx.beam(s,o,n*.4,16777215,.12,1);let l=a.x-r.x,u=a.z-r.z,c=Math.hypot(l,u)||1,h=i.hakWide?e.near(a.x,a.z,1.8):[a];for(let d of h)e.hurt(d,9*i.allyDmg,{from:"ally",quiet:!0,noNum:d!==a,kx:l/c,kz:u/c,kb:2.4}),d.weakT=3,d.lit=(d.lit||0)+.08,i.hakStun&&d.lit>.9&&!d.stunT&&(d.stunT=2,d.lit=0,e.fx.ring(d.x,d.z,.3,1.5,.3,16775360,.9))}}if(r.id==="napoleon"&&(r.potCD=(r.potCD??6)-t,r.potCD<=0)){r.potCD=14,r.h.play("throw",.5);let a=e.hero,s=new C(r.x,1.6,r.z);setTimeout(()=>{r.down||e.lob(Xr("potion"),s,{x:a.x,y:.2,z:a.z},.6,2,o=>{e.au.play("potion",{vol:.7}),e.fx.ring(o.x1,o.z1,.3,4,.6,11896063,.9);for(let n=0;n<24;n++)e.fx.add.add(o.x1+$(-1.5,1.5),$(.2,2),o.z1+$(-1.5,1.5),0,$(1,3),0,.8,.75,.4,1,1,.35,.05);e.potionT=8,e.fx.num(new C(o.x1,2.4,o.z1),i.napPotion?"힘이 솟는다!":"기운이 난다!","heal")},5)},250)}}for(let r of e.ens)r.weakT>0&&(r.weakT-=t),r.curseT>0&&(r.curseT-=t,Math.random()<t*6&&e.fx.add.add(r.x+$(-.3,.3),(r.def.fly?r.y:0)+r.def.hitY*1.4,r.z+$(-.3,.3),0,1.2,0,.6,.55,.2,.9,1,.2,.05)),r.lit>0&&(r.lit=Math.max(0,r.lit-t*.15)),r.stunT>0&&(r.stunT-=t,r.stunT<=0&&(r.stunT=0))}function O1(e,t,i,r,a,s){for(let h in e)e[h].rotation.set(0,0,0);let o=Math.sin(s)*.3*a,n=Math.sin(s+Math.PI)*.3*a;e.thL.rotation.x=o,e.thR.rotation.x=n,e.knL.rotation.x=Math.max(0,-Math.cos(s))*.45*a,e.knR.rotation.x=Math.max(0,Math.cos(s))*.45*a,e.ftL.rotation.x=-e.thL.rotation.x*.5-e.knL.rotation.x*.6,e.ftR.rotation.x=-e.thR.rotation.x*.5-e.knR.rotation.x*.6,e.hips.rotation.z=Math.sin(s)*.035*a,e.hips.rotation.y=Math.sin(s)*.05*a,e.spine.rotation.x=.05+.02*Math.sin(r*.7),e.spine.rotation.y=-e.hips.rotation.y*.6,e.chest.rotation.x=.03+.015*Math.sin(r*.9),e.neck.rotation.x=.04,e.head.rotation.x=.04+.03*Math.sin(r*.5),e.head.rotation.y=.1*Math.sin(r*.3),e.shL.rotation.x=-o*.35,e.shR.rotation.x=-.12-n*.15,e.elR.rotation.x=-.15,e.elL.rotation.x=-.1;let l=.72+.04*Math.sin(s)*a,u=-.32,c=(Math.abs(Math.cos(s))-.6)*.01*a;if(t==="windup"){let h=i*i*(3-2*i);e.shR.rotation.x+=-.8*h,e.shR.rotation.z=-.25*h,e.elR.rotation.x+=-.45*h,e.spine.rotation.x-=.18*h,e.chest.rotation.x-=.1*h,e.head.rotation.x-=.3*h,e.shL.rotation.x=-.35*h,e.shL.rotation.z=.25*h,l=.72+(-2.15-.72)*h,u=-.32+.22*h}else if(t==="slam"){let h=Math.min(1,i/.3),d=h*h,p=i>.65?(i-.65)/.35:0,m=p*p*(3-2*p);e.shR.rotation.x+=-.8+.55*d+.25*m,e.shR.rotation.z=-.25*(1-d),e.elR.rotation.x+=-.45*(1-d),e.spine.rotation.x+=-.18+.48*d-.3*m,e.chest.rotation.x+=.12*d*(1-m),e.head.rotation.x+=.15*d,e.thL.rotation.x-=.18*d*(1-m),e.knL.rotation.x+=.25*d*(1-m),l=-2.15+(.78+2.15)*d,l+=(.72-.78)*m,u=-.1-.22*m,c-=.03*d*(1-m)}else if(t==="roar"){let h=Math.sin(Math.min(1,i)*Math.PI);e.head.rotation.x-=.55*h,e.neck.rotation.x-=.25*h,e.chest.rotation.x-=.2*h,e.spine.rotation.x-=.08*h,e.shL.rotation.z=.55*h,e.shL.rotation.x=-.3*h,e.shR.rotation.z=-.35*h,e.head.rotation.y+=.12*Math.sin(r*9)*h,l=.8-.5*h}else if(t==="die"){let h=Math.min(1,i),d=.12+.35*h;e.head.rotation.x=-.45+Math.sin(r*13)*.18*d,e.head.rotation.y=Math.sin(r*7)*.35*d,e.chest.rotation.x=-.2+Math.sin(r*11)*.1*d,e.chest.rotation.z=Math.sin(r*8)*.12*d,e.shL.rotation.z=.5+Math.sin(r*10)*.25*d,e.shR.rotation.z=-.4+Math.sin(r*9+1)*.25*d,e.shL.rotation.x=-.5+Math.sin(r*12)*.2*d,e.shR.rotation.x=-.4+Math.sin(r*14)*.2*d,e.knL.rotation.x=.3*h,e.knR.rotation.x=.2*h,l=.8+.4*h}return{ap:l,ay:u,bob:c}}async function F1(){let e=await(await fetch("assets/m/terra_skin.json")).json(),t=i=>{let r=atob(i),a=new Uint8Array(r.length);for(let s=0;s<r.length;s++)a[s]=r.charCodeAt(s);return a};return e.idxA=t(e.idx),e.wA=t(e.w),e}function Cd(e){let t=ut.terra.h,i=e.terra_skin,r=e.terra.geo.clone();_a(r,t,0);let a=r.attributes.position.count,s=new Uint16Array(a*4),o=new Float32Array(a*4);for(let f=0;f<a*4;f++)s[f]=i.idxA[f],o[f]=i.wA[f]/255;r.setAttribute("skinIndex",new lt(s,4)),r.setAttribute("skinWeight",new lt(o,4));let n={};for(let f of i.names)n[f]=new qo,n[f].name=f;for(let f of i.names){let x=i.parents[f],w=new C(...i.joints[f]).multiplyScalar(t);x&&(w.sub(new C(...i.joints[x]).multiplyScalar(t)),n[x].add(n[f])),n[f].position.copy(w)}let l=new ue({map:e.terra.map,normalMap:e.terra.nmap||null,roughness:.6,metalness:.25,emissive:new Se(2759253),emissiveIntensity:.25});l.onBeforeCompile=f=>{f.uniforms.uFlash={value:0},f.uniforms.uGlow={value:0},l.userData.u=f.uniforms,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlash; uniform float uGlow;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.45,0.4), uFlash*0.12) + vec3(0.75,0.6,1.0)*uGlow;`)};let u=new Wh(r,l);u.add(n.hips),u.bind(new jh(i.names.map(f=>n[f]))),u.castShadow=!0,u.frustumCulled=!1;let c=e.terra_axe.geo.clone();c.scale(t,t,t),c.computeBoundingSphere();let h=new Q(c,l);h.castShadow=!0,h.frustumCulled=!1;let d=new Oe,p=new Oe,m=new Oe;d.add(h),p.add(m),m.add(u),m.add(d);let v={g:p,tilt:m,mesh:u,mat:l,bones:n,H:t,hold:d,time:0,walk:0,phase:0,st:"walk",k:0};xl(v,0,"slam",.31),p.updateMatrixWorld(!0);let g=new C(0,0,.6*t);return d.localToWorld(g),v.reachF=g.z,v.reachS=g.x,v.st="walk",v}function xl(e,t,i,r){e.time+=t;let a=O1(e.bones,i||e.st,r??e.k,e.time,e.walk,e.phase);e.bob=a.bob*e.H,e.tilt.position.y=0,e.mesh.updateMatrixWorld(!0);let s=new C;e.bones.haR.getWorldPosition(s),e.tilt.worldToLocal(s),e.hold.position.copy(s),e.hold.rotation.set(a.ap,a.ay,0,"YXZ")}We.prototype.terraSpawn=function(){if(this.terra)return;let e=this.terraRig;if(!e)return;let t=Math.atan2(this.hero.z,this.hero.x)+Math.PI*(.65+Math.random()*.7),i=44,r=this.terraHP(),a={type:"terra",k:{list:[]},def:ut.terra,beh:"terra",x:Math.cos(t)*i,z:Math.sin(t)*i,y:0,yaw:t+Math.PI,vx:0,vz:0,kbx:0,kbz:0,hp:r,max:r,spd:ut.terra.spd,r:5,phase:0,run:0,atk:0,flash:0,gold:!1,seed:.5,scale:1,grow:1,squash:0,bob:0,pitch:0,roll:0,inside:!1,cd:4,st:"rise",stT:0,slow:1,burn:0,mark:0,sndT:0,id:Math.random(),age:0};this.ens.push(a),this.terra=a,e.st="rise",e.k=0,e.phase=0,e.walk=0,e.time=0,e.g.position.set(a.x,-e.H*1.05,a.z),e.g.rotation.y=a.yaw,e.g.visible=!0,this.scene.add(e.g),this.au.play("terra_rise",{vol:1,vary:0}),this.au.bgm("terra",2),this.weather.storm=1,this.terraCam=5.5,this.inp.unlock?.(),this.ui.toast("땅이 갈라진다...",!0)},We.prototype.terraHP=function(){let e=this.S,t=Ea[e.weapon],i=t.dmg*e.dmgMul*e.split*(t.pellets?t.pellets*.6:1)/t.int*e.rateMul*(1+e.crit*(e.critMul-1))*(1+(e.cheer||0));i*=1+.2*(e.curse||0),t.blast&&(i*=1.4),t.splash&&(i*=1.2);let r=0;for(let o of this.allies)r+={napoleon:30,hakchun:45,dojeok:32,gul:45,tiglers:40}[o.id]||20;r*=e.allyDmg*(e.allyRate||1);let a=e.turrets*60*e.turretDmg*e.turretRate+(e.railcannon?120:0)+(e.shoulder||0)*30*(1+(e.shoulderDmg||0))+(e.shoulderCannon?90:0)+(e.laserT||0)*60*e.turretDmg,s=i+r+a;return Math.max(26e4,Math.round(s*40))},We.prototype.updTerra=function(e,t){let i=this.terraRig,r=i.H;if(e.stT+=t,e.flash=ze(e.flash,0,8,t),i.mat.userData.u&&(i.mat.userData.u.uFlash.value=e.flash),e.st==="rise"){let a=Math.min(1,e.stT/6),s=1-Math.pow(1-a,3);i.g.position.y=-r*1.05*(1-s),i.st="roar",i.k=Math.min(1,e.stT/6),Math.random()<t*30&&this.fx.dust({x:e.x+$(-8,8),z:e.z+$(-8,8)},3,3),Math.random()<t*12&&this.fx.debrisBurst({x:e.x+$(-6,6),y:.5,z:e.z+$(-6,6)},3,5590590,.6,9),this.fx.kick(t*3),e.stT>2.5&&!e.roared&&(e.roared=!0,this.au.play("terra_roar",{vol:1,vary:0}),this.fx.kick(1.2),this.weather.flash=1),a>=1&&(e.st="walk",e.stT=0,i.st="walk",this.ui.banner("테라",""))}else if(e.st==="walk"){let a=-e.x,s=-e.z,o=Math.hypot(a,s)||1,n=i.reachF,l=null;for(let u of[this.hero,...this.allies]){if(u.down||u.joining)continue;let c=Math.hypot(u.x-e.x,u.z-e.z);c<n+3&&(!l||c<l.d)&&(l={x:u.x,z:u.z,d:c})}if(o<n+2&&(l={x:0,z:0,d:o}),e.cd-=t,l&&e.cd<=0){e.st="windup",e.stT=0,e.sx=l.x,e.sz=l.z,i.st="windup";let u=Math.atan2(l.x-e.x,l.z-e.z)-Math.atan2(i.reachS,i.reachF),c=e.x+Math.sin(u)*i.reachF+Math.cos(u)*i.reachS,h=e.z+Math.cos(u)*i.reachF-Math.sin(u)*i.reachS;e.px=c,e.pz=h,e.yawT=u,e.warn=this.fx.ring(c,h,9,9,4,16719904,.35,!0),e.warn.hold=!0,this.au.play("terra_roar",{vol:.8,rate:1.15,vary:0}),this.au.play("terra_swing",{vol:.9,delay:2.2,vary:0})}else{let u=e.spd*(this.bigBenT>0?0:1);e.x+=a/o*u*t,e.z+=s/o*u*t,e.yaw+=di(Math.atan2(a,s),e.yaw)*(1-Math.exp(-1.2*t)),i.walk=ze(i.walk,1,2,t),i.phase+=t*u/(r*.09)*Math.PI;let c=Math.floor(i.phase/Math.PI);c!==i.lastStep&&(i.lastStep=c,this.au.play("terra_step",{vol:1,vary:.05}),this.fx.kick(.55),this.fx.dust({x:e.x+Math.cos(e.yaw)*(c%2?4:-4),z:e.z-Math.sin(e.yaw)*(c%2?4:-4)},14,3.2))}}else if(e.st==="windup")i.walk=ze(i.walk,0,3,t),i.k=Math.min(1,e.stT/3.6),e.yaw+=di(e.yawT,e.yaw)*(1-Math.exp(-2*t)),e.warn&&(e.warn.mesh.material.opacity=.25+.25*Math.sin(e.stT*10)*(e.stT/3.6)),e.stT>3.6&&(e.st="slam",e.stT=0,i.st="slam",i.k=0);else if(e.st==="slam")i.k=Math.min(1,e.stT/1.6),e.stT>.5&&!e.hit&&(e.hit=!0,this.terraImpact(e.px,e.pz),e.warn&&(e.warn.t=0,e.warn.hold=!1,e.warn=null)),e.stT>1.6&&(e.st="walk",e.stT=0,e.hit=!1,e.cd=ut.terra.rate,i.st="walk");else if(e.st==="die"){if(i.st="die",i.k=Math.min(1,e.stT/3.4),i.mat.userData.u&&(i.mat.userData.u.uGlow.value=Math.min(1.6,e.stT*.45)*(.7+.3*Math.sin(e.stT*25))),i.walk=0,Math.random()<t*16){let a=new C;i.bones[["chest","spine","head","shL","shR","hips"][Math.random()*6|0]].getWorldPosition(a);let s=a.clone().add(new C($(-1,1),$(-.3,1),$(-1,1)).normalize().multiplyScalar($(14,30)));this.fx.beam(a,s,$(.6,1.4),15000063,.25,.9),this.fx.flashLight(a.x,a.y,a.z,13421823,40,.2,40)}if(this.fx.kick(t*2),e.stT>3.6&&!e.boomed){e.boomed=!0;let a=new C;i.bones.chest.getWorldPosition(a);for(let s=0;s<6;s++)this.fx.explode({x:e.x+$(-6,6),y:$(4,26),z:e.z+$(-6,6)},6,[1,.8,.5]);this.fx.ring(e.x,e.z,2,60,1.5,16768426,.9),this.fx.kick(2),this.fx.hitstop(.12),this.weather.flash=1.5,this.fx.debrisBurst({x:e.x,y:15,z:e.z},120,3355443,1.2,22),this.fx.coinBurst({x:e.x,y:6,z:e.z},60,ut.terra.gold*Aa(this.save.grade)*this.S.goldMul,!0),i.g.visible=!1,this.scene.remove(i.g),e.dead=!0;for(let s of[...this.ens])s!==e&&this.kill(s,{from:"gear"});this.ens=this.ens.filter(s=>s!==e),this.terra=null,this.terraDead=!0,this.au.bgm(null,3),setTimeout(()=>this.terraEnding(),2500)}}(e.st!=="rise"||e.stT>0)&&(i.g.position.x=e.x,i.g.position.z=e.z),e.st!=="rise"&&(i.g.position.y=i.bob||0),i.g.rotation.y=e.yaw,xl(i,t),e.k.list.length=0},We.prototype.terraImpact=function(e,t){let i=9;this.au.play("terra_slam",{vol:1,vary:0}),this.au.play("boom_huge",{vol:.9,rate:.6}),this.fx.kick(2.2),this.fx.hitstop(.1),this.fx.explode({x:e,y:.5,z:t},4,[1,.7,.4]),this.fx.ring(e,t,1,i,.8,16747586,1),this.fx.dust({x:e,z:t},40,5),this.fx.debrisBurst({x:e,y:1,z:t},60,5590590,.6,14),this.weather.flash=.6;for(let r of[this.hero,...this.allies])if(!(r.down||r.joining)&&Math.hypot(r.x-e,r.z-t)<i)if(r===this.hero){if(r.rollT>0||r.inv>.3)continue;r.shield=0,r.hp=0,this.humans.hero.hurt(),this.ui.hurtFlash(),this.S.undying&&!r.undyUsed?(r.undyUsed=!0,r.hp=r.max*.5,r.inv=2,this.ui.toast("불사!")):this.defeat("테라의 도끼에 맞았습니다")}else this.downAlly(r);for(let r of this.world.walls)r.hp>0&&Math.hypot(Math.cos(r.a)*he-e,Math.sin(r.a)*he-t)<i+2&&(r.hp=1,this.hitWall(r,1e9,null));Math.hypot(e,t)<i+2.5&&(this.houseHp=0,this.hitHouse(1));for(let r of this.near(e,t,i))r!==this.terra&&this.hurt(r,5e4,{from:"gear",quiet:!0})},We.prototype.terraEnding=async function(){this.state="clear",this.inp.unlock(),await this.ui.dialog(E1,"",!0),this.save.terraDown=!0,this.writeSave(),this.weather.storm=0,this.weather.target=0,this.dayClear(),this.ui.banner("런던을 지켜냈다!","집으로 들어가 잠을 자세요")},xa.prototype.rebuildWalls=function(e){for(let t of this.walls)this.scene.remove(t.pivot);this.walls=[],he=e,this._walls()},xa.prototype.setExpand=function(e){let t=12+2*e;if((t!==he||!this.walls.length)&&this.rebuildWalls(t),!this.annex){let r=this.annex=new Oe,a=new ue({color:13616310,roughness:.9}),s=new ue({color:7356978,roughness:.7}),o=new Q(new Le(4,1.9,3.6),a);o.position.y=3.55;let n=new Q(new jt(3.3,1.6,4),s);n.position.y=5.3,n.rotation.y=Math.PI/4,n.scale.set(1,1,.92);let l=new Q(new Le(.9,.7,.06),this.winMat);l.position.set(0,3.6,1.81),r.userData.l2=[o,n,l];let u=[];for(let[v,g]of[[-2.35,2.15],[2.35,2.15],[-2.35,-2.15],[2.35,-2.15]]){let f=new Q(new Ke(.42,.5,4.6,8),a);f.position.set(v,2.3,g);let x=new Q(new jt(.6,1.2,8),s);x.position.set(v,5.2,g),u.push(f,x)}r.userData.l3=u;let c=new Q(new Le(3,1.6,2.8),a);c.position.y=5.3;let h=new Q(new jt(2.5,1.4,4),s);h.position.y=6.8,h.rotation.y=Math.PI/4;let d=new Q(new Ke(.05,.05,3,6),Re.gun2);d.position.set(.8,8,0);let p=new Q(new wr(1.4,.8),new ue({color:13127968,side:Ht}));p.position.set(1.5,9,0),r.userData.flag=p,r.userData.l4=[c,h,d,p];let m=[];for(let v=0;v<8;v++){let g=new Oe,f=v*Math.PI/4,x=new Q(new Ke(.9,1.1,4.2,8),new ue({color:9013641,roughness:.85}));x.position.y=2.1;let w=new Q(new jt(1.2,1.4,8),s);w.position.y=4.9,g.add(x,w),g.userData.a=f,m.push(g)}r.userData.towers=m;for(let v of["l2","l3","l4","towers"])for(let g of r.userData[v])g.traverse(f=>f.isMesh&&(f.castShadow=f.receiveShadow=!0)),r.add(g);this.house.add(r)}let i=this.annex.userData;for(let r of i.l2)r.visible=e>=1;for(let r of i.l3)r.visible=e>=2;for(let r of i.l4)r.visible=e>=3;for(let r of i.towers)r.visible=e>=4,r.position.set(Math.cos(r.userData.a+Math.PI/8)*(he+.2),0,Math.sin(r.userData.a+Math.PI/8)*(he+.2))},xa.prototype.setTheme=function(e){if(this.theme=e,e==="london"&&!this.london){let t=this.london=new Oe,i=new ue({color:5196615,roughness:1}),r=new ue({color:7357503,roughness:.95}),a=new ue({color:2236962,emissive:16760704,emissiveIntensity:.3});for(let v=0;v<70;v++){let g=Math.random()*Math.PI*2,f=78+Math.random()*40,x=6+Math.random()*10,w=10+Math.random()*26,b=new Q(new Le(x,w,x*(.7+Math.random()*.6)),Math.random()<.5?i:r);if(b.position.set(Math.cos(g)*f,w/2-1,Math.sin(g)*f),b.rotation.y=-g,t.add(b),Math.random()<.6)for(let S=0;S<4;S++){let A=new Q(new Le(1,1.4,.1),a);A.position.set(b.position.x+Math.cos(g+Math.PI)*x*.36+(Math.random()-.5)*x*.4,Math.random()*w*.8+2,b.position.z+Math.sin(g+Math.PI)*x*.36),A.rotation.y=-g+Math.PI/2,t.add(A)}}let s=new Oe,o=new ue({color:12099978,roughness:.9}),n=new Q(new Le(8,60,8),o);n.position.y=29;let l=new Q(new Vs(3,32),new ue({color:15790320,emissive:16777164,emissiveIntensity:.4}));l.position.set(0,50,4.05);let u=new Q(new jt(5.5,14,4),new ue({color:3754563,roughness:.6}));u.position.y=66,u.rotation.y=Math.PI/4,s.add(n,l,u),s.position.set(-55,0,-95),s.rotation.y=.4,t.add(s),this.bigBen=s;let c=new ue({color:13115434,roughness:.5});for(let[v,g]of[[8.5,-8],[-9,7.5]]){let f=new Q(new Le(.9,2.5,.9),c);f.position.set(v,1.25,g),t.add(f)}let h=new Oe,d=new Q(new Le(2.5,4.2,10),c);d.position.y=2.1;let p=new Q(new Le(2.55,.8,9.5),new ue({color:2236962,emissive:1118481}));p.position.y=3.2,h.add(d,p),h.position.set(30,0,24),h.rotation.set(0,.7,1.45),h.position.y=1.3,t.add(h),t.traverse(v=>v.isMesh&&(v.castShadow=v.receiveShadow=!0)),this.scene.add(t);let m=new ue({color:8418140,roughness:1,transparent:!0,opacity:.85,depthWrite:!1});for(let v=0;v<4;v++){let g=Math.PI/4+v*Math.PI/2,f=new Q(new wr(4.2,50),m);f.rotation.x=-Math.PI/2,f.rotation.z=-g+Math.PI/2,f.position.set(Math.cos(g)*40,.02,Math.sin(g)*40),t.add(f)}}this.london&&(this.london.visible=e==="london")};function B1(e){let t={storm:0,target:0,flash:0,k:0,boltT:4},i=1600,r=new Le(.015,.7,.015),a=new yt({color:11583440,transparent:!0,opacity:.45,depthWrite:!1}),s=new Gi(r,a,i);s.instanceMatrix.setUsage(ir),s.frustumCulled=!1,s.count=0,e.scene.add(s),t.drops=[];for(let o=0;o<i;o++)t.drops.push({x:$(-30,30),y:$(0,26),z:$(-30,30),v:$(26,34)});return t.mesh=s,t.mx=new Ye,t.q=new $t().setFromEuler(new vi(.12,0,.08)),t.bolts=[],t}function G1(e,t){let i=e.weather;if(!i)return;let r=Math.max(i.storm,i.target);i.k=ze(i.k,r,.6,t),i.flash=Math.max(0,i.flash-t*2.5);let a=i.k,s=e.cam.position,o=Math.round(a*i.drops.length),n=i.mx,l=new C(1,1,1),u=new C;for(let c=0;c<o;c++){let h=i.drops[c];h.y-=h.v*t,h.y<0&&(h.y+=26,h.x=$(-30,30),h.z=$(-30,30),Math.random()<.05&&e.fx.add.add(s.x+h.x,.05,s.z+h.z,0,.6,0,.25,.7,.75,.85,.5,.05,.02)),u.set(s.x+h.x,h.y,s.z+h.z),n.compose(u,i.q,l),i.mesh.setMatrixAt(c,n)}if(i.mesh.count=o,i.mesh.instanceMatrix.needsUpdate=!0,i.storm>.5&&(i.boltT-=t,i.boltT<=0)){i.boltT=$(2.5,7);let c=$(0,6.28),h=$(25,70),d=s.x+Math.cos(c)*h,p=s.z+Math.sin(c)*h,m=new C(d+$(-5,5),70,p+$(-5,5));for(let v=1;v<=9;v++){let g=new C(d+$(-3,3)*(1-v/9),70-v*70/9,p+$(-3,3)*(1-v/9));e.fx.beam(m,g,.35,15265535,.28,1),e.fx.beam(m,g,.9,9083903,.22,.35),m=g}i.flash=1,e.fx.flashLight(d,20,p,13421823,60,.3,120),e.au.play("thunder",{vol:.8,delay:Math.min(1.5,h/60),vary:.1})}if(!i.rainSnd&&a>.15&&e.au.ctx&&e.au.buf.rain){let c=e.au.ctx.createBufferSource(),h=e.au.ctx.createGain();c.buffer=e.au.buf.rain,c.loop=!0,h.gain.value=0,c.connect(h),h.connect(e.au.sfxBus),c.start(),i.rainSnd={src:c,gn:h}}i.rainSnd&&(i.rainSnd.gn.gain.value=a*.5)}var H1=xa.prototype.setTime;xa.prototype.setTime=function(e,t,i=0){H1.call(this,e,t,i);let r=this.theme==="london"?1:0,a=this.stormK||0,s=this.flashK||0;if(r||a){let o=new Se(7305088),n=new Se(2501683),l=.35*r+.55*a;this.skyU.top.value.lerp(a?n:o,l),this.skyU.bot.value.lerp(o,l*.9),this.skyU.sunCol.value.multiplyScalar(1-.6*l),this.scene.fog.color.lerp(o.clone().lerp(n,a),l),this.scene.fog.near=45-10*a,this.scene.fog.far=110+40*r+60*a,this.sun.intensity*=1-.45*l,this.hemi.intensity*=1-.25*l}else this.scene.fog.near=45,this.scene.fog.far=110;s>0&&(this.skyU.top.value.lerp(new Se(14673663),s*.7),this.skyU.bot.value.lerp(new Se(16777215),s*.6),this.hemi.intensity+=s*2.5,this.scene.fog.color.lerp(new Se(13160703),s*.5))};function V1(e){let t=new Dh;t.background=new Se(1709072);let i=new Q(new wr(9,8),new ue({color:7360558,roughness:.85}));i.rotation.x=-Math.PI/2,t.add(i);let r=new ue({color:12955280,roughness:.95}),a=new ue({color:6047273,roughness:.8});for(let[x,w,b,S]of[[9,0,-4,0],[8,-4.5,0,Math.PI/2],[8,4.5,0,-Math.PI/2]]){let A=new Q(new wr(x,3.2),r);A.position.set(w,1.6,b),A.rotation.y=S,t.add(A);let M=new Q(new Le(x,.18,.05),a);M.position.set(w,.09,b),M.rotation.y=S,t.add(M)}let s=new Q(new Le(1.6,1.1,.05),new ue({color:1715556,emissive:e.save.cycle===2?1450314:1186880,emissiveIntensity:1}));s.position.set(-1.6,1.8,-3.97),t.add(s),t.userData.win=s;let o=new Q(new Le(1.75,1.25,.04),a);o.position.set(-1.6,1.8,-3.99),t.add(o);let n=new Oe,l=new ue({color:8015666,roughness:.7}),u=new Q(new Ke(1.1,1.1,.08,24),l);u.position.y=.72;let c=new Q(new Ke(.08,.12,.7,10),l);c.position.y=.36,n.add(u,c);let h=new Q(new Ke(.22,.2,.26,16),Re.white);h.position.y=.9,n.add(h);let d=new Q(new kt(.1,10,8),new ue({color:16771264,emissive:16760896,emissiveIntensity:2}));d.position.set(0,2.6,0),t.add(d),t.add(n);let p=new Q(new Le(1.6,.45,2.2),new ue({color:5072298,roughness:.9}));p.position.set(3.2,.25,-2.6),t.add(p);let m=new Q(new Le(1.4,1.8,.4),l);m.position.set(3.5,.9,1.2),t.add(m),t.add(new uu(16767936,3815448,.55));let v=new qs(16757600,22,12,1.4);v.position.set(0,2.5,.3),v.castShadow=!1,t.add(v),t.userData.lamp=v;let g=new qs(16742450,6,6,2);g.position.set(-3.6,.6,-2.8),t.add(g),t.userData.fire=g;let f=new xi(45,1,.05,60);return{s:t,cam:f,seats:[],placed:[]}}We.prototype.renderInterior=function(e){let t=this.interior||(this.interior=V1(this));if(!t.on){t.on=!0,t.t=0;let r=["hero",...this.allies.map(a=>a.id)].filter(a=>this.humans[a]);t.placed=r.map((a,s)=>{let o=this.humans[a],n=s/r.length*Math.PI*2+.4,l=1.75;return t.s.add(o.group),o.group.visible=!0,o.group.position.set(Math.cos(n)*l,0,Math.sin(n)*l),o.group.rotation.y=Math.atan2(-Math.cos(n),-Math.sin(n)),o.sit=1,o.vel.set(0,0,0),o.down=0,o.downTgt=0,o.mesh.visible=!0,o.mat.transparent=!1,o.mat.opacity=1,o.mat.depthWrite=!0,{id:a,h:o}}),this.heroGun&&(this.heroGun.visible=!1),this.vm&&(this.vm.visible=!1)}t.t+=e;for(let r of t.placed)r.h.update(Math.min(.05,e)),W1(r.h,t.t);t.s.userData.fire.intensity=5+Math.sin(t.t*9)*1.2+Math.sin(t.t*23)*.6;let i=t.t*.06+.5;t.cam.aspect=this.W/this.H,t.cam.fov=this.W/this.H<1.5?55:45,t.cam.updateProjectionMatrix(),t.cam.position.set(Math.sin(i)*4.2,2.5+Math.sin(t.t*.3)*.1,Math.cos(i)*4.2+.6),t.cam.lookAt(0,.9,0),this.r.render(t.s,t.cam)},We.prototype.leaveInterior=function(){let e=this.interior;if(!(!e||!e.on)){e.on=!1;for(let t of e.placed)this.scene.add(t.h.group),t.h.sit=0,t.h.group.visible=!1;this.heroGun&&(this.heroGun.visible=!0)}};function W1(e,t){let i=e.b,r=e.H;i.hips.position.y=e.hipY-.27*r;for(let a of["L","R"])i["uleg"+a].rotation.x=-1.45,i["lleg"+a].rotation.x=1.45,i["foot"+a].rotation.x=0;i.spine.rotation.x=.08+.03*Math.sin(t*.8+r),i.head.rotation.y=.25*Math.sin(t*.37+r*3),i.head.rotation.x=.06*Math.sin(t*.5+r),e.tilt.rotation.x=0,e.tilt.position.set(0,0,0)}var Ml={};async function dn(e){if(Ml[e])return Ml[e];let t=await(await fetch(`assets/m/${e}.json`)).json(),i=atob(t.b64),r=new Uint8Array(i.length);for(let v=0;v<i.length;v++)r[v]=i.charCodeAt(v);let a=r.buffer,s=new Uint32Array(a,0,4),o=s[0],n=s[1],l=s[2]===1,u=16,c=new Float32Array(a,u,o*3);u+=o*12;let h=new Float32Array(a,u,o*3);u+=o*12;let d=new Float32Array(a,u,o*2);u+=o*8;let p=l?new Uint32Array(a,u,n):new Uint16Array(a,u,n),m=new Xt;return m.setAttribute("position",new lt(c.slice(),3)),m.setAttribute("normal",new lt(h.slice(),3)),m.setAttribute("uv",new lt(d.slice(),2)),m.setIndex(new lt(p.slice(),1)),Ml[e]={geo:m}}We.prototype.ensure=async function(){let e=this.save,t=e.cycle||1,i={},r={},a=[],s=t===2||e.joined.includes("napoleon")||t===1&&this.allBought(),o=t===2?bd:s?["napoleon"]:[];o=o.filter(u=>!this.humans[u]);let n=t===2&&this.isTerraDay()&&!this.terraRig,l=t===2&&!this.kinds.budge;if(!(!o.length&&!n&&!l)){this.ui.toast("새 모델을 불러오는 중...");for(let u of o)a.push(Qs(ai[u].model).then(c=>i[ai[u].model]=c));if(o.includes("napoleon")&&a.push(dn("napoleon_staff").then(u=>r.napoleon_staff=u)),o.includes("tiglers")&&a.push(dn("tiglers_wl").then(u=>r.tiglers_wl=u),dn("tiglers_wr").then(u=>r.tiglers_wr=u)),l)for(let u of["melo","seka","wild","luna","jet","aspect"])a.push(Qs(u).then(c=>i[u]=c));n&&a.push(Qs("terra").then(u=>i.terra=u),dn("terra_axe").then(u=>i.terra_axe=u),F1().then(u=>i.terra_skin=u)),await Promise.all(a);for(let u of o){let c=N1(u,i,r);this.humans[u]=c,this.scene.add(c.group)}if(l){let u=I1(i,this.timeU);for(let[c,h]of Object.entries(u))this.kinds[c]=h,this.scene.add(h.mesh)}n&&(this.terraRig=Cd(i));try{this.r.compile(this.scene,this.cam)}catch{}}},We.prototype.allBought=function(){let e=new Set(this.save.bought);return this.nodes.every(t=>e.has(t.id))},We.prototype.isTerraDay=function(){return(this.save.cycle||1)===2&&!this.save.terraDown&&this.allBought()};var Ld=We.prototype.startDay;We.prototype.startDay=function(){this._busy||(this._busy=!0,this.ensure().then(()=>{this._busy=!1;let e=this.save.cycle||1;on(e,this.save),this.nodes=is(e),this.leaveInterior();for(let[i,r]of Object.entries(this.humans))i!=="hero"&&(r.group.visible=!1);let t=this.stats();this.world.setTheme(e===2?"london":"base"),this.world.setExpand(e===2?Math.min(4,t.expand||0):0),this.world.house.scale.setScalar(1),this.xg&&this.scene.remove(this.xg),this.xg=new Oe,this.scene.add(this.xg),this.X={},this.terraDay=this.isTerraDay(),this.terraTalked=!1,this.terra=null,this.terraDead=!1,this.terraRig&&(this.terraRig.g.visible=!1),this.weather||(this.weather=B1(this)),this.weather.storm=0,this.weather.target=this.terraDay?.55:e===2&&Math.random()<.3?.35:0,this.weather.boltT=4,this.stars&&this.stars.forEach(i=>this.scene.remove(i.m)),this.stars=[],this.potionT=0,Ld.call(this),this.setupExtras(),e===2&&this.ui.banner(`런던 ${this.save.day}일차`,this.terraDay?"":`등급 ${ki[this.save.grade]||this.save.grade}`)}).catch(e=>{this._busy=!1,console.error(e),Ld.call(this)}))};var X1=We.prototype.stats;We.prototype.stats=function(){let e=X1.call(this);return e.mineCarpet&&(e.mines*=2),e.jetRoll&&(e.rollDist+=.6),e};var j1=We.prototype.makeSchedule;We.prototype.makeSchedule=function(e){if((this.save.cycle||1)!==2)return j1.call(this,e);let t=this.save.grade,i=this.S||{},r=b1.filter(g=>ml[g]<=t&&gl[g]>0),a=r.reduce((g,f)=>ml[f]>ml[g]?f:g,"melo"),s=!(this.save.seen||[]).includes(a),o=r.reduce((g,f)=>g+gl[f],0),n=()=>{if(s&&a!=="melo"&&Math.random()<.4)return a;let g=Math.random()*o;for(let f of r)if(g-=gl[f],g<=0)return f;return"melo"},l=[2,0,4,6,1,3,5,7],u=l.slice(0,Math.min(8,e.dirs+(i.hordeDir||0))),c=()=>u[Math.random()*u.length|0],h=[],d=Math.round(e.n*(1+(i.horde||0))*(this.terraDay?1.5:1)),p=Math.round(d*.72),m=d-p;[.1,.12,.13,.15,.18,.22].forEach((g,f)=>{let x=Math.round(p*g/.9*(1+(i.waveMul||0))*(f===5?1+(i.duskMul||0):1));for(let w=0;w<x;w++)h.push({t:f*30+1+$(0,5),type:n(),dir:c()})});for(let g=0;g<m;g++)h.push({t:$(4,176),type:n(),dir:c()});if(i.packs){let g=h.length;for(let f=0;f<g;f++)if(Math.random()<i.packs){let x=h[f];x.pack=!0;let w=(i.packBig?5+i.packBig*2:2)+(Math.random()*3|0);for(let b=0;b<w;b++)h.push({t:x.t+$(0,.8),type:x.type,dir:x.dir,pack:!0})}}let v=(g,f,x)=>{for(let w=0;w<f;w++){let b=15+140*(w+.5)/f+$(-4,4),S=c();for(let A=0;A<x;A++)h.push({t:b+$(0,1.5),type:g,dir:S,pack:!0})}};if(i.meloRush&&v("melo",i.meloRush,30),i.sekaRush&&v("seka",i.sekaRush,20),i.budgeRush&&r.includes("budge")&&v("budge",i.budgeRush,15),i.kemelRush&&r.includes("kemel")&&v("kemel",i.kemelRush,8),t>=7){let g=Math.max(12,30-(t-7)*1.4);for(let f=60;f<172;f+=g)h.push({t:f+$(-3,3),type:"aspect",dir:c()})}if(t>=12){let g=1+Math.floor((t-12)/4)+(this.terraDay?1:0);for(let f=0;f<g;f++)h.push({t:115+f*14+$(0,6),type:"fusion",dir:c()})}if(this.terraDay)for(let g=180;g<600;g+=.45)h.push({t:g,type:n(),dir:c()});return this.save.seen=Array.from(new Set([...this.save.seen||[],...r])),h.sort((g,f)=>g.t-f.t)},We.prototype.updIntro=function(e){if(this.introT+=e,this.introT>2.6&&this.state==="intro"){let t=this.save,i=()=>{this.state="intro",this.introT=3};if(!t.storySeen){this.inp.unlock(),this.state="story",this.ui.dialog(Ul,"",!0).then(()=>{t.storySeen=!0,this.writeSave(),i()});return}if((t.cycle||1)===2&&!t.story2Seen){this.inp.unlock(),this.state="story",this.ui.dialog(w1,"",!0).then(()=>{t.story2Seen=!0,this.writeSave(),i()});return}if((t.cycle||1)===1&&!t.napVisit&&this.allBought()&&this.humans.napoleon){t.napVisit=!0,this.writeSave(),this.napoleonVisit();return}if(this.terraDay&&!this.terraTalked){this.terraTalked=!0,this.inp.unlock(),this.state="story",(async()=>{for(let[r,a]of T1){let s=this.allies.find(o=>ai[o.id]&&(ai[o.id].short||ai[o.id].name)===r);s&&s.h.play("cheer",1.2),await this.ui.dialog([a],r)}this.au.play("thunder",{vol:.8}),i()})();return}if(t.pendingJoin.length){this.startJoin(t.pendingJoin.shift());return}this.beginFight()}};var q1=We.prototype.beginFight;We.prototype.beginFight=function(){q1.call(this),this.terraDay&&this.ui.toast("끝없이 몰려옵니다. 버티세요!",!0)},We.prototype.startJoin=function(e,t={}){let i=this.humans[e],r=ai[e],a=this.hero;this.state="join",this.inp.unlock(),t.noSave||(this.save.joined.push(e),this.writeSave());let s=r.hp*this.S.allyHp,o=Math.atan2(a.x,a.z)+$(-.5,.5),n=11,l={id:e,d:r,h:i,x:a.x+Math.sin(o)*n,z:a.z+Math.cos(o)*n,yaw:o+Math.PI,vx:0,vz:0,hp:s,max:s,down:!1,cd:1,tgt:null,tgtT:0,hist:[],delay:$(.2,.5),wob:$(0,6),frenzy:0,inv:0,healT:6,reviveT:0,joining:!0},u=he+13,c=Math.hypot(l.x,l.z);c>u&&(l.x*=u/c,l.z*=u/c),i.down=0,i.downTgt=0,i.group.visible=!0,this.allies.push(l),this.joinA=l,this.joinT=0,this.joinTalk=!1,this.joinDone=t.done||null,this.au.bgm("title",1),this.ui.toast(`${r.name} (${r.role})`);let[h,d]=this.joinCam();this.camPos.copy(h),this.camLook.copy(d)},We.prototype.joinCam=function(){let e=this.joinA,t=this.hero,i=e.x-t.x,r=e.z-t.z,a=Math.hypot(i,r)||1,s=i/a,o=r/a;if(a>3.2){let l=new C(t.x-s*2.6+o*1.3,2.3,t.z-o*2.6-s*1.3),u=new C(e.x,1.35,e.z);return[l,u,5]}let n=new C((t.x+e.x)/2,1.2,(t.z+e.z)/2);return[n.clone().add(new C(o*4.2-s*.8,1.9,-s*4.2-o*.8)),n,4]},We.prototype.updJoin=function(e){let t=this.joinA,i=this.hero;this.joinT+=e;let r=i.x+1.6,a=i.z+1.6,s=r-t.x,o=a-t.z,n=Math.hypot(s,o);n>.5?(t.vx=s/n*3.4,t.vz=o/n*3.4,t.yaw=Math.atan2(s,o)):(t.vx=t.vz=0,t.yaw+=di(Math.atan2(i.x-t.x,i.z-t.z),t.yaw)*.1),t.x+=t.vx*e,t.z+=t.vz*e,i.yaw+=di(Math.atan2(t.x-i.x,t.z-i.z),i.yaw)*.08,i.vx=i.vz=0,this.syncHuman(i,e),n<=.5&&!this.joinTalk&&(this.joinTalk=!0,t.h.play("wave",1.2),this.ui.dialog(xn[t.id],t.d.short||t.d.name).then(()=>{if(this.joinTalk=!1,this.joinDone)return this.joinDone(t);t.joining=!1,this.au.play("grade_up",{vol:.6}),this.ui.toast(`${t.d.short||t.d.name} 합류!`),this.save.pendingJoin.length?this.startJoin(this.save.pendingJoin.shift()):this.beginFight()}))},We.prototype.napoleonVisit=function(){this.startJoin("napoleon",{noSave:!0,done:async e=>{let t=Te("askY"),i=Te("askN"),r=t.textContent,a=i.textContent;t.textContent="수락",i.textContent="거절";let s=await this.ui.ask(S1);t.textContent="프레스티지",i.textContent="취소";let o=s&&await this.ui.ask(Sd);if(t.textContent=r,i.textContent=a,o)return this.doPrestige();e.joining=!1,this.save.joined.push("napoleon"),this.save.prestigeReady=!0,Ir.includes("napoleon")||Ir.push("napoleon"),this.writeSave(),await this.ui.dialog(["좋소. 그럼 당분간 여기서 함께 싸우겠소.","마음이 바뀌면 언제든 말하시오. 성장 트리 오른쪽 위의 '프레스티지'를 누르면 되오."],"나폴레옹"),this.au.play("grade_up",{vol:.6}),this.ui.toast("나폴레옹 합류!"),this.beginFight()}})},We.prototype.doPrestige=function(){let e=this.save;this.save=Object.assign(es(),{settings:e.settings,bestCombo:e.bestCombo,totalKills:e.totalKills,cycle:2,storySeen:!0,story2Seen:!1,joined:["napoleon"],prestiged:1}),this.writeSave(),on(2,this.save),this.nodes=is(2),this.state="prestige",this.inp.unlock(),this.ui.hudShow(!1),this.ui.prompt(null),this.au.bgm(null,1),this.ui.fade(!0),setTimeout(()=>{this.au.play("grade_up",{vol:1,rate:.8}),this.au.play("boom_huge",{vol:.6,rate:.7}),this.ui.banner("프레스티지","런던으로"),setTimeout(()=>{this.ui.fade(!1),this.startDay()},2600)},900)},We.prototype.prestigeFromTree=async function(){if(!await this.ui.ask(Sd))return;let e=this.save;this.save=Object.assign(es(),{settings:e.settings,bestCombo:e.bestCombo,totalKills:e.totalKills,cycle:2,storySeen:!0,story2Seen:!1,joined:["napoleon"],prestiged:1}),this.writeSave(),on(2,this.save),this.nodes=is(2),this.au.play("grade_up",{vol:1,rate:.8}),this.ui.banner("프레스티지","런던으로"),setTimeout(()=>Te("btnNext").click(),900)};var Y1=Mn.prototype.treeTop;Mn.prototype.treeTop=function(e){Y1.call(this,e);let t=Te("btnPrestige");t&&(t.classList.toggle("gone",!((e.save.cycle||1)===1&&e.save.prestigeReady)),t.onclick=()=>e.prestigeFromTree()),(e.save.cycle||1)===2&&(Te("tDay").textContent=`런던 ${e.save.day}일차 아침으로`)};var St=(e,t,i=0,r=0,a=0)=>{let s=new Q(e,t);return s.position.set(i,r,a),s.castShadow=!0,s};We.prototype.densest=function(e,t,i,r=3){let a=null,s=0,o=0;for(let n of this.ens){if(n.hp<=0||n.type==="terra"||Math.hypot(n.x-e,n.z-t)>i||++o>40)continue;let l=this.near(n.x,n.z,r).length;l>s&&(s=l,a=n)}return a},We.prototype.setupExtras=function(){let e=this.S,t=this.xg,i=this.X;i.gren=3,i.met=8,i.bolt=5,i.bus=10,i.taxi=8,i.ben=60,i.bh=20,i.sh=2,i.can=3,i.sn=2,i.wt=2,i.dep=30,i.bridge=45,i.orb=0,i.kills=0,i.orbit=[60,110,160],i.c4=e.c4||0,i.ghosts=[],i.wind=!1,i.refill=[],e.mineRefill&&i.refill.push(90),e.mineRefill>1&&i.refill.push(45,135),i.orbs=[];for(let n=0;n<(e.orbs||0);n++){let l=Xr("orb");t.add(l),i.orbs.push({m:l,a:n/e.orbs*Math.PI*2,hit:0})}i.saws=[];let r=new Ke(.65,.65,.08,12),a=new ue({color:13421772,metalness:1,roughness:.25});for(let n=0;n<(e.saws||0);n++){let l=St(r,e.sawFire?new ue({color:16744448,emissive:16733440,emissiveIntensity:.8,metalness:1}):a);t.add(l),i.saws.push({m:l,a:n/e.saws*Math.PI*2})}if(i.pits=[],e.pits)for(let n=0;n<4;n++){let l=Math.PI/4+n*Math.PI/2,u=he+5,c=e.pits>1?2:1.4,h=new Q(new Vs(c,20),new yt({color:657930}));h.rotation.x=-Math.PI/2,h.position.set(Math.cos(l)*u,.04,Math.sin(l)*u),t.add(h),i.pits.push({x:h.position.x,z:h.position.z,r:c})}if(e.laserFence){let n=new Q(new Vr(he+1.3,.05,4,160),new yt({color:16725056}));n.rotation.x=Math.PI/2,n.position.y=.6,t.add(n),i.fence=n}i.lasers=[],i.teslas=[],i.guards=[];let s=(n,l,u)=>Array.from({length:n},(c,h)=>[Math.cos(u+h/n*Math.PI*2)*l,Math.sin(u+h/n*Math.PI*2)*l]);if(s(e.laserT||0,6.2,1.1).forEach(([n,l])=>{let u=new Oe;u.add(St(new Ke(.45,.6,.8,10),bt.dark,0,.4,0),St(new kt(.35,12,10),new ue({color:6346751,emissive:2263295,emissiveIntensity:1}),0,1.05,0)),u.position.set(n,0,l),t.add(u),i.lasers.push({x:n,z:l,cd:$(0,1)})}),s(e.tesla||0,7.4,.2).forEach(([n,l])=>{let u=new Oe;u.add(St(new Ke(.25,.4,2.4,8),bt.mid,0,1.2,0),St(new Vr(.45,.08,6,16),new ue({color:13207039,metalness:1}),0,2.2,0),St(new kt(.3,10,8),new yt({color:12103935}),0,2.6,0)),u.children[1].rotation.x=Math.PI/2,u.position.set(n,0,l),t.add(u),i.teslas.push({x:n,z:l,cd:$(0,1)})}),s(e.guards||0,4.2,2.6).forEach(([n,l])=>{let u=new Oe,c=new ue({color:12597547}),h=new ue({color:1118481});u.add(St(new Ke(.32,.36,1.1,10),c,0,.55,0),St(new Ke(.26,.3,.75,12),h,0,1.45,0),St(new Ke(.04,.04,.9,6),bt.dark,.25,1.1,.3)),u.children[2].rotation.x=Math.PI/2,u.position.set(n,0,l),t.add(u),i.guards.push({x:n,z:l,cd:$(0,1),m:u})}),e.sniperTower){let n=St(new Ke(.35,.5,2.6,8),bt.mid,0,7.6,0);t.add(n),i.sniper={cd:1}}if(i.c4s=[],i.c4)for(let n=0;n<8;n++){let l=n*Math.PI/4,u=St(new Le(.6,.3,.4),new ue({color:5592405,emissive:16711680,emissiveIntensity:.4}),Math.cos(l)*(he+3.5),.15,Math.sin(l)*(he+3.5));t.add(u),i.c4s.push({m:u,x:u.position.x,z:u.position.z,live:!0})}let o=this.humans.hero.mat;if(o.emissive&&o.emissive.setHex(e.exo?1714482:0),o.emissiveIntensity=e.exo?.6:1,o.metalness=e.exo?.6:.05,this.humans.hero.group.scale.setScalar(e.exo?1.08:1),e.shoulder||e.shoulderCannon){let n=new Oe;n.add(St(new Le(.22,.18,.34),bt.dark,0,0,0)),e.shoulderCannon&&n.add(St(new Ke(.06,.06,.5,8),bt.mid,.05,.08,.2).rotateX(Math.PI/2)),i.pod&&i.pod.parent&&i.pod.parent.remove(i.pod),i.pod=n;let l=this.humans.hero.info.j.chest;n.position.set(-.2,.32*this.humans.hero.H/1.78,-.12),this.humans.hero.b.chest.add(n)}else this.humans.hero.b.chest.children.filter(n=>n.userData.pod).forEach(n=>n.parent.remove(n));i.pod&&(i.pod.userData.pod=!0)},We.prototype.updExtra=function(e){let t=this.S,i=this.X,r=this.hero,a=this.t,s=this.state==="day";if(!i)return;z1(this,e),U1(this,e),k1(this,e),this.updEnemyShots(e),this.weather&&(this.weather.storm=this.terra?1:this.weather.storm,G1(this,e),this.world.stormK=this.weather.k,this.world.flashK=this.weather.flash),this.bigBenT=Math.max(0,(this.bigBenT||0)-e);let o=t.slowAura?t.slowWide?12:6:0;for(let h of this.ens)h.def.gun&&this.sinepGun(h,e),h.def.limp&&(h.roll=Math.sin(h.phase*.5)*.14*h.run+.05,h.bob+=Math.max(0,Math.sin(h.phase*.5))*.25*h.run),o&&h.type!=="terra"&&Math.hypot(h.x-r.x,h.z-r.z)<o&&(h.slow=Math.min(h.slow,1-t.slowAura)),t.rainSlow&&h.type!=="terra"&&(h.slow=Math.min(h.slow,1-t.rainSlow)),t.fog&&(h.cd+=e*t.fog),h.frozen>0&&(h.frozen-=e,h.flash=Math.max(h.flash,.25));if(this.terraDay&&s&&a>150&&!this.terra&&!this.terraDead&&this.terraSpawn(),this.terraCam=Math.max(0,(this.terraCam||0)-e),!s)return;let n=t.dmgMul,l=Math.sqrt(this.plan.scale);if(t.grenade&&(i.gren-=e)<=0){i.gren=8*Math.pow(.65,t.grenadeFast||0);let h=1+(t.grenadeN||0);for(let d=0;d<h;d++){let p=this.densest(r.x,r.z,24)||this.nearest(r.x,r.z,24);if(!p)break;let m=p.x+(d?$(-3,3):0),v=p.z+(d?$(-3,3):0),g=3*(1+.5*(t.grenadeBig||0)),f=70*(1+(t.grenadeDmg||0))*n*(1+(t.boomAll||0));this.lob(Er.shell(),new C(r.x,1.6,r.z),{x:m,y:.2,z:v},.7,3,x=>{if(this.blast(x.x1,x.z1,g,f,"hero",{boom:1,kb:t.grenadeKb}),t.napalm&&this.addFire(x.x1,x.z1,g*.8,4,30*t.napalm),t.grenadeCluster)for(let w=0;w<4*t.grenadeCluster;w++){let b=x.x1+$(-4,4),S=x.z1+$(-4,4);setTimeout(()=>this.state==="day"&&this.blast(b,S,g*.55,f*.4,"hero",{boom:1}),150+w*70)}},10)}this.au.play("throw",{vol:.5})}if(t.orbital&&i.orbit.length&&a>i.orbit[0]){i.orbit.shift();let h=this.densest(0,0,50,5);if(h){let d=h.x,p=h.z,m=this.fx.ring(d,p,9,9,2.2,16729156,.35,!0);m.hold=!0,this.au.play("whistle",{vol:.9,rate:.7}),this.ui.toast("궤도 폭격!"),setTimeout(()=>{m.hold=!1,m.t=0,this.state==="day"&&(this.fx.beam(new C(d,80,p),new C(d,0,p),3,16773344,.4,1),this.blast(d,p,9,1500*n*l,"hero",{boom:1}),this.fx.kick(1.2),this.au.play("boom_huge",{vol:1}))},2200)}}for(let h of i.orbs){h.a+=e*2.2*(t.orbFast?2:1),h.hit-=e;let d=r.x+Math.cos(h.a)*2.1,p=r.z+Math.sin(h.a)*2.1;if(h.m.position.set(d,.55,p),h.hit<=0)for(let m of this.near(d,p,.6))m.def.fly||(this.hurt(m,28*(1+(t.orbDmg||0))*n,{from:"hero",quiet:!0,noNum:!0}),h.hit=.2)}if(t.meteor&&(i.met-=e)<=0){i.met=15;for(let h=0;h<(t.meteor>1?3:1);h++){let d=this.densest(r.x,r.z,30)||this.nearest(r.x,r.z,30);if(!d)break;let p=d.x+$(-2,2),m=d.z+$(-2,2),v=3.5*(t.meteorBig?1.5:1),g=this.fx.ring(p,m,v,v,1.2,9116415,.3,!0);g.hold=!0,setTimeout(()=>{g.hold=!1,g.t=0,this.state==="day"&&(this.fx.beam(new C(p-6,30,m-6),new C(p,0,m),1.2,9116415,.3,1),this.blast(p,m,v,260*n*(t.meteorBig?2:1),"hero",{boom:1,color:[.7,.4,1]}))},1200+h*250)}}if(t.darkBolt&&(i.bolt-=e)<=0){i.bolt=10*(t.darkBoltFast?.5:1);let h=null;for(let d of this.ens)Math.hypot(d.x-r.x,d.z-r.z)<35&&(!h||d.hp>h.hp)&&(h=d);if(h){let d=[h],p=220*(1+(t.darkBoltDmg||0))*n;if(t.darkBolt>1)for(let v of this.near(h.x,h.z,7))d.length<5&&!d.includes(v)&&d.push(v);let m=new C(h.x,30,h.z);for(let v of d){let g=new C(v.x,(v.def.fly?v.y:0)+v.def.hitY,v.z);this.fx.zap(m,g,7807999,.12),this.hurt(v,p,{from:"hero",crit:v===h}),m=g}this.au.play("zap",{vol:.7,rate:.6}),this.au.play("thunder",{vol:.35,rate:1.4})}}if(t.blackHole&&(i.bh-=e)<=0){i.bh=30;let h=this.densest(r.x,r.z,35,5);if(h){let d=new Q(new kt(1.2,20,14),new yt({color:0})),p=this.fx.ring(h.x,h.z,9,1,4,9116415,.6);d.position.set(h.x,1.4,h.z),this.xg.add(d),i.hole={x:h.x,z:h.z,t:4,m:d},this.au.play("magic",{vol:1,rate:.5})}}if(i.hole){let h=i.hole;h.t-=e,h.m.scale.setScalar(1+.2*Math.sin(this.timeU.value*20));for(let d of this.near(h.x,h.z,9)){if(d.type==="terra")continue;let p=h.x-d.x,m=h.z-d.z,v=Math.hypot(p,m)||1;d.x+=p/v*Math.min(v,7*e),d.z+=m/v*Math.min(v,7*e),(i.hole.tick=(i.hole.tick||0)-e)<=0&&this.hurt(d,40*n,{from:"hero",quiet:!0,noNum:!0})}i.hole.tick<=0&&(i.hole.tick=.25),h.t<=0&&(this.xg.remove(h.m),this.blast(h.x,h.z,5,400*n,"hero",{boom:1,color:[.6,.3,1]}),i.hole=null)}for(let h of i.ghosts){h.t-=e;let d=this.nearest(h.x,h.z,20);if(d){let p=d.x-h.x,m=d.z-h.z,v=Math.hypot(p,m)||1;v>1.2?(h.x+=p/v*6*e,h.z+=m/v*6*e):(h.cd-=e,h.cd<=0&&(h.cd=.5,this.hurt(d,35*n,{from:"ally",quiet:!0}),this.fx.sparks({x:d.x,y:1,z:d.z},5,[.7,.5,1],4))),h.m.rotation.y=Math.atan2(p,m)}h.m.position.set(h.x,.1+Math.sin(this.timeU.value*4+h.x)*.1,h.z),h.m.children.forEach(p=>p.material.opacity=Math.min(.55,h.t*.3)),h.t<=0&&this.xg.remove(h.m)}if(i.ghosts=i.ghosts.filter(h=>h.t>0),t.shoulder&&(i.sh-=e)<=0){i.sh=t.shoulderFast?2.5:4;let h=2*t.shoulder,d=[...this.ens].filter(p=>Math.hypot(p.x-r.x,p.z-r.z)<26).sort((p,m)=>Math.hypot(p.x-r.x,p.z-r.z)-Math.hypot(m.x-r.x,m.z-r.z));for(let p=0;p<h&&d.length;p++){let m=d[p%d.length],v=55*(1+(t.shoulderDmg||0))*n;setTimeout(()=>{this.state==="day"&&(this.lob(Er.missile(),new C(r.x-.2,2,r.z),{x:m.x,y:(m.def.fly?m.y:0)+.4,z:m.z},.55,2.2,g=>{if(this.blast(g.x1,g.z1,2,v,"hero",{boom:1,air:!0,quiet:1}),t.shoulderFire&&this.addFire(g.x1,g.z1,1.6,3,25),t.shoulderCluster)for(let f=0;f<3;f++)this.blast(g.x1+$(-2,2),g.z1+$(-2,2),1.3,v*.4,"hero",{boom:1,quiet:1})},0,!0),this.au.play("missile",{vol:.3}))},p*90)}}if(t.shoulderCannon&&(i.can-=e)<=0){i.can=3;let h=this.camYaw,d=Math.sin(h),p=Math.cos(h),m=new C(r.x+d,2,r.z+p),v=new C(r.x+d*40,1.2,r.z+p*40);this.fx.beam(m,v,.45,6346751,.35,.9),this.au.play("rail",{vol:.5}),this.fx.kick(.15);for(let g of[...this.ens]){let f=g.x-r.x,x=g.z-r.z,w=f*d+x*p;w>0&&w<40&&Math.abs(f*p-x*d)<g.def.hitR+.8&&this.hurt(g,240*n,{from:"hero",kx:d,kz:p,kb:6})}}let u=this.dusk&&t.busNight;if(t.bus&&(i.bus-=e)<=0){i.bus=t.busParade?12:(t.busFast?18:25)*(u?.5:1);let h=t.busParade?[0,1,2,3,4,5,6,7]:Array.from({length:1+(t.busN||0)},()=>Math.random()*8|0);for(let d of new Set(h))this.spawnBus(d*Math.PI/4)}for(let h of i.buses||[])this.updBus(h,e);if(i.buses&&(i.buses=i.buses.filter(h=>!h.dead)),t.taxi&&(i.taxi-=e)<=0){i.taxi=t.taxiFast?7.5:15;for(let h=0;h<t.taxi;h++)this.spawnTaxi(h*Math.PI*2/t.taxi)}for(let h of i.taxis||[])this.updTaxi(h,e);if(i.taxis&&(i.taxis=i.taxis.filter(h=>!h.dead)),t.bridge&&(i.bridge-=e)<=0){i.bridge=60;let h=(Math.random()*8|0)*Math.PI/4,d=Math.cos(h)*(he+14),p=Math.sin(h)*(he+14),m=St(new Le(4,1,26),new ue({color:8421504,roughness:.9}));m.rotation.y=-h+Math.PI/2,m.position.set(d,30,p),this.xg.add(m),i.slab={m,a:h,x:d,z:p,t:0},this.au.play("whistle",{vol:.8,rate:.5})}if(i.slab){let h=i.slab;if(h.t+=e,h.m.position.y=Math.max(.5,30-h.t*h.t*25),h.m.position.y<=.5&&!h.hit){h.hit=!0,this.au.play("boom_huge",{vol:.9}),this.fx.kick(1),this.fx.dust({x:h.x,z:h.z},30,4);let d=Math.cos(h.a),p=Math.sin(h.a);for(let m of[...this.ens]){let v=m.x-h.x,g=m.z-h.z,f=v*d+g*p,x=Math.abs(v*p-g*d);Math.abs(f)<13&&x<2.5+m.def.hitR&&this.hurt(m,1600*n*l,{from:"hero",crit:!0})}}h.t>4&&(this.xg.remove(h.m),i.slab=null)}if(t.bigBen&&(i.ben-=e)<=0){i.ben=t.bigBenFast?40:60;let h=t.bigBenLong?4:2;this.bigBenT=h,this.au.play("grade_up",{vol:1,rate:.45}),this.au.play("aspect_step",{vol:.6,rate:.5}),this.fx.ring(r.x,r.z,1,60,1.2,16766800,.5),this.ui.toast("빅벤 종소리!");for(let d of this.ens)d.type!=="terra"&&(d.stunT=h,t.bigBenDmg&&this.hurt(d,90*n*l,{from:"hero",quiet:!0,noNum:!0}))}let c=22*t.turretRange;for(let h of i.guards){if((h.cd-=e)>0)continue;let d=this.nearest(h.x,h.z,c);if(!d)continue;h.cd=.55/(t.guardRate?2:1)/t.turretRate;let p=d.x-h.x,m=d.z-h.z,v=Math.hypot(p,m)||1;h.m.rotation.y=Math.atan2(p,m),this.bullet(h.x,h.z,p/v,m/v,30*(1+(t.guardDmg||0))*t.turretDmg,{from:"gear",y:1.2,color:16766032,gear:!0}),this.au.play("shot_turret",{vol:.25})}for(let h of i.lasers){if((h.cd-=e)>0)continue;let d=this.nearest(h.x,h.z,c);if(!d)continue;h.cd=.7/t.turretRate;let p=d.x-h.x,m=d.z-h.z,v=Math.hypot(p,m)||1,g=p/v,f=m/v;this.fx.beam(new C(h.x,1.05,h.z),new C(h.x+g*c,1,h.z+f*c),.18,6346751,.18,1);for(let x of[...this.ens]){let w=x.x-h.x,b=x.z-h.z,S=w*g+b*f;S>0&&S<c&&Math.abs(w*f-b*g)<x.def.hitR+.3&&this.hurt(x,45*t.turretDmg,{from:"gear",quiet:!0})}this.au.play("laser",{vol:.25,rate:.7})}for(let h of i.teslas){if((h.cd-=e)>0)continue;let d=this.near(h.x,h.z,10).slice(0,5);if(!d.length)continue;h.cd=1.2/t.turretRate;let p=new C(h.x,2.6,h.z);for(let m of d)this.fx.zap(p,new C(m.x,1,m.z),10476799,.07),this.hurt(m,38*t.turretDmg,{from:"gear",quiet:!0});this.au.play("zap",{vol:.4})}if(i.sniper&&(i.sniper.cd-=e)<=0){let h=null;for(let d of this.ens)Math.hypot(d.x,d.z)<45&&(!h||d.max>h.max)&&(h=d);if(h){i.sniper.cd=1.5/t.sniperTower;let d=new C(0,8.8,0),p=new C(h.x,(h.def.fly?h.y:0)+h.def.hitY,h.z);this.fx.beam(d,p,.06,16777164,.12,1),this.hurt(h,160*t.turretDmg,{from:"gear",crit:!0}),this.au.play("shot_robert",{vol:.3})}}if(t.wallTowers&&(t.expand||0)>=4&&(i.wt-=e)<=0){i.wt=2;for(let h=0;h<8;h++){let d=h*Math.PI/4+Math.PI/8,p=Math.cos(d)*(he+.2),m=Math.sin(d)*(he+.2),v=this.nearest(p,m,20);v&&this.lob(Er.shell(),new C(p,5,m),{x:v.x,y:.2,z:v.z},.6,2.5,g=>this.blast(g.x1,g.z1,2.4,80*t.turretDmg,"gear",{quiet:1}),8)}this.au.play("mortar",{vol:.4})}for(let h of i.saws){h.a+=e*(t.sawFast?1.6:.8);let d=Math.cos(h.a)*(he+2.4),p=Math.sin(h.a)*(he+2.4);h.m.position.set(d,.55,p),h.m.rotation.set(Math.PI/2,0,this.timeU.value*25);for(let m of this.near(d,p,.8))m.def.fly||(this.hurt(m,120*e*8*(1+(t.sawDmg||0))*t.trapDmg,{from:"trap",quiet:!0,noNum:!0}),t.sawFire&&(m.burn=Math.max(m.burn,2),m.burnD=20),Math.random()<.3&&this.fx.sparks({x:d,y:.6,z:p},3,[1,.8,.4],5))}for(let h of i.pits)for(let d of this.near(h.x,h.z,h.r))d.def.fly||d.type==="terra"||(d.def.h<1.6?(this.fx.dust({x:d.x,z:d.z},4,.6),this.hurt(d,1e6,{from:"trap",quiet:!0,noNum:!0})):t.pits>1&&!d.pitT&&(d.stunT=2,d.pitT=1));if(i.fence){i.fence.material.color.setHSL(0,1,.45+.1*Math.sin(this.timeU.value*10));for(let h of this.ens){let d=Math.hypot(h.x,h.z);Math.abs(d-(he+1.3))<.8&&!h.def.fly&&this.hurt(h,45*e*t.trapDmg,{from:"trap",quiet:!0,noNum:!0})}}if(i.c4>0)for(let h of i.c4s)!h.live||i.c4<=0||this.near(h.x,h.z,3).length>=6&&(h.live=!1,i.c4--,h.m.visible=!1,this.blast(h.x,h.z,4.5,450*n*l,"trap",{boom:1}),setTimeout(()=>{h.live=i.c4>0,h.m.visible=h.live},8e3));if(i.refill.length&&a>i.refill[0]&&(i.refill.shift(),this.refillMines()),t.depot&&(i.dep-=e)<=0){i.dep=30;let h=St(new Le(.6,.45,.6),new ue({color:6595712,emissive:2263842,emissiveIntensity:.6}),3.4,2,2.4);this.scene.add(h),this.pickups.push({mesh:h,x:3.4,z:2.4,heal:40*(t.depotBig?2:1),t:0})}if(t.yardSpeed&&Math.hypot(r.x,r.z)<he&&(r.x+=r.vx*e*t.yardSpeed,r.z+=r.vz*e*t.yardSpeed),r.rollT>0){if(t.dashStrike)for(let h of this.near(r.x,r.z,1.3))h.dashed!==this.rollId&&(h.dashed=this.rollId,this.hurt(h,45*t.dashStrike*n,{from:"hero",kx:r.vx,kz:r.vz,kb:4}));t.jetRoll&&Math.random()<e*30&&(this.fx.add.add(r.x,.6,r.z,$(-1,1),$(0,1),$(-1,1),.4,1,.6,.2,1,.5,.1),(i.jt=(i.jt||0)-e)<=0&&(i.jt=.1,this.addFire(r.x,r.z,.9,1.8,15)))}else this.rollId=(this.rollId||0)+1},We.prototype.refillMines=function(){let e=this.gear,t=this.S;if(!t.mines)return;let i=new Ke(.28,.32,.12,10),r=zi(4872762),a=Math.max(0,t.mines-e.mines.length);for(let s=0;s<a;s++){let o=$(0,Math.PI*2),n=$(he+2,he+8),l=new Q(i,r);l.position.set(Math.cos(o)*n,.06,Math.sin(o)*n);let u=new Q(new kt(.05),bt.glow);u.position.y=.08,l.add(u),e.root.add(l),e.mines.push({m:l,x:l.position.x,z:l.position.z,led:u})}a&&this.ui.toast("지뢰를 다시 깔았습니다")},We.prototype.spawnBus=function(e){let t=new Oe,i=new ue({color:13115434,roughness:.45});t.add(St(new Le(2.4,4,9),i,0,2.1,0),St(new Le(2.45,.7,8.6),new ue({color:1710618,emissive:2236962}),0,1.7,0),St(new Le(2.45,.7,8.6),new ue({color:1710618,emissive:2236962}),0,3.4,0));for(let[a,s]of[[-1.2,3],[1.2,3],[-1.2,-3],[1.2,-3]])t.add(St(new Ke(.5,.5,.3,12),bt.dark,a,.5,s).rotateZ(Math.PI/2));let r=60;t.position.set(Math.cos(e)*r,0,Math.sin(e)*r),t.rotation.y=Math.atan2(-Math.cos(e),-Math.sin(e)),this.xg.add(t),(this.X.buses||(this.X.buses=[])).push({m:t,a:e,r,hit:new Set,gun:0}),this.au.play("whistle",{vol:.5,rate:1.4})},We.prototype.updBus=function(e,t){let i=this.S;e.r-=26*t;let r=Math.cos(e.a)*e.r,a=Math.sin(e.a)*e.r;e.m.position.set(r,Math.abs(Math.sin(e.r))*.05,a);for(let s of this.near(r,a,3))e.hit.has(s)||s.type==="terra"||(e.hit.add(s),this.hurt(s,320*(1+(i.busDmg||0))*i.dmgMul*Math.sqrt(this.plan.scale),{from:"bus",kx:-Math.cos(e.a)+$(-.6,.6),kz:-Math.sin(e.a)+$(-.6,.6),kb:i.busKb?30:12}));if(i.busGun&&(e.gun-=t)<=0){e.gun=.15;let s=this.nearest(r,a,14);if(s){let o=s.x-r,n=s.z-a,l=Math.hypot(o,n)||1;this.bullet(r,a,o/l,n/l,20*i.dmgMul,{from:"hero",y:3.4,color:16766032})}}e.r<he+3&&(e.dead=!0,this.xg.remove(e.m),i.busBoom?this.blast(r,a,4.5,300*i.dmgMul,"bus",{boom:1}):this.fx.dust({x:r,z:a},12,2))},We.prototype.spawnTaxi=function(e){let t=new Oe,i=new ue({color:1315860,metalness:.6,roughness:.3});t.add(St(new Le(1.7,1.3,4),i,0,.9,0),St(new Le(.5,.2,.3),new ue({color:16766976,emissive:16757504}),0,1.65,0)),this.xg.add(t),(this.X.taxis||(this.X.taxis=[])).push({m:t,a:e,left:Math.PI*2,hit:new Set}),this.au.play("jet_run",{vol:.4,rate:.7})},We.prototype.updTaxi=function(e,t){let i=1.6;e.a+=i*t,e.left-=i*t;let r=he+3.2,a=Math.cos(e.a)*r,s=Math.sin(e.a)*r;e.m.position.set(a,0,s),e.m.rotation.y=Math.atan2(-Math.sin(e.a),Math.cos(e.a));for(let o of this.near(a,s,2))e.hit.has(o)||o.type==="terra"||(e.hit.add(o),this.hurt(o,200*(1+(this.S.busDmg||0))*this.S.dmgMul*Math.sqrt(this.plan.scale),{from:"bus",kx:Math.cos(e.a),kz:Math.sin(e.a),kb:this.S.busKb?24:10}));e.left<=0&&(e.dead=!0,this.xg.remove(e.m))},We.prototype.sinepGun=function(e,t){if(e.hp<=0||e.stunT>0)return;if(e.gunCD=(e.gunCD??$(1,2))-t,e.burst>0){if(e.bT=(e.bT||0)-t,e.bT<=0&&e.tg){e.bT=.09,e.burst--;let a=e.x+Math.sin(e.yaw)*.6,s=e.z+Math.cos(e.yaw)*.6,o=e.tg.x-a+$(-.6,.6),n=e.tg.z-s+$(-.6,.6),l=Math.hypot(o,n)||1;this.bullet(a,s,o/l,n/l,e.def.atk*Math.sqrt(this.plan.scale)*(e.weakT>0?.6:1),{from:"enemy",y:1.45,spd:34,life:.6,color:16727088,size:1.2}),this.sndThrottle<=0&&(this.au.play("gatling",{vol:.35}),this.sndThrottle=.04)}e.slow=Math.min(e.slow,.25);return}if(e.gunCD>0)return;let i=null,r=15;for(let a of[this.hero,...this.allies]){if(a.down||a.joining)continue;let s=Math.hypot(a.x-e.x,a.z-e.z);s<r&&(r=s,i=a)}i&&(e.tg=i,e.burst=6,e.gunCD=e.def.rate*$(.9,1.2),e.yaw=Math.atan2(i.x-e.x,i.z-e.z))},We.prototype.updEnemyShots=function(e){let t=this.fx.bullets.list,i=[this.hero,...this.allies].filter(a=>!a.down&&!a.joining);for(let a of t)if(!(a.from!=="enemy"||a.life<=0)){for(let s of i)if(Math.hypot(s.x-a.x,s.z-a.z)<.6){this.hitHuman(s,a.dmg,null),a.life=-1;break}if(a.life>0){let s=Math.hypot(a.x,a.z),o=Math.floor((Math.atan2(a.z,a.x)+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8,n=this.world.walls[o];Math.abs(s-he)<.45&&n.hp>0&&a.born>he&&(this.hitWall(n,a.dmg*.5,null),a.life=-1),Math.abs(a.x)<2.3&&Math.abs(a.z)<2.1&&(this.hitHouse(a.dmg*.5),a.life=-1)}a.born===void 0&&(a.born=Math.hypot(a.x,a.z))}let r=this.emis||(this.emis=[]);for(let a of r){a.t+=e;let s=a.tg,o=s.x??0,n=s.z??0,l=(s.down===void 0,1),u=o-a.x,c=l-a.y,h=n-a.z,d=Math.hypot(u,c,h)||1,p=13;a.vx=ze(a.vx,u/d*p,2.2,e),a.vy=ze(a.vy,c/d*p,2.2,e),a.vz=ze(a.vz,h/d*p,2.2,e),a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.mesh.position.set(a.x,a.y,a.z),a.mesh.lookAt(a.x+a.vx,a.y+a.vy,a.z+a.vz),Math.random()<.7&&this.fx.smoke.add(a.x,a.y,a.z,0,.3,0,.5,.75,.75,.8,.5,.25,.7);let m=d<1.2||a.t>5||a.y<.2;for(let v of i)Math.hypot(v.x-a.x,v.z-a.z)<1&&Math.abs(a.y-1)<1.2&&(m=!0);if(m){a.dead=!0,this.scene.remove(a.mesh),this.fx.explode({x:a.x,y:a.y,z:a.z},.8,[.5,.7,1]),this.au.play("kill_m",{vol:.5});for(let g of i)Math.hypot(g.x-a.x,g.z-a.z)<2.2&&this.hitHuman(g,a.dmg,null);let v=Math.hypot(a.x,a.z);if(Math.abs(v-he)<2){let g=Math.floor((Math.atan2(a.z,a.x)+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;this.hitWall(this.world.walls[g],a.dmg,null)}Math.abs(a.x)<3&&Math.abs(a.z)<3&&this.hitHouse(a.dmg*.6)}}this.emis=r.filter(a=>!a.dead)},We.prototype.custEnemy=function(e,t,i){if(e.type==="terra")return this.updTerra(e,t);let r=e.def;if(e.stunT>0){e.phase+=t*3;return}e.orb=e.orb??Math.atan2(e.z,e.x),e.orbR=e.orbR??$(19,25);let a=Math.hypot(e.x,e.z),s=e.orbR;e.orb+=t*.22*(e.seed>.5?1:-1);let o=Math.cos(e.orb)*s,n=Math.sin(e.orb)*s,l=o-e.x,u=n-e.z,c=Math.hypot(l,u)||1,h=e.spd*e.slow;e.vx=ze(e.vx,l/c*h,2,t),e.vz=ze(e.vz,u/c*h,2,t),e.x+=(e.vx+e.kbx)*t,e.z+=(e.vz+e.kbz)*t,e.kbx=ze(e.kbx,0,5,t),e.kbz=ze(e.kbz,0,5,t),e.y=ze(e.y,r.fly+Math.sin(this.timeU.value*1.3+e.seed*9)*.6,2,t),e.run=1,e.phase+=t*5;let d=Math.atan2(e.vx,e.vz);if(e.yaw+=di(d,e.yaw)*(1-Math.exp(-3*t)),e.roll=ze(e.roll,-di(d,e.yaw)*1.2,3,t),e.pitch=ze(e.pitch,0,3,t),this.state==="day"&&(e.cd-=0)<=0&&a<30){e.cd=r.rate*$(.85,1.2);let p=i.length?i:[];for(let m=0;m<2;m++){let v=Math.random()<.25||!p.length?{x:$(-1,1),z:$(-1,1)}:p[Math.random()*p.length|0],g=Er.missile();g.traverse(b=>b.isMesh&&(b.material=new ue({color:6346751,emissive:2263295,emissiveIntensity:1}))),this.scene.add(g);let f=m?1:-1,x=e.x+Math.cos(e.yaw)*f*1.2,w=e.z-Math.sin(e.yaw)*f*1.2;this.emis.push({mesh:g,x,y:e.y,z:w,vx:Math.sin(e.yaw)*6,vy:2,vz:Math.cos(e.yaw)*6,tg:v,t:0,dmg:r.atk*Math.sqrt(this.plan.scale)*(e.weakT>0?.6:1)})}this.au.play("missile",{vol:.35})}},We.prototype.climb=function(e,t,i){e.climbing=(e.climbing||0)+t*1.6;let r=Math.min(1,e.climbing);if(e.y=Math.sin(r*Math.PI)*2.3,e.pitch=-.9*Math.sin(r*Math.PI),e.climbing>.35&&i>he-.8){let a=(he-.9)/i;e.x+=(e.x*a-e.x)*Math.min(1,t*3),e.z+=(e.z*a-e.z)*Math.min(1,t*3)}return i<he-.6&&(e.inside=!0,e.climbing=0,e.y=0,e.pitch=0),this.sndThrottle<=0&&Math.random()<.1&&(this.au.play("skitter",{vol:.35}),this.sndThrottle=.08),!0},We.prototype.bulletFx=function(e,t){let i=this.S;if(e.from==="hero"){if(e.curse&&_l(this,t,3,.2*e.curse),e.freeze&&(t.slow=Math.min(t.slow,.6),t.slowT=Math.max(t.slowT||0,1.5),t.frozen=1.5),e.splash)for(let r of this.near(t.x,t.z,e.splash))r!==t&&this.hurt(r,e.dmg*.4,{from:"hero",quiet:!0,noNum:!0,chain:!0});if(e.splash&&this.fx.ring(t.x,t.z,.2,e.splash,.2,6346751,.8),e.blast){this.fx.explode({x:t.x,y:(t.def.fly?t.y:0)+.5,z:t.z},.45,[1,.6,.25]);for(let r of this.near(t.x,t.z,e.blast))r!==t&&this.hurt(r,e.dmg*.6,{from:"hero",quiet:!0,noNum:!0,chain:!0});(this.sndB=this.sndB||0)<this.timeU.value-.08&&(this.sndB=this.timeU.value,this.au.play("kill_s",{vol:.3,rate:1.3}))}if(e.shatter&&!e.child){let r=e.shatter>1?5:3;for(let a=0;a<r;a++){let s=Math.random()*Math.PI*2,o=this.bullet(t.x+Math.sin(s)*(t.def.hitR+.2),t.z+Math.cos(s)*(t.def.hitR+.2),Math.sin(s),Math.cos(s),e.dmg*.35,{from:"hero",y:(t.def.fly?t.y:0)+t.def.hitY,life:.2,size:.6});o.child=!0,o.hit.push(t)}}}},We.prototype.homing=function(e,t){let i=this.nearest(e.x+e.vx*.08,e.z+e.vz*.08,9,u=>!e.hit.includes(u));if(!i)return;let r=Math.hypot(e.vx,e.vz),a=i.x-e.x,s=i.z-e.z,o=Math.hypot(a,s)||1,n=Math.min(1,t*6*e.homing);if((a*e.vx+s*e.vz)/(o*r)<.2)return;e.vx+=(a/o*r-e.vx)*n,e.vz+=(s/o*r-e.vz)*n;let l=Math.hypot(e.vx,e.vz)||1;e.vx*=r/l,e.vz*=r/l,e.ry=Math.atan2(e.vx,e.vz)},We.prototype.onKill2=function(e,t){let i=this.S,r=this.hero;if(this.X&&this.X.kills++,e.curseT>0&&(i.lifeDrain&&t.from!=="gear"&&(r.hp=Math.min(r.max,r.hp+i.lifeDrain)),i.curseSpread||e.curseBy)){for(let a of this.near(e.x,e.z,3))_l(this,a,3,.25);e.curseBy&&(this.fx.ring(e.x,e.z,.3,3,.4,9116415,.9),this.blast(e.x,e.z,3,60*i.allyDmg,"ally",{quiet:1,color:[.5,.2,.9]}))}if(i.freezeBurst&&e.frozen>0){this.fx.sparks({x:e.x,y:1,z:e.z},14,[.7,.9,1],7);for(let a of this.near(e.x,e.z,2.5))this.hurt(a,30*i.dmgMul,{from:"hero",quiet:!0,chain:!0}),a.slow=Math.min(a.slow,.5),a.slowT=1.5,a.frozen=1.5}if(i.soulStorm&&t.from==="hero"){let a=this.nearest(e.x,e.z,9,s=>s!==e);a&&(this.fx.beam(new C(e.x,1,e.z),new C(a.x,1,a.z),.1,11896063,.25,.9),this.hurt(a,40*i.dmgMul,{from:"hero",quiet:!0,chain:!0}))}if(i.ghosts&&this.X&&this.X.kills%10===0&&this.X.ghosts.length<6){let a=new Oe,s=new yt({color:11896063,transparent:!0,opacity:.55,blending:bi,depthWrite:!1});a.add(St(new Ke(.28,.2,1.2,10),s,0,.8,0),St(new kt(.24,10,8),s.clone(),0,1.6,0)),this.xg.add(a),this.X.ghosts.push({m:a,x:e.x,z:e.z,t:20,cd:0})}if(this.combo>0){if(i.teaTime&&this.combo%100===0){for(let a of[r,...this.allies])a.down||(a.hp=Math.min(a.max,a.hp+a.max*(i.teaTime>1?.5:.3)));this.ui.toast("티타임! 체력 회복"),this.au.play("ricecooker",{vol:.6})}if(i.fear&&this.combo%25===0){let a=i.fear>1?16:8;this.fx.ring(r.x,r.z,1,a,.6,7807999,.6);for(let s of this.near(r.x,r.z,a))s.type!=="terra"&&s.beh!=="aspect"&&(s.fearT=3,i.fearDmg&&this.hurt(s,25*i.dmgMul,{from:"hero",quiet:!0}))}}},We.prototype.killGoldMul=function(e,t){let i=this.S,r=1;return t.from==="bus"&&i.busGold&&(r*=1+i.busGold),t.from==="trap"&&i.trapGold&&(r*=1+i.trapGold),t.boom&&i.boomGold&&(r*=1+i.boomGold),r},We.prototype.terraShot=function(e,t,i){let r=this.terra;if(!r)return 30;let a=this.hero,s=r.x-a.x,o=r.z-a.z,n=Math.hypot(s,o)||1;return e.set(a.x-s/n*6,4.5,a.z-o/n*6),t.set(r.x,14,r.z),2.5};var K1=qi;qi=function(e){if(e==="plasma"){let t=new Oe,i=new ue({color:6346751,emissive:2263295,emissiveIntensity:1.2});return t.add(nt(.07,.1,.56,Re.white,0,.03,.12),nt(.05,.14,.06,Re.gun2,0,-.07,.12),yi(.03,.3,i,0,.04,.48),nt(.08,.03,.3,i,0,.1,.1)),Ei(t,.62)}if(e==="rocket"){let t=new Oe,i=new Oe;for(let a=0;a<6;a++){let s=a/6*Math.PI*2;i.add(yi(.028,.55,Re.gun2,Math.cos(s)*.07,Math.sin(s)*.07,0))}i.position.set(0,.04,.45),t.add(i,nt(.2,.2,.32,Re.red,0,.03,.05),nt(.1,.12,.12,Re.gun,.12,-.05,0)),t.userData.spin=i;let r=Ei(t,.78);return r.userData.spin=i,r}return K1(e)};var Id=document.getElementById("cv"),Ki=new sc,Ji=new Mn(Ki),qt=new uc(Id),Lt=new We(Id,Ji,Ki,qt);window.__game=Lt;var Zi=!1;async function J1(){let e=0,t=0,i=()=>Ji.loading(e*.75+t*.25),r=Lt.save.settings;Ki.vol.master=r.master,Ki.vol.bgm=r.bgm,Ki.vol.sfx=r.sfx,await Promise.all([Lt.load(n=>{e=n,i()}),Ki.init(n=>{t=n,i()})]),Ji.loading(1),Lt.state="title",Lt.world.setTime(.35,0,0),requestAnimationFrame(zd),Ji.hideLoading();let a=document.getElementById("tapStart");a.classList.add("on"),await new Promise(n=>a.onclick=n),a.classList.remove("on"),Ki.resume(),Ki.bgm("title",1);let s=Lt.save,o=s.day>1||s.bought.length>0||s.gold>0;await Ji.title(o)==="new"&&Lt.resetSave(),Ki.vol.master=Lt.save.settings.master,Ki.applyVol(),qt.lock(),Lt.startDay()}Ji.onSkill=e=>{qt[e]=!0},qt.onPause=()=>{["day","clear"].includes(Lt.state)&&(Zi=!Zi,document.getElementById("pause").classList.toggle("on",Zi),Zi?qt.unlock():qt.lock())};var yl=0;document.addEventListener("fullscreenchange",()=>{yl=performance.now()}),qt.onUnlock=()=>{if(!(!["day","clear"].includes(Lt.state)||Zi)){if(performance.now()-yl<1500||document.fullscreenElement&&performance.now()-yl<3e3){setTimeout(()=>{!qt.locked&&!Zi&&qt.lock()},50);return}qt.onPause()}},qt.wantLock=()=>!Zi&&["day","clear","intro"].includes(Lt.state),document.getElementById("vbtn").onclick=()=>{qt.viewPressed=!0},setInterval(()=>{document.getElementById("lockHint").classList.toggle("on",!qt.locked&&!Zi&&["day","clear"].includes(Lt.state))},200),document.getElementById("btnPause").onclick=()=>qt.onPause(),document.getElementById("pResume").onclick=()=>qt.onPause(),document.getElementById("pSet").onclick=()=>Ji.settings(Lt),document.getElementById("btnSet").onclick=()=>Ji.settings(Lt);var Dd=async e=>{if(await Ji.ask(e)){Lt.writeSave(),qt.unlock();try{document.fullscreenElement&&await document.exitFullscreen()}catch{}location.reload()}};document.getElementById("pExit").onclick=()=>Dd("타이틀로 나갈까요? 오늘 전투는 처음부터 다시 하게 됩니다."),document.getElementById("tExit").onclick=()=>Dd("타이틀로 나갈까요? 지금까지 찍은 성장 트리는 저장됩니다."),document.getElementById("tSet").onclick=()=>Ji.settings(Lt),document.addEventListener("visibilitychange",()=>{document.hidden&&["day","clear"].includes(Lt.state)&&!Zi&&qt.onPause()});var Nd=performance.now();function zd(e){let t=(e-Nd)/1e3;Nd=e,requestAnimationFrame(zd);try{Zi?Lt.render(0):Lt.update(t)}catch(i){console.error("frame error",i)}}J1().catch(e=>{console.error(e),document.getElementById("loadTxt").textContent="불러오기에 실패했습니다: "+e.message});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */window.__dbg={On:ut,Hs:ai,Xc:Ea,sl2:vl,treeFor:is,buildTerra:Cd,WRget:()=>he,poseTerra:xl};

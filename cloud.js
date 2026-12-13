(() => {
  const URL_ = "https://tcjdaxsjbiqhiqqndzfj.supabase.co/rest/v1/rpc/";
  const KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjamRheHNqYmlxaGlxcW5kemZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxMjY4MTcsImV4cCI6MjExMjcwMjgxN30.cwFn_xIwE05F3l2lPuq80RtmdWdY90M6nlufiwzbSPc";
  const SK = "smash_em_all_v1", TK = "smash_cloud_t", AK = "smash_cloud_acc";
  const LS = window.localStorage, rawSet = Storage.prototype.setItem;
  const get = (k) => { try { return LS.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { rawSet.call(LS, k, v); } catch {} };
  const acc = () => { try { return JSON.parse(get(AK)); } catch { return null; } };
  async function rpc(fn, body) {
    const r = await fetch(URL_ + fn, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error((j && j.message) || "network");
    return j;
  }
  const msg = (e) => ({ wrong_password: "비밀번호가 맞지 않습니다", bad_input: "아이디는 3~32자, 비밀번호는 4자 이상이어야 합니다", too_big: "저장 데이터가 너무 큽니다" }[e.message] || "연결에 실패했습니다");
  async function upload(a, data) {
    const at = await rpc("save_put", { p_id: a.id, p_pw: a.pw, p_data: JSON.parse(data) });
    set(TK, String(Date.parse(at)));
    return at;
  }
  // 자동 업로드: 게임이 저장할 때마다 (2초 모아서)
  let timer = 0, ready = false;
  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this === LS && k === SK) {
      set(TK, String(Date.now()));
      const a = acc();
      if (a && ready) { clearTimeout(timer); timer = setTimeout(() => upload(a, v).then(() => status("자동 저장됨 " + new Date().toLocaleTimeString())).catch((e) => status("자동 저장 실패: " + msg(e))), 2000); }
    }
  };
  // 시작 시: 클라우드가 더 최신이면 받아온 뒤 게임 시작
  function boot() {
    if (window.__gameBooted) return; window.__gameBooted = 1; ready = true;
    const s = document.createElement("script"); s.type = "module"; s.src = "./game11.js"; document.body.appendChild(s);
  }
  (async () => {
    const a = acc();
    if (!a) return boot();
    const to = setTimeout(boot, 6000);
    try {
      const r = await rpc("save_get", { p_id: a.id, p_pw: a.pw });
      const lt = +get(TK) || 0;
      if (r && r.data && Date.parse(r.at) > lt) { set(SK, JSON.stringify(r.data)); set(TK, String(Date.parse(r.at))); }
      else if (get(SK) && (!r || Date.parse(r.at) < lt)) await upload(a, get(SK));
    } catch {}
    clearTimeout(to); boot();
  })();

  // UI
  let st;
  function status(t) { if (st) st.textContent = t; }
  function ui() {
    const sb = document.querySelector("#settings .box"); if (!sb || document.getElementById("sCloud")) return;
    const b = document.createElement("button"); b.id = "sCloud"; b.textContent = "클라우드 저장"; b.style.cssText = "background:#2b6cff;color:#fff;box-shadow:0 4px 0 #1a3f99";
    sb.insertBefore(b, document.getElementById("sClose"));
    const p = document.createElement("div"); p.id = "cloud"; p.className = "panel";
    p.innerHTML = `<div class="box"><h2>클라우드 저장</h2>
      <div id="cIn"><input id="cId" placeholder="아이디 (3~32자)" autocomplete="username" style="width:100%;padding:10px;border-radius:10px;border:0;font-size:16px;margin-bottom:8px">
      <input id="cPw" type="password" placeholder="비밀번호 (4자 이상)" autocomplete="current-password" style="width:100%;padding:10px;border-radius:10px;border:0;font-size:16px">
      <p style="color:#9ab;font-size:13px;margin:6px 0 0">처음 쓰는 아이디는 덮어쓰기를 누르면 새로 만들어집니다.</p></div>
      <div id="cAcc" style="color:#cfe;font-size:15px"></div>
      <button id="cUp">이 기기 데이터를 클라우드에 덮어쓰기</button>
      <button id="cDown" class="ghost" style="background:#2a3430;color:#fff;box-shadow:none">클라우드에서 불러오기</button>
      <button id="cOut" class="ghost" style="background:#2a3430;color:#fff;box-shadow:none">로그아웃</button>
      <div id="cSt" style="color:#ffd84a;font-size:14px;min-height:18px"></div>
      <button id="cClose">닫기</button></div>`;
    document.body.appendChild(p); st = p.querySelector("#cSt");
    const $ = (i) => p.querySelector("#" + i);
    const cred = () => acc() || { id: $("cId").value.trim(), pw: $("cPw").value };
    const refresh = () => { const a = acc(); $("cIn").style.display = a ? "none" : ""; $("cOut").style.display = a ? "" : "none"; $("cAcc").textContent = a ? "로그인: " + a.id + " (자동 저장 켜짐)" : ""; };
    b.onclick = () => { refresh(); status(""); p.classList.add("on"); };
    $("cClose").onclick = () => p.classList.remove("on");
    $("cOut").onclick = () => { try { LS.removeItem(AK); } catch {} refresh(); status("로그아웃했습니다"); };
    $("cUp").onclick = async () => {
      const a = cred(), d = get(SK);
      if (!d) return status("이 기기에 저장 데이터가 없습니다");
      if (!confirmBox("클라우드 데이터를 이 기기 데이터로 덮어씁니다.")) return;
      status("올리는 중...");
      try { await upload(a, d); set(AK, JSON.stringify(a)); refresh(); status("클라우드에 덮어썼습니다"); } catch (e) { status(msg(e)); }
    };
    $("cDown").onclick = async () => {
      const a = cred(); status("불러오는 중...");
      try {
        const r = await rpc("save_get", { p_id: a.id, p_pw: a.pw });
        if (!r) return status("이 아이디로 저장된 데이터가 없습니다");
        if (!confirmBox("이 기기 데이터를 클라우드 데이터로 바꿉니다.")) return status("");
        set(AK, JSON.stringify(a)); set(SK, JSON.stringify(r.data)); set(TK, String(Date.parse(r.at)));
        status("불러왔습니다. 다시 시작합니다..."); setTimeout(() => location.reload(), 600);
      } catch (e) { status(msg(e)); }
    };
  }
  let pend = null;
  function confirmBox(t) { return window.confirm(t); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ui); else ui();
})();
// 오류 표시: 게임이 멈출 때 원인을 화면 구석에 남김
window.__showErr = (e) => {
  try {
    const k = String(e && e.message || e);
    if (window.__lastErr === k) return; window.__lastErr = k;
    let d = document.getElementById("errBox");
    if (!d) { d = document.createElement("div"); d.id = "errBox"; d.style.cssText = "position:fixed;left:6px;bottom:6px;z-index:999;max-width:60vw;background:rgba(120,0,0,.85);color:#fff;font:11px/1.3 monospace;padding:4px 6px;border-radius:6px;pointer-events:none;white-space:pre-wrap"; document.body.appendChild(d); }
    clearTimeout(window.__errT), window.__errT = setTimeout(() => { d.remove(); window.__lastErr = null; }, 12000), d.textContent = "오류: " + k + "\n" + String(e && e.stack || "").split("\n").slice(1, 3).join("\n");
  } catch {}
};

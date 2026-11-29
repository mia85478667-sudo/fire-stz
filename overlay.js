(function(){
  if(document.getElementById("fire-stz-widget")) return;
  const root=document.createElement("div");
  root.id="fire-stz-widget";
  root.innerHTML=`
  <style>
  #fire-stz-widget{all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;font-family:Arial,sans-serif}
  #fire-stz-widget *{box-sizing:border-box}
  #fstz-float{position:fixed;right:18px;top:34%;width:82px;text-align:center;pointer-events:auto;cursor:pointer;user-select:none}
  #fstz-logo{width:72px;height:72px;border-radius:50%;overflow:hidden;margin:auto;border:2px solid #08bfff;box-shadow:0 0 10px #00bfff,0 0 22px #00bfff99,0 0 25px #ff294c66;animation:fstzGlow 2.2s infinite}
  #fstz-logo img{width:100%;height:100%;object-fit:cover;display:block}
  #fstz-tag{display:inline-block;margin-top:7px;padding:5px 12px;border-radius:20px;background:#090d17ed;border:1px solid #00bfff;color:#f5fbff;font-size:11px;font-weight:900;letter-spacing:.7px;box-shadow:0 0 12px #00bfff55}
  @keyframes fstzGlow{0%,100%{box-shadow:0 0 9px #00bfff,0 0 20px #00bfff77}50%{box-shadow:0 0 14px #ff3157,0 0 28px #00bfff99}}
  #fstz-panel{display:none;position:fixed;left:50%;top:54%;transform:translate(-50%,-50%);width:min(88vw,390px);padding:0;border-radius:20px;overflow:hidden;background:linear-gradient(150deg,#0b1423f7,#080a12f7);border:1px solid #00bfff99;box-shadow:0 0 34px #00aaff55,0 0 12px #ff315744;pointer-events:auto;color:#eef8ff}
  #fstz-head{display:flex;align-items:center;gap:11px;padding:13px 15px;background:linear-gradient(100deg,#0b2033,#15101c);border-bottom:1px solid #ffffff13}
  #fstz-head img{width:48px;height:48px;border-radius:50%;object-fit:cover;border:1px solid #00c8ff;box-shadow:0 0 14px #00c8ff77}
  #fstz-brand{font-size:18px;font-weight:900;letter-spacing:1px}
  #fstz-sub{font-size:9px;letter-spacing:2px;color:#8ca9bd;margin-top:4px}
  #fstz-close{margin-left:auto;background:transparent;border:0;color:#b9cddd;font-size:25px;cursor:pointer}
  #fstz-content{padding:18px}
  #fstz-state{font-size:19px;font-weight:900;letter-spacing:4px;text-align:center;color:#f4e8ec;text-shadow:0 0 12px #ff3157}
  #fstz-track{height:6px;background:#202b3b;border-radius:10px;margin:22px 4px 15px;overflow:hidden}
  #fstz-bar{height:100%;width:0;background:linear-gradient(90deg,#00bfff 0%,#1d6fff 48%,#ff3157 100%);box-shadow:0 0 14px #00bfff}
  #fstz-signal{min-height:26px;text-align:center;font-size:18px;font-weight:900;letter-spacing:2px}
  #fstz-note{margin-top:13px;text-align:center;font-size:10px;line-height:1.5;color:#9db1c2}
  #fstz-scanbtn{display:block;width:100%;margin-top:15px;padding:12px;border:0;border-radius:11px;background:linear-gradient(90deg,#00bfff,#176bff);color:#00111b;font-weight:900;letter-spacing:.6px}
  #fstz-shade{display:none;position:fixed;inset:0;background:#02061166;pointer-events:auto}
  </style>
  <div id="fstz-shade"></div>
  <div id="fstz-float" title="Tap FIRE STZ to open scanner"><div id="fstz-logo"><img src="https://fire-stz.vercel.app/logo.jpg" alt="STZ Salman Trading Zone"></div><div id="fstz-tag">FIRE STZ</div></div>
  <div id="fstz-panel">
   <div id="fstz-head"><img src="https://fire-stz.vercel.app/logo.jpg" alt="STZ logo"><div><div id="fstz-brand">FIRE STZ</div><div id="fstz-sub">SALMAN TRADING ZONE</div></div><button id="fstz-close">×</button></div>
   <div id="fstz-content"><div id="fstz-state">READY TO SCAN</div><div id="fstz-track"><div id="fstz-bar"></div></div><div id="fstz-signal">TAP SCAN TO START</div><div id="fstz-note">Visual demo only. Random UP/DOWN/WAIT is not market analysis and does not place trades.</div><button id="fstz-scanbtn">START SCANNING</button></div>
  </div>`;
  document.documentElement.appendChild(root);
  const $=id=>root.querySelector("#"+id);
  let active=false,raf=0,timeout=0;
  function close(){active=false;cancelAnimationFrame(raf);clearTimeout(timeout);$("fstz-panel").style.display="none";$("fstz-shade").style.display="none";$("fstz-bar").style.width="0%"}
  function open(){ $("fstz-panel").style.display="block";$("fstz-shade").style.display="block";$("fstz-state").textContent="READY TO SCAN";$("fstz-signal").textContent="TAP SCAN TO START";$("fstz-signal").style.color="#d8e9f5"}
  function scan(){
    if(active)return;active=true;$("fstz-state").textContent="SCANNING";$("fstz-signal").textContent="ANALYZING…";$("fstz-bar").style.width="0%";
    const start=performance.now(),duration=3600;
    function frame(now){if(!active)return;const p=Math.min(1,(now-start)/duration);$("fstz-bar").style.width=(p*100)+"%";
      if(p<1){raf=requestAnimationFrame(frame);return}
      const outcomes=["UP SIGNAL","DOWN SIGNAL","WAIT"];const v=outcomes[Math.floor(Math.random()*outcomes.length)];
      $("fstz-state").textContent="SCAN COMPLETE";$("fstz-signal").textContent=v;$("fstz-signal").style.color=v==="UP SIGNAL"?"#00e6a0":v==="DOWN SIGNAL"?"#ff526c":"#ffd36b";
      $("fstz-note").textContent="Random demo output only — this does not read live Quotex candles, predict prices, or execute trades.";
      active=false;timeout=setTimeout(()=>{if($("fstz-panel").style.display==="block"){$("fstz-state").textContent="READY TO SCAN";$("fstz-bar").style.width="0%"}},3500);
    } raf=requestAnimationFrame(frame);
  }
  $("fstz-float").onclick=open;$("fstz-scanbtn").onclick=scan;$("fstz-close").onclick=close;$("fstz-shade").onclick=close;
})();
(() => {
  if (document.getElementById("fire-stz-widget")) return;
  const root = document.createElement("div");
  root.id = "fire-stz-widget";
  root.innerHTML = `
  <style>
  #fire-stz-widget{position:fixed;z-index:2147483647;right:14px;top:110px;width:250px;color:#fff;font:13px Arial,sans-serif}
  #fire-stz-widget *{box-sizing:border-box}
  #fire-stz-widget .panel{background:linear-gradient(145deg,#090d16,#151b2b);border:1px solid #168cff;border-radius:16px;box-shadow:0 0 18px #087dff66,0 12px 35px #000b;overflow:hidden}
  #fire-stz-widget .head{display:flex;align-items:center;gap:9px;padding:10px;border-bottom:1px solid #26354c}
  #fire-stz-widget .logo{width:39px;height:39px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,#1a8dff,#07162b 70%);border:2px solid #65bdff;box-shadow:0 0 12px #168cff;cursor:pointer;font-weight:900;font-size:12px}
  #fire-stz-widget .brand{font-weight:900;letter-spacing:1px;color:#8bcaff}
  #fire-stz-widget .sub{font-size:9px;color:#aab7c9;margin-top:3px}
  #fire-stz-widget .body{padding:12px}
  #fire-stz-widget .status{text-align:center;color:#aebbd0;font-size:11px;min-height:18px}
  #fire-stz-widget .signal{text-align:center;font-size:28px;font-weight:900;letter-spacing:2px;margin:8px 0;color:#fff}
  #fire-stz-widget .signal.up{color:#35e69b;text-shadow:0 0 12px #13d98a}
  #fire-stz-widget .signal.down{color:#ff5268;text-shadow:0 0 12px #ff2948}
  #fire-stz-widget .bar{height:5px;background:#202d40;border-radius:8px;overflow:hidden;margin:10px 0}
  #fire-stz-widget .fill{height:100%;width:0;background:linear-gradient(90deg,#168cff,#48e0ff);transition:width 3s linear}
  #fire-stz-widget .hint{font-size:10px;line-height:1.45;color:#c1cede;text-align:center}
  #fire-stz-widget .warn{font-size:9px;color:#ffcf72;text-align:center;margin-top:8px}
  #fire-stz-widget .history{border-top:1px solid #26354c;margin-top:11px;padding-top:8px}
  #fire-stz-widget .history b{color:#8bcaff;font-size:10px}
  #fire-stz-widget .items{max-height:72px;overflow:auto;font-size:10px;color:#c2ccda;margin-top:5px}
  #fire-stz-widget .item{display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px solid #ffffff0c}
  #fire-stz-widget .close{margin-left:auto;background:none;border:0;color:#8fa2ba;font-size:18px;cursor:pointer}
  #fire-stz-widget .scan{animation:stzPulse .7s infinite alternate}
  @keyframes stzPulse{from{opacity:.55;filter:brightness(.8)}to{opacity:1;filter:brightness(1.5)}}
  </style>
  <div class="panel">
    <div class="head">
      <div class="logo" id="stz-start" title="Start 3-second demo scan">STZ</div>
      <div><div class="brand">FIRE STZ</div><div class="sub">STZ SALMAN TRADING ZONE</div></div>
      <button class="close" id="stz-close" title="Close">×</button>
    </div>
    <div class="body">
      <div class="status" id="stz-status">Tap the logo to start</div>
      <div class="bar"><div class="fill" id="stz-fill"></div></div>
      <div class="signal" id="stz-signal">READY</div>
      <div class="hint" id="stz-hint">3-second demo animation. No live candle data is read.</div>
      <div class="warn">DEMO SIGNAL ONLY • NOT MARKET ANALYSIS</div>
      <div class="history"><b>RECENT SIGNALS</b><div class="items" id="stz-history">No signals yet</div></div>
    </div>
  </div>`;
  document.documentElement.appendChild(root);

  const $ = id => root.querySelector("#" + id);
  let busy = false, history = [];
  $("stz-close").onclick = () => root.remove();
  $("stz-start").onclick = () => {
    if (busy) return;
    busy = true;
    $("stz-status").textContent = "Scanning demo animation…";
    $("stz-signal").textContent = "SCANNING";
    $("stz-signal").className = "signal scan";
    $("stz-hint").textContent = "Please wait 3 seconds…";
    $("stz-fill").style.transition = "none";
    $("stz-fill").style.width = "0";
    void $("stz-fill").offsetWidth;
    $("stz-fill").style.transition = "width 3s linear";
    $("stz-fill").style.width = "100%";
    setTimeout(() => {
      const direction = Math.random() < 0.5 ? "UP" : "DOWN";
      const stamp = new Date().toLocaleTimeString();
      history.unshift({direction, stamp});
      history = history.slice(0, 8);
      $("stz-signal").textContent = direction;
      $("stz-signal").className = "signal " + direction.toLowerCase();
      $("stz-status").textContent = "Demo signal generated";
      $("stz-hint").textContent = "If you decide to trade, manually choose " + direction + " in Quotex. This overlay will not click or place trades.";
      $("stz-history").innerHTML = history.map(x => `<div class="item"><span>${x.stamp}</span><b style="color:${x.direction==="UP"?"#35e69b":"#ff5268"}">${x.direction}</b></div>`).join("");
      busy = false;
    }, 3000);
  };
})();
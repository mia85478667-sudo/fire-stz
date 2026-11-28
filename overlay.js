(function(){if(document.getElementById("fire-stz-widget"))return;var h=document.createElement("div");h.id="fire-stz-widget";h.innerHTML=`<style>
#fire-stz-widget{all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;font-family:Arial}
#fire-stz-widget *{box-sizing:border-box}
#fstz-float{position:fixed;right:18px;top:36%;width:76px;text-align:center;pointer-events:auto;cursor:pointer;user-select:none}
#fstz-logo{width:68px;height:68px;margin:auto;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#451722,#080910 70%);border:2px solid #ff3157;color:white;font-weight:900;font-size:14px;box-shadow:0 0 12px #ff3157,0 0 30px #ff315788;animation:pulse 2s infinite}
@keyframes pulse{50%{box-shadow:0 0 18px #ff3157,0 0 40px #ff3157}}
#fstz-tag{display:inline-block;margin-top:7px;padding:4px 11px;border-radius:20px;background:#100b13;border:1px solid #ff526c;color:white;font-size:11px;font-weight:bold}
#fstz-btn{position:fixed;right:18px;top:calc(36% + 88px);pointer-events:auto;border:1px solid #ff526c;border-radius:18px;padding:5px 12px;background:#100b13;color:white;font-size:11px;font-weight:bold}
#fstz-scan{display:none;position:fixed;left:50%;top:55%;transform:translate(-50%,-50%);width:min(76vw,430px);padding:25px 18px 20px;border-radius:18px;background:#080910ed;border:1px solid #ff315799;box-shadow:0 0 35px #ff315744;text-align:center;pointer-events:auto}
#fstz-title{font-size:18px;letter-spacing:5px;color:#f4dce1;font-weight:900}
#fstz-track{height:5px;background:#3b1721;border-radius:10px;margin:23px 8px 14px;overflow:hidden}
#fstz-bar{height:100%;width:0;background:linear-gradient(90deg,#ff234c,#ff9aa9);box-shadow:0 0 12px #ff3157}
#fstz-result{font-size:15px;font-weight:900;letter-spacing:2px;color:white;min-height:20px}
#fstz-note{font-size:10px;color:#b99ba2;margin-top:10px;line-height:1.4}
#fstz-close{position:absolute;right:10px;top:7px;background:none;border:0;color:#ddd;font-size:22px}
</style><div id="fstz-float"><div id="fstz-logo">FIRE<br>STZ</div><div id="fstz-tag">FIRE STZ</div></div><button id="fstz-btn">SCAN</button><div id="fstz-scan"><button id="fstz-close">×</button><div id="fstz-title">SCANNING</div><div id="fstz-track"><div id="fstz-bar"></div></div><div id="fstz-result">ANALYZING…</div><div id="fstz-note">Random demo output only — not live market analysis or a trade instruction.</div></div>`;
document.documentElement.appendChild(h);var $=id=>h.querySelector("#"+id),active=false,raf=0,to=0;
function scan(){if(active)return;active=true;$("fstz-scan").style.display="block";$("fstz-title").textContent="SCANNING";$("fstz-result").textContent="ANALYZING…";var start=performance.now(),duration=3200;function frame(now){if(!active)return;var p=Math.min(1,(now-start)/duration);$("fstz-bar").style.width=p*100+"%";if(p<1)raf=requestAnimationFrame(frame);else{var a=["UP SIGNAL","DOWN SIGNAL","WAIT"];var v=a[Math.floor(Math.random()*a.length)];$("fstz-title").textContent="SCAN COMPLETE";$("fstz-result").textContent=v;$("fstz-result").style.color=v==="UP SIGNAL"?"#28e6a0":v==="DOWN SIGNAL"?"#ff526c":"#ffd36b";$("fstz-note").textContent="Random demo output. Does not read Quotex candles, predict price, or place trades.";to=setTimeout(stop,3000)}}raf=requestAnimationFrame(frame)}
function stop(){active=false;cancelAnimationFrame(raf);clearTimeout(to);$("fstz-scan").style.display="none";$("fstz-bar").style.width="0%"}
$("fstz-float").onclick=scan;$("fstz-btn").onclick=scan;$("fstz-close").onclick=stop;
})();
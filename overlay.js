(function(){
  if(document.getElementById("fireqx-root")) return;
  const root=document.createElement("div");
  root.id="fireqx-root";
  root.innerHTML=`
  <style>
  #fireqx-root{position:fixed;z-index:2147483647;right:18px;bottom:18px;font:13px Arial,sans-serif;color:#eaf7ff}
  #fireqx-root *{box-sizing:border-box}
  #fireqx-panel{width:290px;background:#07111e;border:1px solid #00c8ff;border-radius:17px;box-shadow:0 0 28px #00bfff55;overflow:hidden}
  #fireqx-head{display:flex;align-items:center;gap:10px;padding:12px;background:linear-gradient(100deg,#081c2c,#111026);cursor:move}
  #fireqx-logo{width:42px;height:42px;border-radius:13px;border:1px solid #00d5ff;background:#04121e;color:#00d5ff;display:grid;place-items:center;font-weight:900;box-shadow:0 0 15px #00c8ff66}
  #fireqx-name{font-weight:900;letter-spacing:1px;font-size:15px}#fireqx-sub{font-size:9px;color:#8caabd;letter-spacing:1.5px;margin-top:3px}
  #fireqx-close{margin-left:auto;border:0;background:transparent;color:#9bb5c8;font-size:20px;cursor:pointer}
  #fireqx-body{padding:13px}
  #fireqx-status{padding:11px;border:1px solid #20374a;border-radius:11px;background:#091725;text-align:center;color:#f5c75e;font-weight:800;font-size:16px}
  #fireqx-info{font-size:11px;color:#9ab1c4;line-height:1.5;margin:10px 1px}
  .fireqx-btn{width:100%;padding:11px;border:0;border-radius:10px;background:linear-gradient(90deg,#00c8ff,#1769ff);color:#00111b;font-weight:900;cursor:pointer;margin-top:7px}
  .fireqx-btn.alt{background:#14283a;color:#d9efff;border:1px solid #29455d}
  #fireqx-result{font-size:11px;line-height:1.5;color:#b8cede;margin-top:10px;min-height:30px}
  #fireqx-file{display:none}
  </style>
  <div id="fireqx-panel">
    <div id="fireqx-head"><div id="fireqx-logo">STZ</div><div><div id="fireqx-name">FIRE STZ</div><div id="fireqx-sub">QUOTEX CHART ASSISTANT</div></div><button id="fireqx-close" title="Close">×</button></div>
    <div id="fireqx-body">
      <div id="fireqx-status">READY TO SCAN</div>
      <div id="fireqx-info">এই overlay Quotex পেজে চলে। চার্টটি canvas/WebGL হলে browser নিরাপত্তার কারণে bookmarklet থেকে নির্ভরযোগ্যভাবে পড়া নাও যেতে পারে।</div>
      <button class="fireqx-btn" id="fireqx-scan">SCAN PAGE FOR CHART</button>
      <button class="fireqx-btn alt" id="fireqx-upload">ANALYZE CHART SCREENSHOT</button>
      <input id="fireqx-file" type="file" accept="image/*">
      <div id="fireqx-result">স্ক্যানের পর ফলাফল এখানে দেখাবে।</div>
    </div>
  </div>`;
  document.documentElement.appendChild(root);
  const $=id=>root.querySelector("#"+id);
  $("fireqx-close").onclick=()=>root.remove();
  $("fireqx-upload").onclick=()=>$("fireqx-file").click();
  $("fireqx-scan").onclick=()=>{
    $("fireqx-status").textContent="CHECKING PAGE…";
    const canvases=[...document.querySelectorAll("canvas")];
    let readable=0,blocked=0;
    canvases.forEach(c=>{try{const ctx=c.getContext("2d");if(ctx&&c.width&&c.height){ctx.getImageData(Math.max(0,c.width-3),Math.max(0,c.height-3),1,1);readable++}}catch(e){blocked++}});
    if(!canvases.length){
      $("fireqx-status").textContent="CHART NOT FOUND";
      $("fireqx-result").textContent="এই পেজে accessible canvas পাওয়া যায়নি। Quotex chart screenshot upload করে বিশ্লেষণের জন্য ব্যবহার করো।";
    }else if(readable===0){
      $("fireqx-status").textContent="CHART ACCESS BLOCKED";
      $("fireqx-result").textContent="Canvas পাওয়া গেছে, কিন্তু browser security/WebGL-এর কারণে পড়া যাচ্ছে না। Screenshot upload করো।";
    }else{
      $("fireqx-status").textContent="CHART ELEMENT FOUND";
      $("fireqx-result").textContent="Canvas element পাওয়া গেছে ("+canvases.length+"টি; readable "+readable+")। শুধু canvas পাওয়া মানেই candle data পড়া বা নির্ভরযোগ্য UP/DOWN signal পাওয়া নয়। Screenshot upload করে বিশ্লেষণ করো।";
    }
  };
  $("fireqx-file").onchange=e=>{
    const f=e.target.files&&e.target.files[0];if(!f)return;
    $("fireqx-status").textContent="SCREENSHOT LOADED";
    $("fireqx-result").textContent="Screenshot নেওয়া হয়েছে: "+f.name+". এই bookmarklet-এ AI/API সংযুক্ত নেই, তাই স্বয়ংক্রিয় prediction তৈরি হচ্ছে না। ছবিটি ChatGPT-তে পাঠালে candle analysis করা যাবে।";
  };
  // Drag panel by its header
  let drag=false,sx=0,sy=0,ox=0,oy=0;
  const panel=$("fireqx-panel"),head=$("fireqx-head");
  head.addEventListener("pointerdown",e=>{if(e.target===$("fireqx-close"))return;drag=true;sx=e.clientX;sy=e.clientY;const r=panel.getBoundingClientRect();ox=r.left;oy=r.top;head.setPointerCapture(e.pointerId)});
  head.addEventListener("pointermove",e=>{if(!drag)return;panel.style.position="fixed";panel.style.left=(ox+e.clientX-sx)+"px";panel.style.top=(oy+e.clientY-sy)+"px";panel.style.right="auto";panel.style.bottom="auto"});
  head.addEventListener("pointerup",()=>drag=false);
})();
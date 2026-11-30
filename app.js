// mealo - erste Version. Alles wird nur auf dem Geraet gespeichert (localStorage).
var APP_NAME = "mealO"; // Name hier aendern (und in index.html <title>)

var FOODS = {
  "Protein": [["haehnchen","Hähnchen","🍗"],["rind","Hackfleisch","🥩"],["lachs","Lachs","🐟"],["thunfisch","Thunfisch","🐟"],["ei","Eier","🥚"],["tofu","Tofu","🧈"],["kichererbsen","Kichererbsen","🫘"],["linsen","Linsen","🫘"],["feta","Feta","🧀"],["mozzarella","Mozzarella","🧀"],["joghurt","Joghurt","🥛"]],
  "Beilagen": [["reis","Reis","🍚"],["nudeln","Nudeln","🍝"],["kartoffeln","Kartoffeln","🥔"],["brot","Brot","🍞"],["wraps","Wraps","🌯"],["couscous","Couscous","🌾"],["haferflocken","Haferflocken","🥣"]],
  "Gemüse": [["tomaten","Tomaten","🍅"],["paprika","Paprika","🫑"],["zwiebel","Zwiebeln","🧅"],["knoblauch","Knoblauch","🧄"],["brokkoli","Brokkoli","🥦"],["karotten","Karotten","🥕"],["spinat","Spinat","🥬"],["gurke","Gurke","🥒"],["champignons","Champignons","🍄"],["zucchini","Zucchini","🥒"],["mais","Mais","🌽"],["avocado","Avocado","🥑"]],
  "Obst": [["banane","Bananen","🍌"],["apfel","Äpfel","🍎"],["beeren","Beeren","🫐"]],
  "Extras": [["kaese","Käse","🧀"],["sahne","Sahne","🥛"],["sojasosse","Sojasoße","🍶"],["pesto","Pesto","🌿"]]
};
// Salz, Pfeffer, Oel, Wasser gelten als vorhanden.
var RECIPES = [
 {n:"Spaghetti Aglio e Olio",t:10,e:"🍝",i:["nudeln","knoblauch"],s:["Nudeln kochen.","Knoblauch in Öl anbraten.","Alles mischen, salzen, fertig."]},
 {n:"Tomaten-Nudeln",t:15,e:"🍝",i:["nudeln","tomaten","zwiebel"],s:["Nudeln kochen.","Zwiebel und Tomaten 8 Min. in der Pfanne köcheln.","Mit den Nudeln mischen."]},
 {n:"Pesto-Nudeln",t:10,e:"🌿",i:["nudeln","pesto"],s:["Nudeln kochen.","Pesto unterrühren."]},
 {n:"Hähnchen-Reis-Pfanne",t:20,e:"🍗",i:["haehnchen","reis","paprika"],s:["Reis kochen.","Hähnchen in Stücken anbraten.","Paprika dazu, 5 Min. braten, mit Reis servieren."]},
 {n:"Hähnchen-Wrap",t:15,e:"🌯",i:["haehnchen","wraps","gurke"],s:["Hähnchen in Streifen braten.","Mit Gurke in den Wrap rollen."]},
 {n:"Rührei auf Brot",t:8,e:"🍳",i:["ei","brot"],s:["Eier verquirlen und stocken lassen.","Auf Brot servieren."]},
 {n:"Avocado-Toast mit Ei",t:10,e:"🥑",i:["brot","avocado","ei"],s:["Brot toasten.","Avocado zerdrücken, aufs Brot.","Spiegelei obendrauf."]},
 {n:"Gemüse-Omelett",t:12,e:"🍳",i:["ei","paprika","zwiebel"],s:["Gemüse klein schneiden und anbraten.","Eier drübergießen und stocken lassen."]},
 {n:"Pilz-Rahm-Nudeln",t:20,e:"🍄",i:["nudeln","champignons","sahne"],s:["Nudeln kochen.","Pilze anbraten, Sahne dazu.","Mit den Nudeln mischen."]},
 {n:"Hack-Tomaten-Sauce",t:25,e:"🍅",i:["rind","tomaten","nudeln","zwiebel"],s:["Zwiebel und Hack anbraten.","Tomaten dazu, 10 Min. köcheln.","Zu Nudeln servieren."]},
 {n:"Lachs mit Kartoffeln",t:25,e:"🐟",i:["lachs","kartoffeln"],s:["Kartoffeln in Stücken 15 Min. kochen.","Lachs 4 Min. pro Seite braten."]},
 {n:"Thunfisch-Nudelsalat",t:15,e:"🐟",i:["thunfisch","nudeln","mais"],s:["Nudeln kochen und abkühlen.","Thunfisch und Mais untermischen."]},
 {n:"Kichererbsen-Curry-Pfanne",t:20,e:"🫘",i:["kichererbsen","tomaten","zwiebel","reis"],s:["Reis kochen.","Zwiebel, Tomaten und Kichererbsen 10 Min. köcheln.","Würzen und über den Reis geben."]},
 {n:"Linsen-Pfanne",t:20,e:"🫘",i:["linsen","karotten","zwiebel"],s:["Linsen nach Packung kochen.","Karotten und Zwiebel anbraten.","Alles mischen."]},
 {n:"Tofu-Gemüse-Pfanne",t:18,e:"🥦",i:["tofu","brokkoli","sojasosse","reis"],s:["Reis kochen.","Tofu knusprig braten.","Brokkoli und Sojasoße dazu, mit Reis servieren."]},
 {n:"Reis-Gemüse-Bowl",t:18,e:"🥗",i:["reis","brokkoli","karotten","sojasosse"],s:["Reis kochen.","Gemüse braten, mit Sojasoße abschmecken.","In eine Schüssel geben."]},
 {n:"Caprese-Brot",t:8,e:"🍅",i:["brot","tomaten","mozzarella"],s:["Brot toasten.","Tomate und Mozzarella in Scheiben drauf."]},
 {n:"Griechischer Salat",t:10,e:"🥒",i:["gurke","tomaten","feta","zwiebel"],s:["Alles würfeln.","Mit Öl mischen, Feta drüber."]},
 {n:"Couscous-Bowl",t:12,e:"🌾",i:["couscous","paprika","feta"],s:["Couscous mit heißem Wasser quellen lassen.","Paprika und Feta untermischen."]},
 {n:"Spinat-Ei-Pfanne",t:12,e:"🥬",i:["spinat","ei","knoblauch"],s:["Knoblauch und Spinat anbraten.","Eier dazu und stocken lassen."]},
 {n:"Bratkartoffeln mit Ei",t:25,e:"🥔",i:["kartoffeln","zwiebel","ei"],s:["Kartoffeln in Scheiben knusprig braten.","Zwiebel dazu, Spiegelei obendrauf."]},
 {n:"Ofengemüse mit Feta",t:30,e:"🫑",i:["paprika","zucchini","feta"],s:["Gemüse schneiden, mit Öl bei 200 Grad 20 Min. backen.","Feta darüberbröseln."]},
 {n:"Käse-Quesadilla",t:10,e:"🧀",i:["wraps","kaese"],s:["Käse auf den Wrap, zusammenklappen.","Beidseitig in der Pfanne knusprig braten."]},
 {n:"Joghurt-Bowl",t:5,e:"🥣",i:["joghurt","haferflocken","beeren"],s:["Joghurt in eine Schüssel.","Haferflocken und Beeren drauf."]},
 {n:"Bananen-Hafer-Pancakes",t:12,e:"🥞",i:["banane","haferflocken","ei"],s:["Banane zerdrücken, mit Ei und Haferflocken mischen.","Kleine Pancakes braten."]},
 {n:"Porridge mit Apfel",t:10,e:"🍎",i:["haferflocken","apfel"],s:["Haferflocken mit Wasser oder Milch aufkochen.","Apfel würfeln und drauf."]},
 {n:"Thunfisch-Toast",t:8,e:"🐟",i:["thunfisch","brot","tomaten"],s:["Brot toasten.","Thunfisch und Tomate drauf."]},
 {n:"Kartoffel-Brokkoli-Pfanne",t:25,e:"🥦",i:["kartoffeln","brokkoli","kaese"],s:["Kartoffeln vorkochen und braten.","Brokkoli dazu, Käse drüber schmelzen."]},
 {n:"Mais-Reis-Pfanne",t:15,e:"🌽",i:["reis","mais","paprika"],s:["Reis kochen.","Paprika und Mais anbraten, mischen."]},
 {n:"Hähnchen-Pilz-Pfanne",t:20,e:"🍗",i:["haehnchen","champignons","knoblauch"],s:["Hähnchen anbraten.","Pilze und Knoblauch dazu, 6 Min. braten."]}
];
var STAPLES = {
  "Vorrat (hält lange)": [["nudeln","Nudeln","🍝"],["reis","Reis","🍚"],["haferflocken","Haferflocken","🥣"],["dosentomaten","Dosentomaten","🥫"],["passata","Passierte Tomaten","🥫"],["kichererbsen","Dose Kichererbsen","🫘"],["linsen","Linsen","🫘"],["thunfisch","Thunfisch (Dose)","🐟"],["mais","Mais (Dose)","🌽"],["brot","Toast oder Brot","🍞"],["kartoffeln","Kartoffeln","🥔"],["zwiebel","Zwiebeln","🧅"],["knoblauch","Knoblauch","🧄"]],
  "Kühlschrank": [["eier","Eier","🥚"],["butter","Butter","🧈"],["milch","Milch","🥛"],["kaese","Käse","🧀"],["joghurt","Joghurt","🥛"]],
  "Würzen": [["salz","Salz","🧂"],["pfeffer","Pfeffer","🧂"],["oel","Öl zum Braten","🫒"],["paprikapulver","Paprikapulver","🌶️"],["oregano","Oregano","🌿"],["basilikum","Basilikum","🌿"],["curry","Currypulver","🍛"],["chili","Chili","🌶️"],["kreuzkuemmel","Kreuzkümmel","🌿"],["zimt","Zimt","🍂"],["muskat","Muskat","🌰"],["brühe","Gemüsebrühe","🍲"],["ketchup","Ketchup","🍅"],["senf","Senf","🥫"]],
  "Gut zu haben": [["tk-gemuese","TK-Gemüse","🥦"],["tk-pizza","Tiefkühlpizza","🍕"],["nussmus","Erdnussbutter","🥜"],["kaffee","Kaffee oder Tee","☕"]]
};
var IDEAS = ["Nudeln + Dosentomaten + Zwiebel = Tomatensauce in 15 Min.","Eier + Toast = Rührei oder Spiegelei in 8 Min.","Reis + TK-Gemüse + Sojasoße oder Brühe = Pfanne in 15 Min.","Haferflocken + Milch + Banane = Frühstück in 5 Min."];
var SPICES = {
 "Spaghetti Aglio e Olio":["chili","salz"],"Tomaten-Nudeln":["oregano","basilikum","pfeffer"],"Pesto-Nudeln":["pfeffer"],
 "Hähnchen-Reis-Pfanne":["paprikapulver","curry"],"Hähnchen-Wrap":["paprikapulver","pfeffer"],"Rührei auf Brot":["salz","pfeffer"],
 "Avocado-Toast mit Ei":["chili","salz"],"Gemüse-Omelett":["pfeffer","paprikapulver"],"Pilz-Rahm-Nudeln":["pfeffer","muskat"],
 "Hack-Tomaten-Sauce":["oregano","paprikapulver","pfeffer"],"Lachs mit Kartoffeln":["salz","pfeffer"],"Thunfisch-Nudelsalat":["pfeffer","paprikapulver"],
 "Kichererbsen-Curry-Pfanne":["curry","kreuzkuemmel"],"Linsen-Pfanne":["kreuzkuemmel","brühe"],"Tofu-Gemüse-Pfanne":["chili","pfeffer"],
 "Reis-Gemüse-Bowl":["chili"],"Caprese-Brot":["basilikum","pfeffer","salz"],"Griechischer Salat":["oregano","pfeffer"],
 "Couscous-Bowl":["kreuzkuemmel","pfeffer"],"Spinat-Ei-Pfanne":["muskat","pfeffer"],"Bratkartoffeln mit Ei":["paprikapulver","pfeffer"],
 "Ofengemüse mit Feta":["oregano","paprikapulver"],"Käse-Quesadilla":["paprikapulver","chili"],"Joghurt-Bowl":["zimt"],
 "Bananen-Hafer-Pancakes":["zimt"],"Porridge mit Apfel":["zimt"],"Thunfisch-Toast":["pfeffer","oregano"],
 "Kartoffel-Brokkoli-Pfanne":["muskat","pfeffer"],"Mais-Reis-Pfanne":["paprikapulver","chili"],"Hähnchen-Pilz-Pfanne":["pfeffer","paprikapulver"]
};
RECIPES.forEach(function(r){ r.g=SPICES[r.n]||[]; });
var DAYS = ["Mo","Di","Mi","Do","Fr","Sa","So"];
var NAMES = {}, EMOJI = {};
Object.keys(FOODS).forEach(function(c){FOODS[c].forEach(function(f){NAMES[f[0]]=f[1];EMOJI[f[0]]=f[2];});});

Object.keys(STAPLES).forEach(function(c){STAPLES[c].forEach(function(f){NAMES["s:"+f[0]]=f[1];EMOJI["s:"+f[0]]=f[2];});});
var KEY = "mealo.v1";
var state = {tab:"foods", picked:[], custom:[], plan:[], checked:{}, swaps:0, lack:[], removed:[], planSig:""};
try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) for (var k in s) state[k]=s[k]; } catch(e){}
function save(){ try{localStorage.setItem(KEY, JSON.stringify(state));}catch(e){} }
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function nm(id){ return NAMES[id] || id.replace(/^c:/,""); }
function has(id){ return state.picked.indexOf(id)>-1; }

function makePlan(seed){
  var res = RECIPES.map(function(r,idx){
    var miss = r.i.filter(function(x){return !has(x);});
    return {idx:idx, miss:miss, score: miss.length*10 + ((idx*7+seed*13)%10)};
  }).filter(function(x){ return x.miss.length<=1 && x.miss.length<RECIPES[x.idx].i.length; });
  res.sort(function(a,b){return a.score-b.score;});
  // moeglichst abwechslungsreich: pro Hauptzutat nicht zu oft
  var out=[], used={};
  res.forEach(function(x){
    if(out.length>=7) return;
    var main = RECIPES[x.idx].i[0];
    if((used[main]||0)>=2) return;
    used[main]=(used[main]||0)+1; out.push({r:x.idx,miss:x.miss});
  });
  res.forEach(function(x){ if(out.length<7 && !out.some(function(o){return o.r===x.idx;})) out.push({r:x.idx,miss:x.miss}); });
  return out;
}

function shopList(){
  var map={}, order=[];
  function add(id,n){ if(state.removed.indexOf(id)>-1) return; if(!(id in map)){map[id]=0;order.push(id);} map[id]+=n; }
  state.plan.forEach(function(p){ RECIPES[p.r].i.forEach(function(id){ add(id,1); }); });
  state.picked.forEach(function(id){ add(id,0); });
  state.lack.forEach(function(f){ add("s:"+f,0); });
  return order.map(function(id){return {id:id,n:map[id]};});
}
function catOf(id){
  if(id.indexOf("c:")===0) return "Deine Extras";
  if(id.indexOf("s:")===0) return "Grundvorrat";
  for (var c in FOODS) for (var i=0;i<FOODS[c].length;i++) if(FOODS[c][i][0]===id) return c;
  return "Extras";
}

function viewFoods(){
  var h='<span class="logo">'+esc(APP_NAME)+'</span><h1>Was isst du eigentlich gern?</h1><p class="sub">Tipp alles an, was du magst. Daraus bauen wir deine Woche.</p>';
  Object.keys(FOODS).forEach(function(c){
    h+='<h2>'+c+'</h2><div class="chips">';
    FOODS[c].forEach(function(f){ h+='<button class="chip'+(has(f[0])?' on':'')+'" data-food="'+f[0]+'">'+f[2]+' '+f[1]+'</button>'; });
    h+='</div>';
  });
  h+='<h2>Deine Extras</h2><div class="chips">';
  state.custom.forEach(function(c){ h+='<button class="chip custom'+(has("c:"+c)?' on':'')+'" data-food="c:'+esc(c)+'">'+esc(c)+'</button>'; });
  h+='<button class="chip add" id="addc">+ Eigenes</button></div>';
  h+='<p class="note">Eigene Lebensmittel landen auf deiner Einkaufsliste. Rezepte gibt es in dieser ersten Version nur aus der Liste oben.</p>';
  return h;
}
function viewPlan(){
  if(!state.plan.length) return '<h1>Deine Woche</h1><div class="empty"><div class="big">🍽️</div>'+(state.picked.length?'Mit diesen Lebensmitteln finde ich noch kein Rezept.<br>Wähl ein paar mehr, zum Beispiel eine Beilage und etwas Gemüse.':'Noch kein Plan.<br>Wähl erst ein paar Lieblinge aus, am besten 8 oder mehr.')+'<button class="btn" data-go="foods">Zu den Lieblingen</button></div>';
  var h='<h1>Deine Woche</h1><p class="sub">Schnell gekocht, nur aus deinen Sachen.</p>';
  state.plan.forEach(function(p,i){
    var r=RECIPES[p.r];
    h+='<div class="card"><div class="top"><div class="em" style="background:'+['#B6FF3B','#FF9ACB','#C4B5FD','#FFE066'][i%4]+'">'+r.e+'</div><div><span class="day">'+DAYS[i]+'</span><h3>'+esc(r.n)+'</h3><div class="meta">⏱ '+r.t+' Min.</div></div></div>';
    h+='<div>'+r.i.map(function(id){return '<span class="badge'+(p.miss.indexOf(id)>-1?' miss':'')+'">'+nm(id)+'</span>';}).join('')+'</div>';
    if(r.g.length) h+='<div>'+r.g.map(function(id){return '<span class="badge sp'+(state.lack.indexOf(id)>-1?' miss':'')+'">'+(EMOJI["s:"+id]||'🧂')+' '+nm("s:"+id)+'</span>';}).join('')+'</div>';
    if(p.miss.length) h+='<div class="meta">Rosa = fehlt noch, kommt auf die Einkaufsliste.</div>';
    h+='<details><summary>So geht\'s</summary><ol>'+r.s.concat(r.g.length?['Abschmecken mit '+r.g.map(function(id){return nm('s:'+id);}).join(', ')+'.']:[]).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol></details></div>';
  });
  h+='<button class="btn light" id="again">🔄 Neuer Vorschlag</button>';
  return h;
}
function viewStock(){
  var h='<h1>Dein Grundvorrat</h1><p class="sub">Das sollte immer da sein. Tipp an, was dir fehlt: es landet automatisch auf der Einkaufsliste.</p>';
  Object.keys(STAPLES).forEach(function(c){
    h+='<h2>'+c+'</h2><div class="chips">';
    STAPLES[c].forEach(function(f){ h+='<button class="chip lack'+(state.lack.indexOf(f[0])>-1?' on':'')+'" data-lack="'+f[0]+'">'+f[2]+' '+f[1]+'</button>'; });
    h+='</div>';
  });
  h+='<h2>Daraus kochst du</h2><div class="card"><ol>'+IDEAS.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol></div>';
  return h;
}
function viewShop(){
  var list=shopList();
  if(!list.length) return '<h1>Einkauf</h1><div class="empty"><div class="big">🛒</div>Noch leer. Bau erst deine Woche.<button class="btn" data-go="foods">Los geht\'s</button></div>';
  var h='<h1>Einkauf</h1><p class="sub">Tipp zum Abhaken, Minus zum Entfernen.</p>', cats={};
  list.forEach(function(x){ (cats[catOf(x.id)]=cats[catOf(x.id)]||[]).push(x); });
  Object.keys(cats).forEach(function(c){
    h+='<h2>'+c+'</h2>';
    cats[c].forEach(function(x){
      var d=state.checked[x.id];
      h+='<div class="row'+(d?' done':'')+'" data-check="'+esc(x.id)+'"><span class="box">'+(d?'✓':'')+'</span>'+(EMOJI[x.id]||'')+' '+esc(nm(x.id))+(x.n>1?'<small>für '+x.n+' Rezepte</small>':'<small></small>')+'<button class="minus" data-rm="'+esc(x.id)+'" aria-label="Entfernen">−</button></div>';
    });
  });
  h+='<button class="btn light" id="clear">Haken entfernen</button><p class="note">Hinweis: Mengen fehlen noch. Gewürze (lila in den Rezepten) stehen nur hier, wenn du sie im Vorrat als fehlend antippst. Öl gilt als vorhanden.</p>';
  return h;
}
function sig(){ return state.picked.slice().sort().join(","); }
function render(){
  if(state.tab==="plan" && state.picked.length && (!state.plan.length || state.planSig!==sig())){ state.plan=makePlan(state.swaps); state.planSig=sig(); save(); }
  var cta=document.getElementById("cta");
  if(state.tab==="foods" && state.picked.length){ cta.className="on"; cta.innerHTML='<button class="btn" id="make">✨ Meine Rezepte ansehen ('+state.picked.length+')</button>'; }
  else { cta.className=""; cta.innerHTML=""; }
  var v = state.tab==="stock"?viewStock():state.tab==="plan"?viewPlan():state.tab==="shop"?viewShop():viewFoods();
  document.getElementById("app").innerHTML=v;
  var bs=document.querySelectorAll("#tabs button");
  for(var i=0;i<bs.length;i++) bs[i].className = bs[i].getAttribute("data-tab")===state.tab?"active":"";
}
function go(t){ state.tab=t; save(); render(); document.getElementById('app').scrollTop=0; }

document.addEventListener("click",function(e){
  var t=e.target.closest("button, .row"); if(!t) return;
  if(t.hasAttribute("data-tab")) return go(t.getAttribute("data-tab"));
  if(t.hasAttribute("data-go")) return go(t.getAttribute("data-go"));
  if(t.hasAttribute("data-food")){
    var id=t.getAttribute("data-food"), p=state.picked.indexOf(id);
    if(p>-1) state.picked.splice(p,1); else { state.picked.push(id); var r1=state.removed.indexOf(id); if(r1>-1) state.removed.splice(r1,1); }
    var y=document.getElementById('app').scrollTop; save(); render(); document.getElementById('app').scrollTop=y; return;
  }
  if(t.hasAttribute("data-lack")){
    var o=t.getAttribute("data-lack"), q=state.lack.indexOf(o);
    if(q>-1) state.lack.splice(q,1); else { state.lack.push(o); var r0=state.removed.indexOf("s:"+o); if(r0>-1) state.removed.splice(r0,1); }
    var y3=document.getElementById('app').scrollTop; save(); render(); document.getElementById('app').scrollTop=y3; return;
  }
  if(t.hasAttribute("data-rm")){
    var rid=t.getAttribute("data-rm");
    if(rid.indexOf("s:")===0){ var li=state.lack.indexOf(rid.slice(2)); if(li>-1) state.lack.splice(li,1); }
    if(state.removed.indexOf(rid)<0) state.removed.push(rid);
    var y4=document.getElementById('app').scrollTop; save(); render(); document.getElementById('app').scrollTop=y4; return;
  }
  if(t.id==="addc"){
    var v=prompt("Welches Lebensmittel möchtest du hinzufügen?");
    v=(v||"").trim().slice(0,40);
    if(v && state.custom.indexOf(v)<0){ state.custom.push(v); state.picked.push("c:"+v); save(); render(); }
    return;
  }
  if(t.id==="make"||t.id==="again"){
    if(t.id==="make") state.swaps=0; else state.swaps++;
    state.plan=makePlan(state.swaps); state.planSig=sig(); state.checked={}; state.removed=[]; save();
    if(!state.plan.length){ alert("Mit diesen Lebensmitteln finde ich noch kein Rezept. Wähl bitte noch ein paar mehr, zum Beispiel eine Beilage und etwas Gemüse."); return go("foods"); }
    return go("plan");
  }
  if(t.hasAttribute("data-check")){ var k=t.getAttribute("data-check"); state.checked[k]=!state.checked[k]; save(); var y2=document.getElementById('app').scrollTop; render(); document.getElementById('app').scrollTop=y2; return; }
  if(t.id==="clear"){ state.checked={}; save(); render(); }
});
render();

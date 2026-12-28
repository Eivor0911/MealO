// mealo v10 - Leicht-Modus (Diaetrezepte), Rezeptansicht mit Bild, Uebungen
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
 {n:"Spaghetti Aglio e Olio",t:10,e:"🍝",i:["nudeln","knoblauch"],s:["Nudeln kochen.","Knoblauch in Öl anbraten.","Alles mischen, salzen, fertig."],img:"aglio-olio"},
 {n:"Tomaten-Nudeln",t:15,e:"🍝",i:["nudeln","tomaten","zwiebel"],s:["Nudeln kochen.","Zwiebel und Tomaten 8 Min. in der Pfanne köcheln.","Mit den Nudeln mischen."],img:"tomaten-nudeln"},
 {n:"Pesto-Nudeln",t:10,e:"🌿",i:["nudeln","pesto"],s:["Nudeln kochen.","Pesto unterrühren."],img:"pesto-nudeln"},
 {n:"Hähnchen-Reis-Pfanne",t:20,e:"🍗",i:["haehnchen","reis","paprika"],s:["Reis kochen.","Hähnchen in Stücken anbraten.","Paprika dazu, 5 Min. braten, mit Reis servieren."],img:"haehnchen-reis-pfanne"},
 {n:"Hähnchen-Wrap",t:15,e:"🌯",i:["haehnchen","wraps","gurke"],s:["Hähnchen in Streifen braten.","Mit Gurke in den Wrap rollen."],img:"haehnchen-wrap"},
 {n:"Rührei auf Brot",t:8,e:"🍳",i:["ei","brot"],s:["Eier verquirlen und stocken lassen.","Auf Brot servieren."],img:"ruehrei-brot"},
 {n:"Avocado-Toast mit Ei",t:10,e:"🥑",i:["brot","avocado","ei"],s:["Brot toasten.","Avocado zerdrücken, aufs Brot.","Spiegelei obendrauf."],img:"avocado-toast-ei"},
 {n:"Gemüse-Omelett",t:12,e:"🍳",i:["ei","paprika","zwiebel"],s:["Gemüse klein schneiden und anbraten.","Eier drübergießen und stocken lassen."],img:"gemuese-omelett"},
 {n:"Pilz-Rahm-Nudeln",t:20,e:"🍄",i:["nudeln","champignons","sahne"],s:["Nudeln kochen.","Pilze anbraten, Sahne dazu.","Mit den Nudeln mischen."],img:"pilz-rahm-nudeln"},
 {n:"Hack-Tomaten-Sauce",t:25,e:"🍅",i:["rind","tomaten","nudeln","zwiebel"],s:["Zwiebel und Hack anbraten.","Tomaten dazu, 10 Min. köcheln.","Zu Nudeln servieren."],img:"hack-tomaten-sauce"},
 {n:"Lachs mit Kartoffeln",t:25,e:"🐟",i:["lachs","kartoffeln"],s:["Kartoffeln in Stücken 15 Min. kochen.","Lachs 4 Min. pro Seite braten."],img:"lachs-kartoffeln"},
 {n:"Thunfisch-Nudelsalat",t:15,e:"🐟",i:["thunfisch","nudeln","mais"],s:["Nudeln kochen und abkühlen.","Thunfisch und Mais untermischen."],img:"thunfisch-nudelsalat"},
 {n:"Kichererbsen-Curry-Pfanne",t:20,e:"🫘",i:["kichererbsen","tomaten","zwiebel","reis"],s:["Reis kochen.","Zwiebel, Tomaten und Kichererbsen 10 Min. köcheln.","Würzen und über den Reis geben."],img:"kichererbsen-curry"},
 {n:"Linsen-Pfanne",t:20,e:"🫘",i:["linsen","karotten","zwiebel"],s:["Linsen nach Packung kochen.","Karotten und Zwiebel anbraten.","Alles mischen."],img:"linsen-pfanne"},
 {n:"Tofu-Gemüse-Pfanne",t:18,e:"🥦",i:["tofu","brokkoli","sojasosse","reis"],s:["Reis kochen.","Tofu knusprig braten.","Brokkoli und Sojasoße dazu, mit Reis servieren."],img:"tofu-gemuese-pfanne"},
 {n:"Reis-Gemüse-Bowl",t:18,e:"🥗",i:["reis","brokkoli","karotten","sojasosse"],s:["Reis kochen.","Gemüse braten, mit Sojasoße abschmecken.","In eine Schüssel geben."],img:"reis-gemuese-bowl"},
 {n:"Caprese-Brot",t:8,e:"🍅",i:["brot","tomaten","mozzarella"],s:["Brot toasten.","Tomate und Mozzarella in Scheiben drauf."],img:"caprese-brot"},
 {n:"Griechischer Salat",t:10,e:"🥒",i:["gurke","tomaten","feta","zwiebel"],s:["Alles würfeln.","Mit Öl mischen, Feta drüber."],img:"griechischer-salat"},
 {n:"Couscous-Bowl",t:12,e:"🌾",i:["couscous","paprika","feta"],s:["Couscous mit heißem Wasser quellen lassen.","Paprika und Feta untermischen."],img:"couscous-bowl"},
 {n:"Spinat-Ei-Pfanne",t:12,e:"🥬",i:["spinat","ei","knoblauch"],s:["Knoblauch und Spinat anbraten.","Eier dazu und stocken lassen."],img:"spinat-ei-pfanne"},
 {n:"Bratkartoffeln mit Ei",t:25,e:"🥔",i:["kartoffeln","zwiebel","ei"],s:["Kartoffeln in Scheiben knusprig braten.","Zwiebel dazu, Spiegelei obendrauf."],img:"bratkartoffeln-ei"},
 {n:"Ofengemüse mit Feta",t:30,e:"🫑",i:["paprika","zucchini","feta"],s:["Gemüse schneiden, mit Öl bei 200 Grad 20 Min. backen.","Feta darüberbröseln."],img:"ofengemuese-feta"},
 {n:"Käse-Quesadilla",t:10,e:"🧀",i:["wraps","kaese"],s:["Käse auf den Wrap, zusammenklappen.","Beidseitig in der Pfanne knusprig braten."],img:"kaese-quesadilla"},
 {n:"Joghurt-Bowl",t:5,e:"🥣",i:["joghurt","haferflocken","beeren"],s:["Joghurt in eine Schüssel.","Haferflocken und Beeren drauf."],img:"joghurt-bowl"},
 {n:"Bananen-Hafer-Pancakes",t:12,e:"🥞",i:["banane","haferflocken","ei"],s:["Banane zerdrücken, mit Ei und Haferflocken mischen.","Kleine Pancakes braten."],img:"bananen-pancakes"},
 {n:"Porridge mit Apfel",t:10,e:"🍎",i:["haferflocken","apfel"],s:["Haferflocken mit Wasser oder Milch aufkochen.","Apfel würfeln und drauf."],img:"porridge-apfel"},
 {n:"Thunfisch-Toast",t:8,e:"🐟",i:["thunfisch","brot","tomaten"],s:["Brot toasten.","Thunfisch und Tomate drauf."],img:"thunfisch-toast"},
 {n:"Kartoffel-Brokkoli-Pfanne",t:25,e:"🥦",i:["kartoffeln","brokkoli","kaese"],s:["Kartoffeln vorkochen und braten.","Brokkoli dazu, Käse drüber schmelzen."],img:"kartoffel-brokkoli-pfanne"},
 {n:"Mais-Reis-Pfanne",t:15,e:"🌽",i:["reis","mais","paprika"],s:["Reis kochen.","Paprika und Mais anbraten, mischen."],img:"mais-reis-pfanne"},
 {n:"Hähnchen-Pilz-Pfanne",t:20,e:"🍗",i:["haehnchen","champignons","knoblauch"],s:["Hähnchen anbraten.","Pilze und Knoblauch dazu, 6 Min. braten."],img:"haehnchen-pilz-pfanne"}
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

// --- v10: Diaetrezepte -------------------------------------------------------
var DIET_FOODS = {parmesan:["Parmesan","🧀"],blumenkohl:["Blumenkohl","🥦"],salat:["Salat","🥬"],pute:["Pute","🍗"],skyr:["Skyr","🥛"],ingwer:["Ingwer","🫚"],zitrone:["Zitrone","🍋"]};
var DIET_CAT = {parmesan:"Extras",blumenkohl:"Gemüse",salat:"Gemüse",pute:"Protein",skyr:"Protein",ingwer:"Gemüse",zitrone:"Obst"};
var DIETS = [{id:"lc",n:"Low Carb"},{id:"ka",n:"Kalorienarm"},{id:"hp",n:"High Protein"}];
var DIET_RECIPES = [
 {id:"lc-zucchini",d:"lc",n:"Zucchini-Nudeln mit Hähnchen",t:22,k:420,p:38,e:"🥒",i:["zucchini","haehnchen","parmesan"],g:["salz","pfeffer","paprikapulver"],s:["Zucchini mit dem Spiralschneider zu Nudeln schneiden.","Hähnchen in Streifen schneiden und 6 Min. scharf anbraten.","Zucchini-Nudeln 2 Min. mitbraten, salzen und pfeffern.","Mit Parmesan bestreuen und servieren."]},
 {id:"lc-blumenkohl",d:"lc",n:"Blumenkohl-Reis-Pfanne mit Ei",t:18,k:310,p:24,e:"🥣",i:["blumenkohl","ei","sojasosse"],g:["salz","pfeffer","chili"],s:["Blumenkohl grob raspeln.","Eier verquirlen und in der Pfanne stocken lassen.","Blumenkohl-Reis 5 Min. mitbraten, mit Sojasoße abschmecken."]},
 {id:"lc-lachs",d:"lc",n:"Lachs mit Brokkoli",t:20,k:480,p:34,e:"🐟",i:["lachs","brokkoli","zitrone"],g:["salz","pfeffer"],s:["Brokkoli 5 Min. dämpfen.","Lachs 4 Min. pro Seite braten.","Mit Zitrone und Pfeffer servieren."]},
 {id:"lc-griechischer-salat",d:"lc",n:"Griechischer Salat mit Feta",t:10,k:290,p:12,e:"🥒",i:["gurke","tomaten","feta","zwiebel"],g:["oregano","pfeffer","salz"],s:["Gurke, Tomaten und Zwiebel würfeln.","Mit Öl mischen, Feta drüberbröseln.","Mit Oregano und Pfeffer abschmecken."]},
 {id:"lc-haehnchen-salat-wrap",d:"lc",n:"Hähnchen-Wrap im Salatblatt",t:15,k:350,p:32,e:"🥬",i:["haehnchen","salat","gurke","joghurt"],g:["paprikapulver","pfeffer"],s:["Hähnchen in Streifen braten und würzen.","Salatblätter waschen, mit Gurke und Hähnchen füllen.","Joghurt als Dip dazu."]},
 {id:"lc-spinat-feta-omelett",d:"lc",n:"Spinat-Feta-Omelett",t:12,k:330,p:22,e:"🍳",i:["spinat","ei","feta"],g:["muskat","pfeffer"],s:["Spinat in der Pfanne zusammenfallen lassen.","Eier drübergießen und stocken lassen.","Feta darüberbröseln."]},
 {id:"lc-thunfisch-avocado",d:"lc",n:"Thunfisch-Avocado-Salat",t:10,k:380,p:26,e:"🥑",i:["thunfisch","avocado","tomaten"],g:["pfeffer","salz","chili"],s:["Avocado würfeln, Tomaten halbieren.","Thunfisch abtropfen und untermischen.","Mit Pfeffer und Chili abschmecken."]},
 {id:"lc-champignon-haehnchen",d:"lc",n:"Champignon-Hähnchen-Pfanne",t:25,k:450,p:40,e:"🍄",i:["haehnchen","champignons","sahne"],g:["paprikapulver","pfeffer","muskat"],s:["Hähnchen anbraten.","Pilze dazu, 5 Min. braten.","Sahne angießen und kurz einkochen."]},
 {id:"lc-brokkoli-auflauf",d:"lc",n:"Brokkoli-Käse-Auflauf",t:30,k:390,p:26,e:"🥦",i:["brokkoli","kaese","sahne","ei"],g:["muskat","pfeffer"],s:["Brokkoli 5 Min. vorkochen.","Eier mit Sahne verquirlen und würzen.","Brokkoli in die Form, Eiermasse drüber, Käse drauf, 15 Min. bei 200 Grad."]},
 {id:"lc-puten-paprika",d:"lc",n:"Putenstreifen mit Paprika",t:20,k:360,p:36,e:"🍗",i:["pute","paprika","zwiebel"],g:["paprikapulver","chili"],s:["Pute in Streifen schneiden.","Paprika und Zwiebel anbraten.","Pute dazu, 6 Min. braten, würzen."]},
 {id:"ka-linsensuppe",d:"ka",n:"Linsensuppe mit Gemüse",t:25,k:240,p:14,e:"🥣",i:["linsen","karotten","tomaten","zwiebel"],g:["brühe","kreuzkuemmel"],s:["Zwiebel und Karotten andünsten.","Linsen und Tomaten dazu, mit Brühe 20 Min. köcheln.","Mit Kreuzkümmel abschmecken."]},
 {id:"ka-haehnchen-bowl",d:"ka",n:"Hähnchen-Salat-Bowl",t:20,k:320,p:30,e:"🥗",i:["haehnchen","salat","gurke","tomaten"],g:["pfeffer","salz"],s:["Hähnchen braten und in Streifen schneiden.","Salat, Gurke und Tomaten in eine Schüssel.","Hähnchen drauf, mit Pfeffer und Salz."]},
 {id:"ka-tomatensuppe",d:"ka",n:"Tomatensuppe mit Basilikum",t:20,k:180,p:6,e:"🍅",i:["tomaten","zwiebel","knoblauch"],g:["basilikum","oregano"],s:["Zwiebel und Knoblauch andünsten.","Tomaten dazu, 15 Min. köcheln.","Pürieren und mit Basilikum abschmecken."]},
 {id:"ka-ofengemuese",d:"ka",n:"Ofengemüse mit Feta",t:30,k:300,p:14,e:"🫑",i:["paprika","zucchini","feta"],g:["oregano","paprikapulver"],s:["Gemüse schneiden, mit Öl bei 200 Grad 20 Min. backen.","Feta darüberbröseln."]},
 {id:"ka-joghurt-beeren",d:"ka",n:"Joghurt-Beeren-Bowl",t:5,k:220,p:18,e:"🥣",i:["joghurt","beeren","haferflocken"],g:["zimt"],s:["Joghurt in eine Schüssel.","Beeren und Haferflocken drauf.","Zimt darüber."]},
 {id:"ka-thunfisch-gurke",d:"ka",n:"Thunfisch-Gurken-Salat",t:10,k:250,p:24,e:"🥒",i:["thunfisch","gurke","zwiebel"],g:["pfeffer","salz"],s:["Gurke würfeln, Zwiebel fein schneiden.","Thunfisch abtropfen und untermischen.","Mit Pfeffer und Salz abschmecken."]},
 {id:"ka-brokkoli-kartoffel",d:"ka",n:"Brokkoli-Kartoffel-Pfanne",t:25,k:310,p:12,e:"🥦",i:["brokkoli","kartoffeln","zwiebel"],g:["muskat","pfeffer"],s:["Kartoffeln in Stücken 10 Min. vorkochen.","Zwiebel anbraten, Kartoffeln und Brokkoli dazu.","8 Min. braten und würzen."]},
 {id:"ka-paprika-ei",d:"ka",n:"Paprika-Ei-Pfanne",t:12,k:230,p:16,e:"🍳",i:["paprika","ei","zwiebel"],g:["paprikapulver","pfeffer"],s:["Paprika und Zwiebel anbraten.","Eier drübergießen und stocken lassen.","Würzen und servieren."]},
 {id:"ka-karotten-ingwer-suppe",d:"ka",n:"Karotten-Ingwer-Suppe",t:25,k:190,p:5,e:"🥕",i:["karotten","zwiebel","ingwer"],g:["curry","pfeffer"],s:["Zwiebel und Ingwer andünsten.","Karotten dazu, mit Wasser 15 Min. kochen.","Pürieren und mit Curry abschmecken."]},
 {id:"ka-linsen-salat",d:"ka",n:"Linsen-Salat mit Tomaten",t:15,k:280,p:16,e:"🫘",i:["linsen","tomaten","zwiebel"],g:["kreuzkuemmel","pfeffer"],s:["Linsen nach Packung kochen und abkühlen lassen.","Tomaten und Zwiebel würfeln.","Alles mischen, mit Kreuzkümmel und Pfeffer."]},
 {id:"hp-haehnchen-reis-brokkoli",d:"hp",n:"Hähnchen mit Reis und Brokkoli",t:25,k:520,p:45,e:"🍗",i:["haehnchen","reis","brokkoli"],g:["paprikapulver","pfeffer"],s:["Reis kochen.","Hähnchen anbraten und würzen.","Brokkoli 5 Min. dämpfen, alles zusammen servieren."]},
 {id:"hp-thunfisch-nudeln",d:"hp",n:"Thunfisch-Nudeln mit Mais",t:15,k:480,p:38,e:"🐟",i:["thunfisch","nudeln","mais"],g:["pfeffer","paprikapulver"],s:["Nudeln kochen.","Thunfisch und Mais untermischen.","Mit Pfeffer abschmecken."]},
 {id:"hp-skyr-bowl",d:"hp",n:"Skyr-Bowl mit Beeren",t:5,k:320,p:30,e:"🥣",i:["skyr","beeren","haferflocken"],g:["zimt"],s:["Skyr in eine Schüssel.","Beeren und Haferflocken drauf.","Zimt darüber."]},
 {id:"hp-hack-paprika",d:"hp",n:"Rinderhack-Pfanne mit Paprika",t:20,k:460,p:40,e:"🥩",i:["rind","paprika","zwiebel"],g:["paprikapulver","chili"],s:["Zwiebel andünsten, Hack dazu.","Paprika in Streifen dazu, 8 Min. braten.","Würzen und servieren."]},
 {id:"hp-tofu-brokkoli-reis",d:"hp",n:"Tofu-Brokkoli-Pfanne mit Reis",t:20,k:470,p:30,e:"🥦",i:["tofu","brokkoli","reis","sojasosse"],g:["chili","pfeffer"],s:["Reis kochen.","Tofu knusprig braten.","Brokkoli und Sojasoße dazu, mit Reis servieren."]},
 {id:"hp-lachs-reis-bowl",d:"hp",n:"Lachs-Bowl mit Reis",t:25,k:540,p:38,e:"🐟",i:["lachs","reis","gurke"],g:["pfeffer","salz"],s:["Reis kochen.","Lachs 4 Min. pro Seite braten.","Mit Gurke und Reis in eine Schüssel."]},
 {id:"hp-eier-wrap",d:"hp",n:"Eier-Wrap mit Hähnchen",t:15,k:430,p:34,e:"🌯",i:["ei","wraps","haehnchen"],g:["paprikapulver","pfeffer"],s:["Hähnchen braten, Ei stocken lassen.","Beides in den Wrap rollen.","Würzen und halbieren."]},
 {id:"hp-kichererbsen-feta-bowl",d:"hp",n:"Kichererbsen-Feta-Bowl",t:15,k:420,p:22,e:"🫘",i:["kichererbsen","feta","gurke","tomaten"],g:["kreuzkuemmel","oregano"],s:["Kichererbsen abtropfen lassen.","Gurke und Tomaten würfeln.","Alles mischen, Feta drüber, würzen."]},
 {id:"hp-puten-couscous",d:"hp",n:"Puten-Couscous-Pfanne",t:22,k:450,p:38,e:"🍗",i:["pute","couscous","paprika"],g:["curry","pfeffer"],s:["Couscous mit heißem Wasser quellen lassen.","Pute und Paprika anbraten.","Alles mischen und mit Curry abschmecken."]},
 {id:"hp-caprese-ei",d:"hp",n:"Caprese mit Ei",t:10,k:380,p:26,e:"🍅",i:["mozzarella","tomaten","ei","brot"],g:["basilikum","pfeffer"],s:["Brot toasten.","Tomate und Mozzarella drauf.","Spiegelei obendrauf, mit Basilikum."]}
];
var EXERCISES = [
 {e:"🚶",n:"Marschieren am Platz",r:"3 × 2 Min.",s:"Im Stand abwechselnd die Knie heben, Arme mitschwingen. Auf der Stelle, Knie nur bis Hüfthöhe. Tempo: du kannst sprechen, aber nicht singen."},
 {e:"👣",n:"Seit-Schritte",r:"3 × 1 Min.",s:"Kleine Schritte zur Seite, immer abwechselnd, Arme dazu bewegen. Kein Hüpfen, Füße bleiben flach am Boden."},
 {e:"🥊",n:"Boxen in die Luft",r:"3 × 1 Min.",s:"Im Stand abwechselnd nach vorn boxen, Knie leicht gebeugt. Nach 30 Sek. auch nach oben boxen. Kein Springen."},
 {e:"🕺",n:"Tanzen zur Musik",r:"10 Min.",s:"Zwei Lieder lang zur Lieblingsmusik bewegen, kleine Schritte, kein Hüpfen. Zählt als Ausdauer."},
 {e:"🪑",n:"Aufstehen vom Stuhl",r:"2 × 8",s:"Vorne auf die Stuhlkante setzen, Füße hüftbreit, mit den Händen auf den Oberschenkeln abstützen und langsam aufstehen. Nur so tief, wie es ohne Schmerz geht."},
 {e:"💪",n:"Drücken an der Wand",r:"2 × 10",s:"Eine Armlänge von der Wand stellen, Hände schulterbreit auflegen, Arme beugen und wieder wegdrücken. Körper bleibt gerade."},
 {e:"🛌",n:"Beckenheben im Liegen",r:"2 × 12",s:"Auf den Rücken legen, Füße aufgestellt, Becken langsam heben, kurz halten, abrollen. Schultern bleiben am Boden."},
 {e:"🧘",n:"Dehnen zum Schluss",r:"5 Min.",s:"Waden, Oberschenkel, Hüfte und Schultern je 20 Sek. halten, ruhig weiteratmen."}
];
var DIET_MAP = {};
DIET_RECIPES.forEach(function(r){ DIET_MAP[r.id]=r; });

var DAYS = ["Mo","Di","Mi","Do","Fr","Sa","So"];
var NAMES = {}, EMOJI = {};
Object.keys(FOODS).forEach(function(c){FOODS[c].forEach(function(f){NAMES[f[0]]=f[1];EMOJI[f[0]]=f[2];});});

Object.keys(STAPLES).forEach(function(c){STAPLES[c].forEach(function(f){NAMES["s:"+f[0]]=f[1];EMOJI["s:"+f[0]]=f[2];});});
Object.keys(DIET_FOODS).forEach(function(k){NAMES[k]=DIET_FOODS[k][0];EMOJI[k]=DIET_FOODS[k][1];});
var KEY = "mealo.v1";
var state = {tab:"foods", picked:[], custom:[], plan:[], checked:{}, swaps:0, lack:[], removed:[], planSig:"", mode:"normal", diet:"lc", dietPlan:[], dietSig:"", extra:[], recipe:"", ex:false};
try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) for (var k in s) state[k]=s[k]; } catch(e){}
if(!state.mode) state.mode="normal";
if(!state.diet) state.diet="lc";
if(!state.dietPlan) state.dietPlan=[];
if(!state.extra) state.extra=[];
state.recipe="";
state.ex = false;
function save(){ try{localStorage.setItem(KEY, JSON.stringify(state));}catch(e){} }
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function nm(id){ return NAMES[id] || id.replace(/^c:/,""); }
function has(id){ return state.picked.indexOf(id)>-1; }
function dietName(d){ for(var i=0;i<DIETS.length;i++) if(DIETS[i].id===d) return DIETS[i].n; return d; }

// --- Bilder: werden erst geladen, wenn die Woche sie braucht ----------------
var imgState = 0;
function bilder(){ return (imgState===2 && typeof BILDER!=="undefined" && BILDER) ? BILDER : null; }
function ensureBilder(){
  if(imgState) return;
  imgState=1;
  var sc=document.createElement("script");
  sc.src="bilder.js?v=11";
  sc.onload=function(){ imgState=2; render(); };
  sc.onerror=function(){ imgState=2; };
  document.head.appendChild(sc);
}
function thumb(key, em, color){
  var b=bilder();
  if(b && b[key]) return '<div class="em ph"><img src="'+b[key]+'" alt=""></div>';
  return '<div class="em" style="background:'+color+'">'+em+'</div>';
}
function hero(key, em, color){
  var b=bilder();
  if(b && b[key]) return '<div class="hero"><img src="'+b[key]+'" alt=""></div>';
  return '<div class="hero" style="background:'+color+'">'+em+'</div>';
}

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
function makeDietPlan(diet, seed){
  var pool = DIET_RECIPES.filter(function(r){return r.d===diet;}).map(function(r){return r.id;});
  var s = (seed*2654435761 + 7919) % 2147483647;
  if(s<=0) s = 12345;
  for(var i=pool.length-1;i>0;i--){
    s = (s*48271) % 2147483647;
    var j = s % (i+1);
    var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  return pool.slice(0,7);
}

function planItems(){
  var out=[];
  if(state.mode==="leicht"){
    state.dietPlan.forEach(function(k){ var d=DIET_MAP[k]; if(d) d.i.forEach(function(x){out.push(x);}); });
  } else {
    state.plan.forEach(function(p){ RECIPES[p.r].i.forEach(function(x){out.push(x);}); });
  }
  state.extra.forEach(function(k){
    var d = k.indexOf("n:")===0 ? RECIPES[+k.slice(2)] : DIET_MAP[k];
    if(d) d.i.forEach(function(x){out.push(x);});
  });
  return out;
}
function shopList(){
  var map={}, order=[];
  function add(id,n){ if(state.removed.indexOf(id)>-1) return; if(!(id in map)){map[id]=0;order.push(id);} map[id]+=n; }
  planItems().forEach(function(id){ add(id,1); });
  state.picked.forEach(function(id){ add(id,0); });
  state.lack.forEach(function(f){ add("s:"+f,0); });
  return order.map(function(id){return {id:id,n:map[id]};});
}
function catOf(id){
  if(id.indexOf("c:")===0) return "Deine Extras";
  if(id.indexOf("s:")===0) return "Grundvorrat";
  if(DIET_CAT[id]) return DIET_CAT[id];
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
function normalCard(i,p){
  var r=RECIPES[p.r], col=['#B6FF3B','#FF9ACB','#C4B5FD','#FFE066'][i%4];
  var h='<div class="card tap" data-recipe="n:'+p.r+'"><div class="top">'+thumb(r.img,r.e,col);
  h+='<div><span class="day">'+DAYS[i]+'</span><h3>'+esc(r.n)+'</h3></div><div class="chev">›</div></div>';
  h+='<div class="meta" style="margin-top:9px">⏱ '+r.t+' Min.</div>';
  h+='<div style="margin-top:7px">'+r.i.map(function(id){return '<span class="badge'+(p.miss.indexOf(id)>-1?' miss':'')+'">'+nm(id)+'</span>';}).join('')+'</div>';
  h+='</div>';
  return h;
}
function dietCard(i,k){
  var r=DIET_MAP[k]; if(!r) return "";
  var col=['#B6FF3B','#FF9ACB','#C4B5FD','#FFE066'][i%4];
  var miss=r.i.filter(function(x){return !has(x);});
  var h='<div class="card tap" data-recipe="'+r.id+'"><div class="top">'+thumb(r.id,r.e,col);
  h+='<div><span class="day">'+DAYS[i]+'</span><h3>'+esc(r.n)+'</h3></div><div class="chev">›</div></div>';
  h+='<div class="meta" style="margin-top:9px">⏱ '+r.t+' Min. · ca. '+r.k+' kcal · '+r.p+' g Protein</div>';
  h+='<div style="margin-top:7px">'+r.i.map(function(id){return '<span class="badge'+(miss.indexOf(id)>-1?' miss':'')+'">'+nm(id)+'</span>';}).join('')+'<span class="badge diet">'+dietName(r.d)+'</span></div>';
  h+='</div>';
  return h;
}
function exerciseCard(){
  return '<div class="excard"><div class="top"><div class="em">🚶</div><div><h3>Bewegung zum Abnehmen</h3><div class="meta">8 Übungen · zuhause, ohne Geräte</div></div></div><button class="btn" data-ex="1">Übungen ansehen</button></div>';
}
function viewPlan(){
  var h='<span class="logo">'+esc(APP_NAME)+'</span><h1>Deine Woche</h1>';
  h+='<div class="seg"><button class="chip'+(state.mode!=="leicht"?' on':'')+'" data-mode="normal">Normal</button><button class="chip'+(state.mode==="leicht"?' on':'')+'" data-mode="leicht">Leicht</button></div>';
  if(state.mode==="leicht"){
    h+='<div class="chips tight">'+DIETS.map(function(d){return '<button class="chip small'+(state.diet===d.id?' on':'')+'" data-diet="'+d.id+'">'+d.n+'</button>';}).join('')+'</div>';
    var plan = state.dietPlan.length ? state.dietPlan : makeDietPlan(state.diet,state.swaps);
    plan.forEach(function(k,i){ h+=dietCard(i,k); });
    h+='<button class="btn light" id="again">🔄 Neuer Vorschlag</button>';
  } else if(!state.plan.length){
    h+='<div class="empty"><div class="big">🍽️</div>'+(state.picked.length?'Mit diesen Lebensmitteln finde ich noch kein Rezept.<br>Wähl ein paar mehr, zum Beispiel eine Beilage und etwas Gemüse.':'Noch kein Plan.<br>Wähl erst ein paar Lieblinge aus, am besten 8 oder mehr.')+'<button class="btn" data-go="foods">Zu den Lieblingen</button></div>';
  } else {
    h+='<p class="sub">Schnell gekocht, nur aus deinen Sachen.</p>';
    state.plan.forEach(function(p,i){ h+=normalCard(i,p); });
    h+='<button class="btn light" id="again">🔄 Neuer Vorschlag</button>';
  }
  h+='<p class="note">Tipp auf ein Rezept öffnet das ganze Rezept mit großem Bild.</p>';
  h+=exerciseCard();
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
function needsSpiceStep(r){
  var w=r.g.map(function(id){return nm("s:"+id).toLowerCase();}).concat(["abschmeck","würz","salz","pfeff"]);
  return !r.s.some(function(x){ var l=x.toLowerCase(); return w.some(function(k){ return k && l.indexOf(k)>-1; }); });
}
function viewRecipe(key){
  var r, isDiet = key.indexOf("n:")!==0;
  if(isDiet){ r=DIET_MAP[key]; } else { r=RECIPES[+key.slice(2)]; }
  if(!r) return '<h1>Rezept nicht gefunden</h1>';
  var col='#B6FF3B';
  var miss=r.i.filter(function(x){return !has(x);});
  var h='<button class="chip back" data-back="1">‹ Woche</button>';
  h+=hero(r.img||r.id, r.e, col);
  if(isDiet) h+='<span class="badge diet">'+dietName(r.d)+'</span>';
  h+='<h1 class="dtitle">'+esc(r.n)+'</h1>';
  h+='<div class="meta" style="font-size:15px">⏱ '+r.t+' Min.'+(isDiet?' · ca. '+r.k+' kcal · '+r.p+' g Protein · 1 Portion':'')+'</div>';
  h+='<h2>Zutaten</h2><div class="chips">'+r.i.map(function(id){return '<span class="badge'+(miss.indexOf(id)>-1?' miss':'')+'">'+nm(id)+'</span>';}).join('')+'</div>';
  if(r.g.length) h+='<div class="chips" style="margin-top:8px">'+r.g.map(function(id){return '<span class="badge sp'+(state.lack.indexOf(id)>-1?' miss':'')+'">'+nm("s:"+id)+'</span>';}).join('')+'</div>';
  var steps=r.s.slice();
  if(r.g.length && needsSpiceStep(r)) steps.push('Abschmecken mit '+r.g.map(function(id){return nm('s:'+id);}).join(', ')+'.');
  h+='<h2>So geht\'s</h2><div class="card plain"><ol>'+steps.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol></div>';
  if(isDiet){
    var on = state.extra.indexOf(r.id)>-1;
    h+='<button class="btn" data-extra="'+r.id+'">'+(on?'✓ Auf der Einkaufsliste':'+ Auf die Einkaufsliste')+'</button>';
  }
  h+='<p class="note">Rosa heißt: fehlt noch bei deinen Lieblingen. Gewürze stehen lila und kommen nur auf die Liste, wenn du sie im Vorrat als fehlend antippst.</p>';
  return h;
}
function viewExercises(){
  var h='<button class="chip back" data-back="1">‹ Woche</button>';
  h+='<h1>Bewegung zum Abnehmen</h1><p class="sub">8 Übungen für zuhause, 20–25 Min. Gelenkschonend, kein Springen, keine Geräte.</p>';
  h+='<div class="card routine"><div class="top"><div class="em" style="background:var(--white)">⏱</div><div><h3>So läuft es ab</h3><div class="meta">3–4× pro Woche 20–25 Min. Erst 3–4 Ausdauer-Übungen hintereinander, dann 2–3 Kraft-Übungen, zum Schluss dehnen. Ziel sind 150 Min. pro Woche.</div></div></div></div>';
  EXERCISES.forEach(function(x){
    h+='<div class="exrow"><span class="rei">'+x.e+'</span><div><div class="rname">'+esc(x.n)+'</div><div class="rrep">'+esc(x.r)+'</div><div class="rstep">'+esc(x.s)+'</div></div></div>';
  });
  h+='<p class="note">Abnehmen kommt vor allem über das Essen – die Rezepte hier sind darauf ausgelegt. Bewegung hält Kreislauf und Muskeln in Schwung. Bei Schmerzen aufhören und lieber kürzer treten.</p>';
  return h;
}
function sig(){ return state.picked.slice().sort().join(","); }
function render(){
  if(state.tab==="plan" && state.mode!=="leicht" && state.picked.length && (!state.plan.length || state.planSig!==sig())){ state.plan=makePlan(state.swaps); state.planSig=sig(); save(); }
  if(state.tab==="plan" && state.mode==="leicht" && (!state.dietPlan.length || state.dietSig!==state.diet)){ state.dietPlan=makeDietPlan(state.diet,state.swaps); state.dietSig=state.diet; save(); }
  if(state.tab==="plan" || state.recipe || state.ex) ensureBilder();
  var cta=document.getElementById("cta");
  if(state.tab==="foods" && state.picked.length && !state.recipe && !state.ex){ cta.className="on"; cta.innerHTML='<button class="btn" id="make">✨ Meine Rezepte ansehen ('+state.picked.length+')</button>'; }
  else { cta.className=""; cta.innerHTML=""; }
  var v = state.ex?viewExercises():state.recipe?viewRecipe(state.recipe):state.tab==="stock"?viewStock():state.tab==="plan"?viewPlan():state.tab==="shop"?viewShop():viewFoods();
  document.getElementById("app").innerHTML=v;
  var bs=document.querySelectorAll("#tabs button");
  for(var i=0;i<bs.length;i++) bs[i].className = bs[i].getAttribute("data-tab")===state.tab?"active":"";
}
function go(t){ state.tab=t; state.recipe=""; state.ex=false; save(); render(); document.getElementById('app').scrollTop=0; }

document.addEventListener("click",function(e){
  var t=e.target.closest("button, .row, .card.tap"); if(!t) return;
  if(t.hasAttribute("data-tab")) return go(t.getAttribute("data-tab"));
  if(t.hasAttribute("data-go")) return go(t.getAttribute("data-go"));
  if(t.hasAttribute("data-back")){ state.recipe=""; state.ex=false; save(); render(); document.getElementById('app').scrollTop=0; return; }
  if(t.hasAttribute("data-ex")){ state.ex=true; state.recipe=""; save(); render(); document.getElementById('app').scrollTop=0; return; }
  if(t.hasAttribute("data-recipe")){ state.recipe=t.getAttribute("data-recipe"); state.ex=false; save(); render(); document.getElementById('app').scrollTop=0; return; }
  if(t.hasAttribute("data-mode")){ var m=t.getAttribute("data-mode"); if(m!==state.mode){ state.mode=m; if(m==="leicht" && (!state.dietPlan.length || state.dietSig!==state.diet)){ state.dietPlan=makeDietPlan(state.diet,state.swaps); state.dietSig=state.diet; } save(); render(); } return; }
  if(t.hasAttribute("data-diet")){ var d=t.getAttribute("data-diet"); if(d!==state.diet){ state.diet=d; state.dietPlan=makeDietPlan(d,state.swaps); state.dietSig=d; save(); render(); } return; }
  if(t.hasAttribute("data-extra")){ var ek=t.getAttribute("data-extra"); var xi=state.extra.indexOf(ek); if(xi>-1) state.extra.splice(xi,1); else state.extra.push(ek); save(); var y0=document.getElementById('app').scrollTop; render(); document.getElementById('app').scrollTop=y0; return; }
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
    if(t.id==="make"){ state.swaps=0; state.plan=makePlan(state.swaps); state.planSig=sig(); state.checked={}; state.removed=[]; save(); if(!state.plan.length){ alert("Mit diesen Lebensmitteln finde ich noch kein Rezept. Wähl bitte noch ein paar mehr, zum Beispiel eine Beilage und etwas Gemüse."); return go("foods"); } return go("plan"); }
    state.swaps++;
    if(state.mode==="leicht"){ state.dietPlan=makeDietPlan(state.diet,state.swaps); state.dietSig=state.diet; state.checked={}; state.removed=[]; save(); render(); document.getElementById('app').scrollTop=0; return; }
    state.plan=makePlan(state.swaps); state.planSig=sig(); state.checked={}; state.removed=[]; save(); render(); document.getElementById('app').scrollTop=0; return;
  }
  if(t.hasAttribute("data-check")){ var k=t.getAttribute("data-check"); state.checked[k]=!state.checked[k]; save(); var y2=document.getElementById('app').scrollTop; render(); document.getElementById('app').scrollTop=y2; return; }
  if(t.id==="clear"){ state.checked={}; save(); render(); }
});
render();

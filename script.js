const SHOTS=[["alpes/01.jpg","Col du Galibier",2641,"Alpes"],["alpes/02.jpg","Col de la Croix-de-Fer",2067,"Alpes"],["alpes/03.jpg","Route du Barrage",1559,"Alpes"],["alpes/04.jpg","Cluses",482,"Alpes"],["alpes/05.jpg","La Plantaz",690,"Alpes"],["alpes/06.jpg","Alpe d'Huez puis col de Sarenne",1849,"Alpes"],["alpes/07.jpg","Col du Lautaret",2058,"Alpes"],["alpes/08.jpg","Viaduc de l'Eau d'Olle",771,"Alpes"],["alpes/09.jpg","Le Bourg-d'Oisans",718,"Alpes"],["alpes/10.jpg","Roc du Biolley",1642,"Alpes"],["chevreuse/01.jpg","Butte des Vignes",167,"Vallée de Chevreuse"],["chevreuse/02.jpg","Saint-Rémy-lès-Chevreuse",74,"Vallée de Chevreuse"],["chevreuse/03.jpg","La Brosse",168,"Vallée de Chevreuse"],["chevreuse/04.jpg","La Ferté",171,"Vallée de Chevreuse"],["chevreuse/05.jpg","Herbouvilliers",176,"Vallée de Chevreuse"],["chevreuse/06.jpg","Doinvilliers",161,"Vallée de Chevreuse"],["chevreuse/07.jpg","Le Mesnil-Sevin",164,"Vallée de Chevreuse"],["chevreuse/08.jpg","Herbouvilliers",172,"Vallée de Chevreuse"],["normandie/01.jpg","Mont Carmel",56,"Normandie"],["normandie/02.jpg","Vatteville-la-Rue",9,"Normandie"],["normandie/03.jpg","Gruchet-le-Valasse",45,"Normandie"],["normandie/04.jpg","Pont du Hode",11,"Normandie"],["normandie/05.jpg","Route des Falaises",10,"Normandie"],["normandie/06.jpg","Grestain",12,"Normandie"],["normandie/07.jpg","Saint-Wandrille-Rançon",14,"Normandie"],["normandie/08.jpg","La Rivière-Saint-Sauveur",25,"Normandie"],["rocheuses/01.jpg","Lac Moraine",1885,"Rocheuses"],["rocheuses/02.jpg","Lac Bow",1920,"Rocheuses"],["rocheuses/03.jpg","Canots du lac Moraine",1885,"Rocheuses"],["rocheuses/04.jpg","Lac Bow",1920,"Rocheuses"],["longchamp/01.jpg","Anneau de Longchamp",34,"Longchamp"],["longchamp/02.jpg","Anneau de Longchamp",32,"Longchamp"],["longchamp/03.jpg","Anneau de Longchamp",39,"Longchamp"],["longchamp/04.jpg","Anneau de Longchamp",29,"Longchamp"],["longchamp/05.jpg","Anneau de Longchamp",31,"Longchamp"],["longchamp/06.jpg","Anneau de Longchamp",29,"Longchamp"],["polygone/01.jpg","Le Polygone",49,"Polygone de Vincennes"],["polygone/02.jpg","Le Polygone",49,"Polygone de Vincennes"]];
(()=>{
const g=document.getElementById("gallery"),lb=document.getElementById("lb"),im=lb.querySelector("img"),cap=lb.querySelector("figcaption");
let i=0,last;
const txt=s=>s[1]+" — "+s[2]+" m ("+s[3]+")";
SHOTS.forEach((s,n)=>{const b=document.createElement("button");b.type="button";
const im2=new Image();im2.loading="lazy";im2.decoding="async";im2.src="img/"+s[0];im2.alt=txt(s);
const sp=document.createElement("span");sp.textContent=s[1]+" · "+s[2]+" m";
b.append(im2,sp);b.onclick=()=>open(n);g.appendChild(b)});
function show(n){i=(n+SHOTS.length)%SHOTS.length;im.src="img/"+SHOTS[i][0];im.alt=txt(SHOTS[i]);cap.textContent=txt(SHOTS[i])}
function open(n){last=document.activeElement;lb.hidden=false;document.body.style.overflow="hidden";show(n);lb.querySelector(".lb-x").focus()}
function close(){lb.hidden=true;document.body.style.overflow="";im.removeAttribute("src");last&&last.focus()}
lb.querySelector(".lb-x").onclick=close;
lb.querySelector(".lb-p").onclick=()=>show(i-1);
lb.querySelector(".lb-n").onclick=()=>show(i+1);
lb.onclick=e=>{if(e.target===lb)close()};
document.addEventListener("keydown",e=>{if(lb.hidden)return;
if(e.key==="Escape")close();else if(e.key==="ArrowLeft")show(i-1);else if(e.key==="ArrowRight")show(i+1)});
})();

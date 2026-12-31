(function fpPromoEngine(){
  if(window.promoEngine||!window.SETTINGS||!window.PROMOS)return;
try{var _q=location.search;["promo","utm_campaign"].forEach(function(k){var _m=_q.match(new RegExp("[?&]"+k+"=([^&#]+)","i"));if(_m){var _v=decodeURIComponent(_m[1]).toLowerCase();if(/^[a-z0-9_-]{1,40}$/.test(_v))localStorage.setItem("apb_tag_"+_v,String(Date.now()))}})}catch(e){}
!function(){"use strict";if(SETTINGS.masterOn){var e,t={s:{pad:"3px 5px",dot:4,fs:8},m:{pad:"4px 7px",dot:5,fs:10},l:{pad:"6px 9px",dot:7,fs:12}},r=SETTINGS.excludeEverywhere||{},a={brand:y(r.brands,S),sku:y(r.skus,A),pfx:(r.prefixes||[]).map(A)},o=SETTINGS.test||{},n={on:!!o.on,sku:y(o.skus,A),brand:y(o.brands,S)},i={"top-left":"tl","top-right":"tr","bottom-left":"bl","bottom-right":"br"},s={},l={},p=[],c=null,d=0;window.addEventListener("resize",(function(){clearTimeout(e),e=setTimeout((function(){document.querySelectorAll(".apb-chip").forEach(V)}),200)})),setInterval((function(){for(var e=document.querySelectorAll(".apb-chip:not([data-apb-fit])"),t=0;t<e.length;t++)V(e[t])}),1500);var f,u={t:0,codes:null},m={t:0,d:null},h=[],b=[];window.promoEngine={active:function(){return b},rescan:te,tileRibbon:function(e,t){var r=b.filter((function(r){return r.loc.tile.show&&"ribbon"===r.loc.tile.type&&"sitewide"===r.where.tiles&&H(r,"",e,Number(t)||0)}));return r.length&&r[0].loc.tile.text||""},eligible:function(e){return b.filter((function(t){return B(t,"",e)})).map((function(e){return e.name}))}};var x={"3m":{name:"3M",prefixes:["3M-"]},"48tools":{name:"48 Tools",prefixes:["BH-"]},akfix:{name:"Akfix",prefixes:["AK-"]},amana:{name:"Amana",prefixes:["AMA-"]},arbortech:{name:"Arbortech",prefixes:["ARB-"]},armortool:{name:"Armor Tool",prefixes:["AT-"]},armorgard:{name:"Armorgard",prefixes:["ARM-"]},atlas:{name:"ATLAS",prefixes:["MITER-","SHIRT-"]},badger:{name:"Badger",prefixes:["BADGER-"]},beavercraft:{name:"BeaverCraft",prefixes:["BE-"]},bessey:{name:"Bessey",prefixes:["BES-"]},betterleyindustries:{name:"Betterley Industries",prefixes:["BET-"]},bigwipes:{name:"Big Wipes",prefixes:["BIG-"]},bissett:{name:"Bissett",prefixes:["BIS-"]},blackjack:{name:"BlackJack",prefixes:["WKS-"]},boratool:{name:"BORA TOOL",prefixes:["BORA-"]},bosch:{name:"Bosch",prefixes:["BOS-"]},bostitch:{name:"Bostitch",prefixes:["BOST-"]},brontapes:{name:"Bron Tapes",prefixes:["BRO-"]},buchananrubber:{name:"Buchanan Rubber",prefixes:["BUC-"]},champion:{name:"Champion",prefixes:["CHAMP-"]},circlebrand:{name:"Circle Brand",prefixes:["CB-"]},cmtorangetools:{name:"CMT Orange Tools",prefixes:["CMT-"]},collinstoolcompany:{name:"Collins Tool Company",prefixes:["CTC-"]},crescenttools:{name:"Crescent Tools",prefixes:["CRES-"]},dap:{name:"DAP",prefixes:["DAP-"]},denpo:{name:"Denpo",prefixes:["DENPO-"]},dentec:{name:"Dentec",prefixes:["DEN-"]},dewalt:{name:"DEWALT",prefixes:["DEW-"],sharedPrefix:!0},diablo:{name:"Diablo",prefixes:["FRE-"],sharedPrefix:!0},diamondback:{name:"Diamondback",prefixes:["DBT-"]},dimar:{name:"Dimar",prefixes:["DIM-"]},doorstud:{name:"Door Stud",prefixes:["DS-"]},dormer:{name:"Dormer",prefixes:["DOR-"]},dremel:{name:"Dremel",prefixes:["DREM-"]},egopower:{name:"EGO Power",prefixes:["EGO-"]},einhell:{name:"Einhell",prefixes:["EIN-"]},empire:{name:"Empire",prefixes:["EMP-"]},energizer:{name:"Energizer",prefixes:["ENG-"]},fein:{name:"Fein",prefixes:["FEIN-"]},festool:{name:"Festool",prefixes:["FES-"]},fisch:{name:"Fisch",prefixes:["FISCH-"]},fiskars:{name:"Fiskars",prefixes:["FISK-"]},flex:{name:"FLEX",prefixes:["FLEX-"]},flirsystems:{name:"Flir Systems",prefixes:["FLIR-"]},freud:{name:"Freud",prefixes:["FRE-"],sharedPrefix:!0},garant:{name:"Garant",prefixes:["GRA-"]},gearwrench:{name:"GEARWRENCH",prefixes:["GW-"]},grabo:{name:"Grabo",prefixes:["GRABO-"]},graco:{name:"Graco",prefixes:["GRAC-"]},granberg:{name:"Granberg",prefixes:["GBI-"]},grextools:{name:"GREX Tools",prefixes:["GREX-"]},gutster:{name:"Gutster",prefixes:["GDB-"]},gyokucho:{name:"Gyokucho",prefixes:["GY-"]},halder:{name:"Halder",prefixes:["HAL-"]},hondapowerequipment:{name:"Honda Power Equipment",prefixes:["HON-"]},hultafors:{name:"Hultafors",prefixes:["HU-"]},husqvarna:{name:"Husqvarna",prefixes:["HUSQ-"]},incra:{name:"Incra",prefixes:["INC-"]},irwin:{name:"Irwin",prefixes:["IRW-"]},itm:{name:"ITM",prefixes:["ITM-"]},ivac:{name:"IVAC",prefixes:["IVAC-"]},jessemtoolco:{name:"JessEm Tool Co.",prefixes:["JES-"]},johnsonleveltool:{name:"Johnson Level & Tool",prefixes:["JS-"]},jura:{name:"JURA",prefixes:["JUR-"]},karindustrial:{name:"Kar Industrial",prefixes:["KAR-"]},kineticcustoms:{name:"Kinetic Customs",prefixes:["KIN-"]},kingcanada:{name:"King Canada",prefixes:["KING-"],sharedPrefix:!0},kingindustrial:{name:"King Industrial",prefixes:["KING-"],sharedPrefix:!0},klein:{name:"Klein",prefixes:["KLE-"]},knipex:{name:"Knipex",prefixes:["KNIP-"]},kregtool:{name:"Kreg Tool",prefixes:["KREG-"]},kutzall:{name:"Kutzall",prefixes:["KUT-"]},laguna:{name:"Laguna",prefixes:["LAG-"]},lamello:{name:"Lamello",prefixes:["LAM-"]},leatherman:{name:"Leatherman",prefixes:["LM-"]},leicalasersanddisto:{name:"Leica Lasers and Disto",prefixes:["LEI-"]},lenox:{name:"Lenox",prefixes:["LEN-"]},louisville:{name:"Louisville",prefixes:["LOU-","FEA-"]},mafell:{name:"Mafell",prefixes:["MAF-"]},makita:{name:"Makita",prefixes:["MAK-"]},malco:{name:"Malco",prefixes:["MAL-"]},martinez:{name:"Martinez",prefixes:["MTZ-"]},mechanix:{name:"Mechanix",prefixes:["MEC-"]},metabo:{name:"Metabo",prefixes:["MET-"]},metabohpt:{name:"Metabo HPT",prefixes:["HPT-"]},metalmark:{name:"Metalmark",prefixes:["SM-"],sharedPrefix:!0},metaltech:{name:"MetalTech",prefixes:["MT-"]},mhg:{name:"MHG",prefixes:["MHG-"]},milescraft:{name:"MilesCraft",prefixes:["MILE-"]},milwaukee:{name:"Milwaukee",prefixes:["MIL-"]},mirkaabrasives:{name:"Mirka Abrasives",prefixes:["MIR-"]},mitutoyo:{name:"Mitutoyo",prefixes:["MTI-"]},mokuba:{name:"Mokuba",prefixes:["MOK-"]},nakaya:{name:"Nakaya",prefixes:["NA-"]},nela:{name:"Nela",prefixes:["NL-"]},occidentalleather:{name:"Occidental Leather",prefixes:["OCC-"]},olfablades:{name:"Olfa Blades",prefixes:["OLFA-"]},oneidaairsystems:{name:"Oneida Air Systems",prefixes:["ON-"]},oxtools:{name:"OX Tools",prefixes:["OX-"]},paslode:{name:"Paslode",prefixes:["PAS-"]},pearlabrasive:{name:"Pearl Abrasive",prefixes:["PEA-"]},picamarker:{name:"Pica-Marker",prefixes:["PICA-"]},picquic:{name:"PicQuic",prefixes:["PIQ-"]},portercable:{name:"Porter-Cable",prefixes:["PC-"]},powersfasteners:{name:"Powers Fasteners",prefixes:["DEW-"],sharedPrefix:!0},praziusa:{name:"Prazi USA",prefixes:["PRAZI-"]},prctaping:{name:"PRC Taping",prefixes:["PRC-"]},precisionlockservices:{name:"Precision Lock Services",prefixes:["JRD-"]},primelinetools:{name:"Primeline Tools",prefixes:["PRIME-"]},relton:{name:"Relton",prefixes:["REL-"]},robbox:{name:"Robbox",prefixes:["RBBX-"]},rok:{name:"ROK",prefixes:["ROK-"]},rrbuildings:{name:"RR Buildings",prefixes:["MB-"]},rustoleum:{name:"Rust-Oleum",prefixes:["RUS-"]},sawstop:{name:"SawStop",prefixes:["SAW-"]},shaper:{name:"Shaper",prefixes:["SHA-"]},siaabrasives:{name:"Sia Abrasives",prefixes:["SIA-"]},siligun:{name:"SILIGUN",prefixes:["SILIGUN-"]},silky:{name:"SILKY",prefixes:["SIL-","NOT-"]},simpsonstrongtie:{name:"Simpson Strong-Tie",prefixes:["SIM-"]},skilsaw:{name:"Skilsaw",prefixes:["SKIL-"]},snickersworkwear:{name:"Snickers Workwear",prefixes:["SNI-"]},southwire:{name:"Southwire",prefixes:["SOU-"]},springtools:{name:"Spring Tools",prefixes:["SPR-"]},squijig:{name:"SquiJig",prefixes:["SM-"],sharedPrefix:!0},stabila:{name:"Stabila",prefixes:["STAB-"]},stanley:{name:"Stanley",prefixes:["ST-"]},starrett:{name:"Starrett",prefixes:["STAR-"]},stealthmounts:{name:"StealthMounts",prefixes:["SM-"],sharedPrefix:!0},stihl:{name:"STIHL",prefixes:["STIHL-"]},stilettotool:{name:"Stiletto Tool",prefixes:["STIL-"]},supermax:{name:"Supermax",prefixes:["SMX-"]},swantoolgroup:{name:"Swan Tool Group",prefixes:["SWAN-"]},tajima:{name:"Tajima",prefixes:["TAJ-"]},templacotoolsinc:{name:"Templaco Tools Inc",prefixes:["TEM-"]},tenryu:{name:"Tenryu",prefixes:["TEN-"]},toolway:{name:"Toolway",prefixes:["TOOL-"]},topring:{name:"Topring",prefixes:["TOP-"]},tormek:{name:"TORMEK",prefixes:["TOR-"]},toughbuilt:{name:"ToughBuilt",prefixes:["TB-"]},tracer:{name:"TRACER",prefixes:["TRA-"]},trend:{name:"Trend",prefixes:["TRE-"]},tsurumi:{name:"Tsurumi",prefixes:["TSU-"]},tytan:{name:"Tytan",prefixes:["TYTA-"]},u2fasteners:{name:"U2 Fasteners",prefixes:["U2-"]},ucan:{name:"UCAN",prefixes:["UCAN-"]},unilite:{name:"Unilite",prefixes:["UNI-"]},vaughan:{name:"Vaughan",prefixes:["DAL-"]},vegaindustries:{name:"Vega Industries",prefixes:["VEGA-"]},velocityprogear:{name:"Velocity Pro Gear",prefixes:["VEL-"]},vesseltools:{name:"Vessel Tools",prefixes:["VES-"]},vetopropac:{name:"Veto Pro Pac",prefixes:["VPP-"]},vikingarm:{name:"Viking Arm",prefixes:["VIK-"]},virutextools:{name:"Virutex Tools",prefixes:["VIR-"]},waltersurfacetechnologies:{name:"WALTER SURFACE TECHNOLOGIES",prefixes:["WAL-"]},weratools:{name:"Wera Tools",prefixes:["WERA-"]},wiha:{name:"Wiha",prefixes:["WIHA-"]},wiss:{name:"Wiss",prefixes:["WISS-"]},woodowldrillingandboring:{name:"Wood Owl Drilling and Boring",prefixes:["WO-"]}};"loading"===document.readyState?document.addEventListener("DOMContentLoaded",ie):ie()}function S(e){return(e||"").toString().toLowerCase().replace(/[^a-z0-9]/g,"")}function A(e){return(e||"").toString().trim().toUpperCase()}function T(){SETTINGS.debug&&window.console&&console.log.apply(console,["[promo]"].concat([].slice.call(arguments)))}function g(e){for(var t=0;t<(e||[]).length;t++)if(e[t]&&location.href.indexOf(e[t])>=0)return!0;return!1}function C(e,t){for(var r=0;r<t.length;r++)if(0===e.indexOf(t[r]))return!0;return!1}function y(e,t){var r={};return(e||[]).forEach((function(e){r[t(e)]=1})),r}function E(e){if(null==e)return null;if(""===(e=String(e).trim().toLowerCase())||"never"===e)return null;if("now"===e)return new Date(0);var t=e.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ t](\d{1,2}):(\d{2})/),r=function(e){return("0"+e).slice(-2)};if(t)return new Date(t[1]+"-"+r(t[2])+"-"+r(t[3])+"T"+r(t[4])+":"+t[5]+":00"+STORE_OFFSET);var a=new Date(e);return isNaN(a.getTime())?null:a}function w(e){return e=(e||"").toString().trim(),COLOURS[e.toLowerCase()]?COLOURS[e.toLowerCase()]:/^#?[0-9a-f]{6}$/i.test(e)?"#"===e[0]?e:"#"+e:"#12b357"}function D(e){var t,r,a,o,n,i=w(e);return"background:linear-gradient(135deg,"+(t=.3,r=parseInt(i.replace("#",""),16),a=r>>16&255,o=r>>8&255,n=255&r,"#"+((1<<24)+((a=Math.round(a*(1-t)))<<16)+((o=Math.round(o*(1-t)))<<8)+(n=Math.round(n*(1-t)))).toString(16).slice(1)+",")+i+");"}function I(e,t){var r=(t||1.15)+"s",a="animation:apbPulse "+r+" ease-in-out infinite;",o="animation:apbBlink "+r+" ease-in-out infinite;";return"none"===e?{el:"",dot:""}:"blink"===e?{el:"",dot:o}:"both"===e?{el:a,dot:o}:{el:a,dot:""}}function v(e,t,r){var a=e[t]||{},o="auto"===(e.apply||"click");return{show:!1!==a.show,type:a.type||r.type||"text",image:a.image||"",text:o&&null!=a.textAuto?a.textAuto:null!=a.text?a.text:r.text||e.code,colour:a.colour||e.colour||"green",flash:a.flash||"pulse",speed:a.flashSpeed||1.15,size:a.size||"m",place:a.place||"top-right",order:a.order||1,html:a.html||"",style:a.style||"solid",copy:!!a.copy}}function P(e,t){var r=e.where||{};return{id:(e.name?S(e.name):"promo")+"-"+(t+1),key:e.key||S(e.name||"promo"+t),name:e.name||"Promo "+(t+1),enabled:"yes"===String(e.live).toLowerCase(),priority:t+1,_start:E(e.starts),_end:E(e.ends),testFlag:e.testFlag||"",requireTag:String(e.requireTag||"").toLowerCase(),banner:e.banner||null,topBar:e.topBar||null,carousel:e.carousel||null,flyerTile:e.flyerTile||null,brow:e.brow||null,exNote:e.exNote||null,code:e.code||"",mode:e.apply||"click",onlyOnUrls:e.onlyOnUrls||[],minPct:Number(e.minPctOff)||0,pdpHideIf:e.pdpHideIf||[],notIn:e.notIn||[],hideIfStockBelow:Number(e.hideIfStockBelow)||0,hideIfCFP:!!e.hideIfContactForPricing,_gift:e.gift?{sku:String(e.gift.sku||"").trim().toUpperCase(),min:Number(e.gift.min)||1}:null,meter:e.meter||null,where:{tiles:r.tiles||"sitewide",tileUrls:r.tileUrls||[],pdp:r.pdp||"all",pdpUrls:r.pdpUrls||[],cart:!1!==r.cart,cartTile:!0===r.cartTile,checkout:!0===r.checkout},sheet:e.sheet||null,also:[].concat(e.alsoSkusOf||[]),_t:{sku:y((e.skus||[]).concat.apply(e.skus||[],[].concat(e.alsoSkusOf||[]).map((function(e){return(PROMOS.filter((function(t){return t.name===e}))[0]||{}).skus||[]}))),A),brand:y(e.brands,S),pfx:(e.prefixes||[]).map(A),anyOff:y(e.anyOffSkus,A),exSku:y((e.exclude||{}).skus,A),exBrand:y((e.exclude||{}).brands,S),exPfx:((e.exclude||{}).prefixes||[]).map(A)},loc:{tile:v(e,"tile",{type:"text"}),pdp:v(e,"pdp",{type:"text",text:"Use code "+e.code}),cart:v(e,"cart",{type:"text",text:"Tap to apply "+e.code}),cartTile:v(e,"cartTile",{type:"text"}),checkout:v(e,"checkout",{type:"text",text:e.code+" applied"})}}}function L(e){Object.keys(e._t.brand).forEach((function(t){var r=x[t];if(!r)for(var a in x)if(S(x[a].name)===t){r=x[a],e._t.brand[a]=1;break}r&&!r.sharedPrefix&&r.prefixes.forEach((function(t){e._t.pfx.indexOf(t.toUpperCase())<0&&e._t.pfx.push(t.toUpperCase())}))}))}function k(e){for(var t in x){var r=x[t];if(!r.sharedPrefix&&C(e,r.prefixes.map(A)))return t}return""}function B(e,t,r){if(e.sheet&&"exSku"===e.sheet.into&&!e._shList)return!1;var o=A(r),i=e._t;return t=t||k(o),!(n.on&&!n.brand[t]&&!n.sku[o])&&((!t||!a.brand[t]&&!i.exBrand[t])&&((!o||!(a.sku[o]||i.exSku[o]||C(o,a.pfx)||C(o,i.exPfx)))&&(!(!o||!i.sku[o])||(!(!t||!i.brand[t])||!(!o||!C(o,i.pfx))))))}function M(e,t){var r=parseFloat(String(e||"").replace(/[^0-9.]/g,"")),a=parseFloat(String(t||"").replace(/[^0-9.]/g,""));return r>0&&a>0&&!(a>=r)?(r-a)/r*100:0}function apbNotIn(e,r){var z=A(r);return!(!e.notIn||!e.notIn.length)&&window.promoEngine.active().some(function(a){return e.notIn.indexOf(a.name)>=0&&!!a._t.sku[z]})}function H(e,t,r,o){if(apbNotIn(e,r))return!1;if(B(e,t,r))return!0;var i=e._t.anyOff[A(r)]?.01:e.minPct;if(!(i>0&&o>=i-.001))return!1;var s=A(r),l=e._t;return t=t||k(s),!(n.on&&!n.brand[t]&&!n.sku[s])&&((!t||!a.brand[t]&&!l.exBrand[t])&&(!s||!(a.sku[s]||l.exSku[s]||C(s,a.pfx)||C(s,l.exPfx))))}var apbPub=0;function O(e){if(!e.enabled)return!1;if(e.requireTag){var _v=0;try{_v=parseInt(localStorage.getItem("apb_tag_"+e.requireTag),10)||0}catch(x){}if(!apbPub&&(!_v||Date.now()-_v>2592e5))return!1}if(e.testFlag&&location.search.indexOf(e.testFlag)>-1)return!0;if(e.onlyOnUrls.length&&!g(e.onlyOnUrls))return!1;if(SETTINGS.preview||n.on)return!0;var t=new Date;return!(e._start&&t<e._start)&&!(e._end&&t>=e._end)}function R(e,t){var r=e.where.tiles;return"off"!==r&&("sitewide"===r||("urls"===r?g(e.where.tileUrls):"deals"===r?"flyers"===t:r===t))}function F(e){var t=e.where.pdp;if("off"===t)return!1;if("all"===t)return!0;if("urls"===t)return g(e.where.pdpUrls);if("fromTiles"===t)try{return"1"===sessionStorage.getItem("apb_from_"+e.id)}catch(e){return!1}return!1}function N(e){var r=t[e.size]||t.m,a=I(e.flash,e.speed),o=document.createElement("span");if(o.className="apb-badge",o.style.cssText=D(e.colour)+"font-size:"+r.fs+"px;padding:"+r.pad+";"+a.el,"blink"===e.flash||"both"===e.flash){var n=document.createElement("span");n.className="apb-dot",n.style.cssText="width:"+r.dot+"px;height:"+r.dot+"px;border-radius:50%;background:currentColor;"+a.dot,o.appendChild(n)}return o.appendChild(document.createTextNode(e.text||"")),o}function U(e,t){var r=i[t]||"tr",a=e.querySelector(":scope > .apb-corner.apb-"+r);return a||((a=document.createElement("div")).className="apb-corner apb-"+r,e.appendChild(a)),a}function K(e){var t=e.querySelector(":scope > .coupon-notes");return t||((t=document.createElement("div")).className="coupon-notes",e.appendChild(t)),t}function W(e){b.some((function(e){return e.hideIfStockBelow>0}))&&e&&!l[e]&&(l[e]=1,p.push(e),clearTimeout(c),c=setTimeout(G,300))}function G(){var e,t,r=p.splice(0);if(r.length)for(var a=0;a<r.length;a+=40)e=r.slice(a,a+40),t=void 0,t=e.map((function(e){return"bgfilter.sku="+encodeURIComponent(e)})).join("&"),fetch("https://"+SETTINGS.ssSiteId+".a.searchspring.io/api/search/search.json?siteId="+SETTINGS.ssSiteId+"&resultsFormat=native&resultsPerPage="+e.length+"&"+t).then((function(e){return e.json()})).then((function(e){(e.results||[]).forEach((function(e){var t=e&&e.inventory_tracking,r=t&&"none"!==t&&"off"!==t,a=Number(e&&e.inventory_level);e.sku&&r&&isFinite(a)&&(s[A(e.sku)]=a)})),d++,ne()})).catch((function(){}))}function X(e,t){var r=s[A(t)];return e.hideIfStockBelow>0&&null!=r&&r<e.hideIfStockBelow}function q(e){var t,r,a="",o=e.querySelector(".cat-sku > span");if(o&&(a=o.textContent.trim()),!a){var n=e.querySelector(".fp-rich-sku"),i=(n&&n.textContent||"").match(/([A-Z0-9]+-[A-Z0-9\-\/.]+)/i);i&&(a=i[1])}if(!a){var s=e.querySelector("a.fp-rich-name"),l=(s&&s.getAttribute("href")||"").match(/\/([A-Za-z0-9\-]+)\/?$/);l&&(a=l[1])}t=S(e.getAttribute("data-bk")||"")||S((e.querySelector(".fp-rich-brand, .card-brand, .card-text--brand")||{}).textContent||""),r=e.querySelector(".card-figure, figure, .fp-rich-img-wrap")||e;var p=e.querySelector(".fp-rich-was, .price--rrp, .price--non-sale"),c=e.querySelector(".fp-rich-sale, .price--withoutTax"),d=p&&p.closest(".price-section");return{sku:a,brand:t,fig:r,pct:!!p&&/[0-9]/.test(p.textContent)&&"none"!==getComputedStyle(p).display&&!(d&&"none"===getComputedStyle(d).display)&&c?M(p.textContent,c.textContent):0}}function _(e){for(var t,r=document.querySelectorAll(".card, .shortcode-card, .fp-rich"),a=e+"|"+b.map((function(e){return e.id})).join(",")+"|"+d,o=0;o<r.length;o++){var n=r[o];if(n.getAttribute("data-apb")!==a||"1"===n.getAttribute("data-apb-row")&&!n.querySelector(".apb-row")||"1"===n.getAttribute("data-apb-rib")&&!n.querySelector(":scope > .apb-rib-wrap")){var i=q(n);if(i.sku||i.brand){n.setAttribute("data-apb",a),n.removeAttribute("data-apb-row");var s=i.fig,l=!!(t=n)&&/(contact|call)\s*(us\s*)?for\s*(pric|quote)/i.test(t.textContent||"");s.querySelectorAll(":scope > .apb-corner").forEach((function(e){e.remove()}));var p=s.querySelector(":scope > .coupon-notes");p&&p.querySelectorAll(".coupon-note[data-apb]").forEach((function(e){e.remove()})),n.querySelectorAll(".apb-row").forEach((function(e){e.remove()})),n.classList.remove("apb-has-row");var c=b.filter((function(t){return!!t.loc.tile.show&&(!!R(t,e)&&(!!H(t,i.brand,i.sku,i.pct)&&((!t.hideIfCFP||!l)&&!X(t,i.sku))))})).sort((function(e,t){return e.priority-t.priority})),f=c.filter((function(e){return"ribbon"===e.loc.tile.type})),u=n.querySelector(":scope > .apb-rib-wrap");if(f.length){var m=f[0].loc.tile.text||"";if(u){var h=u.querySelector(".apb-rib");h&&h.textContent!==m&&(h.textContent=m)}else{"static"===getComputedStyle(n).position&&(n.style.position="relative");var x=document.createElement("div");x.className="apb-rib-wrap";var S=document.createElement("div");S.className="apb-rib",S.textContent=m,x.appendChild(S),n.appendChild(x)}n.setAttribute("data-apb-rib","1")}else u&&u.remove(),n.removeAttribute("data-apb-rib");if(c.length){c.forEach((function(e){e.hideIfStockBelow>0&&W(i.sku)}));var A={},T=c.filter((function(e){var t=e.loc.tile.text;return"row"===e.loc.tile.type&&!A[t]&&(A[t]=1,!0)}));if(T.length){var g=document.createElement("div");g.className="apb-row",T.forEach((function(e){var t=e.loc.tile,r=document.createElement("span");r.className="apb-chip "+(t.style||"solid"),"dashedfill"===t.style?r.style.background=w(t.colour):"dashed"===t.style?r.style.color=w(t.colour):"outline"===t.style?r.style.borderColor=w(t.colour):r.style.background=w(t.colour),String(t.text).split(" | ").forEach((function(e,t){if(t){var a=document.createElement("span");a.className="sep",a.textContent="|",r.appendChild(a)}var o=document.createElement("span");o.className="seg",o.textContent=e,r.appendChild(o)})),t.copy&&e.code&&(r.classList.add("copy"),r.title="Tap to copy "+e.code,r.setAttribute("role","button"),r.addEventListener("click",(function(t){t.preventDefault(),t.stopPropagation();try{navigator.clipboard&&navigator.clipboard.writeText(e.code)}catch(e){}if(!r.dataset.busy){r.dataset.busy="1";var a=r.innerHTML;r.innerHTML='<span class="seg">✓ Copied!</span>',setTimeout((function(){r.innerHTML=a,delete r.dataset.busy}),1200)}}))),g.appendChild(r)}));var C=n.querySelector(".fp-rich-couponrow"),y=n.querySelector(".fp-rich-price, .fp-rich-prices, .price-section, .card-price");C?C.insertAdjacentElement("afterend",g):y?y.insertAdjacentElement("beforebegin",g):(n.querySelector(".card-body")||n).appendChild(g),n.classList.add("apb-has-row"),n.setAttribute("data-apb-row","1"),z(g)}if((c=c.filter((function(e){return"row"!==e.loc.tile.type&&"ribbon"!==e.loc.tile.type}))).length){"static"===getComputedStyle(s).position&&(s.style.position="relative");var E=c.filter((function(e){return"image"!==e.loc.tile.type||!e.loc.tile.image}));c.filter((function(e){return"image"===e.loc.tile.type&&e.loc.tile.image})).forEach((function(e){var t=e.loc.tile,r=K(s);if(!r.querySelector('.coupon-note[data-coupon="'+e.key+'"]')){var a=document.createElement("div");a.className="coupon-note",a.dataset.coupon=e.key,a.dataset.apb="1",a.dataset.sku=i.sku,a.style.order=t.order;var o=document.createElement("img");o.className="coupon-image",o.src=t.image,o.alt=t.text||e.code,o.loading="lazy",o.decoding="async",a.appendChild(o),r.appendChild(a)}}));var D=SETTINGS.maxBadgesPerTile,I=E.slice(0,D);if(I.forEach((function(e){var t=e.loc.tile;U(s,t.place).appendChild(N(t))})),E.length>D){var v=document.createElement("span");v.className="apb-more",v.textContent="+"+(E.length-D),U(s,I[0].loc.tile.place).appendChild(v)}}}}}}}function V(e){if(e.clientWidth){var t=e.clientWidth;if(e.getAttribute("data-apb-fit")!==String(t)){e.style.fontSize="";for(var r=parseFloat(getComputedStyle(e).fontSize)||13,a=0;e.scrollWidth>t+1&&r>8.5&&a<16;)r-=.5,e.style.fontSize=r+"px",a++;e.setAttribute("data-apb-fit",t)}}}function z(e){requestAnimationFrame((function(){e.querySelectorAll(".apb-chip").forEach(V)}))}function Z(){var e=document.querySelector(".productView");if(e){[].slice.call(document.querySelectorAll(".apb-pdp[data-apb-promo]")).forEach((function(e){b.some((function(t){return t.id===e.getAttribute("data-apb-promo")}))||e.remove()}));var t=function(){var e=document.querySelector(".title-sku span")||document.querySelector(".productView-info [data-product-sku]");if(e)return e.textContent.trim();var t=document.body.textContent.match(/SKU#?\s*:?\s*([A-Z]{2,}-[A-Z0-9\-]+)/i);return t?t[1]:""}();if(t){var r=function(){for(var e=document.querySelectorAll('script[type="application/ld+json"]'),t=0;t<e.length;t++)try{for(var r=JSON.parse(e[t].textContent),a=Array.isArray(r)?r:[r],o=0;o<a.length;o++){var n=a[o];if(n&&n.brand){var i="string"==typeof n.brand?n.brand:n.brand&&n.brand.name||"";if(i)return S(i)}}}catch(e){}var s=document.querySelector('[data-product-brand],.productView-brand a,.productView-brand,[itemprop="brand"] [itemprop="name"],[itemprop="brand"]');return s?S(s.getAttribute("data-product-brand")||s.getAttribute("content")||s.textContent||""):""}(),a=e.querySelector(".productView-price"),o=null,n=a&&a.querySelector(".price--withoutTax");a&&[].slice.call(a.querySelectorAll(".price--rrp, .price--non-sale")).forEach((function(e){!o&&null!==e.offsetParent&&/\d/.test(e.textContent)&&(o=e)}));var i=o&&n?M(o.textContent,n.textContent):0;b.forEach((function(a){var o=a.loc.pdp,n=document.querySelector('.apb-pdp[data-apb-promo="'+a.id+'"]');if(o.show&&F(a)&&H(a,r,t,i)&&!(a.pdpHideIf||[]).some((function(e){return b.some((function(a){return a.name===e&&a.loc.pdp.show&&F(a)&&B(a,r,t)}))}))){if(!n){var s=e.querySelector(".productView-price")||e.querySelector("[data-product-price-with-tax]")||e.querySelector(".productView-info");if(s){var l=document.createElement("div");if(l.className="apb-pdp",l.setAttribute("data-apb-promo",a.id),"html"===o.type&&o.html){l.className="apb-pdp apb-pdp-html",l.innerHTML=o.html;var p=e.querySelectorAll(".apb-pdp");(p.length?p[p.length-1]:s).insertAdjacentElement("afterend",l)}else{if("image"===o.type&&o.image){var c=document.createElement("img");c.src=o.image,c.alt=o.text||a.code,l.appendChild(c)}else{var d=document.createElement("span");d.className="apb-pill",d.style.cssText=D(o.colour)+I(o.flash,o.speed).el,d.textContent=o.text,l.appendChild(d)}s.insertAdjacentElement("afterend",l)}}}}else n&&n.remove()}))}}}function $(){if(document.querySelector("[data-cart-totals]")||/\/cart\.php/.test(location.pathname)){var e=[].slice.call(document.querySelectorAll(".cart-item")).map((function(e){var t=e.querySelector(".cart-item-sku"),r=e.querySelector(".cart-item-brand");return{row:e,sku:(t&&t.textContent||"").trim(),brand:S(r&&r.textContent||"")}}));if(e.length){var t=function(){var e=document.querySelector(".coupon-container");if(e)return e;(e=document.createElement("div")).className="coupon-container";var t=document.querySelector("[data-cart-totals]");return t&&t.insertBefore(e,t.firstChild),e}();e.forEach((function(e){b.forEach((function(t){var r=t.loc.cartTile;if(t.where.cartTile&&r.show&&B(t,e.brand,e.sku)&&!e.row.querySelector('.apb-cart-badge[data-apb-promo="'+t.id+'"]')){var a=e.row.querySelector(".cart-item-name")||e.row.querySelector(".cart-item-title")||e.row,o=N(r);o.classList.add("apb-cart-badge"),o.setAttribute("data-apb-promo",t.id),a.appendChild(o)}}))}));var r=b.filter((function(t){return t.where.cart&&t.loc.cart.show&&"meter"!==t.loc.cart.type&&e.some((function(e){return B(t,e.brand,e.sku)}))}));b.forEach((function(e){if(r.indexOf(e)<0){var t=document.querySelector(".coupon-note-cart-"+e.key);t&&(t.innerHTML="")}})),r.length&&function(e){if(u.codes&&Date.now()-u.t<1500)return e(u.codes);fetch("/api/storefront/carts",{credentials:"include"}).then((function(e){return e.json()})).then((function(t){var r=(t&&t[0]||{}).coupons||[],a={};r.forEach((function(e){e&&"applied"===e.status&&(a[A(e.code)]=1)})),u={t:Date.now(),codes:a},e(a)})).catch((function(){e({})}))}((function(e){r.sort((function(e,t){return e.priority-t.priority})).forEach((function(r){var a="coupon-note-cart-"+r.key,o=document.querySelector("."+a);if(o||((o=document.createElement("div")).className=a,o.dataset.priority=String(r.priority),t.appendChild(o)),e[A(r.code)])o.innerHTML="";else if(!o.firstChild){var n=r.loc.cart,i=document.createElement("div");if(i.className="apb-cart"+("click"===r.mode?" click":""),"image"===n.type&&n.image){i.classList.add("img");var s=document.createElement("img");s.src=n.image,s.alt=n.text||r.code,i.appendChild(s)}else i.style.cssText=D(n.colour)+I(n.flash,n.speed).el,i.appendChild(document.createTextNode(n.text));"click"===r.mode&&i.addEventListener("click",(function(){var e,t,a;e=r.code,t=document.querySelector("#couponcode"),a=document.querySelector('.cart-form.coupon-code input[type="submit"], .cart-form.coupon-code button[type="submit"]'),t&&a&&(t.value=e,a.click())})),o.appendChild(i)}}))}))}}}function j(e,t){return String(e||"").replace(/\{(\w+)\}/g,(function(e,r){return null!=t[r]?t[r]:""}))}function apbSplit(I){var cp=I.cps||[],ls=I.filter(function(l){return+l.couponAmount>0}),n=ls.length,k=cp.length;if(k<2||!n||Math.pow(k,n)>60000)return null;var rem=cp.map(function(c){return Math.round(100*c.a)}),am=ls.map(function(l){return Math.round(100*l.couponAmount)}),cur=[],found=null,cnt=0;(function go(i){if(cnt>1)return;if(i===n){for(var j=0;j<k;j++)if(Math.abs(rem[j])>2)return;cnt++;found=cur.slice();return}for(var q=0;q<k;q++){if(rem[q]-am[i]<-2)continue;rem[q]-=am[i];cur[i]=q;go(i+1);rem[q]+=am[i]}})(0);if(1!==cnt)return null;return cp.map(function(c,j){return{c:c.c,m:ls.filter(function(l,i){return found[i]===j})}}).filter(function(g){return g.m.length})}function apbOne(L,I,R){var D=document,x=D.getElementById("apb-meter-one"),$=function(n){return"$"+Number(n).toLocaleString("en-CA",{minimumFractionDigits:2,maximumFractionDigits:2})},d=function(l,p){var s=0;(l.discounts||[]).forEach(function(q){q.id===p&&(s+=+q.discountedAmount||0)});return s},T=[],X=function(t,k,w){var f=0,g=0;I.forEach(function(l){var v=k(l);v>0&&(f+=v,g++)});f>0&&T.push({c:"#111",t:t,s:f,l:w||"Applied to "+g+" product"+(g>1?"s":"")+" in your cart."})};X("HOLIDAY SAVINGS",function(l){return d(l,830)});X("BLACK FRIDAY SAVINGS",function(l){return d(l,815)+d(l,827)});X("MARTINEZ HAMMER BUILDER SAVINGS",function(l){return d(l,671)},"Applied to your custom hammer.");L.forEach(function(e){var m=e.meter,b=0,s=0,G=!1,o=[],n=null;I.forEach(function(l){if(e._gift&&A(l.sku)===e._gift.sku){G=!0;return}if(B(e,S(l.brand),l.sku)){var v=+l.extendedSalePrice||0;if(m.promoId){var w=d(l,m.promoId);v+=w;s+=w;(m.after||[]).forEach(function(p){v+=d(l,p)})}b+=v}else m.sitewide&&l.brand&&o.indexOf(l.brand)<0&&o.push(l.brand)});b=Math.round(100*b)/100;if(b<=0)return;var t=m.tiers.slice().sort(function(x,y){return x.at-y.at});t.forEach(function(q){b>=q.at||n||(n=q)});if(!n&&e._gift&&!G)return;var M=t[t.length-1].show;T.push({c:"#111",t:m.title,s:s,l:n?j(m.nextLine||"Add <b>{a}</b> more of "+m.noun+" products and save <b>${s}</b>.",{a:$(n.show-b),s:n.save}):m.doneLine,p:n?Math.min(100,b/M*100):100,r:t,M:M,b:b,m:m,o:o})});var _sp=apbSplit(I);_sp?_sp.forEach(function(g){X("COUPON: "+g.c+" SAVINGS",function(l){return g.m.indexOf(l)>=0?+l.couponAmount||0:0})}):X("COUPON"+(I.codes?": "+I.codes:"")+" SAVINGS",function(l){return+l.couponAmount||0});if(!T.length){x&&x.remove();return}if(!D.getElementById("apb-one-css")){var c=D.createElement("style");c.id="apb-one-css";c.textContent='.apb-one{margin:10px 0;border:1px solid #d9d9d9;background:#fff;overflow:hidden;border-radius:12px!important;font:500 13px/1.35 Roboto,Arial,sans-serif;text-align:left;color:#222}.aoh,.aot{font:800 15px/1.25 "Roboto Condensed",Roboto,Arial,sans-serif;letter-spacing:.4px}.aoh{padding:12px 16px;background:#111;color:#fff}.aos{display:flex;gap:12px;padding:14px 16px;border-top:1px solid #e6e6e6}.aon{flex:0 0 26px;height:26px;border-radius:50%!important;color:#fff;font:800 14px/26px Roboto,Arial,sans-serif;text-align:center}.aob{flex:1;min-width:0}.aot span{margin-left:6px;padding:2px 9px;border-radius:9px!important;background:#1e8e3e;color:#fff;font-size:13px;vertical-align:1px}.apb-one b{font-weight:700}.aor{position:relative;height:8px;margin:8px 0 5px;background:#e3e3e3;border-radius:5px!important}.aor i{display:block;height:100%;border-radius:5px!important}.aor u{position:absolute;top:-2px;width:12px;height:12px;margin-left:-12px;box-sizing:border-box;border:2px solid;border-radius:50%!important}.aom{position:relative;height:16px}.aom div{position:absolute;top:0;transform:translateX(-100%);font:600 11px/1.15 Roboto,Arial,sans-serif;color:#555;white-space:nowrap;text-align:right}.aof{font-size:12px;color:#666;margin-top:4px}@media (max-width:640px){.aos{padding:12px;gap:10px}.aom{height:28px}.aom span{display:block}}';D.head.appendChild(c)}var h='<div class="aoh">YOUR SAVINGS'+(T.length>1?", IN THE ORDER THEY APPLY":"")+"</div>";T.forEach(function(s,n){var a="",k="",F="";if(s.r){s.r.forEach(function(q){var p=q.show/s.M*100,z=(q.label||"Spend $"+q.show+",|save $"+q.save).split("|");a+='<u style="left:'+p+"%;border-color:"+s.c+";background:"+(s.b>=q.at?s.c:"#fff")+'"></u>';k+='<div style="left:'+p+'%"><span>'+z[0]+"</span> <span>"+z[1]+"</span></div>"});a='<div class="aor"><i style="width:'+s.p+"%;background:"+s.c+'"></i>'+a+'</div><div class="aom">'+k+"</div>";if(s.m.sitewide){var w=s.o.length>1?s.o.slice(0,-1).join(", ")+" and "+s.o[s.o.length-1]:s.o[0];F='<div class="aof">'+(n?"Counted after step"+(n>1?"s 1 to "+n:" 1")+". ":"")+(w?w+" products are not part of the "+s.m.saleName+". ":"")+"Your eligible total so far: <b>"+$(s.b)+"</b></div>"}}h+='<div class="aos"><div class="aon" style="background:'+s.c+'">'+(n+1)+'</div><div class="aob"><div class="aot" style="color:'+s.c+'">'+s.t.replace("&","&amp;")+(s.s>0?" <span>"+$(s.s).replace(".00","")+" saved</span>":"")+"</div><div>"+s.l+"</div>"+a+F+"</div></div>"});x||((x=D.createElement("div")).id="apb-meter-one",x.className="apb-meter apb-one",R.insertAdjacentElement("beforebegin",x));x.__h!==h&&(x.innerHTML=h,x.__h=h)}function Q(){var e=b.filter((function(e){return e.meter&&e.where.cart&&e.loc.cart.show&&"meter"===e.loc.cart.type}));[].slice.call(document.querySelectorAll(".apb-meter")).forEach((function(t){"apb-meter-one"===t.id&&e.length||e.some((function(e){return"apb-meter-"+e.key===t.id}))||t.remove()}));var t=document.querySelector(".cart-item");if(t){if(e.length){var r,a=t.closest("table")||t.parentElement;r=function(t){try{apbOne(e,t,a)}catch(e){T("meter error",String(e))}},SETTINGS.testCart?r(SETTINGS.testCart):m.d&&Date.now()-m.t<1500?r(m.d):fetch("/api/storefront/carts?include=lineItems.physicalItems.options",{credentials:"include",headers:{accept:"application/json"}}).then((function(e){return e.json()})).then((function(e){var t=e&&e[0]||{},a=t.lineItems&&t.lineItems.physicalItems||[];a.codes=(t.coupons||[]).map(function(c){return String(c.code||"").toUpperCase()}).filter(Boolean).join(" + ");a.cps=(t.coupons||[]).map(function(c){return{c:String(c.code||"").toUpperCase(),a:+c.discountedAmount||0}}).filter(function(c){return c.c});m={t:Date.now(),d:a},r(a)})).catch((function(){}))}}else[].slice.call(document.querySelectorAll(".apb-meter")).forEach((function(e){e.remove()}))}function ee(){if(/\/(checkout|finishorder)/.test(location.pathname)||document.querySelector('[data-test="redeemableEntry-input"]')){var e=document.querySelector('[data-test="redeemableEntry"]')||document.querySelector('[data-test="redeemableEntry-input"]');e&&b.forEach((function(t){var r=t.loc.checkout;if(t.where.checkout&&r.show&&!document.querySelector('.apb-note[data-apb-promo="'+t.id+'"]')){var a=document.createElement("div");a.className="apb-note",a.setAttribute("data-apb-promo",t.id),a.style.cssText=D(r.colour)+"color:#fff;border:none;",a.textContent=r.text,(e.parentNode||e).insertBefore(a,e.nextSibling||null)}}))}}function te(){!function(){if(!document.getElementById("apb-styles")){var e=document.createElement("style");e.id="apb-styles",e.textContent='.coupon-notes{position:absolute;top:10px;left:10px;width:30%;z-index:0;display:flex;flex-direction:column;gap:6px;pointer-events:none;}.coupon-notes .coupon-note{position:static;width:100%;margin:0;transform-origin:center;animation:couponPulse 1.2s ease-in-out infinite;}.coupon-notes .coupon-image{display:block;width:100%;height:auto;}.apb-corner{position:absolute;display:flex;flex-direction:column;gap:5px;z-index:20;pointer-events:none;}.apb-tl{top:8px;left:8px;align-items:flex-start;}.apb-tr{top:8px;right:8px;align-items:flex-end;}.apb-bl{bottom:8px;left:8px;align-items:flex-start;}.apb-br{bottom:8px;right:8px;align-items:flex-end;}.apb-badge{display:inline-flex;align-items:center;gap:4px;border-radius:14px!important;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.35);color:#fff;font-family:Roboto,Arial,sans-serif;font-weight:900;letter-spacing:.4px;}.apb-more{font-size:9px;font-weight:700;color:#eee;background:rgba(0,0,0,.6);padding:2px 6px;border-radius:4px!important;}.apb-pill{display:inline-flex;align-items:center;gap:7px;border-radius:20px!important;padding:10px 16px;color:#fff;font:700 14px/1.3 Roboto,Arial,sans-serif;}.apb-pdp{margin:12px 0;}.apb-pdp img{display:block;width:100%;height:auto;}.apb-cart{box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0;padding:12px;border-radius:8px!important;text-align:center;color:#fff;font:700 13px/1.3 Roboto,Arial,sans-serif;}.apb-cart.img{padding:0;background:transparent!important;}.apb-cart img{display:block;width:100%;max-width:400px;height:auto;margin:0 auto;}.coupon-container>[class*="coupon-note-cart-"]{order:2;}.apb-cart.click{cursor:pointer;}.apb-cart-badge{display:inline-block;margin:4px 0 0;}.apb-note{margin:8px 0;padding:10px 14px;border-radius:6px!important;font-weight:700;font-size:14px;text-align:center;background:#e7f6ec;border:1px solid #1e7a3d;color:#166b34;}@keyframes couponPulse{0%,100%{transform:scale(1);}50%{transform:scale(1.12);}}@keyframes apbPulse{0%,100%{transform:scale(1);}50%{transform:scale(1.07);}}@keyframes apbBlink{0%,100%{opacity:1;}50%{opacity:.15;}}@media (prefers-reduced-motion:reduce){.apb-badge,.apb-dot,.apb-cart,.apb-pill,.coupon-note{animation:none!important;}}.apb-has-row .fp-rich-couponrow{display:none!important;}.fp-brow-deallabel .apb-ss-t{display:inline-block!important;margin:0 0 0 10px!important;padding:3px 9px!important;background:#fff!important;color:#003b6f!important;border-radius:5px!important;line-height:1.2!important;font-weight:800;white-space:nowrap}.fp-brow-deallabel .apb-ss-t b{color:#c8102e!important;margin-left:4px!important}@media (max-width:767px){.fp-brow-deallabel.apb-ss{display:flex!important;flex-wrap:wrap!important;gap:4px!important;white-space:normal!important}.fp-brow-deallabel .apb-ss-h{flex:0 0 100%;}.fp-brow-deallabel .apb-ss-t{flex:1 1 0!important;margin:0!important;padding:3px 4px!important;font-size:10px!important;text-align:center;white-space:nowrap}.fp-brow-deallabel .apb-ss-t b{display:block!important;margin:1px 0 0!important}}.apb-row{display:flex;flex-direction:column;align-items:center;gap:5px;margin:6px 0;width:100%;}.apb-chip{box-sizing:border-box;max-width:100%;white-space:nowrap;overflow:hidden;font:700 14px/1.2 "Roboto Condensed",Roboto,Arial,sans-serif;padding:6px 10px;border-radius:6px!important;text-align:center;}.apb-bf-pill,.apb-bf-bosch{box-shadow:0 2px 6px rgba(0,0,0,.28);}.apb-pill,.apb-bf-pill,.apb-bf-bosch{position:relative!important;overflow:hidden!important;}.apb-pill::after,.apb-bf-pill::after,.apb-bf-bosch::after{content:"";position:absolute;top:0;bottom:0;left:0;width:45%;pointer-events:none;background:linear-gradient(105deg,transparent 0%,rgba(255,255,255,.55) 50%,transparent 100%);transform:translateX(-120%) skewX(-18deg);animation:apbShine 7s ease-in-out infinite;}.apb-bf-pill::after{animation-delay:.6s;}.apb-bf-bosch::after{animation-delay:1.2s;width:30%;}@keyframes apbShine{0%,78%{transform:translateX(-120%) skewX(-18deg);}100%{transform:translateX(330%) skewX(-18deg);}}@media (prefers-reduced-motion:reduce){.apb-pill::after,.apb-bf-pill::after,.apb-bf-bosch::after{animation:none!important;display:none;}}.apb-pill,.apb-pill *,.apb-bf-pill,.apb-bf-pill *,.apb-bf-bosch,.apb-bf-bosch *{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;}.apb-chip,.apb-chip .seg,.apb-chip .sep{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;}.apb-chip.copy{cursor:pointer;}.apb-chip.copy:hover{background:#e9f6ee;}.apb-chip.dashed{background:#fff;border:2px dashed currentColor;}.apb-chip.dashedfill{color:#111111;border:2px dashed #111111;}.apb-chip.solid{color:#fff;}.apb-chip.outline{background:#fff;color:#003b6f;border:2px solid #003b6f;}.apb-chip,.apb-chip .seg{font-weight:800!important;letter-spacing:.2px;}.apb-chip .seg{display:inline-block;white-space:nowrap;}.apb-chip .sep{display:inline-block;margin:0 6px;color:#003b6f;}@media (max-width:1280px){.apb-chip{padding:5px 7px;}}@media (max-width:767px){.apb-chip{padding:5px 5px;}}.apb-pdp-html{display:flex;flex-direction:column;gap:10px;margin:10px 0;max-width:520px;}.apb-bf-pill{align-self:flex-start;background:#1e8e3e;color:#fff;font:700 14px/1.2 Roboto,Arial,sans-serif;padding:10px 18px;border-radius:999px!important;letter-spacing:.3px;}.apb-bf-pill small{font-weight:500;font-size:12.5px;}.apb-bf-bosch{background:#003b6f;color:#fff;border-radius:14px!important;padding:12px 14px;font:400 13px/1.3 Roboto,Arial,sans-serif;}.apb-bf-bosch .h{font:800 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:.4px;margin-bottom:8px;}.apb-bf-bosch .h span{color:#ffd400;}.apb-bf-bosch .t{display:flex;gap:6px;flex-wrap:wrap;}.apb-bf-bosch .t div{background:#fff;color:#003b6f;border-radius:10px!important;padding:6px 10px;text-align:center;flex:1;min-width:100px;}.apb-bf-bosch .t i{font-style:normal;font-size:12px;font-weight:500;display:block;}.apb-bf-bosch .t b{display:block;font:800 17px/1.1 Roboto,Arial,sans-serif;color:#c8102e;}.apb-bf-bosch .n{font-size:12px;margin-top:7px;}.apb-bf-code{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;background:#fff;color:#1e8e3e;border:2px dashed #1e8e3e;border-radius:8px!important;padding:9px 16px;font:800 15px/1.2 "Roboto Condensed",Roboto,Arial,sans-serif;letter-spacing:.3px;box-shadow:0 2px 6px rgba(0,0,0,.18);}.apb-bf-code .sc{font-size:18px;line-height:1;}.apb-bf-code small{font-weight:500;font-size:13px;}.apb-bf-deal{align-self:flex-start;display:inline-block;background:#111;color:#fff;border-left:5px solid #ffd07b;border-radius:8px!important;padding:10px 18px;font:800 15px/1.2 "Roboto Condensed",Roboto,Arial,sans-serif;letter-spacing:.4px;box-shadow:0 2px 6px rgba(0,0,0,.28);}.apb-rib-wrap{position:absolute;top:0;right:0;width:130px;height:110px;overflow:hidden;pointer-events:none;z-index:6;border-top-right-radius:inherit;}.apb-rib{position:absolute;top:24px;right:-44px;width:180px;transform:rotate(35deg);background:#111;color:#fff;text-align:center;font:800 10px/1 "Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.4px;padding:5px 0;white-space:nowrap;box-shadow:0 2px 5px rgba(0,0,0,.35);border-top:2px solid #ffd07b;border-bottom:2px solid #ffd07b;}',document.head.appendChild(e)}}(),b.forEach((function(e){if(e.where.tileUrls.length&&g(e.where.tileUrls))try{sessionStorage.setItem("apb_from_"+e.id,"1")}catch(e){}}));var e,t=(e=location.pathname,document.querySelector('[data-test="redeemableEntry-input"]')||/\/(checkout|finishorder)/.test(e)?"checkout":document.querySelector("[data-cart-totals]")||/\/cart\.php/.test(e)?"cart":document.querySelector(".productView")?"productPage":/\/brands\//.test(e)?"brand":document.querySelector(".flyers-page")||/\/flyers-and-deals\//.test(e)?"flyers":/\/search\.php/.test(e)||/[?&]search_query/.test(location.search)?"search":"/"===e||""===e?"home":"category");T("scan",t),b.forEach((function(p){p.brow&&p.brow.match&&p.brow.text&&document.querySelectorAll(".fp-brow-deallabel").forEach((function(e){!e.getAttribute("data-apb-brow")&&0===e.textContent.replace(/\s+/g," ").trim().toUpperCase().indexOf(String(p.brow.match).toUpperCase())&&(e.setAttribute("data-apb-brow","1"),e.textContent=p.brow.text)}))})),b.some((function(e){return 0===e.name.indexOf("BOSCH SPEND AND SAVE")}))&&document.querySelectorAll(".fp-brow-deallabel").forEach((function(e){!e.getAttribute("data-apb-ss")&&/SHOP ALL BOSCH/i.test(e.textContent)&&(e.setAttribute("data-apb-ss","1"),e.classList.add("apb-ss"),e.innerHTML='<span class="apb-ss-h">BOSCH SPEND &amp; SAVE</span> <span class="apb-ss-t">SPEND $200 <b>SAVE $20</b></span><span class="apb-ss-t">SPEND $500 <b>SAVE $100</b></span><span class="apb-ss-t">SPEND $750 <b>SAVE $150</b></span>')})),"cart"===t?(_("cart"),$(),Q()):"productPage"===t?(Z(),_("category")):"checkout"===t?ee():_(t)}function re(e){var t=String(e||"").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/),r=function(e){return("0"+e).slice(-2)};return E(t?t[3]+"-"+r(t[1])+"-"+r(t[2])+" "+r(t[4]||0)+":"+(t[5]||"00"):e)}function ae(e){var t=0;h.forEach((function(r){if(r.sheet){var a="apb_sh_"+r.sheet.gid,o=e&&e[r.sheet.gid];if("string"==typeof o)try{localStorage.setItem(a,o)}catch(e){}else if(!e)try{o=localStorage.getItem(a)}catch(e){}"string"==typeof o&&(r._shList=function(e,t){for(var r=function(e){for(var t=[],r=[],a="",o=!1,n=0;n<e.length;n++){var i=e[n];o?'"'===i?'"'===e[n+1]?(a+='"',n++):o=!1:a+=i:'"'===i?o=!0:","===i?(r.push(a),a=""):"\n"===i||"\r"===i?("\r"===i&&"\n"===e[n+1]&&n++,r.push(a),t.push(r),r=[],a=""):a+=i}return r.push(a),t.push(r),t}(t),a=function(e){return e.map((function(e){return String(e).trim().toLowerCase()}))},o=(e.skuCol||"SKU").toLowerCase(),n=-1,i=new Date,s=[],l=0;l<Math.min(6,r.length);l++)if(a(r[l]).indexOf(o)>=0){n=l;break}if(n<0)return s;var p=a(r[n]),c=p.indexOf(o),d=p.indexOf((e.startCol||"Online Start").toLowerCase()),f=p.indexOf((e.endCol||"Online End").toLowerCase()),u=e.skipCol?p.indexOf(e.skipCol.toLowerCase()):-1,m=String(e.skipVal||"").toLowerCase(),h=e.alwaysCol?p.indexOf(e.alwaysCol.toLowerCase()):-1;return s.always=[],r.slice(n+1).forEach((function(e){var t=A(e[c]),r=d>=0?re(e[d]):null,a=f>=0?re(e[f]):null;!t||r&&i<r||a&&i>=a||u>=0&&String(e[u]||"").trim().toLowerCase()===m||(h>=0&&/^y(es)?$/i.test(String(e[h]||"").trim())&&s.always.push(t),s.push(t))})),s}(r.sheet,o),t=1)}})),t&&(h.forEach((function(e){if(e.sheet||e.also.length){var t=Object.assign({},e._t.sku0),r=Object.assign({},e._t.anyOff0),x=Object.assign({},e._t.exSku0);h.forEach((function(a){if(a._shList){var o="anyOffSkus"===a.sheet.into,xx="exSku"===a.sheet.into;a===e?(a._shList.forEach((function(e){(xx?x:o?r:t)[e]=1})),xx||(a._shList.always||[]).forEach((function(e){t[e]=1}))):!o&&!xx&&e.also.indexOf(a.name)>=0&&O(a)&&a._shList.forEach((function(e){t[e]=1}))}})),e._t.sku=t,e._t.anyOff=r,e._t.exSku=x}})),d++,e&&ne())}function oe(){h.forEach((function(e){e._t.sku0=e._t.sku,e._t.anyOff0=e._t.anyOff,e._t.exSku0=e._t.exSku})),b.some((function(e){return e.sheet||e.also.length}))&&(ae(null),(window.fpLoadFeed?window.fpLoadFeed():(window.__fpFeedP||(window.__fpFeedP=fetch("/content/atlas-flyers-feed.json?v="+Math.floor(Date.now()/12e4)).then((function(e){return e.ok?e.json():null})).then((function(e){return e&&e.tabs||null})).catch((function(){return null}))),window.__fpFeedP)).then((function(e){e&&ae(e)})))}function ne(){clearTimeout(f),f=setTimeout(te,150)}function apbPoll(fn,max){var n=0,t=setInterval(function(){if(++n>max){clearInterval(t);return}try{fn()}catch(e){}},300)}function apbOnPage(pages){var path=location.pathname.replace(/\/?$/,"/").toLowerCase();return(pages||[]).map(function(x){return String(x).toLowerCase()}).indexOf(path)>=0}function apbEsc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function apbCar(p){var c=p.carousel;if(!apbOnPage(c.pages))return;apbPoll(function(){var hs=document.querySelector(".heroCarousel");if(!hs||!hs.slick)return;var ex=hs.querySelector(".slick-slide[data-apb-dw]:not(.slick-cloned)");if(ex){var xi=parseInt(ex.getAttribute("data-slick-index"),10);if(!(xi>0)||hs.slick.slideCount<2)return;hs.slick.removeSlide(xi)}var t=hs.querySelector(".heroCarousel-slide"),cls=t?t.className:"heroCarousel-slide container",a=apbEsc(c.alt||"");hs.slick.slickAdd('<a class="js-hero-slide" data-apb-dw="1" href="'+apbEsc(c.href)+'" aria-label="'+a+'"><div class="'+cls+'"><div class="heroCarousel-image-wrapper"><div class="desktop-only"><img class="heroCarousel-image" src="'+c.desktop+'" alt="'+a+'"></div><div class="mobile-only"><img class="heroCarousel-image" src="'+c.mobile+'" alt="'+a+'"></div></div></div></a>',0,!0);hs.slick.slickGoTo(0,!0)},200)}function apbTile(p){var c=p.flyerTile;if(!apbOnPage(c.pages))return;apbPoll(function(){var w=document.getElementById("fp-flyer-tabs");if(!w||!w.children.length||w.querySelector("[data-apb-dw]"))return;var tpl=w.firstElementChild,a=tpl.cloneNode(!0);a.setAttribute("data-apb-dw","1");a.setAttribute("href",c.href);a.removeAttribute("data-scroll-bk");var im=a.querySelector("img");if(im){im.removeAttribute("srcset");im.removeAttribute("sizes");im.removeAttribute("data-srcset");im.setAttribute("src",c.image);im.setAttribute("alt",c.alt||"")}var ti=a.querySelector(".fp-flyer-tab-title");if(ti)ti.textContent=c.text||"";w.insertBefore(a,w.children[Math.max(1,parseInt(c.position,10)||1)-1]||null)},200)}function apbBanner(){b.forEach(function(p){var bn=p.banner;if(!bn)return;var path=location.pathname.replace(/\/?$/,"/").toLowerCase();if((bn.pages||[]).map(function(x){return String(x).toLowerCase()}).indexOf(path)<0)return;var id="apb-banner-"+p.id,n=0,t=setInterval(function(){if(++n>150){clearInterval(t);return}if(document.getElementById(id))return;var host=document.querySelector((bn.pageHosts&&bn.pageHosts[path])||bn.host||"body");if(!host)return;var w=document.createElement("div");w.id=id;w.className="apb-banner";w.style.cssText="margin:12px 0;line-height:0";var pic='<picture><source media="(max-width:'+(bn.mobileMax||700)+'px)" srcset="'+bn.mobile+'"><img src="'+bn.desktop+'" alt="'+(bn.alt||"")+'" style="display:block;width:100%;height:auto;border-radius:6px"></picture>';w.innerHTML=bn.href?'<a href="'+bn.href+'" style="display:block">'+pic+"</a>":pic;if("after"===bn.place&&host.parentNode)host.parentNode.insertBefore(w,host.nextSibling);else host.insertBefore(w,host.firstChild)},200)})}function apbExNote(p){var n=p.exNote,sty="display:block;text-align:center;padding:6px 0;color:"+n.colour+";font:400 14px/1.2 'Roboto Condensed',Roboto,Arial,sans-serif;letter-spacing:.2px",sty2="display:block;margin:6px 0;color:"+n.colour+";font:400 16px/1.3 'Roboto Condensed',Roboto,Arial,sans-serif;letter-spacing:.2px";function norm(s){return String(s||"").replace(/^\s*SKU#?\s*/i,"").trim().toUpperCase()}function isEx(s){return!!(p._shList&&p._t&&p._t.exSku&&p._t.exSku[norm(s)])}function scan(){if(!p._shList)return;document.querySelectorAll(".fp-rich:not([data-apb-ex])").forEach(function(t){var el=t.querySelector(".fp-rich-sku"),s=el?norm(el.textContent):"";if(!s)return;t.setAttribute("data-apb-ex","1");if(!isEx(s)||t.querySelector(".apb-ex-note"))return;var d=document.createElement("div");d.className="apb-ex-note";d.style.cssText=sty;d.textContent=n.text;t.insertBefore(d,t.querySelector(".fp-rich-prices")||null)});var sk=document.querySelector(".title-sku span"),pp=document.querySelector(".productView-product"),pr=document.querySelector(".productView-price");if(sk&&pp&&pr&&!pp.querySelector(".apb-ex-pdp")&&isEx(sk.textContent)){var d2=document.createElement("div");d2.className="apb-ex-pdp";d2.style.cssText=sty2;d2.textContent=n.text;var i=[].indexOf.call(pp.children,pr);pp.insertBefore(d2,pp.children[i+1]||null)}}apbPoll(scan,300);var to;try{new MutationObserver(function(){clearTimeout(to);to=setTimeout(scan,250)}).observe(document.body||document.documentElement,{childList:!0,subtree:!0})}catch(e){}}function apbExtras(){b.forEach(function(p){if(p.exNote)apbExNote(p);if(p.carousel)apbCar(p);if(p.flyerTile)apbTile(p)})}function ie(){if(h=PROMOS.map(P),(b=h.filter(O)).forEach(L),oe(),apbBanner(),apbExtras(),T("active",b.map((function(e){return e.name}))),b.length){te();var e=0,t=setInterval((function(){te(),++e>=40&&clearInterval(t)}),1500);!function(){var e=b.filter((function(e){return"auto"===e.mode})).map((function(e){return A(e.code)}));function t(t,r){if(t&&e.indexOf(A(t.value))<0){var _m=document.getElementById("auto-coupon-msg");_m&&_m.remove()}if(t&&e.indexOf(A(t.value))>=0){r.preventDefault(),r.stopImmediatePropagation();var a=document.getElementById("auto-coupon-msg");a||((a=document.createElement("div")).id="auto-coupon-msg",a.className="apb-auto-msg",a.style.cssText="flex:1 1 100%;width:100%;margin:8px 0 0;padding:0;background:none;border:0;color:#1e8e3e;font-family:'Roboto Condensed',Roboto,Arial,sans-serif;font-weight:800;font-size:14px;line-height:1.3;text-align:left;",a.textContent="✓ BLACK FRIDAY SAVINGS ARE ALREADY IN YOUR CART",(t.closest("form")||t.parentNode).appendChild(a)),t.value=""}}e.length&&(document.addEventListener("submit",(function(e){var r=e.target.closest&&e.target.closest(".cart-form.coupon-code");r&&t(r.querySelector("#couponcode"),e)}),!0),document.addEventListener("click",(function(e){var r=e.target.closest&&e.target.closest('.cart-form.coupon-code input[type="submit"],.cart-form.coupon-code button[type="submit"],[data-test="redeemableEntry-submit"]');if(r){var a=r.closest(".cart-form.coupon-code");t(a&&a.querySelector("#couponcode")||document.querySelector('[data-test="redeemableEntry-input"]'),e)}}),!0))}(),new MutationObserver(ne).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]})}}}();
})();
  (function fpMakitaPromoEnd() {
    var MK = { url: '/makita-promotions/', end: '2026-12-29 00:00', key: 'makita_promotions_end', gid: '1171524966' };
    if (location.pathname.replace(/\/*$/, '/').toLowerCase() !== MK.url) return;
    var mkSet = '', mkRead = false;
    function mkEnd() {
      var m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/.exec(String(mkSet || MK.end).trim());
      return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], (+(m[4] || 0)) + 5, +(m[5] || 0)) : NaN;
    }
    function mkGate() {
      var e = mkEnd(), over = !isNaN(e) && Date.now() >= e;
      document.documentElement.classList.toggle('mk-over', over);
      if (over && mkRead) location.replace('/');
    }
    (function () { var st = document.createElement('style'); st.textContent = 'html.mk-over #mk-book,html.mk-over #fp-makita-promotions{visibility:hidden!important}'; (document.head || document.documentElement).appendChild(st); })();
    function mkLoad() {
      var p;
      try { p = window.fpLoadFeed ? window.fpLoadFeed() : fetch('/content/atlas-flyers-feed.json?v=' + Math.floor(Date.now() / 12e4)).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && j.tabs; }); }
      catch (e) { mkRead = true; mkGate(); return; }
      Promise.resolve(p).then(function (tabs) {
        var t = tabs && tabs[MK.gid], m = typeof t === 'string' ? new RegExp('(?:^|\\n)' + MK.key + ',("?)([^",\\r\\n]*)\\1').exec(t) : null;
        if (m) mkSet = m[2].trim();
        mkRead = true; mkGate();
      }).catch(function () { mkRead = true; mkGate(); });
    }
    mkGate(); setTimeout(mkLoad, 60); setInterval(mkGate, 60000);
  })();
  (function () {
    var CONFIG = { url: '/holiday-gift-guide/', label: 'GIFT GUIDE', icon: 'redeem', gold: '#c9a55a', logoW: 240 };
    var GG_END = '2026-12-26 00:00', ggSet = '', ggRead = false;
    function ggEnd() {
      var m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/.exec(String(ggSet || GG_END).trim());
      return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], (+(m[4] || 0)) + 5, +(m[5] || 0)) : NaN;
    }
    function ggGate() {
      var e = ggEnd(), over = !isNaN(e) && Date.now() >= e;
      document.documentElement.classList.toggle('gg-over', over);
      if (over && ggRead && location.pathname.replace(/\/*$/, '/').toLowerCase() === CONFIG.url) location.replace('/');
    }
    (function () { var gs = document.createElement('style'); gs.textContent = 'html.gg-over #gg-head-chip,html.gg-over #gg-mob-chip,html.gg-over #gg-msb{display:none!important}'; (document.head || document.documentElement).appendChild(gs); })();
    function ggLoad() {
      var p;
      try { p = window.fpLoadFeed ? window.fpLoadFeed() : fetch('/content/atlas-flyers-feed.json?v=' + Math.floor(Date.now() / 12e4)).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && j.tabs; }); }
      catch (e) { ggRead = true; ggGate(); return; }
      Promise.resolve(p).then(function (tabs) {
        var t = tabs && tabs['1171524966'], m = typeof t === 'string' ? /(?:^|\n)gift_guide_end,("?)([^",\r\n]*)\1/.exec(t) : null;
        if (m) ggSet = m[2].trim();
        ggRead = true; ggGate();
      }).catch(function () { ggRead = true; ggGate(); });
    }
    ggGate(); setTimeout(ggLoad, 60); setInterval(ggGate, 60000);
    function add() {
      if (document.getElementById('gg-head-chip')) return true;
      var search = document.querySelector('.middle-header .header-search');
      var flyer = document.querySelector('.middle-header .atlas-flyer-chip');
      var head = document.querySelector('.middle-header');
      if (!search || !flyer || !head) return false;
      var st = document.createElement('style');
      st.textContent = [
        '#gg-head-chip{order:-1;display:flex;align-items:center;gap:6px;height:38px;padding:0 14px;border:1px solid ' + CONFIG.gold + ';border-radius:18px!important;color:#fff;background:transparent;font:700 12px/12px Roboto,sans-serif;letter-spacing:.3px;text-transform:uppercase;white-space:nowrap;text-decoration:none;margin:0 14px 0 0;flex:0 0 auto;align-self:center;box-sizing:border-box}',
        '#gg-head-chip:hover{background:rgba(201,165,90,.15);color:#fff}',
        '#gg-head-chip .material-icons{font-size:16px;color:' + CONFIG.gold + '}',
        '#gg-head-chip .gg-s{display:none}',
        '@media(max-width:1199px){#gg-head-chip{padding:0 12px}#gg-head-chip .gg-t{display:none}#gg-head-chip .gg-s{display:inline}}',
        '.middle-header .header-search #quickSearch{min-width:0}',
        '@media(min-width:991px){#gg-head-chip{margin-right:24px!important}.middle-header .header-search #quickSearch{margin-right:0!important}' +
          '.middle-header .header-search .atlas-flyer-chip{margin-left:24px!important}}',
        '#quickSearch span.title{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;display:block;max-width:100%}',
        '@media(min-width:991px){.middle-header .container{display:flex;align-items:center}' +
          '.middle-header .logo-container{flex:0 0 auto!important;width:auto!important;padding-right:18px}' +
          '.middle-header .header-logo--center{text-align:left!important;justify-content:flex-start!important;flex:0 0 ' + CONFIG.logoW + 'px!important;width:' + CONFIG.logoW + 'px!important;margin:0!important}' +
          '.middle-header .logo-container{align-self:stretch;display:flex!important;align-items:stretch}' +
          '.middle-header .header-logo--center{align-self:stretch;height:auto!important}' +
          '.middle-header .header-logo--center>a{display:flex!important;width:100%!important;height:100%!important;min-height:62px;margin-left:0!important}' +
          '.middle-header .header-search{flex:1 1 auto!important;width:auto!important;min-width:0}' +
          '.navPages-list .navPages-item{border-left:0!important;border-right:0!important}' +
          '.navPages-list .navPages-item>.navPages-action{padding-top:10px!important;padding-bottom:9px!important}}',
        '#gg-mob-chip{display:none}',
        '@media(max-width:990px){#gg-head-chip{display:none!important}' +
          '#fp-mob-flyer{border-width:2px!important;box-sizing:border-box}' +
          'ul.msb-new>li{flex:1 1 0!important;min-width:0}ul.msb-new .msb-l{white-space:nowrap;font-size:10px!important;letter-spacing:0!important}}',
        '@media(max-width:990px){#gg-mob-chip{display:inline-flex;align-items:center;justify-content:center;gap:4px;position:absolute;top:50%;transform:translateY(-50%);height:30px;padding:0 9px;box-sizing:border-box;border:2px solid ' + CONFIG.gold + ';border-radius:18px!important;color:#fff;font:700 10.5px/1 Roboto,Arial,sans-serif;text-transform:uppercase;letter-spacing:.3px;white-space:nowrap;text-decoration:none;z-index:60}' +
          '#gg-mob-chip .material-icons{font-size:14px;color:' + CONFIG.gold + '}#gg-mob-chip.gg-tight .material-icons{display:none}#gg-mob-chip.gg-tight{padding:0 8px}}',
      ].join('\n');
      document.head.appendChild(st);
      var a = document.createElement('a');
      a.id = 'gg-head-chip'; a.className = 'gg-head-chip'; a.href = CONFIG.url; a.title = 'Holiday Gift Guide';
      a.innerHTML = '<i class="material-icons" aria-hidden="true">' + CONFIG.icon + '</i><span class="gg-t">' + CONFIG.label + '</span><span class="gg-s">GIFTS</span>';
      search.insertBefore(a, search.firstChild);
      var m = document.createElement('a');
      m.id = 'gg-mob-chip'; m.href = CONFIG.url; m.setAttribute('aria-label', 'Holiday Gift Guide');
      m.innerHTML = '<i class="material-icons" aria-hidden="true">' + CONFIG.icon + '</i><span>GIFTS</span>';
      head.appendChild(m);
      place();
      return true;
    }
    function place() {
      var m = document.getElementById('gg-mob-chip'), f = document.getElementById('fp-mob-flyer'), h = document.querySelector('.middle-header');
      if (!m || !f || !f.offsetWidth || !h) return;
      var logo = document.querySelector('.middle-header .header-logo-image'), lr = logo && logo.offsetWidth ? logo.getBoundingClientRect().right : 98;
      var steps = [[false, false, false], [true, false, false], [true, true, false], [true, true, true]];
      for (var i = 0; i < steps.length; i++) {
        m.classList.toggle('gg-tight', steps[i][0]); shortFlyer(f, steps[i][1]);
        var fi = f.querySelector('.material-icons'); if (fi) fi.style.display = steps[i][2] ? 'none' : '';
        f.style.paddingLeft = f.style.paddingRight = steps[i][2] ? '8px' : '';
        f.style.width = ''; var fw = f.getBoundingClientRect().width; if (fw % 1 > 0.01) f.style.width = Math.ceil(fw) + 'px';
        m.style.width = ''; var mw = m.getBoundingClientRect().width; if (mw % 1 > 0.01) m.style.width = Math.ceil(mw) + 'px';
        var gap = innerWidth <= 340 ? 5 : 8, right = 98 + f.offsetWidth + gap;
        m.style.right = right + 'px';
        if (innerWidth - right - m.offsetWidth >= lr + 6) break;
      }
      var top = Math.round((h.clientHeight - 30) / 2) + 'px';
      [m, f].forEach(function (e) { e.style.setProperty('top', top, 'important'); e.style.setProperty('transform', 'none', 'important'); });
    }
    function shortFlyer(f, on) {
      var full = f.getAttribute('data-bk-label') || 'HOLIDAY FLYER', icon = f.querySelector('.material-icons');
      var want = on ? full.split(/\s+/).pop() : full;
      var node = [].filter.call(f.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
      if (node) { if (node.textContent !== want) node.textContent = want; } else if (icon) icon.insertAdjacentText('afterend', want);
    }
    function snap() {
      [].forEach.call(document.querySelectorAll('.middle-header .header-search .atlas-flyer-chip, #gg-head-chip'), function (e) {
        if (!e.offsetWidth) return;
        e.style.setProperty('border-width', '2px', 'important');
        e.style.position = 'relative'; e.style.top = '0px'; e.style.left = '0px';
        var b = e.getBoundingClientRect(), fy = b.top - Math.floor(b.top), fx = b.left - Math.floor(b.left);
        if (fy > 0.01) e.style.top = (fy >= 0.5 ? (1 - fy) : -fy).toFixed(3) + 'px';
        if (fx > 0.01) e.style.left = (fx >= 0.5 ? (1 - fx) : -fx).toFixed(3) + 'px';
        var w = e.getBoundingClientRect().width; if (w % 1 > 0.01) e.style.width = Math.ceil(w) + 'px';
      });
    }
    function bar() {
      if (document.getElementById('gg-msb')) return true;
      var deals = [].slice.call(document.querySelectorAll('ul.msb-new > li > a')).filter(function (a) { return /deals/i.test(a.textContent); })[0];
      if (!deals) return false;
      var li = document.createElement('li'); li.id = 'gg-msb';
      li.innerHTML = '<a href="' + CONFIG.url + '"><span class="msb-ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h.2v8a1 1 0 0 0 1 1h13.6a1 1 0 0 0 1-1v-8H20a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1Zm-5-1.5A1 1 0 1 1 15 7h-2a1 1 0 0 1 2-1.5ZM9 5.5A1 1 0 0 1 11 7H9a1 1 0 0 1 0-1.5ZM5 9h6v1H5Zm1.2 3H11v7H6.2Zm11.6 7H13v-7h4.8ZM19 10h-6V9h6Z"/></svg></span><span class="msb-l">Gifts</span></a>';
      deals.parentNode.parentNode.insertBefore(li, deals.parentNode.nextSibling);
      return true;
    }
    var b = 0, bt = setInterval(function () { if (bar() || ++b > 60) clearInterval(bt); }, 250);
    var n = 0, t = setInterval(function () { if (add() || ++n > 60) clearInterval(t); }, 250);
    window.addEventListener('resize', function () { place(); [].forEach.call(document.querySelectorAll('#gg-head-chip, .middle-header .header-search .atlas-flyer-chip'), function (e) { e.style.width = ''; }); snap(); });
    setInterval(place, 1000); setTimeout(snap, 600); setInterval(snap, 2000);
  })();

  (function fpOptionCrossOffFix(){
    var BOX = '.productView-price, .pv-stickybar';
    var WAS = '.rrp-price--withoutTax, .rrp-price--withTax, .non-sale-price--withoutTax, .non-sale-price--withTax';
    function shown(el){ return !!el && getComputedStyle(el).display !== 'none'; }
    function fixBox(box){
      var save = box.querySelector('.price-section--saving');
      if (!save || shown(save)) return;
      var now = box.querySelector('[data-product-price-without-tax], [data-product-price-with-tax]');
      if (now && /\s-\s/.test(now.textContent || '')) return;
      [].slice.call(box.querySelectorAll(WAS)).forEach(function(el){
        if (shown(el)) el.style.display = 'none';
      });
    }
    var queued = false;
    function scan(){
      queued = false;
      [].slice.call(document.querySelectorAll(BOX)).forEach(fixBox);
    }
    function queue(){ if (!queued) { queued = true; setTimeout(scan, 30); } }
    function boot(){
      var area = document.querySelector('.productView');
      if (!area) return;
      var obs = new MutationObserver(queue);
      [].slice.call(document.querySelectorAll(BOX)).forEach(function(box){
        obs.observe(box, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
      });
      queue();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  })();
  (function fpHeroOneTap(){
    var sx=0, sy=0, st=0, on=false;
    function hero(el){ return el && el.closest && el.closest('.heroCarousel, .heroCarousel-static-placeholder'); }
    document.addEventListener('touchstart', function(e){
      on=false;
      if(!e.touches || e.touches.length!==1 || !hero(e.target)) return;
      if(e.target.closest('button, .slick-dots, .slick-arrow')) return;
      on=true; st=Date.now(); sx=e.touches[0].clientX; sy=e.touches[0].clientY;
    }, {capture:true, passive:true});
    document.addEventListener('touchend', function(e){
      if(!on) return; on=false;
      var t=e.changedTouches && e.changedTouches[0]; if(!t) return;
      if(Date.now()-st>500 || Math.abs(t.clientX-sx)>10 || Math.abs(t.clientY-sy)>10) return;
      var a=document.querySelector('.heroCarousel .slick-current') || (e.target.closest && e.target.closest('a[href]'));
      var href=a && a.getAttribute('href');
      if(!href || href==='#') return;
      e.preventDefault();
      window.location.href=a.href;
    }, {capture:true, passive:false});
  })();
  (function fpWinterHot(){
    var CFG = {
      slideHref: '/winter-gear/',
      items: [
        { label:'Milwaukee M12 Heated Hoodie',  url:'/milwaukee/MIL-M200R-20XX/',    fx:'heat',
          d:{ box:[.287,.45,.399,.95], src:[[.326,.66],[.366,.66]] }, m:{ box:[.132,.68,.387,.99], src:[[.212,.827],[.286,.827]] } },
        { label:'Mechanix Heated Gloves',       url:'/mechanix/MEC-CWKHT-05-XXX/',   fx:'heat',
          d:{ box:[.400,.63,.464,.95], src:[[.430,.78]] },             m:{ box:[.414,.73,.548,.99], src:[[.48,.85]] } },
        { label:'King 125,000 BTU Heater',      url:'/king-industrial/KING-KPH-125/', fx:'hot',
          d:{ box:[.467,.70,.577,.95], src:[[.472,.78]] },             m:{ box:[.595,.78,.857,.99], src:[[.616,.833]] } },
        { label:'Husqvarna ST 269 Snow Blower', url:'/husqvarna/HUSQ-970787303/',     fx:'snow', dir:[1.6,-2.6],
          d:{ box:[.577,.45,.746,.96], src:[[.705,.49]] },             m:{ box:[.091,.36,.414,.62], src:[[.32,.376]] } },
        { label:'DeWALT 60V Snow Blower',       url:'/dewalt/DEW-DCSNP2142Y2-CA/',    fx:'snow', dir:[-1.4,-2.8],
          d:{ box:[.747,.48,.871,.96], src:[[.784,.66]] },             m:{ box:[.434,.38,.656,.63], src:[[.508,.477]] } },
        { label:'Makita Snow Shovel',           url:'/makita/MAK-SN400MP/',           fx:'snow', dir:[-2.2,-2.4],
          d:{ box:[.874,.44,.995,.96], src:[[.883,.696],[.894,.709],[.906,.726]] },             m:{ box:[.676,.36,.918,.62], src:[[.704,.498],[.723,.505],[.745,.513]] } }
      ],
      phoneCycleMs: 2600
    };
    if (location.pathname !== '/') return;
    var css = '.fpwh-wrap{position:relative}.heroCarousel .fpwh-wrap>div.fpwh-layer{max-height:none!important;position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;pointer-events:none;z-index:3}'
      + '.fpwh-cv{position:absolute;top:0;left:0;width:100%!important;height:100%!important}'
      + '.fpwh-hot{position:absolute;pointer-events:auto;cursor:pointer;background:none;border:0;padding:0;margin:0;-webkit-tap-highlight-color:transparent}'
      + '.fpwh-dot{position:absolute;left:50%;top:18%;width:var(--d);height:var(--d);margin:calc(var(--d)/-2);border-radius:50%!important;display:block;background:#fff;box-shadow:0 0 0 calc(var(--d)/4.5) #0d2550}'
      + '.fpwh-dot:after{content:"";position:absolute;inset:-3px;border-radius:50%!important;border:2px solid #9fd3ff;animation:fpwhRip 1.8s infinite}'
      + '@keyframes fpwhRip{from{transform:scale(1);opacity:1}to{transform:scale(2.6);opacity:0}}'
      + '.fpwh-lab{position:absolute;left:50%;top:18%;transform:translate(-50%,-150%);white-space:nowrap;background:#fff;color:#0d2550;font:700 13px Arial,sans-serif;padding:5px 10px;border-radius:20px;opacity:0;transition:opacity .2s;box-shadow:0 2px 8px rgba(0,0,0,.3);pointer-events:none}'
      + '.fpwh-hot:hover .fpwh-lab,.fpwh-hot:focus-visible .fpwh-lab{opacity:1}'
      + '@media (hover:none){.fpwh-lab{display:none}}';
    function run(){
      var link = document.querySelector('.heroCarousel a.slick-slide:not(.slick-cloned)[href*="' + CFG.slideHref + '"]');
      if (!link) return false;
      if (!document.getElementById('fpwh-css')) { var st = document.createElement('style'); st.id = 'fpwh-css'; st.textContent = css; document.head.appendChild(st); }
      var views = [];
      [['.desktop-only','d'],['.mobile-only','m']].forEach(function(pair){
        var box = link.querySelector('.heroCarousel-image-wrapper ' + pair[0]);
        if (!box || box.querySelector('.fpwh-layer')) return;
        box.classList.add('fpwh-wrap');
        var layer = document.createElement('div'); layer.className = 'fpwh-layer';
        var cv = document.createElement('canvas'); cv.className = 'fpwh-cv'; layer.appendChild(cv);
        var v = { box:box, layer:layer, cv:cv, cx:cv.getContext('2d'), map:pair[1], active:null, parts:[], W:0, H:0, t0:0 };
        CFG.items.forEach(function(it){
          var b = it[pair[1]].box, h = document.createElement('button');
          h.type = 'button'; h.className = 'fpwh-hot'; h.setAttribute('aria-label', 'Shop ' + it.label);
          h.style.cssText = 'left:' + b[0]*100 + '%;top:' + b[1]*100 + '%;width:' + (b[2]-b[0])*100 + '%;height:' + (b[3]-b[1])*100 + '%';
          h.innerHTML = '<span class="fpwh-dot"></span><span class="fpwh-lab">' + it.label + '</span>';
          var on = function(){ v.active = it; v.t0 = performance.now(); v.user = true; };
          var off = function(){ if (v.active === it) v.active = null; v.user = false; };
          h.addEventListener('mouseenter', on); h.addEventListener('mouseleave', off);
          h.addEventListener('focus', on); h.addEventListener('blur', off);
          h.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); window.location.href = it.url; });
          layer.appendChild(h);
        });
        box.appendChild(layer);
        views.push(v);
      });
      function size(v){
        var r = v.box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
        if (r.width === v.W && r.height === v.H) return;
        v.W = r.width; v.H = r.height; v.cv.width = Math.round(v.W*dpr); v.cv.height = Math.round(v.H*dpr);
        v.cx.setTransform(dpr,0,0,dpr,0,0);
        v.layer.style.setProperty('--d', Math.max(7, Math.min(14, v.W/100)) + 'px');
      }
      var cyc = 0, cycAt = 0;
      function frame(now){
        var showing = link.classList.contains('slick-active') && !document.hidden;
        views.forEach(function(v){
          if (!v.box.offsetWidth) return;
          size(v);
          var cx = v.cx, W = v.W, H = v.H, k = W/1000;
          if (!v.user && v.map === 'm') {
            if (!showing) v.active = null;
            else if (now - cycAt > CFG.phoneCycleMs || !v.active) { v.active = CFG.items[cyc++ % CFG.items.length]; v.t0 = now; cycAt = now; }
          }
          if (!showing && !v.parts.length && !v.active) { cx.clearRect(0,0,W,H); return; }
          cx.clearRect(0,0,W,H);
          var it = showing ? v.active : null;
          if (it) {
            var g = it[v.map], t = (now - v.t0)/1000;
            if (it.fx === 'snow') g.src.forEach(function(s){
              for (var i = 0, n = Math.ceil(4/g.src.length); i < n; i++) v.parts.push({ x:s[0]*W, y:s[1]*H, vx:(it.dir[0]+(Math.random()-.5)*1.4)*k, vy:(it.dir[1]+(Math.random()-.5)*1.2)*k, r:(1+Math.random()*2.2)*k, life:1 });
            });
            cx.globalCompositeOperation = 'screen';
            if (it.fx === 'heat') {
              var a = .45 + .35*Math.sin(t*5), R = (v.map === 'm' ? 60 : 26)*k;
              g.src.forEach(function(s){
                var x = s[0]*W, y = s[1]*H, gr = cx.createRadialGradient(x,y,0,x,y,R);
                gr.addColorStop(0,'rgba(255,190,60,'+a+')'); gr.addColorStop(.6,'rgba(255,110,20,'+a*.5+')'); gr.addColorStop(1,'rgba(255,80,0,0)');
                cx.fillStyle = gr; cx.beginPath(); cx.arc(x,y,R,0,7); cx.fill();
              });
            }
            if (it.fx === 'hot') {
              var s = g.src[0], x = s[0]*W, y = s[1]*H, sc = v.map === 'm' ? 2.2 : 1;
              var gr2 = cx.createRadialGradient(x,y,0,x,y,40*k*sc);
              gr2.addColorStop(0,'rgba(255,150,40,.85)'); gr2.addColorStop(1,'rgba(255,60,0,0)');
              cx.fillStyle = gr2; cx.beginPath(); cx.arc(x,y,40*k*sc,0,7); cx.fill();
              cx.lineWidth = 2*k*sc;
              for (var j = 0; j < 4; j++) {
                var ph = (t*1.2 + j/4) % 1, xx = x - ph*70*k*sc;
                cx.strokeStyle = 'rgba(255,170,90,' + (1-ph)*.7 + ')'; cx.beginPath();
                for (var yy = -14; yy <= 14; yy += 2) { var px = xx + Math.sin(yy*.35 + t*9)*3*k*sc; if (yy === -14) cx.moveTo(px, y+yy*k*sc); else cx.lineTo(px, y+yy*k*sc); }
                cx.stroke();
              }
            }
            cx.globalCompositeOperation = 'source-over';
          }
          for (var i = v.parts.length-1; i >= 0; i--) {
            var q = v.parts[i]; q.vy += .06*k; q.x += q.vx; q.y += q.vy; q.life -= .012;
            if (q.life <= 0 || q.y > H) { v.parts.splice(i,1); continue; }
            cx.fillStyle = 'rgba(255,255,255,' + Math.min(1, q.life*1.4) + ')'; cx.beginPath(); cx.arc(q.x,q.y,q.r,0,7); cx.fill();
          }
        });
        requestAnimationFrame(frame);
      }
      if (views.length) requestAnimationFrame(frame);
      return true;
    }
    var tries = 0;
    (function wait(){ if (run() || ++tries > 40) return; setTimeout(wait, 250); })();
  })();
  (function fpSantaHot(){
    var IM = 'https://cdn11.bigcommerce.com/s-c7n52h/images/stencil/original/image-manager/';
    var CFG = {
      slideHref: '/holiday-gift-guide/',
      items: [
        { key:'drill',  label:'Shop this drill',  url:'/holiday-gift-guide/#santa-drill',
          d:{ box:[.6357,.1203,.7828,.7101], pose:IM+'atlas-santa-home-desktop-drill-1920x550.jpg' },
          m:{ box:[.1826,.4346,.5125,.8137], pose:IM+'atlas-santa-home-square-drill-1200.jpg' } },
        { key:'hammer', label:'Heirloom Hammers', url:'/holiday-gift-guide/#heirloom-hammers',
          d:{ box:[.8964,.0501,.9898,.8605], pose:IM+'atlas-santa-home-desktop-hammer-1920x550.jpg' },
          m:{ box:[.7674,.3895,.9772,.9104], pose:IM+'atlas-santa-home-square-hammer-1200.jpg' } }
      ],
      phoneTurnMs: 2500
    };
    if (location.pathname !== '/') return;
    var css = '.fpsh-wrap{position:relative}.heroCarousel .fpsh-wrap>div.fpsh-layer{max-height:none!important;position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;pointer-events:none;z-index:3;overflow:hidden}'
      + '.fpsh-pose{position:absolute;top:0;left:0;width:100%;height:100%;display:block;background-size:100% 100%;background-repeat:no-repeat;opacity:0;transition:opacity .35s}'
      + '.fpsh-pose.on{opacity:1}'
      + '.fpsh-hot{position:absolute;pointer-events:auto;cursor:pointer;background:none;border:0;padding:0;margin:0;-webkit-tap-highlight-color:transparent}'
      + '.fpsh-dot{position:absolute;left:50%;top:50%;width:var(--d);height:var(--d);margin:calc(var(--d)/-2);border-radius:50%!important;display:block;background:#fff;box-shadow:0 0 0 calc(var(--d)/5) #14472f,0 2px 6px rgba(0,0,0,.35)}'
      + '.fpsh-dot:after{content:"";position:absolute;inset:-3px;border-radius:50%!important;border:2px solid #2e9a63;animation:fpshRip 1.8s infinite}'
      + '@keyframes fpshRip{from{transform:scale(1);opacity:1}to{transform:scale(2.6);opacity:0}}'
      + '.fpsh-lab{position:absolute;left:50%;top:50%;transform:translate(-50%,-190%);white-space:nowrap;background:#14472f;color:#fff;font:700 12px Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;padding:6px 12px;border-radius:20px!important;opacity:0;transition:opacity .2s;box-shadow:0 2px 8px rgba(0,0,0,.3);pointer-events:none}'
      + '.fpsh-hot:hover .fpsh-lab,.fpsh-hot:focus-visible .fpsh-lab{opacity:1}'
      + '.fpsh-hot:hover .fpsh-dot,.fpsh-hot:focus-visible .fpsh-dot{opacity:0}'
      + '.fpsh-hot.fpsh-r .fpsh-lab{left:auto;right:8%;transform:translate(0,-190%)}'
      + '@media (hover:none){.fpsh-lab{display:none}}';
    function run(){
      var link = document.querySelector('.heroCarousel a.slick-slide:not(.slick-cloned)[href*="' + CFG.slideHref + '"]');
      if (!link) return false;
      if (!document.getElementById('fpsh-css')) { var st = document.createElement('style'); st.id = 'fpsh-css'; st.textContent = css; document.head.appendChild(st); }
      var views = [];
      [['.desktop-only','d'],['.mobile-only','m']].forEach(function(pair){
        var box = link.querySelector('.heroCarousel-image-wrapper ' + pair[0]);
        if (!box || box.querySelector('.fpsh-layer')) return;
        box.classList.add('fpsh-wrap');
        var layer = document.createElement('div'); layer.className = 'fpsh-layer';
        var v = { box:box, layer:layer, map:pair[1], poses:{}, loaded:false, user:false };
        CFG.items.forEach(function(it){
          var po = document.createElement('span'); po.className = 'fpsh-pose'; layer.appendChild(po); v.poses[it.key] = po;
        });
        CFG.items.forEach(function(it){
          var b = it[pair[1]].box, h = document.createElement('button');
          h.type = 'button'; h.className = 'fpsh-hot' + (b[2] > .9 ? ' fpsh-r' : '');
          h.style.cssText = 'left:' + b[0]*100 + '%;top:' + b[1]*100 + '%;width:' + (b[2]-b[0])*100 + '%;height:' + (b[3]-b[1])*100 + '%';
          h.innerHTML = '<span class="fpsh-dot"></span><span class="fpsh-lab">' + it.label + '</span>';
          var on = function(){ load(v); v.user = true; show(v, it.key); };
          var off = function(){ v.user = false; show(v, null); };
          h.addEventListener('mouseenter', on); h.addEventListener('mouseleave', off);
          h.addEventListener('focus', on); h.addEventListener('blur', off);
          h.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); window.location.href = it.url; });
          layer.appendChild(h);
        });
        box.appendChild(layer);
        views.push(v);
      });
      function load(v){
        if (v.loaded) return; v.loaded = true;
        CFG.items.forEach(function(it){ v.poses[it.key].style.backgroundImage = 'url(' + it[v.map].pose + ')'; });
      }
      function show(v, key){ CFG.items.forEach(function(it){ v.poses[it.key].classList.toggle('on', it.key === key); }); }
      function size(){ views.forEach(function(v){ var w = v.box.offsetWidth; if (w) v.layer.style.setProperty('--d', Math.max(12, Math.min(18, w/90)) + 'px'); }); }
      size(); window.addEventListener('resize', size);
      function warm(){ views.forEach(function(v){ if (v.box.offsetWidth) load(v); }); size(); }
      if (document.readyState === 'complete') setTimeout(warm, 1500); else window.addEventListener('load', function(){ setTimeout(warm, 1500); });
      if (window.matchMedia && matchMedia('(hover: none)').matches) {
        var step = 0;
        setInterval(function(){
          var showing = link.classList.contains('slick-active') && !document.hidden;
          views.forEach(function(v){
            if (v.user || !v.box.offsetWidth) return;
            if (!showing) { show(v, null); return; }
            load(v);
            show(v, [null, 'drill', 'hammer'][step % 3]);
          });
          if (showing) step++;
        }, CFG.phoneTurnMs);
      }
      return true;
    }
    var tries = 0;
    (function wait(){ if (run() || ++tries > 40) return; setTimeout(wait, 250); })();
  })();
  (function fpTrophyHot(){
    if (location.pathname !== '/') return;
    (function(){
      var CONFIG={
        wide:{trophy:[0.764,0.035,0.852,0.955],mask:'https://cdn11.bigcommerce.com/s-c7n52h/images/stencil/original/image-manager/best-sellers-2026-home-mask-desktop-1920x550.png',confettiFrom:0.54,flakes:26},
        tall:{trophy:[0.395,0.440,0.605,0.960],mask:'https://cdn11.bigcommerce.com/s-c7n52h/images/stencil/original/image-manager/best-sellers-2026-home-mask-phone-1200x1200.png',confettiFrom:0.00,flakes:30,confettiTop:0.40},
        trophyGlint:false,
        glintEvery:5200,
        wordsEvery:4500,
        colours:['#f2c14e','#ffe08a','#c9962b','#fff1c2']
      };
      function css(){
        if(document.getElementById('fp-trophy-fx-css'))return;
        var s=document.createElement('style');s.id='fp-trophy-fx-css';
        s.textContent='.fptf{position:absolute;left:0;top:0;width:100%;height:100%!important;pointer-events:none;overflow:hidden;display:block;z-index:2}'
          +'.fptf-box{position:absolute;display:block;overflow:hidden;height:auto}'
          +'.fptf-band{position:absolute;display:block;top:-20%;bottom:-20%;left:0;width:46%;transform:translateX(-260%) skewX(-18deg);mix-blend-mode:color-dodge;background:linear-gradient(90deg,rgba(255,236,170,0) 0%,rgba(255,236,170,.62) 50%,rgba(255,236,170,0) 100%)}'
          +'.fptf-band.go{animation:fptf-sweep 1.5s cubic-bezier(.3,.1,.3,1) 1}'
          +'.fptf-shine{position:absolute;left:0;top:0;width:100%;height:100%!important;display:block;background:linear-gradient(100deg,rgba(255,247,217,0) 0%,rgba(255,247,217,0) 42%,rgba(255,247,217,1) 50%,rgba(255,247,217,0) 58%,rgba(255,247,217,0) 100%);background-size:250% 100%;background-position:100% 0;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;animation:fptf-shine 4.5s linear 1.6s infinite}'
          +'@keyframes fptf-shine{0%{background-position:100% 0}55%,100%{background-position:0 0}}'
          +'@keyframes fptf-sweep{from{transform:translateX(-260%) skewX(-18deg)}to{transform:translateX(520%) skewX(-18deg)}}'
          +'.fptf canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}';
        (document.head||document.documentElement).appendChild(s);
      }
      function box(layer,r,cls){
        var b=document.createElement('span');b.className='fptf-box '+cls;
        b.style.left=(r[0]*100)+'%';b.style.top=(r[1]*100)+'%';b.style.width=((r[2]-r[0])*100)+'%';b.style.height=((r[3]-r[1])*100)+'%';
        var band=document.createElement('span');band.className='fptf-band';b.appendChild(band);layer.appendChild(b);return band;
      }
      function loop(band,every,first){
        function fire(){band.classList.remove('go');void band.offsetWidth;band.classList.add('go');}
        setTimeout(function(){fire();setInterval(fire,every);},first);
      }
      window.fpTrophyFx=function(wrap){
        if(!wrap||wrap.querySelector('.fptf'))return;
        if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
        css();
        var r=wrap.getBoundingClientRect(),tall=(r.width/r.height)<1.6,C=tall?CONFIG.tall:CONFIG.wide;
        if(getComputedStyle(wrap).position==='static')wrap.style.position='relative';
        var layer=document.createElement('span');layer.className='fptf';layer.setAttribute('aria-hidden','true');wrap.appendChild(layer);
        if(CONFIG.trophyGlint)loop(box(layer,C.trophy,'fptf-trophy'),CONFIG.glintEvery,900);
        var sh=document.createElement('span');sh.className='fptf-shine';sh.style.animationDuration=(CONFIG.wordsEvery/1000)+'s';sh.style.webkitMaskImage='url('+C.mask+')';sh.style.maskImage='url('+C.mask+')';layer.appendChild(sh);
        var cv=document.createElement('canvas');layer.appendChild(cv);var cx=cv.getContext('2d'),W=0,H=0,D=Math.min(2,window.devicePixelRatio||1),P=[],on=true;
        function size(){var b=layer.getBoundingClientRect();W=b.width;H=b.height;cv.width=Math.round(W*D);cv.height=Math.round(H*D);}
        function mk(start){var top=(C.confettiTop||0)*H;return {x:(C.confettiFrom+Math.random()*(1-C.confettiFrom))*W,y:start?top+Math.random()*(H-top):top-10-Math.random()*40,s:(2.5+Math.random()*4)*Math.max(0.5,Math.min(1,W/1500)),vy:14+Math.random()*26,sw:8+Math.random()*18,ph:Math.random()*6.28,rt:Math.random()*6.28,vr:(Math.random()-0.5)*3,c:CONFIG.colours[(Math.random()*CONFIG.colours.length)|0],a:0.55+Math.random()*0.4};}
        size();for(var i=0;i<C.flakes;i++)P.push(mk(true));
        var last=0;
        function tick(t){
          if(!document.body.contains(cv))return;
          requestAnimationFrame(tick);
          if(!on)return;
          var dt=Math.min(0.05,(t-last)/1000||0);last=t;
          cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);
          for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.vy*dt;p.ph+=dt*1.6;p.rt+=p.vr*dt;
            var x=p.x+Math.sin(p.ph)*p.sw;
            if(p.y>H+12){P[i]=mk(false);continue;}
            cx.save();cx.translate(x,p.y);cx.rotate(p.rt);cx.scale(1,Math.cos(p.ph*1.3));cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.fillRect(-p.s,-p.s*0.45,p.s*2,p.s*0.9);cx.restore();}
        }
        requestAnimationFrame(tick);
        window.addEventListener('resize',function(){size();});
        if('IntersectionObserver' in window)new IntersectionObserver(function(es){on=es[0].isIntersecting;},{threshold:0.05}).observe(layer);
      };
    })();

    var tries = 0;
    (function wait(){
      var link = document.querySelector('.heroCarousel a.slick-slide:not(.slick-cloned)[href*="/bestsellers/"]');
      if (link) ['.desktop-only','.mobile-only'].forEach(function(sel){
        var box = link.querySelector('.heroCarousel-image-wrapper ' + sel);
        if (box && box.offsetWidth > 50 && box.offsetHeight > 50) window.fpTrophyFx(box);
      });
      if (++tries > 120) return;
      setTimeout(wait, 500);
    })();
  })();
(function(){
'use strict';

var SHEET_ID = '1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY';
var GIDS = {
  readme: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=15538392',
  settings: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1171524966',
  brandStyles: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=962762883',
  flyerTabs: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=424819375',
  shopByBrand: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1445162861',
  bundles: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=474417584',
  coupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1414086002',
  trendingProducts: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1873477847',
  trendingDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=944897374',
  newFeatured: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=277942993',
  topSearched: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1645931725',
  flashSales: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=837564454',
  priceDrop: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=262903610',
  bogo: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1459478364',
  hotDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1235088137',
  under99: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=233862134',
  freeKit: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=802382066',
  freeBattery: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=508008394',
  atlasExclusive: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=98700911',
  countdown: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=43270678',
  dealOfDay: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=836075056',
  staffPicks: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=764019041',
  lastChance: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1769613080',
  videoSection: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1630459149',
  shopByTrade: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1407344995',
  makitaKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1971726171',
  stihlSaws: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=557208454',
  dewaltKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=792687229',
  milwaukeeKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=117531773',
  festoolKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=685088361',
  hoseKits: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1888969864',
  bonusGoods: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1398708499',
  toolStorage: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1902185686',
  tradeDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=2129344817',
  giftDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1000708554',
  sawstopDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1483923011',
  dewaltBF: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1204222185',
  promoBanners: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=2007099777',
  faqs: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=807514654',
  sectionOrder: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1373796339',
  allCoupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1364979606',
  holidayCoupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=685510895',
  batteryCoupons: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1443565747',
  makitaPromo: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=752796283',
  bestSellers: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=694443421',
  homeCarousel: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1517426395',
  saleDoorbusters: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=760549607',
  saleEveryday: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=391526627',
  saleHalfPrice: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=653360992',
  saleBestSellers: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1096079495',
  saleSmallPrice: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1594260201',
  homeFeatured: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=1227425050',
  homeShopDeals: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=349775653',
  homeYmal: 'https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=626322427'
};
var STORE = window.location.origin;
var STORE_TOKEN = window.BC_STOREFRONT_TOKEN || '';

var SETTINGS = {};
var BRAND_STYLES = {};
var SECTION_DATA = {};
var PRODUCT_CACHE = {};
var BRANDS_DEALS = [];
var FAQS = [];
var FAQS_FALLBACK = [
  {q:'What deals does Atlas Tools & Machinery currently have?', a:'Check our active sections above \u2014 Flash Sales, Price Drop, BOGO Deals, Hot Deals, Under $99, Clearance, Free Tool Kit Deals, Free Battery promos, and Atlas Exclusive Deals. All are updated regularly.'},
  {q:'Where are Atlas Tools & Machinery store locations?', a:'Two GTA locations: 871 Islington Avenue, Toronto ON \u00b7 111 Creditview Road, Vaughan ON. Most deals are available at both stores and online at atlas-machinery.com.'},
  {q:'Does Atlas offer free shipping?', a:'Yes \u2014 free shipping on orders over $149 and under 50 lbs within Canada.'},
  {q:'Can I combine coupon codes?', a:'Only one coupon code can be applied per order. However, manufacturer promotions like free gift with purchase can still apply alongside a coupon code.'},
  {q:'How do I redeem the Veto Pro Pac bonus bag?', a:'1) Buy a qualifying Veto product from Atlas in-store or online. 2) Redeem at vetopropac.com. 3) Veto ships the bonus bag directly to your door.'}
];
var CART = {};
var CART_QTY = {};
var PRODUCT_COUPONS = {};
var COUPON_PRODUCT_IDS = [];
var WISHLIST = JSON.parse(localStorage.getItem('fp_wishlist') || '{}');
var RECENT = JSON.parse(localStorage.getItem('fp_recent') || '[]');
var OPEN_BRAND = null;
var BRAND_FILTER = 'all';
var TAG_CLS = {sale:'fp-t-drop',hot:'fp-t-hot',free:'fp-t-free',new:'fp-t-new',best:'fp-t-best',clearance:'fp-t-clr','99':'fp-t-99',excl:'fp-t-excl',flash:'fp-t-flash'};

var SECTION_DEFAULTS = {
  flashSales: {tag:'FLASH SALE', cls:'fp-t-flash'},
  priceDrop: {tag:'PRICE DROP', cls:'fp-t-drop'},
  bogo: {tag:'BUY 1 GET 1', cls:'fp-t-best'},
  hotDeals: {tag:'HOT DEAL', cls:'fp-t-hot'},
  under99: {tag:'UNDER $99', cls:'fp-t-99'},
  clearance: {tag:'CLEARANCE', cls:'fp-t-clr'},
  freeKit: {tag:'\ud83c\udf81 FREE KIT', cls:'fp-t-free'},
  bonusGoods: {tag:'\ud83c\udf81 FREE BONUS', cls:'fp-t-free'},
  freeBattery: {tag:'\ud83d\udd0b FREE BATTERY', cls:'fp-t-free'},
  atlasExclusive: {tag:'ATLAS EXCLUSIVE', cls:'fp-t-excl'},
  trendingProducts: {tag:'TRENDING', cls:'fp-t-hot'},
  trendingDeals: {tag:'TRENDING', cls:'fp-t-hot'},
  newFeatured: {tag:'FEATURED', cls:'fp-t-new'},
  topSearched: {tag:'TOP PICK', cls:'fp-t-best'},
  newArrivals: {tag:'NEW', cls:'fp-t-new'},
  lastChance: {tag:'LOW STOCK', cls:'fp-t-clr'},
  monthlyFlyer: {tag:'COUPON DEAL', cls:'fp-t-hot'},
  holidayFlyer: {tag:'COUPON DEAL', cls:'fp-t-hot'},
  dealOfDay: {tag:"TODAY'S STEAL", cls:'fp-t-hot'}
};

function $(id){return document.getElementById(id);}
function show(id){var e=$(id);if(e)e.classList.remove('fp-hidden');}
function hide(id){var e=$(id);if(e)e.classList.add('fp-hidden');}
function esc(s){if(s==null)return'';return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function fpBcImg(u,w){u=u||'';return /cdn11\.bigcommerce\.com\/[^?]*\/images\/stencil\/[^/]+\//.test(u)?u.replace(/\/images\/stencil\/[^/]+\//,'/images/stencil/'+w+'w/'):'';}
function fpImgAttrs(u,sizes,ws){var ss=(ws||[300,450,900]).map(function(w){var r=fpBcImg(u,w);return r?r+' '+w+'w':'';}).filter(Boolean);return ss.length?' srcset="'+esc(ss.join(', '))+'" sizes="'+esc(sizes)+'"':'';}
function getSetting(k,def){var v=SETTINGS[k];if(v===undefined||v==='')return def;if(v==='yes')return true;if(v==='no')return false;var n=parseFloat(v);return isNaN(n)?v:n;}
function trueish(v){return v===true||v==='yes'||String(v).toLowerCase()==='true';}
function getBrand(key){if(!key)return null;var k=String(key).toLowerCase().trim();return BRAND_STYLES[k]||null;}

var MODAL_DESC='';
function sanitizeDesc(html){
  if(!html)return '';
  var allowed={P:1,BR:1,H1:1,H2:1,H3:1,H4:1,H5:1,H6:1,UL:1,OL:1,LI:1,STRONG:1,B:1,EM:1,I:1,U:1,SPAN:1,DIV:1};
  var doc;
  try{doc=new DOMParser().parseFromString('<div>'+html+'</div>','text/html');}catch(e){return '';}
  var root=doc.body.firstChild;
  if(!root)return '';
  root.querySelectorAll('script,style,img,table,thead,tbody,tr,td,th,iframe,form,input,button,svg,video,audio,link,meta,font').forEach(function(n){n.remove();});
  (function walk(node){
    var kids=Array.prototype.slice.call(node.children);
    kids.forEach(function(el){
      walk(el);
      if(!allowed[el.tagName]){
        var parent=el.parentNode;
        while(el.firstChild)parent.insertBefore(el.firstChild,el);
        parent.removeChild(el);
      }else{
        for(var i=el.attributes.length-1;i>=0;i--)el.removeAttribute(el.attributes[i].name);
      }
    });
  })(root);
  return root.innerHTML.trim();
}

function getBrandFromProduct(p){
  if(!p||!p.brand||!p.brand.name)return null;
  var path=(p.brand.path||'').replace(/^\/|\/$/g,'').toLowerCase();
  var keyNoHyphens=path.replace(/-/g,'');
  if(BRAND_STYLES[keyNoHyphens])return BRAND_STYLES[keyNoHyphens];
  if(BRAND_STYLES[path])return BRAND_STYLES[path];
  var nameKey=p.brand.name.toLowerCase().replace(/[\s\-]+/g,'');
  if(BRAND_STYLES[nameKey])return BRAND_STYLES[nameKey];
  return {key:'',name:p.brand.name,accentBg:'#ffffff',accentText:'#0f0f0f',logoUrl:'',brandIconUrl:''};
}

function isShowable(p){
  if(!p)return false;
  var av=p.availabilityV2&&p.availabilityV2.status;
  if(av==='Unavailable')return false;
  return true;
}
function isPurchasable(p){
  if(!p)return false;
  var av=p.availabilityV2&&p.availabilityV2.status;
  if(av==='Preorder')return true;
  return (p.inventory?p.inventory.isInStock:true)!==false;
}

function parseCSV(text){
  var lines=text.replace(/\r\n/g,'\n').replace(/\r/g,'\n').trim().split('\n');
  var hi=0;
  for(var i=0;i<Math.min(6,lines.length);i++){
    var lo=lines[i].toLowerCase();
    if(lo.indexOf('brand id')!==-1||lo.indexOf('product id')!==-1||lo.indexOf('setting')!==-1||lo.indexOf('key')!==-1||lo.indexOf('flyer name')!==-1||lo.indexOf('bundle id')!==-1||lo.indexOf('brand name')!==-1||lo.indexOf('trade name')!==-1||lo.indexOf('banner')!==-1||lo.indexOf('end date')!==-1||lo.indexOf('staff name')!==-1||lo.indexOf('arrival date')!==-1||lo.indexOf('units left')!==-1||lo.indexOf('title')!==-1||lo.indexOf('headline')!==-1||lo.indexOf('question')!==-1){hi=i;break;}
  }
  function split(line){
    var f=[],c='',q=false;
    for(var i=0;i<line.length;i++){
      var ch=line[i];
      if(ch==='"'){if(q&&line[i+1]==='"'){c+='"';i++;}else{q=!q;}}
      else if(ch===','&&!q){f.push(c);c='';}
      else c+=ch;
    }
    f.push(c);
    return f.map(function(x){return x.trim();});
  }
  var headers=split(lines[hi]).map(function(h){return h.replace(/^"|"$/g,'').trim();});
  var rows=[];
  for(var i=hi+1;i<lines.length;i++){
    var l=lines[i].trim();if(!l)continue;
    var vals=split(l);
    var allEmpty=true;
    var obj={};
    headers.forEach(function(h,idx){
      var v=(vals[idx]||'').replace(/^"|"$/g,'').trim();
      obj[h]=v;
      if(v)allEmpty=false;
    });
    if(!allEmpty)rows.push(obj);
  }
  return rows;
}
function parseIds(raw){
  if(!raw)return[];
  return String(raw).split(',').map(function(x){return parseInt(x.trim());}).filter(function(n){return!isNaN(n)&&n>0;});
}

var FEED_URL='/content/atlas-flyers-feed.json';
function loadFeed(){
  if(window.__fpFeedP)return window.__fpFeedP;
  window.__fpFeedP=(async function(){
    try{
      var ac=('AbortController' in window)?new AbortController():null;
      var tk=ac?setTimeout(function(){ac.abort();},10000):null;
      var r=await fetch(FEED_URL+'?v='+Math.floor(Date.now()/120000),ac?{signal:ac.signal}:{});
      if(tk)clearTimeout(tk);
      if(!r.ok)return null;
      var j=await r.json();
      return (j&&j.tabs)?j.tabs:null;
    }catch(e){console.warn('[Atlas] feed failed',e.message);return null;}
  })();
  return window.__fpFeedP;
}
window.fpLoadFeed=loadFeed;
function staleCSV(key){
  try{var raw=localStorage.getItem('fp_csv_'+key);if(raw){var c=JSON.parse(raw);if(c.d)return parseCSV(c.d);}}catch(e){}
  return [];
}
async function fetchCSV(key,url){
  if(!url)return [];
  var cacheH=(key==='sectionOrder')?(5/60):getSetting('cache_duration_hours',1);
  if(cacheH>0){
    try{
      var raw=localStorage.getItem('fp_csv_'+key);
      if(raw){
        var c=JSON.parse(raw);
        if(c.t&&Date.now()-c.t<cacheH*3600000)return parseCSV(c.d);
      }
    }catch(e){}
  }
  var gm=/gid=(\w+)/.exec(url),feed=gm?await loadFeed():null;
  if(feed&&typeof feed[gm[1]]==='string'){
    var ft=feed[gm[1]];
    if(cacheH>0){try{localStorage.setItem('fp_csv_'+key,JSON.stringify({t:Date.now(),d:ft}));}catch(e){}}
    return parseCSV(ft);
  }
  try{
    var ac=('AbortController' in window)?new AbortController():null;
    var tk=ac?setTimeout(function(){ac.abort();},8000):null;
    var r=await fetch(url,ac?{signal:ac.signal}:{});
    if(tk)clearTimeout(tk);
    if(!r.ok){console.warn('[Atlas] CSV fetch failed',key,r.status);return staleCSV(key);}
    var text=await r.text();
    if(cacheH>0){
      try{localStorage.setItem('fp_csv_'+key,JSON.stringify({t:Date.now(),d:text}));}catch(e){}
    }
    return parseCSV(text);
  }catch(e){console.error('[Atlas] CSV error',key,e.message);return staleCSV(key);}
}

async function fetchProducts(ids){
  if(!ids||!ids.length)return{};
  var unique=[];
  ids.forEach(function(id){if(unique.indexOf(id)===-1&&!PRODUCT_CACHE[id])unique.push(id);});
  if(!unique.length){
    var out={};ids.forEach(function(id){if(PRODUCT_CACHE[id])out[id]=PRODUCT_CACHE[id];});
    return out;
  }
  if(!STORE_TOKEN){
    console.warn('[Atlas] No BC_STOREFRONT_TOKEN set');
    var o={};ids.forEach(function(id){o[id]=null;});return o;
  }
  var chunks=[];
  for(var i=0;i<unique.length;i+=15)chunks.push(unique.slice(i,i+15));
  for(var c=0;c<chunks.length;c++){
    var chunk=chunks[c];
    var fields=chunk.map(function(id,i){
      return 'p'+i+':product(entityId:'+id+'){name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}}defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}}';
    }).join(' ');
    var query='{site{'+fields+'}}';
    try{
      var r=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:query})});
      var d=await r.json();
      var site=d&&d.data&&d.data.site;
      if(site){
        chunk.forEach(function(id,i){
          var p=site['p'+i];
          if(p)PRODUCT_CACHE[id]=p;
        });
      }
    }catch(e){console.error('[Atlas] GraphQL batch error',e.message);}
  }
  var result={};
  ids.forEach(function(id){result[id]=PRODUCT_CACHE[id]||null;});
  return result;
}

function cleanName(name,sku){
  if(!name)return name;
  if(sku){
    var rx1=new RegExp('^\\w+\\s+'+sku.replace(/[-]/g,'[-]')+'\\s*','i');
    name=name.replace(rx1,'').trim();
    name=name.replace(new RegExp('^'+sku.replace(/[-]/g,'[-]')+'\\s*','i'),'').trim();
  }
  name=name.replace(/^[A-Z]{2,3}-[A-Z0-9-]+\s+/i,'').trim();
  return name;
}
function fpSeeded(seed){
  var x=Math.sin(seed)*10000;
  return x-Math.floor(x);
}
function fpBucket(){
  var mins=parseInt(getSetting('live_visitor_window_min',30),10)||30;
  return Math.floor(Date.now()/(mins*60*1000));
}
function fpDayBucket(days){
  var d=parseInt(days,10)||1; if(d<1)d=1; if(d>10)d=10;
  return Math.floor(Date.now()/(d*86400000));
}
function fpStrHash(s){
  s=String(s||''); var h=5381;
  for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;
  return h;
}
function fpSeededShuffle(arr,seed){
  var a=arr.slice();
  for(var i=a.length-1;i>0;i--){
    var j=Math.floor(fpSeeded(seed+i*2654435761)*(i+1));
    var t=a[i];a[i]=a[j];a[j]=t;
  }
  return a;
}
function fpFreshSeed(sectionKey){
  return fpStrHash(sectionKey)+fpDayBucket(SECTION_ROTATE_DAYS[sectionKey]||1);
}
function fpParseSheetDate(v){
  v=String(v||'').trim();if(!v)return null;
  var m=v.match(/^(\d{1,2})-([A-Za-z]{3})[a-z]*-(\d{4})$/);
  if(m){var mo='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(m[2].toLowerCase());return mo<0?null:new Date(+m[3],mo,+m[1]);}
  m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if(m)return new Date(+m[1],+m[2]-1,+m[3]);
  var d=new Date(v);return isNaN(d)?null:new Date(d.getFullYear(),d.getMonth(),d.getDate());
}
function fpSheetTs(v){
  v=String(v||'').trim();var m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})/),y,mo,d;
  if(m){y=+m[1];mo=+m[2];d=+m[3];}else{m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})/);if(!m)return null;y=+m[3];mo=+m[1];d=+m[2];}
  return new Date(Date.UTC(y,mo-1,d,+m[4]+5,+m[5]));
}
function fpRowLive(r){
  var rs=r['Online Start']||r['onlineStart'],re=r['Online End']||r['onlineEnd'],ts=fpSheetTs(rs),te=fpSheetTs(re),nw=new Date();
  if(ts&&nw<ts)return false;if(te&&nw>=te)return false;if(ts)rs='';if(te)re='';
  var s=fpParseSheetDate(rs),e=fpParseSheetDate(re);
  if(!s&&!e)return true;
  var t=new Date();t=new Date(t.getFullYear(),t.getMonth(),t.getDate());
  if(s&&t<s)return false;
  if(e&&t>e)return false;
  return true;
}
(function fpHomeCarouselDates(){
  if(location.pathname!=='/')return;
  var KEY='homeCarousel', held={};
  function norm(u){
    u=String(u||'').trim(); if(!u)return '';
    try{var a=new URL(u,location.origin);return (a.pathname.replace(/\/+$/,'')+a.search+a.hash).toLowerCase();}catch(e){return '';}
  }
  function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function pic(u){u=String(u||'').trim();return /^https:\/\/[^\s"'<>]+$/.test(u)?u:'';}
  function plan(rows){
    var m={},add={};
    (rows||[]).forEach(function(r){
      var k=norm(r['Slide Link']);if(!k)return;
      var on=fpRowLive(r);m[k]=!!m[k]||on;
      var d=pic(r['Desktop Image URL']);
      if(on&&d&&!add[k])add[k]={href:String(r['Slide Link']).trim(),d:d,p:pic(r['Phone Image URL'])||d,pos:parseInt(r['Position'],10)||0,alt:String(r['Alt Text']||'').trim()};
    });
    return {m:m,add:add};
  }
  function rowsOf(text){
    var g=[],r=[],c='',q=false,i,ch;text=String(text||'').replace(/\r\n?/g,'\n');
    for(i=0;i<text.length;i++){ch=text[i];
      if(q){if(ch==='"'){if(text[i+1]==='"'){c+='"';i++;}else q=false;}else c+=ch;}
      else if(ch==='"')q=true;else if(ch===','){r.push(c);c='';}else if(ch==='\n'){r.push(c);g.push(r);r=[];c='';}else c+=ch;}
    if(c||r.length){r.push(c);g.push(r);}
    if(!g.length)return [];
    var H=g[0].map(function(x){return String(x).trim();});
    return g.slice(1).map(function(a){var o={};H.forEach(function(h,j){o[h]=a[j]==null?'':a[j];});return o;});
  }
  function savedText(){try{var raw=localStorage.getItem('fp_csv_'+KEY);if(raw){var c=JSON.parse(raw);if(c&&typeof c.d==='string')return c.d;}}catch(e){}return null;}
  function keyOf(el){var a=(el.matches&&el.matches('a[href]'))?el:el.querySelector('a[href]');return a?norm(a.getAttribute('href')):'';}
  function apply(P){
    var m=P.m,add=P.add,hs=document.querySelector('.heroCarousel'),sk=hs&&hs.slick;
    if(!sk||!sk.$slides||typeof sk.removeSlide!=='function')return false;
    var out=[];
    [].forEach.call(hs.querySelectorAll('.slick-slide:not(.slick-cloned)'),function(el){
      var k=keyOf(el),i=parseInt(el.getAttribute('data-slick-index'),10),sheet=el.hasAttribute('data-fp-sheet');
      if(sheet){if(!add[k])out.push({el:el,k:k,i:i,sheet:true});}
      else if(k&&Object.prototype.hasOwnProperty.call(m,k)&&!m[k])out.push({el:el,k:k,i:i});
    });
    out.sort(function(x,y){return y.i-x.i;});
    var late=[];
    out.forEach(function(o){
      if(isNaN(o.i))return;
      if(sk.slideCount<=1){late.push(o);return;}
      if(!o.sheet)(held[o.k]=held[o.k]||[]).push(o.el);
      sk.removeSlide(o.i);
    });
    Object.keys(held).forEach(function(k){
      if(!Object.prototype.hasOwnProperty.call(m,k)||m[k]){held[k].forEach(function(el){sk.addSlide(el);});delete held[k];}
    });
    var have={};
    [].forEach.call(hs.querySelectorAll('.slick-slide:not(.slick-cloned)'),function(el){var k=keyOf(el);if(k)have[k]=1;});
    Object.keys(add).forEach(function(k){
      if(have[k])return;
      var x=add[k],t=hs.querySelector('.slick-slide:not(.slick-cloned) .heroCarousel-slide'),cls=t?t.className:'heroCarousel-slide container';
      var html='<a class="js-hero-slide" data-fp-sheet="1" href="'+esc(x.href)+'" aria-label="'+esc(x.alt)+'"><div class="'+esc(cls)+'"><div class="heroCarousel-image-wrapper">'
        +'<div class="desktop-only"><img class="heroCarousel-image" src="'+esc(x.d)+'" alt="'+esc(x.alt)+'"></div>'
        +'<div class="mobile-only"><img class="heroCarousel-image" src="'+esc(x.p)+'" alt="'+esc(x.alt)+'"></div></div></div></a>';
      var n=sk.slideCount,pos=x.pos>0?Math.min(x.pos,n+1):n+1;
      if(pos<=1)sk.addSlide(html,0,true);else sk.addSlide(html,pos-2);
      have[k]=1;
    });
    late.forEach(function(o){
      var i=parseInt(o.el.getAttribute('data-slick-index'),10);
      if(isNaN(i)||sk.slideCount<=1||!hs.contains(o.el))return;
      if(!o.sheet)(held[o.k]=held[o.k]||[]).push(o.el);
      sk.removeSlide(i);
    });
    return true;
  }
  var latest=null,timer=0,tries=0;
  function tick(){if(timer){clearTimeout(timer);timer=0;}if(apply(latest)||++tries>60)return;timer=setTimeout(tick,250);}
  function run(rows){latest=plan(rows);tries=0;tick();}
  var st=savedText();if(st!=null)run(rowsOf(st));
  fetchCSV(KEY,GIDS.homeCarousel).then(function(rows){var t=savedText();run(t!=null?rowsOf(t):rows);}).catch(function(){});
})();
function fpSinkOos(grid){
  if(!grid)return;
  var cards=[].slice.call(grid.querySelectorAll('.fp-rich'));
  var cfp=cards.filter(function(c){return !c.querySelector('.fp-rich-stock-oos')&&(c.querySelector('.fp-rich-cfp,.ap-contact,[onclick*="fpContactForPricing"]'));});
  var oos=cards.filter(function(c){return c.querySelector('.fp-rich-stock-oos');});
  cfp.forEach(function(c){grid.appendChild(c);});
  oos.forEach(function(c){grid.appendChild(c);});
  if((cfp.length||oos.length)&&typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
}
function fpFreshRows(sectionKey,rows){
  if(!rows||rows.length<2||SECTION_SEQUENCING[sectionKey]!==false)return rows||[];
  return fpSeededShuffle(rows,fpFreshSeed(sectionKey));
}
function visitorCount(p,savePct){
  var id=parseInt(p&&p.entityId,10)||0;
  var seed=id*31+fpBucket();
  var min,max;
  if(savePct>30){ min=200; max=450; }
  else if(savePct>0){ min=40; max=199; }
  else { min=1; max=90; }
  return Math.floor(fpSeeded(seed+13)*(max-min+1))+min;
}
function fpVisitorShow(p,savePct){
  if(savePct>0)return true;
  var id=parseInt(p&&p.entityId,10)||0;
  var ratio=parseInt(getSetting('live_visitor_show_ratio',3),10)||3;
  return Math.floor(fpSeeded(id*31+fpBucket()+7)*ratio)===0;
}
window.fpRichCard=function(p,m){return richCard(p,m||{showTag:false,_sectionKey:"brandPage"})};
window.fpTileDataReady=function(){return fpEnsureTileData()};
function fpPromoRowHtml(sku){
  var pe=window.promoEngine;if(!sku||!pe||!pe.active||!pe.eligible)return '';
  var names;try{names=pe.eligible(String(sku));}catch(e){return '';}
  if(!names||!names.length)return '';
  var rows=pe.active().filter(function(x){var L=x.loc&&x.loc.tile;return names.indexOf(x.name)>=0&&L&&L.show&&L.type==='row'&&x.where&&x.where.tiles==='sitewide';})
    .sort(function(a,b){return a.priority-b.priority;});
  if(!rows.length)return '';
  return '<div class="apb-row">'+rows.map(function(x){
    var L=x.loc.tile,st=L.style||'solid',col=esc(L.colour||'');
    var css=st==='dashed'?'color:'+col:(st==='outline'?'border-color:'+col:'background:'+col);
    return '<span class="apb-chip '+esc(st)+'" style="'+css+'">'+String(L.text||'').split(' | ').map(function(s,i){return (i?'<span class="sep">|</span>':'')+'<span class="seg">'+esc(s)+'</span>';}).join('')+'</span>';
  }).join('')+'</div>';
}
function fpPromoRibbonHtml(sku,pct){
  var pe=window.promoEngine;if(!sku||!pe||!pe.tileRibbon)return '';
  var t;try{t=pe.tileRibbon(String(sku),Number(pct)||0);}catch(e){return '';}
  return t?'<div class="apb-rib-wrap"><div class="apb-rib">'+esc(t)+'</div></div>':'';
}
(function(){if(document.getElementById('fp-promo-rib-css'))return;var st=document.createElement('style');st.id='fp-promo-rib-css';
  st.textContent='.apb-rib-wrap{position:absolute;top:0;right:0;width:130px;height:110px;overflow:hidden;pointer-events:none;z-index:6;border-top-right-radius:inherit}'+
    '.apb-rib{position:absolute;top:24px;right:-44px;width:180px;transform:rotate(35deg);background:#111;color:#fff;text-align:center;font:800 10px/1 "Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.4px;padding:5px 0;white-space:nowrap;box-shadow:0 2px 5px rgba(0,0,0,.35);border-top:2px solid #ffd07b;border-bottom:2px solid #ffd07b}'+
    '.fp-rich-prices .fp-rich-reg{margin-left:auto!important;text-align:right!important}';
  (document.head||document.documentElement).appendChild(st);})();
(function(){if(document.getElementById('fp-promo-row-css'))return;var st=document.createElement('style');st.id='fp-promo-row-css';
  st.textContent='.flyers-page .apb-row{margin:6px 0;gap:5px}.flyers-page .apb-chip{padding:6px 10px;border-radius:6px}.flyers-page .apb-chip .sep{margin:0 6px}';
  (document.head||document.documentElement).appendChild(st);})();
function richCard(p,m){
  if(!p)return'<div class="fp-rich"><div style="padding:30px 10px;text-align:center;color:#bbb;font-size:11px">Product unavailable</div></div>';
  var pr=p.prices&&p.prices.price?p.prices.price.value:null;
  var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
  var rp=p.prices&&p.prices.retailPrice?p.prices.retailPrice.value:null;
  var priceMode='normal',currentPrice=pr,wasPrice=null,savePct=0,saveAmt=0;
  if(sl&&pr&&sl<pr){
    priceMode='sale';currentPrice=sl;wasPrice=pr;
    savePct=Math.round((1-sl/pr)*100);saveAmt=pr-sl;
  }else if(rp&&pr&&rp>pr){
    priceMode='msrp';currentPrice=pr;wasPrice=rp;
    savePct=Math.round((1-pr/rp)*100);saveAmt=rp-pr;
  }
  var hasDiscount=(priceMode!=='normal');
  var ribbonHtml='';
  if(hasDiscount&&savePct>0){
    var ribbonLabel=(savePct<10)?('$'+saveAmt.toFixed(2).replace(/\.00$/,'')+' Off'):(savePct+'% Off');
    ribbonHtml='<div class="fp-rich-ribbon">'+ribbonLabel+'<span class="fp-rich-ribbon-tail"></span></div>';
  }
  var img=p.defaultImage?p.defaultImage.url:null;
  var couponCode=PRODUCT_COUPONS[String(p.entityId)]||'';
  var couponHtml=couponCode?'<span class="fp-rich-coupon" data-code="'+esc(couponCode)+'" onclick="fpCopyProductCoupon(event,this)" title="Click to copy"><span class="cc-code">'+esc(couponCode)+'</span><span class="cc-hint">\u2702</span></span>':'';
  var bid='fpa-'+p.entityId+'-'+Math.random().toString(36).substr(2,4);
  var cn=cleanName(p.name,p.sku);
  var inWish=WISHLIST[p.entityId];
  var globalVisitors=getSetting('show_live_visitor_count',false);
  var _fpNoEye={categoryPage:1,themeCards:1,recsDirect:1,ssPage:1};
  var sectionVisitors=m._sectionKey?(_fpNoEye[m._sectionKey]?false:(SECTION_VISITOR_COUNT[m._sectionKey]!==false)):false;
  var showVisitors=globalVisitors&&sectionVisitors&&fpVisitorShow(p,savePct);
  var showHeart=getSetting('enable_wishlist_heart',true);
  var quickView=getSetting('enable_quick_view',true)&&!!document.querySelector('.flyers-page')&&!document.getElementById('atlas-sale-page');
  var b=m.brand||getBrandFromProduct(p)||null;
  var isUnknownBrand=b&&!b.key;
  var brandLabel=m.bl||(b&&b.name)||'';
  var brandBg='#ffffff';
  var brandTc='#0f0f0f';
  var brandBorder=';border:1px solid #ddd';
  var tag=m.tag||'DEAL';
  var tcls=m.tcls||'fp-t-hot';
  var heartSvg='<svg viewBox="0 0 24 24" width="22" height="22" style="display:block;fill:currentColor"><path d="M12 21s-7.5-4.7-9.5-9.5C1.1 7.8 3.6 4 7.5 4c2.1 0 3.5 1.2 4.5 2.5C13 5.2 14.4 4 16.5 4 20.4 4 22.9 7.8 21.5 11.5 19.5 16.3 12 21 12 21z"/></svg>';
  var heartHtml='';
  var viewingHtml=showVisitors?'<span class="fp-rich-viewing">\ud83d\udc40 '+visitorCount(p,savePct)+' viewing</span>':'<span></span>';
  var couponRowHtml=couponHtml?'<div class="fp-rich-couponrow">'+couponHtml+'</div>':'';
  var tagStyle=m.customTagColor?' style="background:'+m.customTagColor+';color:#fff"':'';
  var tagHtml=m.showTag?'<span class="fp-rich-tag '+tcls+'"'+tagStyle+'>'+esc(tag)+'</span>':'<span></span>';
  var bcStatus=p.availabilityV2&&p.availabilityV2.status;
  var canBuy=isPurchasable(p);
  if(!canBuy)ribbonHtml='';
  var stockHtml=!canBuy
    ? '<div class="fp-rich-stock fp-rich-stock-oos">Out of Stock</div>'
    : ((bcStatus==='Preorder')?'<div class="fp-rich-stock fp-rich-stock-ord">\u2713 Available to Order</div>':'<div class="fp-rich-stock">\u2713 In Stock</div>');
  var optionsUrl=m.optionsUrl;
  if(optionsUrl&&bcStatus==='Preorder'&&p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length===0)optionsUrl=null;
  if(bcStatus==='Unavailable'){
    return '<div class="fp-rich" data-bk="'+esc((b&&b.key)||'')+'">'+
      '<div class="fp-rich-top">'+
        (brandLabel?'<span class="fp-rich-brand" style="background:'+brandBg+';color:'+brandTc+brandBorder+'">'+esc(brandLabel)+'</span>':'<span></span>')+
        tagHtml+
      '</div>'+
      (img?'<div class="fp-rich-img-wrap"'+(quickView?' onclick="fpQuickView('+p.entityId+')"':(p.path?' style="cursor:pointer" onclick="fpTrackRecent('+p.entityId+');location.href=\''+esc(p.path)+'\'"':''))+'><img src="'+img+'" alt="'+esc(p.name)+'" loading="lazy"></div>':'<div class="fp-rich-ph">\ud83d\udd27</div>')+
      '<a class="fp-rich-name" href="'+esc(p.path||'#')+'" onclick="fpTrackRecent('+p.entityId+')">'+esc(cn)+'</a>'+
      '<div class="fp-rich-meta"><div class="fp-rich-sku">SKU# '+esc(p.sku||p.entityId)+'</div></div>'+
      '<button type="button" class="fp-rich-add fp-rich-choose fp-rich-cfp" onclick="fpContactForPricing('+p.entityId+',\''+esc((cn||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\',\''+esc(String(p.sku||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\')">CONTACT FOR PRICING</button>'+
    '</div>';
  }
  var promoRowHtml=fpPromoRowHtml(p.sku);
  var promoRibHtml=fpPromoRibbonHtml(p.sku,(canBuy&&hasDiscount&&wasPrice>0)?(wasPrice-currentPrice)/wasPrice*100:0);
  return '<div class="fp-rich'+(promoRowHtml?' apb-has-row':'')+'" data-bk="'+esc((b&&b.key)||'')+'"'+(promoRibHtml?' data-apb-rib="1"':'')+'>'+promoRibHtml+
    '<div class="fp-rich-top">'+
      (brandLabel?'<span class="fp-rich-brand" style="background:'+brandBg+';color:'+brandTc+brandBorder+'">'+esc(brandLabel)+'</span>':'<span></span>')+
      tagHtml+
    '</div>'+
    (img?'<div class="fp-rich-img-wrap"'+(quickView?' onclick="fpQuickView('+p.entityId+')"':(p.path?' style="cursor:pointer" onclick="fpTrackRecent('+p.entityId+');location.href=\''+esc(p.path)+'\'"':''))+'><img src="'+img+'" alt="'+esc(p.name)+'" loading="lazy"></div>':'<div class="fp-rich-ph">\ud83d\udd27</div>')+
    '<a class="fp-rich-name" href="'+esc(p.path||'#')+'" onclick="fpTrackRecent('+p.entityId+')">'+esc(cn)+'</a>'+
    '<div class="fp-rich-meta"><div class="fp-rich-sku">SKU# '+esc(p.sku||p.entityId)+'</div>'+stockHtml+'</div>'+
    '<div class="fp-rich-stats">'+viewingHtml+ribbonHtml+'</div>'+
    couponRowHtml+promoRowHtml+
    '<div class="fp-rich-prices">'+(!canBuy?'':hasDiscount?'<div class="fp-rich-sale">$'+currentPrice.toFixed(2)+'</div><div class="fp-rich-was">$'+wasPrice.toFixed(2)+'</div>':'<div class="fp-rich-reg">'+(pr?'$'+pr.toFixed(2):'See price')+'</div>')+'</div>'+
    (m.code?'<div class="fp-rich-code"><span class="fp-rich-code-lbl">Code:</span><span class="fp-rich-code-val">'+esc(m.code)+'</span></div>':'')+
    (optionsUrl
      ? (!canBuy
          ? '<a class="fp-rich-add fp-rich-notify" href="'+esc(optionsUrl)+'">Notify Me</a>'
          : '<a class="fp-rich-add fp-rich-choose" href="'+esc(optionsUrl)+'">Choose Options</a>')
      : canBuy
      ? '<button type="button" class="fp-rich-add'+(inCartLabel(p.entityId)?' added':'')+'" id="'+bid+'" data-pid="'+p.entityId+'" data-lbl="'+((p.availabilityV2&&p.availabilityV2.status)==='Preorder'?'PRE ORDER NOW':'Add to Cart')+'" onclick="fpAdd('+p.entityId+','+(hasDiscount?currentPrice:pr)+',\''+esc((cn||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\',\''+bid+'\')">'+(inCartLabel(p.entityId)||((p.availabilityV2&&p.availabilityV2.status)==='Preorder'?'PRE ORDER NOW':'Add to Cart'))+'</button>'
      : '<button type="button" class="fp-rich-add fp-rich-notify" onclick="fpNotifyMe('+p.entityId+',this)">Notify Me</button>')+
  '</div>';
}

async function renderProductSection(sectionKey,gridId){
  var grid=$(gridId);if(!grid)return;
  sectionKey=(typeof fpSectionKey==='function')?fpSectionKey(sectionKey):sectionKey;
  var secEl=grid.closest?grid.closest('.fp-section'):null;
  if(sectionKey==='dealOfDay'&&!getSetting('show_deal_of_the_day',true)){if(secEl)secEl.classList.add('fp-hidden');hide('fp-sec-dod');return;}
  var rows=(SECTION_DATA[sectionKey]||[]).filter(fpRowLive);
  if(!rows.length){if(secEl)secEl.classList.add('fp-hidden');hide('fp-sec-'+sectionKey);return;}
  rows=fpFreshRows(sectionKey,rows);
  if(getSetting('enable_skeleton_screens',true)){
    grid.innerHTML='<div class="fp-skel"></div><div class="fp-skel"></div><div class="fp-skel"></div><div class="fp-skel"></div>';
  }
  var def=SECTION_DEFAULTS[sectionKey]||{tag:'DEAL',cls:'fp-t-hot'};
  var items=rows.map(function(r){
    var ids=parseIds(r['Product ID']||r['productId']||'');
    if(!ids.length)return null;
    var b=getBrand(r['Brand ID']||r['brandKey']||r['brandId']);
    var showTagRaw=(r['Show Tag']||r['showTag']||'').toString().toLowerCase().trim();
    var showTag=(showTagRaw==='yes'||showTagRaw==='true');
    var customTagText=(r['Custom Tag Text']||r['customTagText']||r['Custom Deal Label']||'').trim();
    var customTagColor=(r['Custom Tag Color']||r['customTagColor']||'').trim();
    return {
      id:ids[0],
      brand:b,
      bl:r['Custom Brand Name']||'',
      bbg:r['Custom Background Color']||'',
      btc:r['Custom Text Color']||'',
      tag:customTagText||def.tag,
      tcls:def.cls,
      showTag:showTag,
      customTagColor:customTagColor,
      code:r['Custom Coupon Code']||'',
      st:(r['Stock Status']||'in').toLowerCase(),
      _row:r,
      _sectionKey:sectionKey
    };
  }).filter(Boolean);
  if(!items.length){hide('fp-sec-'+sectionKey);return;}

  var pagingOn=getSetting('enable_section_paging',true);

  if(!pagingOn || items.length<=PAGE_SIZE){
    await fetchProducts(items.map(function(x){return x.id;}));
    var visible=items.filter(function(m){return isShowable(PRODUCT_CACHE[m.id]);});
    if(!visible.length){hide('fp-sec-'+sectionKey);return;}
    grid.innerHTML=visible.map(function(m){return richCard(PRODUCT_CACHE[m.id],m);}).join('');
    fpSinkOos(grid);
    show('fp-sec-'+sectionKey);
    applyBrandFilter();
    if(typeof setupScrollArrows==='function')setupScrollArrows();
    return;
  }

  var firstIds=items.slice(0,PAGE_SIZE).map(function(x){return x.id;});
  await fetchProducts(firstIds);
  var firstHtml=items.slice(0,PAGE_SIZE).map(function(m){
    var p=PRODUCT_CACHE[m.id];return isShowable(p)?richCard(p,m):'';
  }).join('');
  grid.innerHTML=firstHtml+'<span class="fp-pager-sentinel" data-gid="'+gridId+'"></span>';
  fpSinkOos(grid);
  registerPager(gridId, items, function(m){
    var p=PRODUCT_CACHE[m.id];
    return isShowable(p)?richCard(p,m):'';
  }, function(m){return m.id;});
  PAGERS[gridId].shown=PAGE_SIZE;
  show('fp-sec-'+sectionKey);
  applyBrandFilter();
  wirePagerLazyLoad();
  if(typeof setupScrollArrows==='function')setupScrollArrows();
}

function fpEnsureSection(key,title){
  if($('fp-sec-'+key))return;
  var page=document.querySelector('.flyers-page');if(!page)return;
  var d=document.createElement('div');d.className='fp-section fp-hidden';d.id='fp-sec-'+key;
  d.innerHTML='<div class="fp-section-head"><span class="fp-section-title">'+esc(title)+'</span><button class="fp-section-btn" onclick="fpToggleSection(\'fp-'+key+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="fp-'+key+'" data-section="'+key+'"></div>';
  page.appendChild(d);
}

var lazyObserver=null;
function setupLazyLoad(){
  if(!getSetting('enable_lazy_load_sections',true)||!('IntersectionObserver' in window)){
    document.querySelectorAll('[data-section]').forEach(function(g){
      renderProductSection(g.dataset.section,g.id);
    });
    return;
  }
  lazyObserver=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        var g=en.target;
        renderProductSection(g.dataset.section,g.id);
        lazyObserver.unobserve(g);
      }
    });
  },{rootMargin:'400px 0px'});
  document.querySelectorAll('[data-section]').forEach(function(g){lazyObserver.observe(g);});
}

function renderFlyerTabs(){
  var el=$('fp-flyer-tabs');
  var rows=(SECTION_DATA.flyerTabs||[]).filter(fpRowLive);
  if(!rows.length){var w=$('fp-flyer-tabs-wrap');if(w)w.style.display='none';return;}
  rows=fpFreshRows('flyerTabs',rows);
  el.innerHTML=rows.map(function(r,ti){
    var t=r['Flyer Name']||r['title']||'';
    var im=r['Flyer Image URL']||r['imageUrl']||'';
    var lk=r['Link When Clicked']||r['linkUrl']||'#';
    var sc=(r['Scroll to Section']||r['Scroll To Section']||r['scrollTo']||'').trim();
    var dataAttr=sc?' data-scroll-bk="'+esc(sc)+'"':'';
    return '<a class="fp-flyer-tab" href="'+esc(lk)+'"'+dataAttr+'>'+(im?'<img src="'+esc(im)+'"'+fpImgAttrs(im,'(max-width:599px) 44vw, (max-width:899px) 24vw, (max-width:1199px) 19vw, 16vw')+' alt="'+esc(t)+'" loading="'+(ti<4?'eager':'lazy')+'">':'')+'<div class="fp-flyer-tab-title">'+esc(t)+'</div></a>';
  }).join('');
  el.addEventListener('click',function(ev){
    var a=ev.target.closest('.fp-flyer-tab[data-scroll-bk]');
    if(!a)return;
    var bk=a.getAttribute('data-scroll-bk');
    var key=bk.toLowerCase().replace(/\s+/g,' ').trim();
    var target=document.querySelector('.fp-brow[data-bk="'+key+'"]');
    if(!target && SECTION_NAME_TO_DOM[key]){
      target=document.getElementById(SECTION_NAME_TO_DOM[key]);
    }
    if(!target && SECTION_ID_TO_DOM[bk]){
      target=document.getElementById(SECTION_ID_TO_DOM[bk]);
    }
    if(!target)return;
    ev.preventDefault();
    var strip=target;
    var offset=0;
    var hdr=document.querySelector('.sticky-header');
    if(hdr){
      offset=hdr.getBoundingClientRect().bottom;
    }
    if(offset<=0){
      var els=document.querySelectorAll('body *');
      for(var i=0;i<els.length;i++){
        var s=getComputedStyle(els[i]);
        if(s.position==='fixed'||s.position==='sticky'){
          var rect=els[i].getBoundingClientRect();
          if(rect.top<=2 && rect.height>0 && rect.height<200 && rect.width>window.innerWidth*0.5 && rect.bottom>offset){
            offset=rect.bottom;
          }
        }
      }
    }
    fpGlideTo(strip);
  });
  setupFlyerArrows();
}
function setupFlyerArrows(){
  var row=$('fp-flyer-tabs');
  var L=$('fp-flyer-arrow-l'), R=$('fp-flyer-arrow-r');
  if(!row||!L||!R)return;
  function update(){
    var max=row.scrollWidth-row.clientWidth-2;
    var scrollable=row.scrollWidth>row.clientWidth+4;
    L.hidden = !scrollable || row.scrollLeft<=2;
    R.hidden = !scrollable || row.scrollLeft>=max;
  }
  function page(dir){ row.scrollBy({left:dir*Math.round(row.clientWidth*0.8),behavior:'smooth'}); }
  L.onclick=function(){page(-1);};
  R.onclick=function(){page(1);};
  row.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  setTimeout(update,60);
  row.querySelectorAll('img').forEach(function(img){
    if(!img.complete)img.addEventListener('load',update,{once:true});
  });
}

function renderDealOfDay(){   }

var COUNTDOWN_TIMERS=[];
async function renderCountdown(){
  if(!getSetting('show_countdown_timers',true)){hide('fp-sec-countdown');return;}
  var rows=SECTION_DATA.countdown||[];
  if(!rows.length){hide('fp-sec-countdown');return;}
  rows=fpFreshRows('countdown',rows);
  var items=rows.map(function(r){
    var pid=parseIds(r['Product ID']||r['productId']||'')[0];
    if(!pid)return null;
    var end=new Date(r['End Date & Time']||r['endDate']||'');
    if(isNaN(end.getTime()))return null;
    return {id:pid,end:end,color:r['Urgency Color']||'#DB2026',brand:getBrand(r['Brand ID']),st:(r['Stock Status']||'in').toLowerCase()};
  }).filter(Boolean);
  if(!items.length){hide('fp-sec-countdown');return;}
  var grid=$('fp-countdown');
  grid.innerHTML=items.map(function(){return'<div class="fp-skel" style="width:220px;height:280px"></div>';}).join('');
  await fetchProducts(items.map(function(x){return x.id;}));
  items=items.filter(function(it){return isShowable(PRODUCT_CACHE[it.id]);});
  if(!items.length){hide('fp-sec-countdown');return;}
  COUNTDOWN_TIMERS=[];
  grid.innerHTML=items.map(function(it,i){
    var p=PRODUCT_CACHE[it.id];
    if(!p)return'';
    COUNTDOWN_TIMERS.push({end:it.end,el:'cd-t-'+i,color:it.color});
    var timer='<div class="fp-cd-timer" id="cd-t-'+i+'" style="background:'+it.color+'">'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="d">0</div><div class="fp-cd-lbl">Days</div></div>'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="h">0</div><div class="fp-cd-lbl">Hrs</div></div>'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="m">0</div><div class="fp-cd-lbl">Min</div></div>'+
        '<div class="fp-cd-unit"><div class="fp-cd-num" data-u="s">0</div><div class="fp-cd-lbl">Sec</div></div>'+
      '</div>';
    return richCard(p,{brand:it.brand,st:'in',_sectionKey:'countdown',showTag:false}).replace(/^(<div class="fp-rich[^"]*"[^>]*>)/,'$1'+timer);
  }).filter(Boolean).join('');
  grid.classList.remove('fp-countdown-grid');grid.classList.add('fp-rich-grid');
  show('fp-sec-countdown');
  tickCountdowns();
  setInterval(tickCountdowns,1000);
  if(typeof setupScrollArrows==='function')setupScrollArrows();
}
function tickCountdowns(){
  var now=Date.now();
  COUNTDOWN_TIMERS.forEach(function(t){
    var el=$(t.el);if(!el)return;
    var diff=t.end.getTime()-now;
    if(diff<=0){
      el.parentElement.classList.add('fp-cd-expired');
      el.innerHTML='<div style="text-align:center;width:100%;padding:6px;font-size:11px;font-weight:700">DEAL ENDED</div>';
      return;
    }
    var d=Math.floor(diff/86400000),h=Math.floor((diff%86400000)/3600000),m=Math.floor((diff%3600000)/60000),s=Math.floor((diff%60000)/1000);
    var units=el.querySelectorAll('.fp-cd-num');
    if(units.length===4){
      units[0].textContent=d;units[1].textContent=h;units[2].textContent=m;units[3].textContent=s;
    }
  });
}

function parseShopByBrand(rows){
  var byBrand={};var order=[];
  rows.forEach(function(r){
    var k=(r['Brand ID']||r['brandKey']||r['key']||'').toLowerCase().trim();
    if(!k)return;
    if(!byBrand[k]){
      byBrand[k]={key:k,deals:[],
        showCount:trueish(r['Show Deal Count']||r['showDealCount']||'')
      };
      order.push(k);
    }
    byBrand[k].deals.push({
      offer:r['Deal Headline']||r['dealOffer']||'',
      exp:(r['Deal Expiry']||r['dealExpiry']||'').trim(),
      urgent:trueish(r['Urgent']||r['urgent']),
      where:r['Where Available']||r['where']||'Online & in-store',
      type:(r['Deal Type']||r['dealType']||'sale').toLowerCase(),
      ids:parseIds(r['Product IDs']||r['productIds']||'')
    });
  });
  return order.map(function(k){
    var b=byBrand[k];var style=getBrand(k);
    return {key:k,name:style?style.name:k,style:style,deals:b.deals,showCount:b.showCount};
  });
}
var BRAND_STRIP_STATE={};
var BRAND_PAGE=30;
var BRAND_FIRST_PAINT=8;

async function injectCouponProductsIntoBrandDeals(){
  if(!COUPON_PRODUCT_IDS.length||!BRANDS_DEALS.length)return;
  STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
  if(!STORE_TOKEN)return;

  var shopAllByKey={};
  BRANDS_DEALS.forEach(function(b){
    for(var j=0;j<b.deals.length;j++){
      var label=((b.deals[j].offer||'')+' '+(b.deals[j].type||'')).toLowerCase();
      if(label.indexOf('shop all')!==-1){shopAllByKey[b.key]=b.deals[j];break;}
    }
  });
  if(!Object.keys(shopAllByKey).length)return;

  var existing={};
  BRANDS_DEALS.forEach(function(b){ b.deals.forEach(function(d){ (d.ids||[]).forEach(function(id){ existing[String(id)]=1; }); }); });
  var candidates=COUPON_PRODUCT_IDS.filter(function(id){return !existing[String(id)];});
  if(!candidates.length)return;

  var brandOf={},need=[];
  candidates.forEach(function(id){
    var c=fpCacheGet('fp_brand_'+id,86400000);
    if(c!==null&&c!==undefined)brandOf[id]=c; else need.push(id);
  });
  if(need.length){
    var batches=[];
    for(var i=0;i<need.length;i+=50)batches.push(need.slice(i,i+50));
    var bi=0;
    async function worker(){
      while(bi<batches.length){
        var chunk=batches[bi++];
        var fields=chunk.map(function(id,i){return 'p'+i+':product(entityId:'+id+'){brand{name path}}';}).join(' ');
        try{
          var r=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{'+fields+'}}'})});
          var d=await r.json();var site=d&&d.data&&d.data.site;
          chunk.forEach(function(id,i){var p=site&&site['p'+i];var br=(p&&p.brand)||null;brandOf[id]=br;fpCacheSet('fp_brand_'+id,br);});
        }catch(e){}
      }
    }
    await Promise.all([worker(),worker(),worker(),worker(),worker(),worker(),worker(),worker()]);
  }

  candidates.forEach(function(id){
    var brand=brandOf[id];
    if(!brand||!brand.name)return;
    var path=(brand.path||'').replace(/^\/|\/$/g,'').toLowerCase();
    var style=BRAND_STYLES[path.replace(/-/g,'')]||BRAND_STYLES[path]||BRAND_STYLES[brand.name.toLowerCase().replace(/[\s\-]+/g,'')];
    if(!style||!style.key)return;
    var shopAll=shopAllByKey[style.key];
    if(!shopAll)return;
    shopAll.ids.push(id);
    existing[String(id)]=1;
  });
}

async function renderBrandRows(){
  var host=$('fp-brand-rows');
  if(!host)return;
  if(!BRANDS_DEALS.length){hide('fp-sec-shopByBrand-wrap');return;}

  var brands=BRANDS_DEALS;
  if(SECTION_SEQUENCING['shopByBrand']===false){
    var bseed=fpFreshSeed('shopByBrand');
    brands=BRANDS_DEALS.map(function(b){
      var bcopy={};for(var bk in b)bcopy[bk]=b[bk];
      bcopy.deals=b.deals.map(function(d,i){
        var dcopy={};for(var dk in d)dcopy[dk]=d[dk];
        dcopy.ids=fpSeededShuffle(d.ids||[],bseed+fpStrHash(b.key||'')+i);
        return dcopy;
      });
      return bcopy;
    });
  }

  var firstPageIds=[];
  brands.forEach(function(b){
    b.deals.forEach(function(d){ firstPageIds=firstPageIds.concat(d.ids.slice(0,BRAND_FIRST_PAINT)); });
  });
  if(firstPageIds.length)await fetchProducts(firstPageIds);

  var rowsHtml='';
  brands.forEach(function(b){
    var bg=b.style?b.style.accentBg:'#1a1a1a';
    var tc=b.style?b.style.accentText:'#fff';

    var liveDeals=b.deals.filter(function(d){
      return d.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});
    });
    if(!liveDeals.length)return;

    var dc=liveDeals.length;
    var fd=liveDeals[0];
    var expRaw=fd&&fd.exp?fd.exp:'';
    var expTxt=expRaw?(fd.urgent?'\u26a0 Ends '+esc(expRaw):esc(expRaw)):'';
    var countHtml=b.showCount?('<div class="fp-btile-count">'+dc+' deal'+(dc>1?'s':'')+'</div>'):'';
    var expHtml=expTxt?('<div class="fp-btile-exp">'+expTxt+'</div>'):'';
    var metaHtml=(countHtml||expHtml)?('<div class="fp-btile-meta">'+countHtml+expHtml+'</div>'):'';

    var logo=b.style&&b.style.logoUrl
      ? '<img class="fp-brow-logo" src="'+esc(b.style.logoUrl)+'"'+fpImgAttrs(b.style.logoUrl,'340px',[400,800])+' alt="'+esc(b.name)+'">'
      : '<span class="fp-brow-logotext" style="color:'+tc+'">'+esc(b.name)+'</span>';
    var img=b.style&&b.style.brandIconUrl
      ? '<div class="fp-btile-imgwrap"><img class="fp-btile-img" src="'+esc(b.style.brandIconUrl)+'"'+fpImgAttrs(b.style.brandIconUrl,'360px',[400,800])+' alt="" loading="lazy"></div>'
      : '';

    var brandTile='<div class="fp-btile" style="background:'+bg+';color:'+tc+'">'+
        '<div class="fp-btile-logo">'+logo+'</div>'+
        img+
        metaHtml+
      '</div>';

    var groups=liveDeals.map(function(d,i){
      var gid='fpbrow-'+b.key+'-'+i;
      var visIds=d.ids.filter(function(id){
        var p=PRODUCT_CACHE[id];
        return p===undefined || isShowable(p);
      });
      BRAND_STRIP_STATE[gid]={ids:d.ids,shown:0,brand:b.style,loading:false};

      var label=d.offer||d.type||'Deals';
      var lead=(i===0)?brandTile:'';

      return '<div class="fp-brow-deal">'+
          '<div class="fp-brow-dealhead">'+
            '<span class="fp-brow-deallabel" style="background:'+bg+';color:'+tc+'">'+esc(label)+'</span>'+
            '<button class="fp-section-btn" onclick="fpToggleSection(\''+gid+'\',this)">VIEW ALL</button>'+
          '</div>'+
          '<div class="fp-rich-grid" id="'+gid+'" data-lead="'+(lead?'1':'0')+'">'+lead+
            '<span class="fp-brow-sentinel" data-gid="'+gid+'"></span>'+
          '</div>'+
        '</div>';
    }).join('');

    rowsHtml+='<div class="fp-brow" data-bk="'+esc(b.key)+'">'+groups+'</div>';
  });

  if(!rowsHtml.trim()){hide('fp-sec-shopByBrand-wrap');return;}
  host.innerHTML=rowsHtml;
  show('fp-sec-shopByBrand-wrap');

  Object.keys(BRAND_STRIP_STATE).forEach(function(gid){ loadBrandPage(gid, BRAND_FIRST_PAINT); });
  wireBrandLazyLoad();
  backgroundFillBrandStrips();
  if(typeof setupScrollArrows==='function')setupScrollArrows();
}

function backgroundFillBrandStrips(){
  if(!getSetting('background_fill_strips',false))return;
  Object.keys(BRAND_STRIP_STATE).forEach(function(gid){
    (function pump(){
      var st=BRAND_STRIP_STATE[gid];
      if(!st||st.shown>=st.ids.length)return;
      var grid=$(gid);
      if(grid&&grid.getAttribute('data-ex')==='1'){ setTimeout(pump,800); return; }
      loadBrandPage(gid).then(function(){ setTimeout(pump,150); });
    })();
  });
}

async function loadBrandPage(gid, size){
  var st=BRAND_STRIP_STATE[gid];
  if(!st||st.loading)return;
  var grid=$(gid);if(!grid)return;
  if(st.shown>=st.ids.length)return;
  st.loading=true;

  var next=st.ids.slice(st.shown, st.shown+(size||pageSize()));
  await fetchProducts(next);
  var sentinel=grid.querySelector('.fp-brow-sentinel');
  var html='';
  var rendered=0;
  next.forEach(function(id){
    var p=PRODUCT_CACHE[id];
    if(!isShowable(p))return;
    html+=richCard(p,{brand:st.brand,st:'in',_sectionKey:'shopByBrand',showTag:false});
    rendered++;
  });
  if(sentinel)sentinel.insertAdjacentHTML('beforebegin',html);
  else grid.insertAdjacentHTML('beforeend',html);
  fpSinkOos(grid);
  st.shown+=next.length;
  st.rendered=(st.rendered||0)+rendered;
  st.loading=false;
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
  updateBrandLoadMore(gid);
}

function updateBrandLoadMore(gid){
  var grid=$(gid);if(!grid)return;
  var st=BRAND_STRIP_STATE[gid];if(!st)return;
  var host=grid.closest('.fp-brow-deal')||grid.parentNode;
  var btn=host.querySelector('.fp-loadmore[data-gid="'+gid+'"]');
  var expanded=grid.getAttribute('data-ex')==='1';
  var more=st.shown<st.ids.length;
  if(expanded){
    if(!btn){
      btn=document.createElement('button');
      btn.className='fp-loadmore';
      btn.setAttribute('data-gid',gid);
      var anchor=(grid.parentNode&&grid.parentNode.classList.contains('fp-scroll-wrap'))?grid.parentNode:grid;
      anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    }
    if(more){
      btn.textContent='Load More';
      btn.classList.remove('fp-loadmore-less');
      btn.onclick=function(){ loadBrandPage(gid); };
    }else{
      btn.textContent='Show Less';
      btn.classList.add('fp-loadmore-less');
      btn.onclick=function(){ fpCollapseSection(gid); };
    }
    btn.style.display='';
  }else if(btn){
    btn.style.display='none';
  }
}

function wireBrandLazyLoad(){
  var sentinels=document.querySelectorAll('.fp-brow-sentinel');
  if(!sentinels.length)return;
  if(!('IntersectionObserver' in window)){
    Object.keys(BRAND_STRIP_STATE).forEach(function(gid){
      var st=BRAND_STRIP_STATE[gid];
      (function pump(){ if(st.shown<st.ids.length){ loadBrandPage(gid).then(pump); } })();
    });
    return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting)return;
      var gid=e.target.getAttribute('data-gid');
      var grid=$(gid);
      if(grid&&grid.getAttribute('data-ex')==='1')return;
      loadBrandPage(gid);
    });
  },{root:null,rootMargin:'300px',threshold:0});
  sentinels.forEach(function(s){io.observe(s);});
}

function pageSize(){ return (window.innerWidth<600)?12:24; }
var PAGE_SIZE=pageSize();
var PAGERS={};
var pagerObserver=null;

function registerPager(gridId, items, renderItem, fetchIds){
  PAGERS[gridId]={items:items, shown:0, renderItem:renderItem, fetchIds:fetchIds||null, loading:false};
}

async function loadPagerPage(gridId){
  var st=PAGERS[gridId];
  if(!st||st.loading)return;
  var grid=$(gridId);if(!grid)return;
  if(st.shown>=st.items.length)return;
  st.loading=true;

  var sz=pageSize();
  var next=st.items.slice(st.shown, st.shown+sz);
  if(st.fetchIds){
    var ids=next.map(st.fetchIds).filter(function(x){return x!=null;});
    if(ids.length)await fetchProducts(ids);
  }
  var sentinel=grid.querySelector('.fp-pager-sentinel');
  var html='';
  var rendered=0;
  next.forEach(function(item){
    var card=st.renderItem(item);
    if(card){html+=card;rendered++;}
  });
  if(sentinel)sentinel.insertAdjacentHTML('beforebegin',html);
  else grid.insertAdjacentHTML('beforeend',html);
  fpSinkOos(grid);
  st.shown+=next.length;
  st.rendered=(st.rendered||0)+rendered;
  st.loading=false;
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
  updateLoadMore(gridId);
}

function updateLoadMore(gridId){
  var grid=$(gridId);if(!grid)return;
  var st=PAGERS[gridId];if(!st)return;
  var sec=grid.closest('.fp-section');
  var host=sec||grid.parentNode;
  var btn=host.querySelector('.fp-loadmore[data-gid="'+gridId+'"]');
  var expanded=grid.getAttribute('data-ex')==='1';
  var more=st.shown<st.items.length;
  if(expanded){
    if(!btn){
      btn=document.createElement('button');
      btn.className='fp-loadmore';
      btn.setAttribute('data-gid',gridId);
      var anchor=(grid.parentNode&&grid.parentNode.classList.contains('fp-scroll-wrap'))?grid.parentNode:grid;
      anchor.parentNode.insertBefore(btn,anchor.nextSibling);
    }
    if(more){
      btn.textContent='Load More';
      btn.classList.remove('fp-loadmore-less');
      btn.onclick=function(){ loadPagerPage(gridId); };
    }else{
      btn.textContent='Show Less';
      btn.classList.add('fp-loadmore-less');
      btn.onclick=function(){ fpCollapseSection(gridId); };
    }
    btn.style.display='';
  }else if(btn){
    btn.style.display='none';
  }
}

function fpCollapseSection(gridId){
  var grid=$(gridId);if(!grid)return;
  grid.setAttribute('data-ex','0');
  var headBtn=null;
  var btns=document.querySelectorAll('.fp-section-btn');
  for(var i=0;i<btns.length;i++){
    var oc=btns[i].getAttribute('onclick')||'';
    if(oc.indexOf("'"+gridId+"'")!==-1){ headBtn=btns[i]; break; }
  }
  if(headBtn){ headBtn.textContent='VIEW ALL'; headBtn.classList.remove('expanded'); }
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
  if(typeof PAGERS!=='undefined'&&PAGERS[gridId]){ updateLoadMore(gridId); }
  else if(typeof BRAND_STRIP_STATE!=='undefined'&&BRAND_STRIP_STATE[gridId]){ updateBrandLoadMore(gridId); }
  var sec=grid.closest('.fp-brow-deal')||grid.closest('.fp-section');
  if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'});
}

function wirePagerLazyLoad(){
  var sentinels=document.querySelectorAll('.fp-pager-sentinel');
  if(!sentinels.length)return;
  if(!('IntersectionObserver' in window)){
    Object.keys(PAGERS).forEach(function(gid){
      var st=PAGERS[gid];
      (function pump(){ if(st.shown<st.items.length){ loadPagerPage(gid).then(pump); } })();
    });
    return;
  }
  if(!pagerObserver){
    pagerObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(!e.isIntersecting)return;
        var gid=e.target.getAttribute('data-gid');
        var grid=$(gid);
        if(grid&&grid.getAttribute('data-ex')==='1')return;
        loadPagerPage(gid);
      });
    },{root:null,rootMargin:'400px',threshold:0});
  }
  sentinels.forEach(function(s){pagerObserver.observe(s);});
}
window.fpOpenBrandPanel=function(key){
  var sec=$('fp-sec-shopByBrand-wrap');
  if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'});
};

function renderHero(){
  var wrap=$('fp-hero-wrap');
  var urgent=null;
  for(var i=0;i<BRANDS_DEALS.length&&!urgent;i++){
    var b=BRANDS_DEALS[i];
    for(var j=0;j<b.deals.length;j++){
      if(b.deals[j].urgent){urgent={brand:b,deal:b.deals[j]};break;}
    }
  }
  if(!urgent){ if(wrap)wrap.innerHTML=''; return; }
  if(!wrap)return;
  var b=urgent.brand,d=urgent.deal;
  var bg=b.style?b.style.accentBg:'#1a1a1a';
  var tc=b.style?b.style.accentText:'#fff';
  var logo=b.style&&b.style.logoUrl?'<img src="'+esc(b.style.logoUrl)+'"'+fpImgAttrs(b.style.logoUrl,'140px',[300,600])+' alt="'+esc(b.name)+'" style="height:36px;max-width:140px;object-fit:contain;margin-right:16px">':'';
  wrap.innerHTML='<a class="fp-featured" style="background:'+bg+';border-color:'+bg+'" onclick="fpOpenBrandPanel(\''+b.key+'\');return false;" href="#">'+
    '<div style="display:flex;align-items:center;flex:1;min-width:0">'+logo+
      '<div style="min-width:0">'+
        '<span class="fp-feat-badge" style="background:rgba(0,0,0,0.25);color:'+tc+'">'+((d.urgent&&d.exp)?'\u26a0 Ends '+esc(d.exp)+' \u2014 Hurry':'Active Deal')+'</span>'+
        '<div class="fp-feat-title" style="color:'+tc+'">'+esc(d.offer)+'</div>'+
        '<div class="fp-feat-sub" style="color:'+tc+';opacity:0.8">'+esc(d.where)+'</div>'+
      '</div>'+
    '</div>'+
    '<span class="fp-feat-arr" style="color:'+tc+'">\u2192</span>'+
  '</a>';
}

function renderChips(){
  var wrap=document.querySelector('.fp-chips-wrap');
  if(wrap&&wrap.parentNode)wrap.parentNode.removeChild(wrap);
}
window.fpFilter=function(){   };
function applyBrandFilter(){   }

async function renderBundles(){
  var rows=SECTION_DATA.bundles||[];
  if(!rows.length){hide('fp-sec-bundles');return;}
  rows=fpFreshRows('bundles',rows);
  var bundles=rows.map(function(r){
    return {
      id:(r['Bundle ID']||r['bundleId']||'').trim()||'b'+Math.random().toString(36).substr(2,5),
      title:r['Bundle Title']||r['title']||'Bundle',
      tag:r['Tag']||r['tag']||'BUNDLE',
      tbg:r['Tag Background']||r['tagBg']||'#0f0f0f',
      ttc:r['Tag Text Color']||r['tagText']||'#fff',
      sub:r['Subtitle']||r['subtitle']||'',
      price:parseFloat(r['Bundle Price']||r['bundlePrice']||r['price']||0),
      ids:parseIds(r['Product IDs in Bundle']||r['productIds']||'')
    };
  }).filter(function(b){return b.ids.length;});
  if(!bundles.length){hide('fp-sec-bundles');return;}
  var allIds=[];bundles.forEach(function(b){b.ids.forEach(function(id){allIds.push(id);});});
  await fetchProducts(allIds);
  var html=bundles.map(function(bundle){
    var prods=bundle.ids.map(function(id){return PRODUCT_CACHE[id];}).filter(Boolean);
    if(!prods.length)return'';
    var allShowable=bundle.ids.every(function(id){return isShowable(PRODUCT_CACHE[id]);});
    if(!allShowable)return'';
    var was=prods.reduce(function(a,p){return a+(p.prices&&p.prices.price?p.prices.price.value:0);},0);
    var save=was>bundle.price?(was-bundle.price).toFixed(0):'?';
    var ph=prods.map(function(p,pi){
      var pr=p.prices&&p.prices.price?p.prices.price.value:null;
      var img=p.defaultImage?p.defaultImage.url:'';
      return (pi>0?'<span style="font-size:18px;color:#ccc;align-self:center">+</span>':'')+
        '<div class="fp-bundle-prod">'+(img?'<div class="fp-bundle-prod-img"><img src="'+img+'" loading="lazy"></div>':'<div class="fp-bundle-prod-img">\ud83d\udd27</div>')+
        '<div class="fp-bundle-prod-name">'+esc((p.name||'').substring(0,28))+'</div>'+
        (pr?'<div class="fp-bundle-prod-price">$'+pr.toFixed(2)+'</div>':'')+'</div>';
    }).join('');
    return '<div class="fp-bundle"><div class="fp-bundle-head" onclick="fpToggleBundle(\''+bundle.id+'\')"><div><span class="fp-bundle-tag" style="background:'+bundle.tbg+';color:'+bundle.ttc+'">'+esc(bundle.tag)+'</span><div class="fp-bundle-title">'+esc(bundle.title)+'</div><div class="fp-bundle-sub">'+esc(bundle.sub)+'</div></div><div style="text-align:right"><div class="fp-bundle-save">Save $'+save+'</div><div class="fp-bundle-save-lbl">vs buying separate</div></div></div><div class="fp-bundle-body" id="fpbd-'+bundle.id+'"><div class="fp-bundle-prods">'+ph+'</div><div class="fp-bundle-foot"><div>'+(was>0?'<div class="fp-bundle-was">Was $'+was.toFixed(2)+'</div>':'')+'<div class="fp-bundle-price">$'+bundle.price.toFixed(2)+'</div></div><button class="fp-bundle-add" id="fpba-'+bundle.id+'" onclick="fpAddBundle(\''+bundle.id+'\',['+bundle.ids.join(',')+'])">Add Bundle</button></div></div></div>';
  }).join('');
  if(!html.trim()){hide('fp-sec-bundles');return;}
  $('fp-bundles').innerHTML=html;
  show('fp-sec-bundles');
}
window.fpToggleBundle=function(id){var e=$('fpbd-'+id);if(e)e.classList.toggle('open');};
window.fpAddBundle=async function(bid,ids){
  var btn=$('fpba-'+bid);if(btn){btn.disabled=true;btn.textContent='Adding...';}
  var anyFailed=false;
  for(var i=0;i<ids.length;i++){var ok=await addToCartSilent(ids[i]);if(!ok)anyFailed=true;}
  if(anyFailed){
    if(btn){btn.textContent='Add Bundle';btn.disabled=false;}
    toast('Couldn\u2019t add the full bundle \u2014 please try again');
    return;
  }
  ids.forEach(function(id){
    var p=PRODUCT_CACHE[id];if(!p)return;
    if(!CART[id])CART[id]={name:p.name,price:p.prices&&p.prices.price?p.prices.price.value:0,qty:0};
    CART[id].qty++;
    CART_QTY[id]=(CART_QTY[id]||0)+1;
    refreshCartButtons(id);
  });
  if(btn){btn.textContent='Added!';btn.classList.add('added');btn.disabled=false;}
  await loadServerCart();
  updateCartBar();toast('Bundle added!');
};

function renderCoupons(){
  var rows=SECTION_DATA.coupons||[];
  if(!rows.length){hide('fp-sec-coupons');return;}
  rows=fpFreshRows('coupons',rows);
  $('fp-coupons').innerHTML=rows.map(function(c,i){
    var brand=c['Brand Name']||c['brand']||'';
    var bg=c['Brand Background']||c['brandBg']||'#0f0f0f';
    var tc=c['Brand Text Color']||c['brandText']||'#fff';
    var save=c['Savings Text']||c['save']||c['saveText']||'';
    var desc=c['Description']||c['desc']||'';
    var code=c['Coupon Code']||c['code']||'';
    var exp=c['Expiry Date']||c['expiry']||c['expires']||'';
    if(!brand||!code)return'';
    return '<div class="fp-coupon"><div class="fp-coupon-top"><span class="fp-coupon-brand" style="background:'+bg+';color:'+tc+'">'+esc(brand)+'</span><span class="fp-coupon-save">'+esc(save)+'</span></div><div class="fp-coupon-desc">'+esc(desc)+'</div><div class="fp-coupon-code-row"><span class="fp-coupon-code">'+esc(code)+'</span><button class="fp-coupon-copy-btn" id="fpc-'+i+'" onclick="fpCopyCoupon(\''+esc(code)+'\','+i+')">Copy</button></div><div class="fp-coupon-expiry">'+esc(exp)+'</div></div>';
  }).filter(Boolean).join('');
  show('fp-sec-coupons');
}
window.fpCopyCoupon=function(code,i){
  if(navigator.clipboard)navigator.clipboard.writeText(code);
  var b=$('fpc-'+i);if(b){b.textContent='Copied!';b.classList.add('copied');setTimeout(function(){b.textContent='Copy';b.classList.remove('copied');},2000);}
  toast('"'+code+'" copied!');
};

async function renderStaff(){
  if(!getSetting('show_staff_picks',true)){hide('fp-sec-staff');return;}
  var rows=SECTION_DATA.staffPicks||[];
  if(!rows.length){hide('fp-sec-staff');return;}
  rows=fpFreshRows('staffPicks',rows);
  var staff=rows.map(function(r){
    return {
      name:r['Staff Name']||'',
      title:r['Staff Title']||'',
      photo:r['Photo URL']||'',
      quote:r['Quote']||'',
      ids:parseIds(r['Product IDs']||'')
    };
  }).filter(function(s){return s.name;});
  if(!staff.length){hide('fp-sec-staff');return;}
  var allIds=[];staff.forEach(function(s){s.ids.forEach(function(id){allIds.push(id);});});
  await fetchProducts(allIds);
  var cardsHtml=staff.map(function(s){
    var prods=s.ids.map(function(id){return{id:id,p:PRODUCT_CACHE[id]};}).filter(function(x){return isShowable(x.p);});
    if(!prods.length)return'';
    return '<div class="fp-staff-card">'+
      '<div class="fp-staff-head">'+
        '<div class="fp-staff-photo">'+(s.photo?'<img src="'+esc(s.photo)+'" alt="'+esc(s.name)+'" loading="lazy">':'\ud83d\udc77')+'</div>'+
        '<div><div class="fp-staff-name">'+esc(s.name)+'</div><div class="fp-staff-title">'+esc(s.title)+'</div></div>'+
      '</div>'+
      '<div class="fp-staff-quote">'+esc(s.quote)+'</div>'+
      '<div class="fp-staff-prods">'+prods.map(function(x){
        var img=x.p.defaultImage?x.p.defaultImage.url:'';
        return '<div class="fp-staff-prod" onclick="fpQuickView('+x.id+')">'+(img?'<div class="fp-staff-prod-img"><img src="'+img+'" loading="lazy"></div>':'<div class="fp-staff-prod-img">\ud83d\udd27</div>')+'<div class="fp-staff-prod-name">'+esc((x.p.name||'').substring(0,30))+'</div></div>';
      }).join('')+'</div>'+
    '</div>';
  }).join('');
  if(!cardsHtml.trim()){hide('fp-sec-staff');return;}
  $('fp-staff').innerHTML=cardsHtml;
  show('fp-sec-staff');
}

function ytId(url){var m=url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&\s]+)/);return m?m[1]:null;}
function vimeoId(url){var m=url.match(/vimeo\.com\/(\d+)/);return m?m[1]:null;}
function renderVideos(){
  if(!getSetting('show_video_section',true)){hide('fp-sec-videos');return;}
  var rows=SECTION_DATA.videoSection||[];
  if(!rows.length){hide('fp-sec-videos');return;}
  rows=fpFreshRows('videoSection',rows);
  $('fp-videos').innerHTML=rows.map(function(r){
    var title=r['Title']||'';
    var url=r['Video URL']||'';
    var thumb=r['Thumbnail URL']||'';
    var type=(r['Video Type']||'').toLowerCase();
    if(!url||!title)return'';
    if(!thumb){
      if(type==='youtube'||url.indexOf('youtube')!==-1||url.indexOf('youtu.be')!==-1){
        var id=ytId(url);if(id)thumb='https://img.youtube.com/vi/'+id+'/hqdefault.jpg';
      }
    }
    return '<a class="fp-video-card" href="'+esc(url)+'" target="_blank" rel="noopener"><div class="fp-video-thumb">'+(thumb?'<img src="'+esc(thumb)+'" alt="'+esc(title)+'" loading="lazy">':'')+'<div class="fp-video-play">\u25b6</div></div><div class="fp-video-title">'+esc(title)+'</div></a>';
  }).filter(Boolean).join('');
  if($('fp-videos').innerHTML.trim())show('fp-sec-videos');else hide('fp-sec-videos');
}

var PLAT_ROWS=[], PLAT_GID='fp-plat-strip';
var TRADE_ROWS=[], TRADE_GID='fp-trade-strip';

var FP_CUT_CACHE={};
function fpReadyCut(url){return /\/product_images\/uploaded_images\//.test(url||'');}
function fpCutout(url){
  if(!url)return Promise.resolve('');
  if(FP_CUT_CACHE[url])return FP_CUT_CACHE[url];
  var parts=url.split('#'), src=parts[0], flags=parts[1]||'';
  var shadow=/shadow/.test(flags), trim=parseFloat((flags.match(/trimleft=([\d.]+)/)||[])[1]||0);
  var key='fp_cut_'+fpStrHash(url);
  try{var hit=JSON.parse(localStorage.getItem(key)||'null');if(hit&&Date.now()-hit.t<7*864e5)return(FP_CUT_CACHE[url]=Promise.resolve(hit.d));}catch(e){}
  FP_CUT_CACHE[url]=new Promise(function(res){
    var im=new Image();im.crossOrigin='anonymous';
    im.onload=function(){fpIdle(function(){
      var out;try{out=fpCutCanvas(im,shadow,trim);}catch(e){out=src;}
      if(out.indexOf('data:')===0){try{localStorage.setItem(key,JSON.stringify({t:Date.now(),d:out}));}catch(e){}}
      res(out);
    });};
    im.onerror=function(){res(src);};
    im.src=src;
  });
  return FP_CUT_CACHE[url];
}
var FP_IDLE_Q=[], FP_IDLE_ON=false;
function fpIdle(fn){
  FP_IDLE_Q.push(fn);if(FP_IDLE_ON)return;FP_IDLE_ON=true;
  var ric=window.requestIdleCallback||function(cb){return setTimeout(cb,30);};
  (function next(){
    if(!FP_IDLE_Q.length){FP_IDLE_ON=false;return;}
    ric(function(){var f=FP_IDLE_Q.shift();try{f();}catch(e){}next();},{timeout:1500});
  })();
}
function fpCutCanvas(im,shadow,trim){
  var sc=Math.min(1,240/Math.max(im.naturalWidth,im.naturalHeight));
  var w=Math.max(1,Math.round(im.naturalWidth*sc)), h=Math.max(1,Math.round(im.naturalHeight*sc));
  var c=document.createElement('canvas');c.width=w;c.height=h;
  var x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  var d=x.getImageData(0,0,w,h), p=d.data, n=w*h, i, j;
  function mn(i){return Math.min(p[i*4],p[i*4+1],p[i*4+2]);}
  function sat(i){return Math.max(p[i*4],p[i*4+1],p[i*4+2])-mn(i);}
  function bg(i){return p[i*4+3]<10||(shadow?(mn(i)>150&&sat(i)<22):mn(i)>232);}
  var seen=new Uint8Array(n), st=[];
  for(i=0;i<w;i++)st.push(i,(h-1)*w+i);
  for(j=0;j<h;j++)st.push(j*w,j*w+w-1);
  while(st.length){
    i=st.pop();if(seen[i]||!bg(i))continue;seen[i]=1;p[i*4+3]=0;
    var X=i%w,Y=(i/w)|0;
    if(X>0)st.push(i-1);if(X<w-1)st.push(i+1);if(Y>0)st.push(i-w);if(Y<h-1)st.push(i+w);
  }
  var lab=new Uint8Array(n), minA=Math.max(25,n*0.0015);
  function wh(i){return p[i*4+3]>0&&mn(i)>228&&sat(i)<18;}
  for(var s=0;s<n;s++){
    if(lab[s]||!wh(s))continue;
    var q=[s],reg=[];lab[s]=1;
    while(q.length){
      i=q.pop();reg.push(i);var X2=i%w,Y2=(i/w)|0;
      var nb=[X2>0?i-1:-1,X2<w-1?i+1:-1,Y2>0?i-w:-1,Y2<h-1?i+w:-1];
      for(var k=0;k<4;k++){j=nb[k];if(j>=0&&!lab[j]&&wh(j)){lab[j]=1;q.push(j);}}
    }
    if(reg.length>=minA)for(k=0;k<reg.length;k++)p[reg[k]*4+3]=0;
  }
  for(i=0;i<n;i++){
    if(p[i*4+3]===0)continue;var X3=i%w,Y3=(i/w)|0;
    if((X3>0&&p[(i-1)*4+3]===0)||(X3<w-1&&p[(i+1)*4+3]===0)||(Y3>0&&p[(i-w)*4+3]===0)||(Y3<h-1&&p[(i+w)*4+3]===0)){if(mn(i)>200)p[i*4+3]=120;}
  }
  x.putImageData(d,0,0);
  var a=w,b=h,e=0,f=0;
  for(i=0;i<n;i++)if(p[i*4+3]>0){var X4=i%w,Y4=(i/w)|0;if(X4<a)a=X4;if(Y4<b)b=Y4;if(X4>e)e=X4;if(Y4>f)f=Y4;}
  if(e<a)return c.toDataURL('image/png');
  a+=Math.round((e-a)*trim);
  var o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;
  o.getContext('2d').drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);
  return o.toDataURL('image/png');
}

async function fpStripShow(gid,ids){
  var grid=$(gid);if(!grid)return;
  delete BRAND_STRIP_STATE[gid];
  var wrap=grid.closest('.fp-scroll-wrap');
  var host=(wrap||grid).parentNode;
  if(host){var lm=host.querySelector('.fp-loadmore[data-gid="'+gid+'"]');if(lm)lm.parentNode.removeChild(lm);}
  grid.removeAttribute('data-ex');
  grid.innerHTML='<span class="fp-brow-sentinel" data-gid="'+gid+'"></span>';
  grid.scrollLeft=0;
  BRAND_STRIP_STATE[gid]={ids:ids,shown:0,brand:null,loading:false};
  await loadBrandPage(gid,BRAND_FIRST_PAINT);
  wireBrandLazyLoad();
  backgroundFillBrandStrips();
  if(typeof setupScrollArrows==='function')setupScrollArrows();
  if(typeof refreshScrollArrows==='function')refreshScrollArrows(grid);
}
function fpTabsOn(bar,i){
  [].forEach.call(bar.querySelectorAll('.fp-plat-tab'),function(t){
    var on=+t.getAttribute('data-i')===i;
    t.classList.toggle('fp-plat-on',on);t.setAttribute('aria-selected',on?'true':'false');
  });
}
function fpHexRgb(h){h=String(h||'').trim().replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var v=parseInt(h,16);return isNaN(v)?[0,0,0]:[v>>16&255,v>>8&255,v&255];}
function fpColourGap(rows){
  var left=rows.slice(),out=[];if(!left.length)return out;out.push(left.shift());
  while(left.length){
    var pv=fpHexRgb(out[out.length-1].bg),k=0;
    for(var j=0;j<left.length;j++){var c=fpHexRgb(left[j].bg);if(Math.sqrt(Math.pow(c[0]-pv[0],2)+Math.pow(c[1]-pv[1],2)+Math.pow(c[2]-pv[2],2))>120){k=j;break;}}
    out.push(left.splice(k,1)[0]);
  }
  return out;
}
function fpPlatGlide(bar,host){
  if(!bar||bar._glide)return;bar._glide=1;
  if(!bar.animate||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  host=host||bar;
  var track=document.createElement('div');track.className='pt-track';
  var cs=getComputedStyle(bar);track.style.gap=cs.columnGap||cs.gap;
  while(bar.firstChild)track.appendChild(bar.firstChild);
  bar.appendChild(track);
  bar.style.scrollBehavior='auto';
  function fit(){var c=getComputedStyle(bar);track.style.width=Math.max(0,bar.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight))+'px';}
  fit();
  var SPEED=0.035, anim=null, stopped=false, timer=0, dist=0, orig=null, tries=0;
  (function arm(){
    fit();
    if(bar.scrollWidth-bar.clientWidth<5){ if(++tries<40)setTimeout(arm,500); return; }
    orig=[].slice.call(track.children);
    orig.forEach(function(n){var c=n.cloneNode(true);c.setAttribute('aria-hidden','true');c.setAttribute('tabindex','-1');c.classList.add('fp-glide-copy');track.appendChild(c);});
    measure();
    requestAnimationFrame(start);
  })();
  function measure(){if(!orig)return;var a=orig[0],b=track.children[orig.length];dist=(a&&b)?b.offsetLeft-a.offsetLeft:0;}
  function curX(){var m=getComputedStyle(track).transform;if(!m||m==='none')return 0;try{return new DOMMatrixReadOnly(m).m41;}catch(e){return 0;}}
  function hold(){
    clearTimeout(timer);if(!anim)return;
    var x=curX();anim.cancel();anim=null;track.style.transform='';bar.scrollLeft=-x;
  }
  function start(){
    if(stopped||anim||document.hidden||dist<5)return;
    var cur=bar.scrollLeft%dist;
    bar.scrollLeft=0;
    anim=track.animate([{transform:'translateX(0px)'},{transform:'translateX('+(-dist)+'px)'}],{duration:dist/SPEED,easing:'linear',iterations:Infinity});
    anim.currentTime=cur/SPEED;
  }
  function later(){clearTimeout(timer);timer=setTimeout(start,1500);}
  var over=false;
  function enter(){over=true;hold();}
  function leave(){over=false;later();}
  host.addEventListener('mouseenter',enter,{passive:true});
  host.addEventListener('touchstart',enter,{passive:true});
  host.addEventListener('mouseleave',leave,{passive:true});
  host.addEventListener('touchend',leave,{passive:true});
  bar.addEventListener('scroll',function(){if(!anim&&!over&&!stopped)later();},{passive:true});
  bar.addEventListener('click',function(e){if(e.target.closest('.fp-plat-tab')){stopped=true;hold();}});
  var lastW=window.innerWidth;
  window.addEventListener('resize',function(){if(window.innerWidth===lastW)return;lastW=window.innerWidth;var on=!!anim;hold();fit();measure();if(on)later();});
  document.addEventListener('visibilitychange',function(){if(document.hidden)hold();else later();});
}

async function fpPlatShow(i){
  var p=PLAT_ROWS[i];if(!p)return;
  var host=$('fp-trades');if(!host)return;
  var bar=host.querySelector('.fp-plat-tabs');
  fpTabsOn(bar,i);
  await fpStripShow(PLAT_GID,p.ids);
}
window.fpPlatShow=fpPlatShow;
async function renderTrades(){
  if(!getSetting('show_battery_platforms',true)){hide('fp-sec-trades');return;}
  var rows=SECTION_DATA.shopByTrade||[];
  if(!rows.length){hide('fp-sec-trades');return;}
  rows=fpFreshRows('shopByTrade',rows);
  var host=$('fp-trades');
  if(!host)return;
  var seqOff=SECTION_SEQUENCING['shopByTrade']===false;
  var seed=seqOff?fpFreshSeed('shopByTrade'):0;
  PLAT_ROWS=rows.map(function(r,i){
    var name=(r['Trade Name']||'').trim();
    var ids=parseIds(r['Product IDs']||'');
    if(!name||!ids.length)return null;
    if(seqOff)ids=fpSeededShuffle(ids,seed+fpStrHash(name)+i);
    return {name:name,img:(r['Battery Image URL']||'').trim(),bg:r['Background Color']||'#1a1a1a',tc:r['Text Color']||'#fff',ids:ids};
  }).filter(Boolean);
  if(!PLAT_ROWS.length){hide('fp-sec-trades');return;}
  var firstIds=[];
  PLAT_ROWS.forEach(function(p){firstIds=firstIds.concat(p.ids.slice(0,BRAND_FIRST_PAINT));});
  if(firstIds.length)await fetchProducts(firstIds);
  PLAT_ROWS=PLAT_ROWS.filter(function(p){return p.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});});
  if(!PLAT_ROWS.length){hide('fp-sec-trades');return;}
  PLAT_ROWS.sort(function(a,b){return b.ids.length-a.ids.length;});
  PLAT_ROWS=fpColourGap(PLAT_ROWS);
  host.className='fp-plat';
  host.innerHTML=
    '<div class="fp-plat-tabs" role="tablist">'+PLAT_ROWS.map(function(p,i){
      return '<button type="button" role="tab" class="fp-plat-tab" data-i="'+i+'" style="--pc:'+esc(p.bg)+';--pt:'+esc(p.tc)+'" onclick="fpPlatShow('+i+')">'+
        '<span class="pt-name">'+esc(p.name)+'</span>'+(p.img?'<span class="pt-img"><img alt=""></span>':'')+'</button>';
    }).join('')+'</div>'+
    '<div class="pt-vab"><button class="fp-section-btn" onclick="fpToggleSection(\''+PLAT_GID+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="'+PLAT_GID+'" data-lead="0"><span class="fp-brow-sentinel" data-gid="'+PLAT_GID+'"></span></div>';
  var bar=host.querySelector('.fp-plat-tabs');
  PLAT_ROWS.forEach(function(p,i){
    if(!p.img)return;
    var set=function(u){if(u)[].forEach.call(bar.querySelectorAll('.fp-plat-tab[data-i="'+i+'"] img'),function(im){im.src=u;});};
    if(fpReadyCut(p.img))set(p.img);else fpCutout(p.img).then(set);
  });
  show('fp-sec-trades');
  await fpPlatShow(0);
}

function fpEnsureTradeSection(){
  if($('fp-sec-tradeDeals'))return;
  var page=document.querySelector('.flyers-page');if(!page)return;
  var d=document.createElement('div');d.className='fp-section fp-hidden';d.id='fp-sec-tradeDeals';
  d.innerHTML='<div class="fp-section-head"><span class="fp-section-title">SHOP BY TRADE</span></div><div id="fp-tradeDeals"></div>';
  page.appendChild(d);
}
async function fpTradeShow(i){
  var t=TRADE_ROWS[i];if(!t)return;
  var host=$('fp-tradeDeals');if(!host)return;
  fpTabsOn(host.querySelector('.fp-plat-tabs'),i);
  await fpStripShow(TRADE_GID,t.ids);
}
window.fpTradeShow=fpTradeShow;
async function renderTradeDeals(){
  if(!getSetting('show_trade_deals',true)){hide('fp-sec-tradeDeals');return;}
  var rows=SECTION_DATA.tradeDeals||[];
  var host=$('fp-tradeDeals');
  if(!rows.length||!host){hide('fp-sec-tradeDeals');return;}
  rows=fpFreshRows('tradeDeals',rows);
  var seqOff=SECTION_SEQUENCING['tradeDeals']===false;
  var seed=seqOff?fpFreshSeed('tradeDeals'):0;
  TRADE_ROWS=rows.map(function(r,i){
    var name=(r['Trade Name']||'').trim();
    var ids=parseIds(r['Product IDs']||'');
    if(!name||!ids.length)return null;
    if(seqOff)ids=fpSeededShuffle(ids,seed+fpStrHash(name)+i);
    var hero=parseIds(r['Hero Product IDs']||'');
    var tiles=(r['Tile Image URLs']||'').split(/\s*,\s*/).filter(Boolean).slice(0,3);
    return {name:name,ids:ids,hero:hero.length?hero.slice(0,3):ids.slice(0,3),tiles:tiles};
  }).filter(Boolean);
  if(!TRADE_ROWS.length){hide('fp-sec-tradeDeals');return;}
  var need=[];
  TRADE_ROWS.forEach(function(t){need=need.concat(t.ids.slice(0,BRAND_FIRST_PAINT),t.tiles.length?[]:t.hero);});
  await fetchProducts(need);
  TRADE_ROWS=TRADE_ROWS.filter(function(t){return t.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});});
  if(!TRADE_ROWS.length){hide('fp-sec-tradeDeals');return;}
  host.className='fp-plat';
  host.innerHTML=
    '<div class="fp-plat-tabs pt-trade" role="tablist">'+TRADE_ROWS.map(function(t,i){
      return '<button type="button" role="tab" class="fp-plat-tab pt-tr" data-i="'+i+'" onclick="fpTradeShow('+i+')">'+
        '<span class="pt-name"><small>Top tools for</small>'+esc(t.name)+'</span><span class="pt-fan"></span></button>';
    }).join('')+'</div>'+
    '<div class="pt-vab"><button class="fp-section-btn" onclick="fpToggleSection(\''+TRADE_GID+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="'+TRADE_GID+'" data-lead="0"><span class="fp-brow-sentinel" data-gid="'+TRADE_GID+'"></span></div>';
  var bar=host.querySelector('.fp-plat-tabs');
  TRADE_ROWS.forEach(function(t,i){
    var fan=bar.querySelector('.fp-plat-tab[data-i="'+i+'"] .pt-fan');
    if(t.tiles.length){
      t.tiles.forEach(function(u,k){var im=document.createElement('img');im.alt='';im.className='f'+k;im.src=u;fan.appendChild(im);});
      return;
    }
    t.hero.forEach(function(id,k){
      var p=PRODUCT_CACHE[id];var u=p&&p.defaultImage&&p.defaultImage.url;if(!u)return;
      var im=document.createElement('img');im.alt='';im.className='f'+k;fan.appendChild(im);
      fpCutout(u).then(function(c){if(c)[].forEach.call(bar.querySelectorAll('.fp-plat-tab[data-i="'+i+'"] .pt-fan img.f'+k),function(x){x.src=c;});});
    });
  });
  show('fp-sec-tradeDeals');
  await fpTradeShow(0);
}

var TAG_SECS={
  giftDeals:{title:'GIFTS',eyebrow:'Gifts',setting:'show_gift_deals',ico:'gift'},
  sawstopDeals:{title:'SAWSTOP DEALS',eyebrow:'SawStop',setting:'show_sawstop_deals',end:'sawstop_deals_section_end',ico:'tag',style:'card',links:true}
};
var TAG_ROWS={};
var FP_TAG_ICO={
  gift:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M2 9h20M12 9v12M12 9C10 5 6.5 4.5 6.5 7S10 9 12 9zM12 9c2-4 5.5-4.5 5.5-2S14 9 12 9z"/></svg>',
  tag:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>'
};
function fpEnsureTagSection(key){
  if($('fp-sec-'+key))return;
  var page=document.querySelector('.flyers-page');if(!page)return;
  var d=document.createElement('div');d.className='fp-section fp-hidden';d.id='fp-sec-'+key;
  d.innerHTML='<div class="fp-section-head"><span class="fp-section-title">'+esc(TAG_SECS[key].title)+'</span></div><div id="fp-'+key+'"></div>';
  page.appendChild(d);
}
function fpTabSlug(name){return String(name||'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
function fpTabFromUrl(key){
  try{var sp=new URLSearchParams(location.search),sec=(sp.get('section')||'').trim().toLowerCase(),tab=fpTabSlug(sp.get('tab'));
    if(!tab||(sec!==key.toLowerCase()&&sec!=='fp-sec-'+key.toLowerCase()))return -1;
    var list=TAG_ROWS[key]||[];for(var i=0;i<list.length;i++)if(fpTabSlug(list[i].name)===tab)return i;}catch(e){}
  return -1;
}
async function fpTagShow(key,i,fromClick){
  var g=(TAG_ROWS[key]||[])[i];if(!g)return;
  var host=$('fp-'+key);if(!host)return;
  fpTabsOn(host.querySelector('.fp-plat-tabs'),i);
  if(fromClick&&TAG_SECS[key]&&TAG_SECS[key].links){
    try{var sp=new URLSearchParams(location.search);sp.set('section',key);sp.set('tab',fpTabSlug(g.name));
      history.replaceState(history.state,'',location.pathname+'?'+sp.toString()+location.hash);}catch(e){}
  }
  await fpStripShow('fp-'+key+'-strip',g.ids);
}
window.fpTagShow=fpTagShow;
function fpTagLabel(key,g){
  var sec=TAG_SECS[key], ico=FP_TAG_ICO[sec.ico]||'', eb=g.eyebrow||sec.eyebrow;
  var m=String(g.name).match(/^\s*under\s+(.+)$/i);
  if(m)return '<small>'+ico+esc(eb)+' under</small><b>'+esc(m[1])+'</b>';
  return '<small>'+ico+esc(eb)+'</small><b'+(g.name.length>9?' class="pt-long"':'')+'>'+esc(g.name)+'</b>';
}
async function renderTagSection(key){
  var sec=TAG_SECS[key], sid='fp-sec-'+key, gid='fp-'+key+'-strip';
  if(!getSetting(sec.setting,true)){hide(sid);return;}
  var secEnd=sec.end?String(SETTINGS[sec.end]||'').trim():'';
  if(secEnd&&!fpRowLive({'Online End':secEnd})){hide(sid);return;}
  var rows=SECTION_DATA[key]||[];
  var host=$('fp-'+key);
  if(!rows.length||!host){hide(sid);return;}
  var list=rows.map(function(r){
    var name=(r['Trade Name']||'').trim();
    var ids=parseIds(r['Product IDs']||'');
    if(!name||!ids.length)return null;
    return {name:name,ids:ids,hero:parseIds(r['Hero Product ID']||'')[0],img:(r['Tile Image URL']||'').trim(),eyebrow:(r['Eyebrow']||'').trim(),bg:r['Background Color']||'#c8102e',tc:r['Text Color']||'#fff'};
  }).filter(Boolean);
  if(!list.length){hide(sid);return;}
  var need=[];
  list.forEach(function(g){need=need.concat(g.ids.slice(0,BRAND_FIRST_PAINT),g.hero?[g.hero]:[]);});
  await fetchProducts(need);
  list=list.filter(function(g){return g.ids.slice(0,BRAND_FIRST_PAINT).some(function(id){return isShowable(PRODUCT_CACHE[id]);});});
  TAG_ROWS[key]=list;
  if(!list.length){hide(sid);return;}
  host.className='fp-plat';
  host.innerHTML=
    '<div class="fp-plat-tabs pt-gifts" role="tablist">'+list.map(function(g,i){
      if(sec.style==='card')return '<button type="button" role="tab" class="fp-plat-tab pt-tr pt-card" data-i="'+i+'" style="--pc:'+esc(g.bg)+';--pt:'+esc(g.tc)+';--n:'+i+'" onclick="fpTagShow(\''+key+'\','+i+',true)">'+
        '<span class="pc-band">'+(FP_TAG_ICO[sec.ico]||'')+esc(g.eyebrow||sec.eyebrow)+'</span><span class="pc-body"><span class="pt-name"><b>'+esc(g.name)+'</b></span><span class="pt-img"><img alt=""></span></span></button>';
      return '<button type="button" role="tab" class="fp-plat-tab pt-tr pt-gift'+(g.name.length>9&&!/^\s*under\s/i.test(g.name)?' pt-wide':'')+'" data-i="'+i+'" style="--pc:'+esc(g.bg)+';--pt:'+esc(g.tc)+';--n:'+i+'" onclick="fpTagShow(\''+key+'\','+i+')">'+
        '<span class="pt-name">'+fpTagLabel(key,g)+'</span><span class="pt-img"><img alt=""></span></button>';
    }).join('')+'</div>'+
    '<div class="pt-vab"><button class="fp-section-btn" onclick="fpToggleSection(\''+gid+'\',this)">VIEW ALL</button></div>'+
    '<div class="fp-rich-grid" id="'+gid+'" data-lead="0"><span class="fp-brow-sentinel" data-gid="'+gid+'"></span></div>';
  var bar=host.querySelector('.fp-plat-tabs');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;io.disconnect();
      bar.classList.add('pt-enter');setTimeout(function(){bar.classList.remove('pt-enter');},list.length*110+700);},{threshold:.4});
    io.observe(bar);
  }
  list.forEach(function(g,i){
    var im=bar.querySelector('.fp-plat-tab[data-i="'+i+'"] img');
    if(g.img){im.src=g.img;return;}
    var pid=(g.hero&&isShowable(PRODUCT_CACHE[g.hero]))?g.hero:g.ids.filter(function(id){return isShowable(PRODUCT_CACHE[id]);})[0];
    var p=PRODUCT_CACHE[pid];var u=p&&p.defaultImage&&p.defaultImage.url;
    if(u)fpCutout(u).then(function(c){if(c)im.src=c;});
  });
  show(sid);
  var start=sec.links?fpTabFromUrl(key):-1;
  if(start>0){var tb=bar.querySelector('.fp-plat-tab[data-i="'+start+'"]');if(tb)bar.scrollLeft=Math.max(0,bar.scrollLeft+tb.getBoundingClientRect().left-bar.getBoundingClientRect().left-12);}
  await fpTagShow(key,start>0?start:0);
}
function renderTagSections(){
  return Object.keys(TAG_SECS).reduce(function(pr,k){return pr.then(function(){return renderTagSection(k);});},Promise.resolve());
}

function fpPageCss(){
  if($('fp-page-css'))return;
  var F='.flyers-page', T=F+' .fp-plat-tab', I='!important';
  var css=[
    F+'{background:#f2f2f0'+I+';padding-top:6px'+I+'}',
    F+'>.fp-flyer-wrap{margin-bottom:18px'+I+'}',
    F+'>.fp-section{background:#fff;border-radius:16px;margin:0 10px 18px'+I+';padding:0 0 14px'+I+';box-shadow:0 2px 10px rgba(0,0,0,.06);overflow:hidden}',
    F+' .fp-section-head{border-top:0'+I+';padding:0 var(--p,16px) 6px'+I+';margin:0 0 4px'+I+';display:flex;align-items:flex-start;justify-content:space-between}',
    F+' .fp-section-title{display:inline-block'+I+';background:#e31b23'+I+';color:#fff'+I+';padding:6px 16px'+I+';border-radius:0 0 6px 6px;box-shadow:3px 3px 0 #111;font-family:Roboto,sans-serif'+I+';font-size:20px'+I+';font-weight:700'+I+';letter-spacing:1.2px'+I+'}',
    F+' .fp-section-head .fp-section-btn{margin-top:10px'+I+'}',
    '#fp-sec-faqs .fp-section-head{padding-top:18px'+I+'}',
    '#fp-sec-faqs .fp-section-title{background:none'+I+';color:#111'+I+';box-shadow:none'+I+';border-radius:0'+I+';padding:0'+I+'}',
    F+' .fp-plat-tabs{display:flex'+I+';flex-wrap:nowrap'+I+';gap:14px'+I+';overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:10px var(--p,16px) 14px'+I+';margin:0'+I+'}',
    F+' .fp-plat-tabs::-webkit-scrollbar{display:none}',
    F+' .pt-track{display:flex;flex:0 0 auto;gap:14px;will-change:transform}',
    T+'{all:unset;box-sizing:border-box;position:relative;flex:0 0 auto;cursor:pointer;display:flex'+I+';align-items:center;justify-content:space-between;gap:10px;font-family:Roboto,sans-serif;transition:transform .2s,opacity .2s,box-shadow .2s}',
    F+' .pt-name{display:flex;flex-direction:column;line-height:1.15;font-weight:700'+I+';font-size:14px;letter-spacing:.3px;text-transform:uppercase}',
    F+' .pt-vab{display:flex;justify-content:flex-end;margin:0 var(--p,16px) 10px}',
    F+' .pt-vab .fp-section-btn{background:#fff'+I+';color:#111'+I+';border:1.5px solid #111'+I+'}',
    T+':not(.pt-tr){width:230px;height:74px;padding:6px 14px 6px 30px;margin-right:12px;border-radius:14px'+I+';border:1.5px solid color-mix(in srgb,var(--pc) 65%,#000);background:linear-gradient(150deg,color-mix(in srgb,var(--pc) 80%,#fff) 0%,var(--pc) 40%,color-mix(in srgb,var(--pc) 75%,#000) 100%);color:var(--pt,#fff);opacity:.9}',
    T+':not(.pt-tr):hover{opacity:1;transform:translateY(-2px)}',
    T+':not(.pt-tr):before{content:"";position:absolute;left:11px;top:12px;bottom:12px;width:8px;border-radius:3px;background:repeating-linear-gradient(to top,var(--pt,#fff) 0 12%,transparent 12% 20%);opacity:.35}',
    T+':not(.pt-tr):after{content:"";position:absolute;right:-11px;top:50%;width:9px;height:30px;margin-top:-15px;background:color-mix(in srgb,var(--pc) 75%,#000);border:1.5px solid color-mix(in srgb,var(--pc) 65%,#000);border-left:0;border-radius:0 6px 6px 0}',
    T+':not(.pt-tr).fp-plat-on{opacity:1;border-color:#fff;box-shadow:0 0 0 2px var(--pc),0 0 8px color-mix(in srgb,var(--pc) 45%,transparent)}',
    T+':not(.pt-tr).fp-plat-on:before{opacity:1;animation:fpCharge 1.4s steps(5) infinite}',
    T+':not(.pt-tr).fp-plat-on:after{background:#fff;border-color:#fff}',
    '@keyframes fpCharge{0%{clip-path:inset(100% 0 0 0)}100%{clip-path:inset(0 0 0 0)}}',
    F+' .pt-img{flex:0 0 80px;width:80px;height:54px;display:flex;align-items:center;justify-content:center}',
    F+' .pt-img img{width:100%'+I+';height:100%'+I+';object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.4));transition:transform .3s}',
    T+':hover .pt-img img{transform:scale(1.06)}',
    T+'.pt-tr{width:230px;height:74px;padding:0 8px 0 14px;gap:4px;border-radius:14px'+I+';border:1px solid #e4e2dd;background:#f4f3f0;color:#111;overflow:hidden}',
    T+'.pt-tr:hover{transform:translateY(-2px)}',
    T+'.pt-tr.fp-plat-on{background:#1c1c1c;border-color:#1c1c1c;box-shadow:0 8px 20px rgba(0,0,0,.18)}',
    F+' .pt-tr .pt-name{font-size:15px;font-weight:900'+I+';color:#111;letter-spacing:.2px;line-height:1.05}',
    F+' .pt-tr .pt-name small{display:block;font-size:8.5px;letter-spacing:1.4px;font-weight:800;color:#e31b23;margin-bottom:3px}',
    F+' .pt-tr.fp-plat-on .pt-name{color:#fff}',
    F+' .pt-tr.fp-plat-on .pt-name small{color:#ff6b70}',
    F+' .pt-fan{flex:0 0 104px;display:flex;align-items:center;justify-content:flex-end;gap:1px}',
    F+' .pt-fan img{width:34px'+I+';height:48px'+I+';object-fit:contain;filter:drop-shadow(0 5px 6px rgba(0,0,0,.28));transition:transform .35s}',
    T+'.pt-tr:hover .pt-fan img{transform:translateY(-3px)}',
    T+'.pt-gift{background:var(--pc)'+I+';border:0'+I+';border-radius:6px'+I+';box-shadow:none'+I+';color:var(--pt);padding:0 10px 0 40px;opacity:.72;'+
      'clip-path:polygon(26px 0,100% 0,100% 100%,26px 100%,0 50%)}',
    T+'.pt-gift:before{content:"";position:absolute;left:15px;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:#fff}',
    T+'.pt-gift{transform-origin:20px 50%;transition:opacity .2s,transform .25s}',
    T+'.pt-gift:hover{opacity:1;transform:translateY(-3px);animation:fpTagSwing .9s ease-out}',
    T+'.pt-gift.fp-plat-on{opacity:1;transform:translateY(-3px)}',
    T+'.pt-gift:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.38) 50%,transparent 62%);transform:translateX(-130%)}',
    T+'.pt-gift.fp-plat-on:after{animation:fpTagShine 3.2s ease-in-out infinite}',
    T+'.pt-gift:hover:after{animation:fpTagShine .9s ease-out}',
    T+'.pt-gift:hover .pt-img img{transform:scale(1.14) rotate(-5deg)}',
    F+' .pt-gifts.pt-enter .pt-gift{animation:fpTagIn .55s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(var(--n,0)*110ms)}',
    T+'.pt-card{flex-direction:column'+I+';align-items:stretch'+I+';justify-content:flex-start'+I+';gap:0'+I+';padding:0'+I+';width:230px;height:86px;background:#fff'+I+';border:1.5px solid #d6d6d6'+I+';border-radius:12px'+I+';overflow:hidden;opacity:.86;transition:transform .25s,box-shadow .25s,opacity .2s,border-color .2s}',
    T+'.pt-card:hover{opacity:1;transform:translateY(-3px);box-shadow:0 8px 18px rgba(0,0,0,.14)}',
    T+'.pt-card.fp-plat-on{opacity:1;background:#fff'+I+';border:2px solid var(--pc)'+I+';transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.18)}',
    F+' .pc-band{display:flex;align-items:center;justify-content:center;gap:5px;flex:0 0 auto;background:var(--pc);color:var(--pt);font-size:12px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;padding:4px 0}',
    F+' .pc-body{flex:1;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 8px 0 12px}',
    F+' .pt-card .pt-name,'+F+' .pt-card.fp-plat-on .pt-name{color:#1a1a1a'+I+';font-size:14px;font-weight:900'+I+';line-height:1.1;text-shadow:none}',
    F+' .pt-card .pt-name b{font-size:15px;font-weight:900'+I+';letter-spacing:.2px}',
    F+' .pt-card .pt-img{flex:0 0 72px;width:72px;height:52px}',
    T+'.pt-card:hover .pt-img img{transform:scale(1.12)}',
    T+'.pt-card:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.45) 50%,transparent 62%);transform:translateX(-130%)}',
    T+'.pt-card.fp-plat-on:after{animation:fpTagShine 3.2s ease-in-out infinite}',
    T+'.pt-card:hover:after{animation:fpTagShine .9s ease-out}',
    F+' .pt-gifts.pt-enter .pt-card{animation:fpTagIn .55s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(var(--n,0)*110ms)}',
    '@keyframes fpTagSwing{0%{transform:translateY(-3px) rotate(0)}22%{transform:translateY(-4px) rotate(-6deg)}48%{transform:translateY(-4px) rotate(4deg)}72%{transform:translateY(-3px) rotate(-2deg)}100%{transform:translateY(-3px) rotate(0)}}',
    '@keyframes fpTagShine{0%,55%{transform:translateX(-130%)}100%{transform:translateX(130%)}}',
    '@keyframes fpTagIn{0%{opacity:0;transform:translateY(-22px) rotate(-8deg)}100%{transform:none}}',
    '@media(prefers-reduced-motion:reduce){'+T+'.pt-gift,'+T+'.pt-gift:after,'+T+'.pt-gift:hover,'+T+'.pt-gift:hover:after,'+F+' .pt-gifts.pt-enter .pt-gift{animation:none'+I+'}}',
    F+' .pt-gift .pt-name,'+F+' .pt-gift.fp-plat-on .pt-name{color:var(--pt);text-shadow:0 1px 2px rgba(0,0,0,.25)}',
    F+' .pt-gift .pt-name small,'+F+' .pt-gift.fp-plat-on .pt-name small{display:flex;align-items:center;gap:4px;color:var(--pt);opacity:.9;font-size:9.5px;letter-spacing:1.3px;margin-bottom:2px}',
    F+' .pt-gift .pt-name b{font-size:28px;font-weight:900;line-height:1;letter-spacing:.5px}',
    F+' .pt-gift .pt-img{flex:0 0 78px;width:78px;height:60px}',
    F+' .pt-gift .pt-name b.pt-long{font-size:17px;line-height:1.05;max-width:150px;white-space:normal}',
    T+'.pt-gift.pt-wide{width:290px}',
    '@media(max-width:600px){'+
      F+'{width:100vw'+I+';max-width:100vw'+I+';margin-left:calc(50% - 50vw)'+I+';margin-right:0'+I+'}'+
      F+'>.fp-section{margin:0 8px 14px'+I+'}'+
      F+'>.fp-flyer-wrap{margin-bottom:14px'+I+'}'+
      F+' .fp-section-title{font-size:15px'+I+';padding:5px 12px'+I+';letter-spacing:.6px'+I+'}'+
      F+' .fp-plat-tabs{gap:10px'+I+';padding-left:14px'+I+';padding-right:14px'+I+'}'+
      F+' .pt-track{gap:10px}'+
      T+':not(.pt-tr){width:190px;height:62px;padding-left:26px}'+
      F+' .pt-img{flex-basis:62px;width:62px;height:44px}'+
      T+':not(.pt-tr) .pt-name{font-size:12.5px}'+
      T+'.pt-tr{width:190px;height:62px;padding:0 6px 0 12px}'+
      F+' .pt-tr .pt-name{font-size:13.5px}'+
      F+' .pt-fan{flex-basis:84px}'+
      F+' .pt-fan img{width:27px'+I+';height:40px'+I+'}'+
      F+' .pt-gift .pt-name b{font-size:23px}'+
      F+' .pt-gift .pt-name b.pt-long{font-size:14px;max-width:120px}'+
      T+'.pt-gift.pt-wide{width:236px}'+
      T+'.pt-card{width:200px;height:78px}'+
      F+' .pt-card .pt-name b{font-size:13px}'+
      F+' .pt-card .pt-img{flex-basis:58px;width:58px;height:44px}'+
      T+'.pt-gift{padding-left:34px;clip-path:polygon(22px 0,100% 0,100% 100%,22px 100%,0 50%)}'+
      T+'.pt-gift:before{left:12px;width:8px;height:8px;margin-top:-4px}'+
      F+' .pt-gift .pt-img{flex-basis:60px;width:60px;height:46px}'+
      T+':not(.pt-tr){width:calc((100vw - 60px)/2.45);height:58px;padding:4px 6px 4px 20px;gap:4px;margin-right:10px}'+
      T+':not(.pt-tr):before{left:8px;top:11px;bottom:11px;width:6px}'+
      T+':not(.pt-tr):after{right:-9px;width:7px;height:24px;margin-top:-12px}'+
      T+':not(.pt-tr) .pt-name{font-size:11px;letter-spacing:.1px}'+
      T+':not(.pt-tr) .pt-img{flex-basis:42px;width:42px;height:38px}'+
      T+'.pt-gift,'+T+'.pt-gift.pt-wide{width:calc((100vw - 48px)/2.4);height:58px;padding:0 6px 0 28px;gap:2px}'+
      F+' .pt-gift .pt-name small{font-size:8px;letter-spacing:.3px;gap:3px;white-space:nowrap}'+
      F+' .pt-gift .pt-name small svg{display:none}'+
      F+' .pt-gift .pt-name{min-width:0;flex:1 1 auto}'+
      F+' .pt-gift .pt-img,'+F+' .pt-card .pt-img{flex-shrink:0}'+
      F+' .pt-gift .pt-name b{font-size:19px}'+
      F+' .pt-gift .pt-name b.pt-long{font-size:11.5px;max-width:none}'+
      F+' .pt-gift .pt-img{flex-basis:36px;width:36px;height:34px}'+
      T+'.pt-tr:not(.pt-gift):not(.pt-card){width:calc((100vw - 48px)/2.4);height:58px;padding:0 4px 0 10px;gap:2px}'+
      F+' .pt-tr:not(.pt-gift):not(.pt-card) .pt-name{font-size:11.5px;min-width:0;flex:1 1 auto}'+
      F+' .pt-tr .pt-name small{font-size:7.5px;letter-spacing:.8px;margin-bottom:2px}'+
      F+' .pt-fan{flex:0 0 32px}'+
      F+' .pt-fan img{width:30px'+I+';height:40px'+I+'}'+
      F+' .pt-fan img.f1,'+F+' .pt-fan img.f2{display:none'+I+'}'+
      T+'.pt-card{width:calc((100vw - 48px)/2.4);height:72px}'+
      F+' .pc-band{font-size:10px;letter-spacing:.8px;padding:3px 0;gap:3px}'+
      F+' .pc-body{padding:0 4px 0 8px;gap:3px}'+
      F+' .pt-card .pt-name b{font-size:11px}'+
      F+' .pt-card .pt-img{flex-basis:40px;width:40px;height:36px}'+
    '}'
  ].join('\n');
  var st=document.createElement('style');st.id='fp-page-css';st.textContent=css;
  document.head.appendChild(st);
  var fp=document.querySelector('.flyers-page'), pg=fp&&fp.closest('.page');
  if(pg)pg.style.marginTop='8px';
  if(fp)fp.style.setProperty('padding-top','0','important');
}

var SECTION_VISITOR_COUNT = {};
var SECTION_SEQUENCING = {};
var SECTION_ROTATE_DAYS = {};
var SECTION_ID_TO_DOM = {
  flyerTabs:'fp-flyer-tabs-wrap',
  dealOfDay:'fp-sec-dod',
  recentlyViewed:'fp-sec-recent',
  countdown:'fp-sec-countdown',
  flashSales:'fp-sec-flashSales',
  priceDrop:'fp-sec-priceDrop',
  bogo:'fp-sec-bogo',
  hotDeals:'fp-sec-hotDeals',
  under99:'fp-sec-under99',
  freeKit:'fp-sec-freeKit',
  freeBattery:'fp-sec-freeBattery',
  atlasExclusive:'fp-sec-atlasExclusive',
  lastChance:'fp-sec-lastChance',
  shopByBrand:'fp-sec-shopByBrand-wrap',
  trendingProducts:'fp-sec-trendingProducts',
  trendingDeals:'fp-sec-trendingDeals',
  newFeatured:'fp-sec-newFeatured',
  topSearched:'fp-sec-topSearched',
  bundles:'fp-sec-bundles',
  shopByTrade:'fp-sec-trades',
  staffPicks:'fp-sec-staff',
  videoSection:'fp-sec-videos',
  coupons:'fp-sec-coupons',
  monthlyFlyer:'fp-sec-monthlyFlyer',
  holidayFlyer:'fp-sec-holidayFlyer',
  batteryBonanza:'fp-sec-batteryBonanza',
  makitaDeals:'fp-sec-makitaDeals',
  endingSoon:'fp-sec-ending',
  toolStorage:'fp-sec-toolStorage',
  makitaKits:'fp-sec-makitaKits',
  stihlSaws:'fp-sec-stihlSaws',
  dewaltKits:'fp-sec-dewaltKits',
  milwaukeeKits:'fp-sec-milwaukeeKits',
  festoolKits:'fp-sec-festoolKits',
  hoseKits:'fp-sec-hoseKits',
  bonusGoods:'fp-sec-bonusGoods',
  tradeDeals:'fp-sec-tradeDeals',
  dewaltBF:'fp-sec-dewaltBF',
  giftDeals:'fp-sec-giftDeals',
  sawstopDeals:'fp-sec-sawstopDeals'
};
var SECTION_ID_ALIAS = {
  bareToolDeals:'priceDrop',
  seasonalDeals:'bogo',
  over20Off:'dealOfDay',
  outdoorPower:'trendingProducts',
  framingTools:'topSearched',
  tapeMeasures:'newFeatured',
  top100Sellers:'atlasExclusive',
  batteryPlatforms:'shopByTrade'
};
for(var _al in SECTION_ID_ALIAS){SECTION_ID_TO_DOM[_al]=SECTION_ID_TO_DOM[SECTION_ID_ALIAS[_al]];}
function fpSectionKey(id){return SECTION_ID_ALIAS[id]||id;}
function fpResolveSectionDom(){
  for(var a in SECTION_ID_ALIAS){
    var old=SECTION_ID_ALIAS[a],oldDom=SECTION_ID_TO_DOM[old],newDom='fp-sec-'+a;
    if(!document.getElementById(oldDom)&&document.getElementById(newDom)){SECTION_ID_TO_DOM[old]=newDom;SECTION_ID_TO_DOM[a]=newDom;}
  }
}
var SECTION_NAME_TO_DOM = {};

function applySectionOrder(){
  fpResolveSectionDom();
  var rows=SECTION_DATA.sectionOrder||[];
  if(!rows.length){console.log('[Atlas Flyers] No Section Order data \u2014 using default DOM order');return;}

  var entries=rows.map(function(r){
    var id=fpSectionKey((r['Section ID']||r['sectionId']||r['section_id']||'').trim());
    var name=(r['Display Name']||r['displayName']||r['name']||'').trim();
    var order=parseFloat(r['Order']||r['order']||0);
    var active=(r['Active']||r['active']||'yes').toString().toLowerCase();
    var svc=(r['Show Visitor Count']||r['showVisitorCount']||r['show_visitor_count']||'').toString().toLowerCase().trim();
    SECTION_VISITOR_COUNT[id]=(svc==='yes'||svc==='true');
    var seq=(r['Sequencing']||r['sequencing']||'').toString().toLowerCase().trim();
    SECTION_SEQUENCING[id]=!(seq==='off'||seq==='no'||seq==='false'||seq==='0');
    var rot=parseInt(r['Rotation Days']||r['rotationDays']||r['rotation_days']||'',10);
    if(isNaN(rot)||rot<1)rot=1; if(rot>10)rot=10;
    SECTION_ROTATE_DAYS[id]=rot;
    return {id:id,name:name,order:isNaN(order)?9999:order,active:active!=='no'&&active!=='false'};
  }).filter(function(e){return e.id;});
  entries.sort(function(a,b){return a.order-b.order;});

  var page=document.querySelector('.flyers-page');
  if(!page)return;
  var faqsSection=document.getElementById('fp-sec-faqs');
  var cartBar=document.querySelector('.fp-cart-bar');
  var pad=page.querySelector('.fp-pad');

  var fragment=document.createDocumentFragment();

  var bannerRows=SECTION_DATA.promoBanners||[];
  var bannerById={};
  bannerRows.forEach(function(b){
    var bid=(b['Banner ID']||b['bannerId']||b['id']||'').trim();
    if(bid)bannerById[bid.toLowerCase()]=b;
  });

  Object.values(SECTION_ID_TO_DOM).concat(['fp-sec-clearance','fp-sec-newArrivals']).forEach(function(domId){
    var el=document.getElementById(domId);
    if(el)el.classList.add('fp-hidden');
  });
  document.querySelectorAll('.fp-promo-banner').forEach(function(b){b.remove();});

  entries.forEach(function(e){
    if(!e.active)return;

    if(e.id.toLowerCase().indexOf('banner:')===0){
      var bid=e.id.substring(7).toLowerCase().trim();
      var b=bannerById[bid];
      if(!b)return;
      if(!trueish(b['Active']))return;
      var img=b['Image URL']||b['imageUrl']||'';
      if(!img)return;
      var link=b['Link URL']||b['linkUrl']||'#';
      var alt=b['Alt Text']||b['altText']||b['Banner Name']||e.name||'';
      var a=document.createElement('a');
      a.className='fp-promo-banner';
      a.href=link;
      a.innerHTML='<img src="'+esc(img)+'" alt="'+esc(alt)+'" loading="lazy">';
      fragment.appendChild(a);
      return;
    }

    var domId=SECTION_ID_TO_DOM[e.id];
    if(!domId)return;
    var el=document.getElementById(domId);
    if(!el)return;
    if(e.name){
      var titleEl=el.querySelector('.fp-section-title');
      if(titleEl)titleEl.textContent=e.name;
      SECTION_NAME_TO_DOM[e.name.toLowerCase().replace(/\s+/g,' ').trim()]=domId;
    }
    var pgrid=el.querySelector('[data-section]');
    if(pgrid){
      var sk=fpSectionKey(pgrid.getAttribute('data-section'));
      if(!(SECTION_DATA[sk]&&SECTION_DATA[sk].length)){
        fragment.appendChild(el);
        return;
      }
    }
    var customDataKey={ 'fp-sec-trades':'shopByTrade', 'fp-sec-tradeDeals':'tradeDeals', 'fp-sec-giftDeals':'giftDeals', 'fp-sec-sawstopDeals':'sawstopDeals', 'fp-sec-coupons':'coupons', 'fp-sec-videos':'videoSection' }[domId];
    if(customDataKey){
      if(!(SECTION_DATA[customDataKey]&&SECTION_DATA[customDataKey].length)){
        fragment.appendChild(el);
        return;
      }
    }
    el.classList.remove('fp-hidden');
    fragment.appendChild(el);
  });

  if(faqsSection){
    page.insertBefore(fragment,faqsSection);
  }else if(pad){
    page.insertBefore(fragment,pad);
  }else{
    page.appendChild(fragment);
  }

  console.log('[Atlas Flyers] Section order applied: '+entries.filter(function(e){return e.active;}).length+' active sections');
}

window.fpTrackRecent=function(pid){
  if(!getSetting('show_recently_viewed',true))return;
  RECENT=RECENT.filter(function(x){return x!==pid;});
  RECENT.unshift(pid);
  RECENT=RECENT.slice(0,10);
  try{localStorage.setItem('fp_recent',JSON.stringify(RECENT));}catch(e){}
};
async function renderRecent(){
  if(!getSetting('show_recently_viewed',true)||!RECENT.length){hide('fp-sec-recent');return;}
  await fetchProducts(RECENT);
  var recentIds=SECTION_SEQUENCING['recentlyViewed']===false?fpSeededShuffle(RECENT,fpFreshSeed('recentlyViewed')):RECENT;
  var html=recentIds.map(function(id){
    var p=PRODUCT_CACHE[id];
    if(!isShowable(p))return'';
    return richCard(p,{showTag:false,_sectionKey:'recentlyViewed'});
  }).filter(Boolean).join('');
  if(html.trim()){
    $('fp-recent').innerHTML=html;
    show('fp-sec-recent');
    if(typeof setupScrollArrows==='function')setupScrollArrows();
  }else{hide('fp-sec-recent');}
}

window.fpToggleWish=function(ev,pid,el){
  ev.preventDefault();ev.stopPropagation();
  if(WISHLIST[pid]){delete WISHLIST[pid];el.classList.remove('active');el.dataset.tooltip='Add to Wishlist';toast('Removed from wishlist');}
  else{WISHLIST[pid]=Date.now();el.classList.add('active');el.dataset.tooltip='Remove from Wishlist';toast('Added to wishlist');}
  try{localStorage.setItem('fp_wishlist',JSON.stringify(WISHLIST));}catch(e){}
};

window.fpQuickView=async function(pid){
  if(!getSetting('enable_quick_view',true)){return;}
  fpTrackRecent(pid);
  var modal=$('fp-modal');var c=$('fp-modal-content');
  c.innerHTML='<div style="padding:40px;text-align:center;color:#999">Loading...</div>';
  modal.classList.add('open');
  document.body.style.overflow='hidden';
  await fetchProducts([pid]);
  var p=PRODUCT_CACHE[pid];if(!p){c.innerHTML='<p style="padding:20px">Product not available.</p>';return;}
  if(!isShowable(p)){c.innerHTML='<div style="padding:30px 20px;text-align:center"><div style="font-size:16px;font-weight:700;margin-bottom:6px">'+esc(cleanName(p.name,p.sku))+'</div><p style="font-size:13px;color:#777">This item is no longer available.</p><a class="fp-modal-view" href="'+esc(p.path||'#')+'">View product page \u2192</a></div>';return;}
  var pr=p.prices&&p.prices.price?p.prices.price.value:null;
  var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
  var rp=p.prices&&p.prices.retailPrice?p.prices.retailPrice.value:null;
  var qvCurrent=pr,qvWas=null,qvPct=0,qvHasDiscount=false;
  if(sl&&pr&&sl<pr){qvCurrent=sl;qvWas=pr;qvPct=Math.round((1-sl/pr)*100);qvHasDiscount=true;}
  else if(rp&&pr&&rp>pr){qvCurrent=pr;qvWas=rp;qvPct=Math.round((1-pr/rp)*100);qvHasDiscount=true;}
  var img=p.defaultImage?p.defaultImage.url:'';
  var allImgs=[];
  if(p.images&&p.images.edges){
    p.images.edges.forEach(function(e){
      if(e.node&&e.node.url)allImgs.push({url:e.node.url,alt:e.node.altText||p.name});
    });
  }
  allImgs.sort(function(a,b){return (b.url===img?1:0)-(a.url===img?1:0);});
  if(!allImgs.length&&img)allImgs.push({url:img,alt:p.name});
  var descPlain=p.description?p.description.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim():'';
  var descIsLong=descPlain.length>150;
  var descTeaser=descIsLong?descPlain.substring(0,150):descPlain;
  MODAL_DESC=descIsLong?sanitizeDesc(p.description):'';
  var galleryHtml='';
  if(allImgs.length>1){
    var slidesHtml=allImgs.map(function(im,idx){return '<div class="fp-modal-slide'+(idx===0?' active':'')+'" data-idx="'+idx+'"><img src="'+esc(im.url)+'" alt="'+esc(im.alt)+'"></div>';}).join('');
    var dotsHtml=allImgs.map(function(im,idx){return '<span class="fp-modal-dot'+(idx===0?' active':'')+'" data-idx="'+idx+'" onclick="fpModalGoto('+idx+')"></span>';}).join('');
    var thumbsHtml=allImgs.map(function(im,idx){return '<div class="fp-modal-thumb'+(idx===0?' active':'')+'" data-idx="'+idx+'" onclick="fpModalGoto('+idx+')"><img src="'+esc(im.url)+'" alt=""></div>';}).join('');
    galleryHtml='<div class="fp-modal-img fp-modal-gallery" id="fp-modal-gallery">'+
      '<div class="fp-modal-slides" id="fp-modal-slides">'+slidesHtml+'</div>'+
      '<button class="fp-modal-arrow fp-modal-arrow-prev" onclick="fpModalPrev()" aria-label="Previous">\u2039</button>'+
      '<button class="fp-modal-arrow fp-modal-arrow-next" onclick="fpModalNext()" aria-label="Next">\u203a</button>'+
      '<div class="fp-modal-dots">'+dotsHtml+'</div>'+
    '</div>'+
    '<div class="fp-modal-thumbs">'+thumbsHtml+'</div>';
  } else {
    galleryHtml='<div class="fp-modal-img">'+(img?'<img src="'+img+'" alt="'+esc(p.name)+'">':'\ud83d\udd27')+'</div>';
  }
  window._fpModalImgCount=allImgs.length;
  window._fpModalImgIdx=0;
  var modalBrand=getBrandFromProduct(p)||null;
  var modalBrandLabel=modalBrand?modalBrand.name:'';
  var modalBrandBg='#ffffff';
  var modalBrandTc='#0f0f0f';
  var modalBrandBorder=';border:1px solid #ddd';
  c.innerHTML=galleryHtml+
    '<div class="fp-modal-brand-row">'+
      (modalBrandLabel?'<span class="fp-modal-brand-badge" style="background:'+modalBrandBg+';color:'+modalBrandTc+modalBrandBorder+'">'+esc(modalBrandLabel)+'</span>':'')+
      '<span class="fp-modal-sku">SKU# '+esc(p.sku||p.entityId)+'</span>'+
    '</div>'+
    '<div class="fp-modal-name">'+esc(cleanName(p.name,p.sku))+'</div>'+
    '<div class="fp-modal-prices"><div class="fp-modal-sale">$'+(qvCurrent?qvCurrent.toFixed(2):'?')+'</div>'+(qvHasDiscount?'<div class="fp-modal-was">$'+qvWas.toFixed(2)+'</div><div class="fp-modal-off">'+qvPct+'% Off</div>':'')+'</div>'+
    (descPlain?'<div class="fp-modal-desc" id="fp-modal-desc" data-teaser="'+esc(descTeaser)+'" style="font-size:13px;color:#555;line-height:1.5;margin-bottom:10px">'+esc(descTeaser)+(descIsLong?'\u2026 <a href="#" class="fp-modal-readmore" onclick="fpToggleDesc(event)">Read more</a>':'')+'</div>':'')+
    '<div class="fp-modal-actions">'+
      (isPurchasable(p)
        ? '<div class="fp-modal-qty"><button class="fp-modal-qty-btn" onclick="fpQtyChg(-1)">\u2212</button><div class="fp-modal-qty-val" id="fp-qty">1</div><button class="fp-modal-qty-btn" onclick="fpQtyChg(1)">+</button></div>'+
          '<button type="button" class="fp-modal-add'+(inCartLabel(pid)?' added':'')+'" id="fp-modal-add" onclick="fpModalAdd('+pid+','+qvCurrent+',\''+esc((cleanName(p.name,p.sku)||'').replace(/\\/g,'').replace(/\'/g,"&#39;"))+'\')">'+(inCartLabel(pid)||((p.availabilityV2&&p.availabilityV2.status)==='Preorder'?'PRE ORDER NOW':'Add to Cart'))+'</button>'
        : '<button type="button" class="fp-modal-add fp-rich-notify" onclick="fpNotifyMe('+pid+',this)">Notify Me</button>')+
    '</div>'+
    '<a class="fp-modal-view" href="'+esc(p.path||'#')+'">View full product details \u2192</a>';
  var gal=document.getElementById('fp-modal-slides');
  if(gal){
    var sx=0,sy=0,swiping=false;
    gal.addEventListener('touchstart',function(e){
      var t=e.changedTouches[0];sx=t.clientX;sy=t.clientY;swiping=true;
    },{passive:true});
    gal.addEventListener('touchend',function(e){
      if(!swiping)return;swiping=false;
      var t=e.changedTouches[0];
      var dx=t.clientX-sx,dy=t.clientY-sy;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
        if(dx<0)fpModalNext();else fpModalPrev();
      }
    },{passive:true});
  }
};
window.fpModalGoto=function(idx){
  var slides=document.querySelectorAll('#fp-modal-slides .fp-modal-slide');
  var dots=document.querySelectorAll('#fp-modal-gallery .fp-modal-dot');
  var thumbs=document.querySelectorAll('.fp-modal-thumb');
  if(!slides.length)return;
  idx=((idx%slides.length)+slides.length)%slides.length;
  slides.forEach(function(s,i){s.classList.toggle('active',i===idx);});
  dots.forEach(function(d,i){d.classList.toggle('active',i===idx);});
  thumbs.forEach(function(t,i){t.classList.toggle('active',i===idx);});
  window._fpModalImgIdx=idx;
  var ts=document.querySelector('#fp-modal-slides');if(ts)ts.style.transform='translateX(-'+(idx*100)+'%)';
};
window.fpModalNext=function(){fpModalGoto((window._fpModalImgIdx||0)+1);};
window.fpModalPrev=function(){fpModalGoto((window._fpModalImgIdx||0)-1);};
window.fpToggleDesc=function(ev){
  if(ev){ev.preventDefault();ev.stopPropagation();}
  var el=document.getElementById('fp-modal-desc');if(!el)return;
  var expanded=el.getAttribute('data-expanded')==='1';
  var teaser=el.getAttribute('data-teaser')||'';
  function dec(s){var t=document.createElement('textarea');t.innerHTML=s;return t.value;}
  function escTxt(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  if(expanded){
    el.classList.remove('fp-modal-desc-expanded');
    el.innerHTML=escTxt(dec(teaser))+'\u2026 <a href="#" class="fp-modal-readmore" onclick="fpToggleDesc(event)">Read more</a>';
    el.setAttribute('data-expanded','0');
  }else{
    el.classList.add('fp-modal-desc-expanded');
    el.innerHTML=(MODAL_DESC||escTxt(dec(teaser)))+'<a href="#" class="fp-modal-readmore" onclick="fpToggleDesc(event)" style="display:inline-block;margin-top:8px">Show less</a>';
    el.setAttribute('data-expanded','1');
  }
};

window.fpCloseModal=function(){$('fp-modal').classList.remove('open');document.body.style.overflow='';};
window.fpQtyChg=function(d){var el=$('fp-qty');var v=parseInt(el.textContent)||1;v=Math.max(1,v+d);el.textContent=v;};
window.fpModalAdd=async function(pid,price,name){
  var btn=$('fp-modal-add');var qty=parseInt($('fp-qty').textContent)||1;
  btn.disabled=true;btn.textContent='Adding...';
  var anyFailed=false;
  for(var i=0;i<qty;i++){var ok=await addToCartSilent(pid);if(!ok)anyFailed=true;}
  if(anyFailed){
    btn.textContent='Add to Cart';btn.disabled=false;
    toast('Couldn\u2019t add to cart \u2014 item may be unavailable');
    return;
  }
  if(!CART[pid])CART[pid]={name:name,price:price,qty:0};
  CART[pid].qty+=qty;
  CART_QTY[pid]=(CART_QTY[pid]||0)+qty;
  refreshCartButtons(pid);
  btn.textContent=inCartLabel(pid)||'Added!';btn.classList.add('added');btn.disabled=false;
  await loadServerCart();
  updateCartBar();toast(qty+' added to cart');
  setTimeout(fpCloseModal,800);
};
async function fpMultiQuickView(ids,title){
  var modal=$('fp-modal');var c=$('fp-modal-content');
  c.innerHTML='<div style="padding:40px;text-align:center;color:#999">Loading...</div>';
  modal.classList.add('open');document.body.style.overflow='hidden';
  await fetchProducts(ids);
  var items=ids.map(function(id){return PRODUCT_CACHE[id];}).filter(isShowable);
  if(!items.length){c.innerHTML='<h3 style="margin-bottom:14px;font-size:18px">'+esc(title)+'</h3><p style="font-size:13px;color:#777;padding:8px">These items are currently sold out.</p>';return;}
  c.innerHTML='<h3 style="margin-bottom:14px;font-size:18px">'+esc(title)+'</h3>'+items.map(function(p){
    var pr=p.prices&&p.prices.price?p.prices.price.value:null;
    var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
    var os=sl&&sl<pr;
    var img=p.defaultImage?p.defaultImage.url:'';
    return '<a href="'+esc(p.path||'#')+'" style="display:flex;gap:10px;padding:8px;border-bottom:1px solid #eee;text-decoration:none;color:inherit">'+
      '<div style="width:60px;height:60px;background:#f7f7f5;border-radius:6px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0">'+(img?'<img src="'+img+'" style="width:100%;height:100%;object-fit:contain;padding:4px">':'\ud83d\udd27')+'</div>'+
      '<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600">'+esc(cleanName(p.name,p.sku).substring(0,60))+'</div><div style="font-size:14px;font-weight:700;margin-top:2px">$'+(os?sl.toFixed(2):pr?pr.toFixed(2):'?')+'</div></div>'+
    '</a>';
  }).join('');
}

var CART_TOTAL_QTY=0;
var CART_TOTAL_AMT=0;
async function loadServerCart(){
  CART_QTY={};CART_TOTAL_QTY=0;CART_TOTAL_AMT=0;
  try{
    var r=await fetch('/api/storefront/carts',{credentials:'same-origin'});
    if(!r.ok)return;
    var carts=await r.json();
    if(!carts||!carts.length)return;
    var cart=carts[0];
    var li=cart.lineItems||{};
    var all=(li.physicalItems||[]).concat(li.digitalItems||[]);
    all.forEach(function(item){
      var pid=item.productId;
      if(pid==null)return;
      var q=item.quantity||0;
      CART_QTY[pid]=(CART_QTY[pid]||0)+q;
      CART_TOTAL_QTY+=q;
      CART_TOTAL_AMT+=(item.extendedSalePrice!=null?item.extendedSalePrice:(item.salePrice||item.listPrice||0)*q);
    });
    if(cart.cartAmount!=null)CART_TOTAL_AMT=cart.cartAmount;
    else if(cart.baseAmount!=null)CART_TOTAL_AMT=cart.baseAmount;
  }catch(e){ }
}
function inCartLabel(id){
  var q=CART_QTY[id];
  return q>0?('\u2713 IN CART ('+q+')'):null;
}
function refreshCartButtons(id){
  var lbl=inCartLabel(id);
  document.querySelectorAll('.fp-rich-add[data-pid="'+id+'"],.fp-cd-add[data-pid="'+id+'"]').forEach(function(b){
    if(lbl){b.textContent=lbl;b.classList.add('added');}
    else{b.textContent=b.getAttribute('data-lbl')||'Add to Cart';b.classList.remove('added');}
  });
}
function applyCartStateToButtons(){
  document.querySelectorAll('.fp-rich-add[data-pid],.fp-cd-add[data-pid]').forEach(function(b){
    if(b.disabled)return;
    var lbl=inCartLabel(b.getAttribute('data-pid'));
    if(lbl){b.textContent=lbl;b.classList.add('added');}
    else{b.textContent=b.getAttribute('data-lbl')||'Add to Cart';b.classList.remove('added');}
  });
}
async function addToCartSilent(id){
  try{
    var ex=await fetch('/api/storefront/carts',{credentials:'same-origin'}).then(function(x){return x.ok?x.json():null;}).catch(function(){return null;});
    if(ex&&ex.length){
      var r2=await fetch('/api/storefront/carts/'+ex[0].id+'/items',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({lineItems:[{quantity:1,productId:id}]})});
      return r2.ok;
    }
    var r=await fetch('/api/storefront/carts',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({lineItems:[{quantity:1,productId:id}]})});
    return r.ok;
  }catch(e){return false;}
}
window.fpAdd=async function(id,price,name,bid){
  var b=$(bid);if(b){b.disabled=true;b.textContent='Adding...';}
  var ok=await addToCartSilent(id);
  if(!ok){
    if(b){b.textContent=b.getAttribute('data-lbl')||'Add to Cart';b.disabled=false;}
    toast('Couldn\u2019t add to cart \u2014 item may be unavailable');
    return;
  }
  if(!CART[id])CART[id]={name:name,price:price,qty:0};
  CART[id].qty++;
  CART_QTY[id]=(CART_QTY[id]||0)+1;
  if(b)b.disabled=false;
  refreshCartButtons(id);
  await loadServerCart();
  updateCartBar();toast('Added to cart');
};
function updateCartBar(){
  var c=CART_TOTAL_QTY,t=CART_TOTAL_AMT;
  [].slice.call(document.querySelectorAll('.cart-quantity')).forEach(function(el){
    el.textContent=c;
    el.classList.toggle('countPill--positive',c>0);
  });
  $('fp-cart-count').textContent=c+(c===1?' item':' items');
  $('fp-cart-total').textContent='$'+(t||0).toFixed(2);
  $('fp-checkout').classList.toggle('visible',c>0);
}
function toast(msg){var t=$('fp-toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2200);}
window.fpContactForPricing=function(pid,name,sku){
  window._klOnsite=window._klOnsite||[];
  window._klOnsite.push(['openForm','YyRARa']);
  var val=((sku?sku+' - ':'')+(name||'')).trim();
  if(!val)return;
  var tries=0,iv=setInterval(function(){
    if(++tries>25){clearInterval(iv);return;}
    var form=[].slice.call(document.querySelectorAll('form.klaviyo-form')).filter(function(f){
      return /product\s*name/i.test(f.innerText||'')&&f.offsetParent!==null;
    })[0];
    if(!form)return;
    var input=form.querySelector('input[type="text"],input[type="search"],input:not([type])');
    if(!input)return;
    try{
      var setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
      setter.call(input,val);
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }catch(e){input.value=val;}
    clearInterval(iv);
  },150);
};
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('a.custom-contact-us-btn');
  if(!t)return;
  if(!/contact\s*for\s*pric|special\s*order/i.test((t.textContent||'').replace(/\s+/g,' ')))return;
  e.preventDefault();
  var skuEl=document.querySelector('.title-sku span,.productView-info [data-product-sku],.productView .sku');
  var nameEl=document.querySelector('h1.productView-title,.productView-title');
  window.fpContactForPricing(0,(nameEl?nameEl.textContent:''),(skuEl?skuEl.textContent:''));
},true);
window.fpCopyProductCoupon=function(e,el){
  e.stopPropagation();
  e.preventDefault();
  var code=el.getAttribute('data-code')||'';
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(code).catch(function(){});
  }
  var codeEl=el.querySelector('.cc-code');
  var hintEl=el.querySelector('.cc-hint');
  if(codeEl&&hintEl){
    var pc=codeEl.textContent, ph=hintEl.textContent;
    el.classList.add('copied');
    codeEl.textContent='\u2713 Copied!';
    hintEl.textContent='';
    setTimeout(function(){codeEl.textContent=pc;hintEl.textContent=ph;el.classList.remove('copied');},1200);
  }
  toast('Coupon '+code+' copied');
};

function renderFAQs(){
  var w=$('fp-faqs');
  if(!w)return;
  var list=FAQS.length?FAQS:FAQS_FALLBACK;
  if(!list.length){if(w.parentNode)w.parentNode.style.display='none';return;}
  w.innerHTML=list.map(function(f,i){
    return '<div class="fp-faq"><div class="fp-faq-q" onclick="fpFAQ('+i+')">'+esc(f.q)+'<span class="fp-faq-icon" id="fpfi-'+i+'">+</span></div><div class="fp-faq-a" id="fpfa-'+i+'"><div class="fp-faq-inner">'+f.a+'</div></div></div>';
  }).join('');
}
window.fpFAQ=function(i){$('fpfa-'+i).classList.toggle('open');$('fpfi-'+i).classList.toggle('open');};

window.fpToggleSection=function(gid,btn){
  var g=$(gid);if(!g)return;
  var ex=g.getAttribute('data-ex')==='1';
  if(!ex){
    g.setAttribute('data-ex','1');
    btn.textContent='COLLAPSE';btn.classList.add('expanded');
  }else{
    g.setAttribute('data-ex','0');
    btn.textContent='VIEW ALL';btn.classList.remove('expanded');
  }
  refreshScrollArrows(g);
  if(PAGERS[gid]){ if(typeof updateLoadMore==='function')updateLoadMore(gid); }
  else if(typeof BRAND_STRIP_STATE!=='undefined'&&BRAND_STRIP_STATE[gid]){ if(typeof updateBrandLoadMore==='function')updateBrandLoadMore(gid); }
};

function setupScrollArrows(){
  if(!getSetting('enable_scroll_arrows',true))return;

  function wireImgs(grid){
    grid.querySelectorAll('img').forEach(function(img){
      if(img.getAttribute('data-fp-arrowimg'))return;
      img.setAttribute('data-fp-arrowimg','1');
      if(!img.complete)img.addEventListener('load',function(){refreshScrollArrows(grid);},{once:true});
    });
  }

  document.querySelectorAll('.fp-rich-grid, .fp-countdown-grid').forEach(function(grid){
    if(grid.parentNode&&grid.parentNode.classList.contains('fp-scroll-wrap')){
      wireImgs(grid);
      refreshScrollArrows(grid);
      return;
    }
    var wrap=document.createElement('div');
    wrap.className='fp-scroll-wrap';
    grid.parentNode.insertBefore(wrap,grid);
    wrap.appendChild(grid);
    var L=document.createElement('button');
    L.className='fp-scroll-arrow fp-scroll-arrow-l';L.setAttribute('aria-label','Scroll left');L.innerHTML='\u2039';L.hidden=true;
    var R=document.createElement('button');
    R.className='fp-scroll-arrow fp-scroll-arrow-r';R.setAttribute('aria-label','Scroll right');R.innerHTML='\u203a';R.hidden=true;
    wrap.appendChild(L);wrap.appendChild(R);
    L.onclick=function(){grid.scrollBy({left:-Math.round(grid.clientWidth*0.8),behavior:'smooth'});};
    R.onclick=function(){grid.scrollBy({left:Math.round(grid.clientWidth*0.8),behavior:'smooth'});};
    grid.addEventListener('scroll',function(){refreshScrollArrows(grid);},{passive:true});
    wireImgs(grid);

    if('MutationObserver' in window){
      var mo=new MutationObserver(function(){ wireImgs(grid); refreshScrollArrows(grid); });
      mo.observe(grid,{childList:true});
    }

    refreshScrollArrows(grid);
    if(window.requestAnimationFrame)requestAnimationFrame(function(){refreshScrollArrows(grid);});
    setTimeout(function(){refreshScrollArrows(grid);},80);
  });

  if(!setupScrollArrows._resizeBound){
    setupScrollArrows._resizeBound=true;
    window.addEventListener('resize',function(){
      document.querySelectorAll('.fp-rich-grid, .fp-countdown-grid').forEach(refreshScrollArrows);
    });
  }
}

function refreshScrollArrows(grid){
  if(!grid)return;
  var wrap=grid.parentNode;
  if(!wrap||!wrap.classList.contains('fp-scroll-wrap'))return;
  var L=wrap.querySelector('.fp-scroll-arrow-l'), R=wrap.querySelector('.fp-scroll-arrow-r');
  if(!L||!R)return;
  var expanded=grid.getAttribute('data-ex')==='1';
  var overflow=grid.scrollWidth>grid.clientWidth+4;
  if(expanded||!overflow){ L.hidden=true; R.hidden=true; return; }
  var max=grid.scrollWidth-grid.clientWidth-2;
  L.hidden = grid.scrollLeft<=2;
  R.hidden = grid.scrollLeft>=max;
}

function renderEndingSoon(){
  var urgent=[];
  BRANDS_DEALS.forEach(function(b){b.deals.forEach(function(d){if(d.urgent)urgent.push(b.name+' \u2014 '+d.offer+(d.exp?' ends '+d.exp:''));});});
  if(SECTION_SEQUENCING['endingSoon']===false)urgent=fpSeededShuffle(urgent,fpFreshSeed('endingSoon'));
  var el=$('fp-ending-sub');if(el)el.textContent=urgent.length?urgent.slice(0,3).join(' \u00b7 '):'Check current deals for expiry dates';
}

function setupScrollSave(){
  if(!getSetting('enable_save_scroll_position',true))return;
  try{
    var pos=sessionStorage.getItem('fp_scroll');
    if(pos){var n=parseInt(pos);if(!isNaN(n))setTimeout(function(){window.scrollTo(0,n);},800);}
  }catch(e){}
  var st=null;
  window.addEventListener('scroll',function(){
    if(st)clearTimeout(st);
    st=setTimeout(function(){try{sessionStorage.setItem('fp_scroll',window.scrollY);}catch(e){}},300);
  });
}

function fixContainer(){
  var el=document.querySelector('.flyers-page');if(!el)return;
  var node=el;
  for(var i=0;i<10;i++){
    node=node.parentElement;if(!node||node.tagName==='BODY')break;
    if(node.classList&&node.classList.contains('container')){
      node.style.setProperty('max-width','100%','important');
      node.style.setProperty('margin-left','0','important');
      node.style.setProperty('margin-right','0','important');
      var pad=window.innerWidth>=768?'30px':'0px';
      node.style.setProperty('padding-left',pad,'important');
      node.style.setProperty('padding-right',pad,'important');
      break;
    }
  }
}

async function init(){
  if(!document.querySelector('.flyers-page')){return;}
  if(document.getElementById('atlas-sale-page')){return;}
  console.log('[Atlas Flyers] Starting...');
  fixContainer();
  var [settingsRows,brandStylesRows]=await Promise.all([
    fetchCSV('settings',GIDS.settings),
    fetchCSV('brandStyles',GIDS.brandStyles)
  ]);
  settingsRows.forEach(function(r){
    var k=(r['Setting Name']||r['setting']||r['key']||'').trim();
    var v=(r['Value']||r['value']||'').trim();
    if(k)SETTINGS[k]=v;
  });
  brandStylesRows.forEach(function(r){
    var k=(r['Brand ID']||r['brandKey']||r['key']||'').toLowerCase().trim();
    if(!k)return;
    BRAND_STYLES[k]={
      key:k,
      name:r['Brand Name']||r['name']||k,
      logoUrl:r['Logo Image URL']||r['logoUrl']||'',
      brandIconUrl:r['Brand Icon URL']||r['imageUrl']||'',
      accentBg:r['Background Color']||r['accentBg']||'#1a1a1a',
      accentText:r['Text Color']||r['accentText']||'#ffffff'
    };
  });
  console.log('[Atlas Flyers] Settings:',Object.keys(SETTINGS).length,'Brand styles:',Object.keys(BRAND_STYLES).length);

  if(SETTINGS.global_accent_color)document.documentElement.style.setProperty('--accent',SETTINGS.global_accent_color);
  if(SETTINGS.global_dark_color)document.documentElement.style.setProperty('--dark',SETTINGS.global_dark_color);

  renderFAQs();
  setupScrollSave();

  var keys=['flyerTabs','shopByBrand','bundles','coupons','trendingProducts','trendingDeals','newFeatured','topSearched','flashSales','priceDrop','bogo','hotDeals','under99','freeKit','freeBattery','atlasExclusive','countdown','dealOfDay','staffPicks','lastChance','videoSection','shopByTrade','tradeDeals','toolStorage','makitaKits','stihlSaws','bonusGoods','dewaltKits','milwaukeeKits','festoolKits','hoseKits','giftDeals','sawstopDeals','dewaltBF','promoBanners','faqs','sectionOrder','allCoupons','holidayCoupons','batteryCoupons','makitaPromo'];
  var promises=keys.map(function(k){return fetchCSV(k,GIDS[k]);});
  var results=await Promise.all(promises.concat([loadServerCart()]));
  keys.forEach(function(k,i){SECTION_DATA[k]=results[i]||[];});
  console.log('[Atlas Flyers] All CSVs loaded');

  PRODUCT_COUPONS={};
  var couponIdOrder=[];
  var seenCoupon={};
  (SECTION_DATA.allCoupons||[]).forEach(function(r){
    var idCell=(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').toString();
    var code=(r['Coupon Code']||'').toString().trim();
    idCell.split(',').forEach(function(pid){
      pid=pid.trim();
      if(!pid)return;
      if(code)PRODUCT_COUPONS[pid]=code;
      if(!seenCoupon[pid]){seenCoupon[pid]=1;couponIdOrder.push(pid);}
    });
  });
  COUPON_PRODUCT_IDS=couponIdOrder;
  var mfDealIds=[],mfDealSeen={},mfHasFlag=false;
  (SECTION_DATA.allCoupons||[]).forEach(function(r){
    if(!/^y(es)?$/i.test(String(r['Deals Page']||'').trim()))return;mfHasFlag=true;
    String(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').split(',').forEach(function(pid){pid=pid.trim();if(pid&&!mfDealSeen[pid]){mfDealSeen[pid]=1;mfDealIds.push(pid);}});
  });
  SECTION_DATA.monthlyFlyer=(mfHasFlag?mfDealIds:couponIdOrder).map(function(id){return {'Product ID':id};});
  var hfDealIds=[],hfAllIds=[],hfSeenDeal={},hfSeenAll={},hfHasFlag=false;
  (SECTION_DATA.holidayCoupons||[]).forEach(function(r){
    var yes=/^y(es)?$/i.test(String(r['Deals Page']||'').trim());if(yes)hfHasFlag=true;
    String(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').split(',').forEach(function(pid){pid=pid.trim();if(!pid)return;
      if(!hfSeenAll[pid]){hfSeenAll[pid]=1;hfAllIds.push(pid);}
      if(yes&&!hfSeenDeal[pid]){hfSeenDeal[pid]=1;hfDealIds.push(pid);}});
  });
  SECTION_DATA.holidayFlyer=(hfHasFlag?hfDealIds:hfAllIds).map(function(id){return {'Product ID':id};});
  function fpTabSection(tabKey,endKey){
    var seen={},out=[],end=String(SETTINGS[endKey]||'').trim();
    (SECTION_DATA[tabKey]||[]).forEach(function(r){
      String(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').split(',').forEach(function(pid){
        pid=pid.trim();if(!pid||seen[pid])return;seen[pid]=1;
        var o={'Product ID':pid};if(end)o['Online End']=end;out.push(o);
      });
    });
    return out;
  }
  SECTION_DATA.batteryBonanza=fpTabSection('batteryCoupons','battery_bonanza_section_end');
  SECTION_DATA.makitaDeals=fpTabSection('makitaPromo','makita_deals_section_end');


  var faqRows=SECTION_DATA.faqs||[];
  var parsedFaqs=faqRows.map(function(r){
    return {
      q:r['Question']||r['question']||'',
      a:r['Answer']||r['answer']||'',
      order:parseFloat(r['Order']||r['order']||0)||9999,
      active:(r['Active']||r['active']||'yes').toString().toLowerCase()
    };
  }).filter(function(f){return f.q&&f.a&&f.active!=='no'&&f.active!=='false';});
  parsedFaqs.sort(function(a,b){return a.order-b.order;});
  if(parsedFaqs.length){FAQS=parsedFaqs;renderFAQs();}

  BRANDS_DEALS=parseShopByBrand(SECTION_DATA.shopByBrand||[]);
  await injectCouponProductsIntoBrandDeals();

  renderFlyerTabs();
  renderHero();
  renderChips();
  renderEndingSoon();
  renderCoupons();
  renderVideos();
  fpPageCss();
  fpEnsureSection('toolStorage','TOOL STORAGE');
  fpEnsureSection('makitaKits','BLACK FRIDAY BUNDLES');
  fpEnsureSection('stihlSaws','STIHL CHAINSAW DEALS');
  fpEnsureSection('dewaltBF','DEWALT BLACK FRIDAY ONLINE ONLY DEALS');
  fpEnsureSection('holidayFlyer','HOLIDAY FLYER');
  fpEnsureSection('batteryBonanza','BATTERY BONANZA');
  fpEnsureSection('makitaDeals','MAKITA BOXING WEEK DEALS');
  fpEnsureSection('dewaltKits','BLACK FRIDAY DEWALT KITS');
  fpEnsureSection('milwaukeeKits','BLACK FRIDAY MILWAUKEE KITS');
  fpEnsureSection('festoolKits','BLACK FRIDAY FESTOOL BUNDLES');
  fpEnsureSection('hoseKits','FREE AIR HOSE');
  fpEnsureSection('bonusGoods','BONUS GOODS');
  fpEnsureTradeSection();
  fpEnsureTagSection('giftDeals');
  fpEnsureTagSection('sawstopDeals');
  applySectionOrder();

  var fpPage=document.querySelector('.flyers-page');
  if(fpPage)fpPage.classList.add('fp-ready');
  try{window.__fpDeepAlign&&window.__fpDeepAlign(true);}catch(e){}

  await Promise.all([
    renderCountdown(),
    renderRecent()
  ]);

  setupLazyLoad();

  renderBundles();
  renderStaff();
  renderBrandRows().then(function(){return renderTrades();}).then(function(){return renderTradeDeals();}).then(function(){return renderTagSections();}).catch(function(e){console.warn("[Atlas Flyers] trades/platform rows:",e&&e.message);});

  setupScrollArrows();

  updateCartBar();

  console.log('[Atlas Flyers] Init complete');

  var _resyncing=false, _resyncT=null;
  async function resyncCart(){
    if(_resyncing)return;
    _resyncing=true;
    try{ await loadServerCart(); updateCartBar(); applyCartStateToButtons(); }
    catch(e){}
    _resyncing=false;
  }
  function resyncSoon(){
    clearTimeout(_resyncT);
    _resyncT=setTimeout(resyncCart,400);
  }
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='visible')resyncSoon();
  });
  window.addEventListener('pageshow',resyncSoon);
  function isCartMutation(url,method){
    return typeof url==='string'
      && url.indexOf('/api/storefront/cart')!==-1
      && String(method||'GET').toUpperCase()!=='GET';
  }
  if(window.XMLHttpRequest&&XMLHttpRequest.prototype){
    var _xhrOpen=XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open=function(method,url){
      try{ if(isCartMutation(url,method)) this.addEventListener('loadend',resyncSoon); }catch(e){}
      return _xhrOpen.apply(this,arguments);
    };
  }
  if(window.fetch){
    var _origFetch=window.fetch;
    window.fetch=function(){
      var u=(arguments[0]&&arguments[0].url)||arguments[0]||'';
      var m=(arguments[1]&&arguments[1].method)||(arguments[0]&&arguments[0].method)||'GET';
      var p=_origFetch.apply(this,arguments);
      try{ if(isCartMutation(u,m)) p.then(function(){resyncSoon();},function(){}); }catch(e){}
      return p;
    };
  }
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();


function fpResolveSection(bk){
  if(!bk) return null;
  var raw=String(bk).trim(), key=raw.toLowerCase().replace(/\s+/g,' ').trim();
  var t=document.querySelector('.fp-brow[data-bk="'+key+'"]');
  if(!t && SECTION_NAME_TO_DOM[key]) t=document.getElementById(SECTION_NAME_TO_DOM[key]);
  if(!t && SECTION_ID_TO_DOM[raw])   t=document.getElementById(SECTION_ID_TO_DOM[raw]);
  if(!t){ for(var k in SECTION_ID_TO_DOM){ if(k.toLowerCase()===key){ t=document.getElementById(SECTION_ID_TO_DOM[k]); break; } } }
  if(!t) t=document.getElementById('fp-sec-'+raw);
  if(!t) t=document.getElementById(raw);
  return t;
}
function fpSectionOffset(){
  var offset=0, hdr=document.querySelector('.sticky-header');
  if(hdr) offset=hdr.getBoundingClientRect().bottom;
  if(offset<=0){
    var els=document.querySelectorAll('body *');
    for(var i=0;i<els.length;i++){
      var s=getComputedStyle(els[i]);
      if(s.position==='fixed'||s.position==='sticky'){
        var rc=els[i].getBoundingClientRect();
        if(rc.top<=2 && rc.height>0 && rc.height<200 && rc.width>window.innerWidth*0.5 && rc.bottom>offset) offset=rc.bottom;
      }
    }
  }
  return Math.max(0,Math.min(offset,300));
}
function fpPinnedTop(){
  var off=0,a=[].slice.call(document.querySelectorAll('#atlas-promo-bar,.atlas-promo-bar,.sticky-header')).map(function(e){var p=getComputedStyle(e).position;return (p==='fixed'||p==='sticky')?e.getBoundingClientRect():null;}).filter(function(r){return r&&r.height>0&&r.height<200;}).sort(function(x,y){return x.top-y.top;});
  a.forEach(function(r){if(r.top<=off+2&&r.bottom>off)off=r.bottom;});
  return Math.min(off,300);
}
var fpGlideRun=0;
function fpGlideTo(el){
  var run=++fpGlideRun,stop=false,lastSet=null,t0=performance.now(),y0=window.pageYOffset,D=900,H=2500,evs=['wheel','touchstart','touchmove','keydown','mousedown'];
  var de=document.documentElement,sb=de.style.scrollBehavior;
  function user(){stop=true;}
  function end(){evs.forEach(function(e){window.removeEventListener(e,user,{capture:true});});try{de.style.scrollBehavior=sb;}catch(x){}}
  function want(){
    var maxY=Math.max(0,(document.documentElement.scrollHeight||0)-window.innerHeight);
    return Math.min(maxY,Math.max(0,window.pageYOffset+el.getBoundingClientRect().top-fpPinnedTop()-8));
  }
  function plain(){
    end();
    try{var y=window.pageYOffset+el.getBoundingClientRect().top-fpSectionOffset()-8;window.scrollTo(0,y<0?0:y);}catch(x){try{el.scrollIntoView();}catch(z){}}
  }
  function frame(now){
    try{
      if(stop||run!==fpGlideRun||!document.body.contains(el)){end();return;}
      var t=(typeof now==='number'&&now>=t0?now:performance.now())-t0,p=Math.min(1,t/D),e=p<0.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,w=want();
      if(p>=1&&lastSet!==null&&Math.abs(window.pageYOffset-lastSet)>3&&Math.abs(window.pageYOffset-w)>6){end();return;}
      var y=p<1?y0+(w-y0)*e:w;
      if(Math.abs(window.pageYOffset-y)>=1)window.scrollTo(0,y);
      lastSet=window.pageYOffset;
      if(t<D+H)requestAnimationFrame(frame);else end();
    }catch(x){plain();}
  }
  try{
    de.style.scrollBehavior='auto';
    evs.forEach(function(e){window.addEventListener(e,user,{passive:true,capture:true});});
    requestAnimationFrame(frame);
  }catch(x){plain();}
}
function fpScrollToSectionKey(bk){
  var t=fpResolveSection(bk); if(!t) return false;
  fpGlideTo(t);
  return true;
}
window.fpScrollToSectionKey=fpScrollToSectionKey;
(function initSectionDeepLink(){
  var m=/[?&]section=([^&#]+)/.exec(location.search); if(!m) return;
  var bk=decodeURIComponent(m[1].replace(/\+/g,' '));
  try{ sessionStorage.removeItem('fp_scroll'); }catch(e){}
  var done=false,t0=Date.now(),lastRun=0,lastInputAt=0,ourWriteAt=0,userScrolled=false,mo=null,ro=null;
  ['wheel','touchstart','touchmove','keydown','mousedown','pointerdown'].forEach(function(ev){window.addEventListener(ev,function(){lastInputAt=Date.now();userScrolled=true;},{passive:true,capture:true});});
  window.addEventListener('scroll',function(){var now=Date.now();if(now-ourWriteAt<120)return;if(now-lastInputAt<800)userScrolled=true;},{passive:true});
  function align(force){
    if(userScrolled||(!force&&(done||Date.now()-t0>45000))){done=true;if(mo)mo.disconnect();if(ro)ro.disconnect();return;}
    if(!force){var n=performance.now();if(n-lastRun<50)return;lastRun=n;}
    var el=fpResolveSection(bk); if(!el)return;
    var r=el.getBoundingClientRect(); if(r.height<40)return;
    var maxY=Math.max(0,(document.documentElement.scrollHeight||0)-window.innerHeight);
    var want=Math.min(maxY,Math.max(0,r.top+window.pageYOffset-fpSectionOffset()-8));
    if(Math.abs(window.pageYOffset-want)>4){ourWriteAt=Date.now();window.scrollTo({top:want,behavior:'auto'});}
  }
  window.__fpDeepAlign=align;
  var covSeen=false;try{covSeen=sessionStorage.getItem('fp_deep_cover_seen')==='1';sessionStorage.setItem('fp_deep_cover_seen','1');}catch(e){}
  var cov=document.createElement('div');
  cov.id='fp-deep-cover';
  cov.style.cssText='position:fixed;inset:0;background:radial-gradient(circle at 50% 40%,#2a2a2a 0,#0d0d0d 70%);z-index:2147483000;opacity:1;transition:opacity .25s ease;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;font:700 15px/1.2 Arial,sans-serif;color:#fff;letter-spacing:2px;text-transform:uppercase';
  cov.innerHTML='<style>@keyframes fpCovPulse{0%,100%{opacity:.55}50%{opacity:1}}</style>'+
    '<img src="https://cdn11.bigcommerce.com/s-c7n52h/product_images/atlas_tools_machinery_logo_primary_1752526051__27052.png" alt="Atlas Tools and Machinery" style="width:220px;max-width:60vw;height:auto">'+
    '<div style="position:relative;width:240px;max-width:62vw;height:4px;border-radius:2px;background:rgba(255,255,255,.15);overflow:hidden"><div id="fp-cov-fill" style="position:absolute;top:0;left:0;width:0;height:100%;border-radius:2px;background:#e31b23;transition:width .2s linear"></div></div>'+
    '<div style="animation:fpCovPulse 1.6s ease-in-out infinite">Loading Atlas Deals Center</div>';
  if(covSeen)cov.style.display='none';
  (document.body||document.documentElement).appendChild(cov);
  var covT0=Date.now(),covTick=setInterval(function(){
    var f=document.getElementById('fp-cov-fill');
    if(!f||lifted){clearInterval(covTick);return;}
    f.style.width=(92*(1-Math.exp(-(Date.now()-covT0)/1700))).toFixed(1)+'%';
  },100);
  var stableSince=0,lifted=false,lastH=0;
  function lift(){ if(lifted)return; lifted=true; done=true; if(mo)mo.disconnect(); if(ro)ro.disconnect();
    var fill=document.getElementById('fp-cov-fill');
    if(fill){ fill.style.transition='width .25s ease-out'; fill.style.width='100%'; }
    setTimeout(function(){ cov.style.opacity='0'; },fill?260:0);
    setTimeout(function(){ if(cov.parentNode)cov.parentNode.removeChild(cov); },fill?520:250); }
  ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){window.addEventListener(ev,lift,{passive:true,once:true});});
  setTimeout(lift,5000);
  (function watch(){
    if(lifted)return;
    var el=fpResolveSection(bk), h=document.documentElement.scrollHeight||0;
    if(el && el.getBoundingClientRect().height>=40 && h===lastH){
      var maxY=Math.max(0,h-window.innerHeight);
      var want=Math.min(maxY,Math.max(0,el.getBoundingClientRect().top+window.pageYOffset-fpSectionOffset()-8));
      if(Math.abs(window.pageYOffset-want)<=4){ if(!stableSince)stableSince=Date.now(); else if(Date.now()-stableSince>=1200){lift();return;} }
      else stableSince=0;
    } else stableSince=0;
    lastH=h;
    setTimeout(watch,100);
  })();
  mo=new MutationObserver(function(){align(false);});
  mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});
  if('ResizeObserver' in window){ro=new ResizeObserver(function(){align(false);});ro.observe(document.body||document.documentElement);}
  document.addEventListener('load',function(){align(false);},true);
  align(false);
})();


setTimeout(function(){
  var fp=document.querySelector('.flyers-page');
  if(fp&&!fp.classList.contains('fp-ready')){
    fp.classList.add('fp-ready');
    console.warn('[Atlas Flyers] fail-open reveal (init incomplete)');
  }
},6000);

(function(){
  if(document.getElementById('fp-brands-vab-fix'))return;
  var st=document.createElement('style');
  st.id='fp-brands-vab-fix';
  st.textContent='@media(max-width:767px){html,body{overflow-x:hidden}}'
    +'@media(min-width:992px){.nav-pages-container .navPage-subMenu .navPage-subMenu-list{display:flex!important;flex-wrap:wrap;max-height:none!important;overflow:visible!important}'
    +'.nav-pages-container .navPage-subMenu .navPage-subMenu-list>.navPage-subMenu-item{float:none!important;white-space:normal!important}'
    +'.nav-pages-container .navPage-subMenu .navPage-subMenu-list>.navPage-subMenu-item>.navPages-action{white-space:normal!important;max-width:100%}'
    +'.nav-pages-container .navPage-subMenu .navPage-subMenu-list>.navPage-subMenu-item>.navPages-action>.sub-categories-title{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;padding-right:14px}}'
    +'.form-field>.placeholder>.title{box-sizing:border-box!important;padding-right:16px!important}'
    +'.fp-rich-sku{color:#767676!important}'
    +'.navPages-item.Brands .mega-view-all{display:none!important}'
    +'.fp-checkout{display:none!important}'
    +'@media(max-width:1023px){.brand-title-section-container .fp-rich>div,'
    +'.brand-title-section-container .fp-rich>a,'
    +'.brand-title-section-container .fp-rich>button{order:0!important}}'
    +'#fp-mob-flyer{display:none}'
    +'@media(max-width:990px){.middle-header{position:relative}'
    +'#fp-mob-flyer{display:inline-flex;align-items:center;gap:5px;position:absolute;right:98px;top:50%;transform:translateY(-50%);'
    +'border:1.5px solid #c10200;color:#fff;font:700 10.5px/1 Arial,sans-serif;text-transform:uppercase;letter-spacing:.3px;'
    +'padding:0 10px;height:30px;border-radius:18px!important;text-decoration:none;white-space:nowrap;z-index:60}'
    +'#fp-mob-flyer .material-icons{font-size:14px;color:#c10200}}'
    +'@media(max-width:430px){#fp-mob-flyer .fp-mf-long{display:none}}'
    +'.fp-rich-notify{background:#fff!important;color:#0f0f0f!important;border:1.5px solid #0f0f0f!important;cursor:pointer!important;opacity:1!important}'
    +'.fp-rich-notify.done{background:#e8f5ec!important;border-color:#1a8a3c!important;color:#1a8a3c!important;cursor:default!important}'
    +'#fp-notify-modal{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483002;display:flex;align-items:center;justify-content:center}'
    +'#fp-notify-modal .fp-nm-back{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5)}'
    +'#fp-notify-modal .fp-nm-card{position:relative;background:#fff;border-radius:16px!important;box-shadow:0 20px 60px rgba(0,0,0,.3);padding:22px;width:420px;max-width:92vw;font-family:Roboto,Arial,sans-serif}'
    +'#fp-notify-modal h3{margin:0 0 4px;font-size:17px;font-weight:800}'
    +'#fp-notify-modal p{margin:0 0 14px;font-size:13px;color:#555}'
    +'#fp-notify-modal input{width:100%;padding:12px;border:1.5px solid #d5d5d2;border-radius:10px!important;font-size:14px;margin:0 0 12px;box-sizing:border-box}'
    +'#fp-notify-modal .fp-nm-err{color:#c10200;font-size:12px;margin:-6px 0 10px;display:none}'
    +'#fp-notify-modal .fp-nm-btns{display:flex;gap:10px;justify-content:flex-end}'
    +'#fp-notify-modal .fp-nm-btns button{border:none;border-radius:999px!important;padding:10px 20px;font-weight:700;cursor:pointer}'
    +'#fp-notify-modal .fp-nm-go{background:#0f0f0f;color:#fff}'
    +'#fp-notify-modal .fp-nm-x{background:#eee;color:#333}'
    +'.klaviyo-bis-trigger,[class*="klaviyo-bis"]{display:none!important}'
    +'body.fp-pdp-unavail #form-action-addToCart{display:none!important}'
    +'.notify-me-btn-wrapper,.custom-notification-btn{display:none!important}'
    +(location.pathname.indexOf('/our-store/')===0?'.breadcrumbs{display:none!important}.body{margin-top:8px!important}main.page{margin-top:0!important}':'');
  (document.head||document.documentElement).appendChild(st);
})();

(function(){
  var KLAVIYO_COMPANY='M8tCJj';
  async function bcFirstVariantId(pid){
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return null;
    try{
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'query($p:Int!){site{product(entityId:$p){variants(first:1){edges{node{entityId}}}}}}',variables:{p:pid}})}).then(function(r){return r.ok?r.json():null;});
      var ed=d&&d.data&&d.data.site&&d.data.site.product&&d.data.site.product.variants.edges;
      return (ed&&ed[0])?ed[0].node.entityId:null;
    }catch(e){return null;}
  }
  async function fpSelectedVariantId(pid){
    try{
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN)return null;
      var sel=[];
      [].slice.call(document.querySelectorAll('[name^="attribute["]')).forEach(function(inp){
        if(inp.tagName==='SELECT'){if(inp.value&&/^\d+$/.test(inp.value))sel.push(parseInt(inp.value,10));}
        else if(inp.type==='radio'||inp.type==='checkbox'){if(inp.checked&&/^\d+$/.test(inp.value))sel.push(parseInt(inp.value,10));}
      });
      sel=sel.filter(function(n){return n>0;});
      if(!sel.length)return null;
      var q='query($p:Int!){site{product(entityId:$p){variants(first:250){edges{node{entityId options{edges{node{values{edges{node{entityId}}}}}}}}}}}}';
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:q,variables:{p:pid}})}).then(function(r){return r.ok?r.json():null;});
      var eds=(d&&d.data&&d.data.site&&d.data.site.product&&d.data.site.product.variants.edges)||[];
      var selSet={};
      sel.forEach(function(v){selSet[v]=1;});
      for(var i=0;i<eds.length;i++){
        var v=eds[i].node,vals=[];
        (v.options.edges||[]).forEach(function(o){(o.node.values.edges||[]).forEach(function(x){vals.push(x.node.entityId);});});
        if(vals.length&&vals.every(function(id){return selSet[id];}))return v.entityId;
      }
      return null;
    }catch(e){return null;}
  }
  window.fpNotifyMe=function(pid,btn,vidOverride){
    if(document.getElementById('fp-notify-modal'))return;
    var wrap=document.createElement('div');
    wrap.id='fp-notify-modal';
    wrap.innerHTML='<div class="fp-nm-back"></div><div class="fp-nm-card"><h3>Get notified</h3><p>Drop your email and we&#39;ll let you know the moment this is back in stock.</p><input type="email" placeholder="you@email.com" autocomplete="email"><div class="fp-nm-err">Please enter a valid email.</div><div class="fp-nm-btns"><button type="button" class="fp-nm-x">Cancel</button><button type="button" class="fp-nm-go">Notify Me</button></div></div>';
    document.body.appendChild(wrap);
    var input=wrap.querySelector('input');
    try{input.value=localStorage.getItem('fp_notify_email')||'';}catch(e){}
    function close(){if(wrap.parentNode)wrap.parentNode.removeChild(wrap);}
    wrap.querySelector('.fp-nm-back').addEventListener('click',close);
    wrap.querySelector('.fp-nm-x').addEventListener('click',close);
    try{input.focus();}catch(e){}
    async function submit(){
      var em=(input.value||'').trim();
      var err=wrap.querySelector('.fp-nm-err');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Please enter a valid email.';err.style.display='block';return;}
      var go=wrap.querySelector('.fp-nm-go');
      go.disabled=true;go.textContent='Saving...';
      var vid=vidOverride||await bcFirstVariantId(parseInt(pid,10));
      var ok=false;
      if(vid){
        try{
          var r=await fetch('https://a.klaviyo.com/client/back-in-stock-subscriptions/?company_id='+KLAVIYO_COMPANY,{
            method:'POST',
            headers:{'Content-Type':'application/json','revision':'2024-10-15'},
            body:JSON.stringify({data:{type:'back-in-stock-subscription',attributes:{channels:['EMAIL'],profile:{data:{type:'profile',attributes:{email:em}}}},relationships:{variant:{data:{type:'catalog-variant',id:'$bigcommerce:::$default:::'+vid}}}}})
          });
          ok=(r.status===202||r.ok);
        }catch(e){}
      }
      if(ok){
        try{localStorage.setItem('fp_notify_email',em);}catch(e){}
        close();
        try{toast("You're on the list \u2014 we'll email you when it's back!");}catch(e){}
        if(btn){btn.textContent="\u2713 We'll Notify You";btn.classList.add('done');btn.disabled=true;btn.onclick=null;}
      }else{
        go.disabled=false;go.textContent='Notify Me';
        err.textContent='Something went wrong \u2014 please try again.';
        err.style.display='block';
      }
    }
    wrap.querySelector('.fp-nm-go').addEventListener('click',submit);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
  };
  function pdpAddButtons(){
    return [].slice.call(document.querySelectorAll('[id="form-action-addToCart"]'));
  }
  var fpAddClickAt=0,fpUnFirst=0;
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('[id="form-action-addToCart"]'))fpAddClickAt=Date.now();
  },true);
  function pdpUnavailable(){
    var alertEl=[].slice.call(document.querySelectorAll('.alertBox,[class*="ttributes-message"],.alertMessage')).filter(function(el){
      return /currently unavailable/i.test(el.textContent||'')&&el.offsetParent!==null&&getComputedStyle(el).display!=='none';
    })[0];
    if(alertEl)return true;
    var graced=Date.now()-fpAddClickAt<6000;
    var abs=pdpAddButtons();
    for(var i=0;i<abs.length;i++){
      var t=((abs[i].textContent||abs[i].value)||'').trim();
      if(/out of stock|unavailable|sold out/i.test(t))return true;
      var inFlight=/adding/i.test(t)||t===((abs[i].getAttribute('data-wait-message')||'').trim());
      if(abs[i].disabled&&!inFlight&&!graced)return true;
    }
    return false;
  }
  var fpPdpUnavail=null;
  function fpBootPurchasable(){
    try{
      var a=window.BCData&&BCData.product_attributes;
      return (a&&typeof a.purchasable!=='undefined')?a.purchasable:null;
    }catch(e){return null;}
  }
  function fpResolvePdpStatus(pid,done){
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    var fallback=function(){
      fpPdpUnavail=(fpBootPurchasable()===false);
      if(done)done();
    };
    if(!STORE_TOKEN||!pid)return fallback();
    try{
      fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'query($p:Int!){site{product(entityId:$p){availabilityV2{status}}}}',variables:{p:pid}})})
        .then(function(r){return r.ok?r.json():null;})
        .then(function(d){
          var pr=d&&d.data&&d.data.site&&d.data.site.product;
          var st=pr&&pr.availabilityV2&&pr.availabilityV2.status;
          if(st){fpPdpUnavail=(st==='Unavailable');if(done)done();}
          else fallback();
        })
        .catch(fallback);
    }catch(e){fallback();}
  }
  function fpShowContactBtn(form){
    if(!form)return;
    var w=form.querySelector('.product-contact-us-btn-wrapper');
    if(w&&getComputedStyle(w).display==='none')w.style.setProperty('display','inline-block','important');
  }
  function pdpSync(){
    try{
      var pidEl=document.querySelector('input[name="product_id"]');
      if(!pidEl)return;
      var abs=pdpAddButtons();
      var addForm=document.querySelector('form[data-cart-item-add]');
      if(!abs.length&&!addForm)return;
      if(fpPdpUnavail===true){
        var mineU=document.getElementById('fp-pdp-notify');
        if(mineU&&mineU.parentNode)mineU.parentNode.removeChild(mineU);
        document.body.classList.remove('fp-pdp-unavail');
        fpShowContactBtn(addForm);
        return;
      }
      if(fpPdpUnavail===null&&!abs.length)return;
      var un=!abs.length||pdpUnavailable();
      if(un&&!document.body.classList.contains('fp-pdp-unavail')){
        var nowT=Date.now();
        if(!fpUnFirst){fpUnFirst=nowT;un=false;}
        else if(nowT-fpUnFirst<550){un=false;}
      }else if(!un){fpUnFirst=0;}
      document.body.classList.toggle('fp-pdp-unavail',un);
      var mine=document.getElementById('fp-pdp-notify');
      if(un){
        if(!mine){
          var b=document.createElement('button');
          b.type='button';
          b.id='fp-pdp-notify';
          b.className='button fp-rich-notify';
          var st={'padding':'14px 28px','border-radius':'18px','font-weight':'700','font-size':'15px','background':'#0f0f0f','color':'#fff','border':'none','cursor':'pointer','text-decoration':'none','text-transform':'uppercase','letter-spacing':'0.4px','line-height':'1.2','display':'inline-block','width':'auto','box-shadow':'none'};
          Object.keys(st).forEach(function(k){b.style.setProperty(k,st[k],'important');});
          b.textContent='Notify Me When Available';
          b.addEventListener('click',function(){
            fpSelectedVariantId(parseInt(pidEl.value,10)).then(function(vid){
              window.fpNotifyMe(parseInt(pidEl.value,10),b,vid);
            });
          });
          if(abs.length)abs[0].parentNode.insertBefore(b,abs[0].nextSibling);else addForm.appendChild(b);
        }
      }else if(mine&&mine.parentNode){
        mine.parentNode.removeChild(mine);
      }
    }catch(e){}
  }
  function nmBoot(){
    var pidEl0=document.querySelector('input[name="product_id"]');
    if(!pidEl0)return;
    fpResolvePdpStatus(parseInt(pidEl0.value,10),pdpSync);
    pdpSync();
    [800,2000,4000].forEach(function(ms){setTimeout(pdpSync,ms);});
    document.addEventListener('change',function(){setTimeout(pdpSync,150);setTimeout(pdpSync,700);},true);
    if('MutationObserver' in window){
      var t=null;
      new MutationObserver(function(){clearTimeout(t);t=setTimeout(pdpSync,150);}).observe(document.body||document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','disabled']});
    }
    setInterval(pdpSync,700);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nmBoot);else nmBoot();
})();

(function(){
  function availText(){
    var dts=document.querySelectorAll('dt.productView-info-name');
    for(var i=0;i<dts.length;i++){
      if(/^availability\s*:?\s*$/i.test((dts[i].textContent||'').trim())){
        var dd=dts[i].nextElementSibling;
        if(dd&&/productView-info-value/.test(dd.className||'')) return (dd.textContent||'').trim();
      }
    }
    return '';
  }
  function inject(){
    var ul=document.querySelector('ul.stock-status-list');
    if(!ul){ var sl=document.querySelector('.pv-stock-line.pv-stock-coming'); if(sl&&sl.offsetParent!==null) ul=sl; }
    if(!ul) return;
    if(document.getElementById('fp-avail-note')) return;
    var txt=availText();
    if(!txt) return;
    if(!document.getElementById('fp-avail-note-css')){
      var st=document.createElement('style'); st.id='fp-avail-note-css';
      st.textContent='#fp-avail-note{margin:10px 0 0;font:500 13.5px/1.45 Roboto,Arial,sans-serif;color:#5a5a5a;display:flex;gap:7px;align-items:flex-start}'
        +'#fp-avail-note svg{flex:0 0 auto;width:15px;height:15px;margin-top:1px;fill:#8a8a8a}';
      document.head.appendChild(st);
    }
    var note=document.createElement('div');
    note.id='fp-avail-note';
    note.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg><span></span>';
    note.querySelector('span').textContent=txt;
    ul.insertAdjacentElement('afterend', note);
  }
  function boot(){
    if(!document.querySelector('input[name="product_id"]')) return;
    inject();
    var tries=0, iv=setInterval(function(){ inject(); if(document.getElementById('fp-avail-note')||++tries>30) clearInterval(iv); },400);
    if('MutationObserver' in window){
      var pend=false;
      new MutationObserver(function(){ if(pend)return; pend=true; requestAnimationFrame(function(){pend=false; inject();}); })
        .observe(document.body||document.documentElement,{childList:true,subtree:true});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

window.__fpCatTileCss = null;
var CAT_TILE_CSS = ".flyers-page *{box-sizing:border-box;margin:0;padding:0}.flyers-page{font-family:inherit;background:#fff;color:#0f0f0f;width:100%;overflow-x:hidden;-webkit-font-smoothing:antialiased;font-display:optional}.flyers-page:not(.fp-ready){opacity:0}.flyers-page.fp-ready{opacity:1;transition:opacity 0.2s ease}:root{--p:0px;--accent:#FEBD17;--dark:#1a1a1a}@media(min-width:768px){:root{--p:0px}}.fp-flyer-wrap{position:relative}.fp-flyer-tabs{display:flex;gap:10px;overflow-x:auto;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:-4px 0 -20px;padding:14px var(--p) 26px}.fp-flyer-tabs::-webkit-scrollbar{display:none}.fp-flyer-tab{flex:0 0 44%;position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:#f7f7f5;border:1.5px solid #e5e5e3;cursor:pointer;display:block;transition:transform 0.12s,box-shadow 0.12s;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,0.15)}.fp-flyer-tab:active{transform:scale(0.97)}.fp-flyer-tab img{width:100%;height:100%;object-fit:cover;display:block}.fp-flyer-tab-title{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,0.85));color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.3px;padding:14px 8px 8px;text-align:center;line-height:1.2}.fp-flyer-arrow{position:absolute;top:calc(50% - 19px);width:38px;height:38px;border-radius:50%;border:none;background:rgba(15,15,15,0.6);color:#fff;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:4;transition:opacity .15s,transform .12s;box-shadow:0 2px 8px rgba(0,0,0,0.25)}.fp-flyer-arrow:active{transform:scale(0.92)}.fp-flyer-arrow[hidden]{display:none}.fp-flyer-arrow-l{left:6px}.fp-flyer-arrow-r{right:6px}.fp-scroll-wrap{position:relative}.fp-scroll-arrow{position:absolute;top:calc(50% - 19px);width:38px;height:38px;border-radius:50%;border:none;background:rgba(15,15,15,0.6);color:#fff;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:4;transition:opacity .15s,transform .12s;box-shadow:0 2px 8px rgba(0,0,0,0.25)}.fp-scroll-arrow:active{transform:scale(0.92)}.fp-scroll-arrow[hidden]{display:none}.fp-scroll-arrow-l{left:6px}.fp-scroll-arrow-r{right:6px}@media(min-width:900px){.fp-scroll-arrow{width:46px;height:46px;top:calc(50% - 23px);font-size:26px}}.fp-loadmore{display:block;margin:14px auto 4px;padding:11px 26px;border-radius:999px;border:1.5px solid #0f0f0f;background:#fff;color:#0f0f0f;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer;transition:background .12s,color .12s}.fp-loadmore:hover{background:#0f0f0f;color:#fff}.fp-loadmore:active{transform:scale(0.97)}@media(min-width:600px){.fp-flyer-tab{flex-basis:calc((100% - 20px)/3)}}@media(min-width:900px){.fp-flyer-tab{flex-basis:calc((100% - 30px)/4)}.fp-flyer-tab-title{font-size:14px;padding:18px 10px 10px}.fp-flyer-arrow{width:46px;height:46px;top:calc(50% - 23px);font-size:26px}}.fp-dod{margin:12px var(--p) 0;border-radius:14px;overflow:hidden;background:#1a1a1a;color:#fff;position:relative;cursor:pointer;display:flex;align-items:stretch;min-height:160px;box-shadow:0 4px 16px rgba(0,0,0,0.15)}.fp-dod-img{width:140px;flex-shrink:0;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-dod-img img{width:100%;height:100%;object-fit:contain;padding:10px}.fp-dod-body{flex:1;padding:14px 16px;display:flex;flex-direction:column;justify-content:center;gap:6px}.fp-dod-tag{display:inline-block;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;border-radius:4px;background:var(--accent);color:var(--dark);align-self:flex-start}.fp-dod-head{font-size:20px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;line-height:1.1}.fp-dod-sub{font-size:12px;opacity:0.8;line-height:1.3}.fp-dod-name{font-size:13px;font-weight:600;line-height:1.3;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fp-dod-price{font-size:22px;font-weight:800;color:var(--accent);margin-top:4px}.fp-dod-was{font-size:12px;color:#888;text-decoration:line-through;margin-left:6px;font-weight:400}@media(min-width:768px){.fp-dod-img{width:200px}.fp-dod-head{font-size:26px}.fp-dod-name{font-size:15px}}.fp-countdown-grid{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-countdown-grid::-webkit-scrollbar{display:none}.fp-cd-card{flex-shrink:0;width:220px;background:#fff;border:1.5px solid #e5e5e3;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-cd-timer{display:flex;gap:4px;justify-content:center;background:#1a1a1a;border-radius:6px;padding:8px;color:#fff;margin-bottom:4px}.fp-cd-unit{text-align:center;min-width:38px}.fp-cd-num{font-size:18px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.fp-cd-lbl{font-size:8px;text-transform:uppercase;letter-spacing:0.5px;opacity:0.7;margin-top:2px}.fp-cd-img-wrap{aspect-ratio:1;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-cd-img-wrap img{width:100%;height:100%;object-fit:contain;padding:6px}.fp-cd-name{font-size:12px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:32px}.fp-cd-prices{display:flex;align-items:baseline;gap:6px}.fp-cd-sale{font-size:16px;font-weight:800}.fp-cd-was{font-size:11px;color:#999;text-decoration:line-through}.fp-cd-add{width:100%;padding:8px;border:none;border-radius:6px;background:#1a1a1a;color:#fff;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer}.fp-cd-add.added{background:#2d6a4f}.fp-cd-expired{opacity:0.5;pointer-events:none}.fp-section-head{display:flex;align-items:center;justify-content:space-between;padding:16px var(--p) 8px;border-top:2px solid #e5e5e3;margin-top:8px;gap:10px}.fp-section-title{font-size:14px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#0f0f0f;flex-shrink:1;min-width:0}.fp-section-btn{font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;color:#185FA5;border:1.5px solid #185FA5;padding:4px 14px;border-radius:20px;background:#fff;flex-shrink:0;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.12)}.fp-section-btn.expanded{color:#DB2026;border-color:#DB2026}@media(min-width:768px){.fp-section-head{padding-left:12px;padding-right:12px}.fp-section-title{font-size:20px;letter-spacing:3px}}.fp-section.fp-hidden{display:none}.fp-hidden{display:none!important}.fp-chips-wrap{background:#fff;padding:10px var(--p)}.fp-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.fp-chips::-webkit-scrollbar{display:none}.fp-chip{flex-shrink:0;padding:5px 14px;border-radius:20px;font-size:12px;font-family:inherit;letter-spacing:0.5px;border:1.5px solid #e5e5e3;background:#fff;color:#666;cursor:pointer;text-transform:uppercase;font-weight:600}.fp-chip.active{background:#0f0f0f;color:#fff;border-color:#0f0f0f}.fp-rich-grid{display:flex;flex-direction:row;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;align-items:stretch;min-height:340px}.fp-rich-grid::-webkit-scrollbar{display:none}.fp-rich{background:#fff;border-radius:14px;border:1px solid #e5e5e3;padding:10px;display:flex;flex-direction:column;gap:5px;flex-shrink:0;width:200px;box-shadow:0 2px 8px rgba(0,0,0,0.08);position:relative;overflow:visible}.fp-rich-heart{position:static;width:auto;height:auto;font-size:26px;background:transparent;border:none;padding:0;margin:0;line-height:1;cursor:pointer;color:#bbb;display:inline-flex;align-items:center;flex-shrink:0;box-shadow:none;transition:transform 0.15s}.fp-rich-heart:active{transform:scale(0.9)}.fp-rich-heart.active{color:#DB2026}.fp-rich-heart:hover::after{content:attr(data-tooltip);position:absolute;bottom:calc(100% + 6px);right:0;background:#0f0f0f;color:#fff;font-size:11px;padding:5px 9px;border-radius:4px;white-space:nowrap;font-weight:500;z-index:10;pointer-events:none}.fp-rich-top{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:-6px;margin-left:-6px}.fp-rich-brand{font-size:clamp(10px,2.8vw,12px);padding:6px 10px;border-radius:8px;text-transform:uppercase;font-weight:700;letter-spacing:0.3px;display:inline-flex;align-items:center;line-height:1.2}.fp-rich-tag{font-size:11px;font-weight:700;text-transform:uppercase;padding:3px 8px;border-radius:4px;white-space:nowrap}.fp-t-drop{color:#fff;background:#2d6a4f}.fp-t-flash{color:#fff;background:#ff6b00}.fp-t-new{color:#fff;background:#185FA5}.fp-t-hot{color:#fff;background:#DB2026}.fp-t-best{color:#fff;background:#7c3aed}.fp-t-free{color:#fff;background:#2d6a4f}.fp-t-clr{color:#fff;background:#8B0000}.fp-t-99{color:#1a1a1a;background:#FEBD17}.fp-t-excl{color:#fff;background:#1a1a1a}.fp-rich-img-wrap{position:relative;aspect-ratio:1;width:100%;max-width:100%;height:auto;min-height:0;overflow:visible;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;align-self:center;cursor:pointer}.fp-rich-img-wrap img{width:100%;height:100%;object-fit:contain;padding:6px;display:block;border-radius:8px}.fp-rich-ph{position:relative;width:100%;aspect-ratio:1;height:auto;background:#f0f0ee;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:30px;align-self:center}.fp-rich-name{font-size:13px;font-weight:700;color:#0f0f0f;line-height:1.3;text-decoration:none;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:50px}.fp-rich-name:hover{text-decoration:underline}.fp-rich-sku{font-size:10px;color:#767676;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4}.fp-rich-stock{font-size:10px;color:#2d6a4f;line-height:1.4;white-space:nowrap;flex-shrink:0}.fp-rich-stock-ord{color:#185FA5}.fp-rich-stock-oos{color:#b00020;font-weight:700}.fp-rich-meta{display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%}.fp-rich-stats{display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;position:relative;padding-right:62px;min-height:1.6em}.fp-rich-viewing{font-size:10px;color:#ff6b00;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fp-rich-couponrow{display:flex;justify-content:center;width:100%;margin-top:3px}.fp-rich-prices{display:flex;flex-direction:row;align-items:baseline;justify-content:space-between;gap:8px;margin-top:4px;flex-wrap:nowrap}.fp-rich-sale{font-size:22px;font-weight:800;color:#DB2026;line-height:1;order:2;white-space:nowrap}.fp-rich-off{display:none}.fp-rich-ribbon{position:absolute;right:-10px;top:50%;transform:translateY(-50%);background:rgba(26,138,60,0.92);color:#fff;font-size:13px;font-weight:800;line-height:1.2;padding:3px 12px;white-space:nowrap;border:1px solid rgba(255,255,255,0.45);box-shadow:0 2px 5px rgba(0,0,0,0.22);text-shadow:0 1px 1px rgba(0,0,0,0.35);flex-shrink:0;margin:0}.fp-rich-ribbon-tail{display:none}.fp-rich-coupon{background:#fff;color:#1a8a3c;border:1.5px dashed #1a8a3c;font-weight:700;letter-spacing:0.2px;padding:3px 10px;cursor:pointer;text-align:center;line-height:1.1;border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,0.12);display:flex;flex-direction:row-reverse;align-items:center;justify-content:center;gap:5px;white-space:nowrap}.fp-rich-coupon .cc-code{font-size:clamp(9px,1.1vw + 6px,13px);line-height:1.1}.fp-rich-coupon .cc-hint{font-size:inherit;font-weight:700;line-height:1}.fp-rich-coupon.copied{background:#1a8a3c;color:#fff;border-color:#1a8a3c}.fp-rich-was{font-size:14px;color:#888;font-weight:500;line-height:1;order:1;white-space:nowrap;position:relative;display:inline-block;text-decoration:none;padding:0 2px}.fp-rich-was::after{content:\"\";position:absolute;top:50%;left:-1px;right:-1px;height:1px;background:#888;transform:rotate(-8deg);transform-origin:center;pointer-events:none}.fp-rich-reg{font-size:22px;font-weight:800;color:#0f0f0f;line-height:1}.fp-rich-code{display:flex;align-items:center;gap:4px;border:1px dashed #ddd;border-radius:6px;padding:4px 6px;background:#fafafa;flex-wrap:wrap}.fp-rich-code-lbl{font-size:9px;color:#888}.fp-rich-code-val{font-size:11px;font-weight:700;color:#DB2026;letter-spacing:1px}.fp-rich-add{width:100%;padding:8px;border-radius:7px;border:none;background:#0f0f0f;color:#fff;font-size:11px;letter-spacing:0.5px;text-transform:uppercase;cursor:pointer;margin-top:auto;margin-bottom:-6px;font-weight:600}.fp-rich-add-oos{background:#d0d0cd;color:#6b6b67;cursor:not-allowed;pointer-events:none}.fp-rich-add:active{opacity:0.8}.fp-rich-add.added{background:#2d6a4f}.fp-skel{flex-shrink:0;width:200px;height:340px;background:linear-gradient(90deg,#f0f0ee 25%,#f7f7f5 50%,#f0f0ee 75%);background-size:200% 100%;animation:fpskel 1.5s infinite;border-radius:10px}@keyframes fpskel{0%{background-position:200% 0}100%{background-position:-200% 0}}@media(max-width:767px){.fp-rich-grid > .fp-rich, .fp-rich-grid > .fp-skel{width:calc(50% - 6px);flex-shrink:0}.fp-rich-grid[data-ex=\"1\"]{flex-wrap:wrap;overflow-x:visible}}@media(min-width:768px){.fp-rich-grid[data-ex=\"1\"]{flex-wrap:wrap;justify-content:center;overflow-x:visible}}.fp-brand-rows{display:flex;flex-direction:column;gap:22px;padding:0 var(--p) 8px}.fp-brow{display:flex;flex-direction:column;gap:16px}.fp-brow-deal{min-width:0}.fp-brow-dealhead{display:flex;align-items:stretch;justify-content:space-between;gap:10px;margin-bottom:10px}.fp-brow-deallabel{font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;padding:10px 16px;border-radius:14px;line-height:1.25;flex:1;min-width:0;display:flex;align-items:center;box-shadow:0 2px 8px rgba(0,0,0,0.10)}.fp-brow-sentinel{flex:0 0 1px;width:1px;align-self:stretch;pointer-events:none}.fp-pager-sentinel{flex:0 0 1px;width:1px;align-self:stretch;pointer-events:none}.fp-btile{flex-shrink:0;width:200px;border-radius:14px;padding:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-btile-logo{width:calc(100% + 20px);margin-left:-10px;margin-right:-10px;margin-top:-14px;display:flex;align-items:center;justify-content:center}.fp-btile-logo .fp-brow-logo{width:100%;height:auto;object-fit:contain}.fp-btile-logo .fp-brow-logotext{font-size:22px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px}.fp-btile-imgwrap{width:calc(100% + 20px);margin-left:-10px;margin-right:-10px;flex:0 1 auto;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-btile-img{width:100%;height:auto;object-fit:contain}.fp-btile-meta{margin-top:2px}.fp-btile-count{font-size:14px;font-weight:800}.fp-btile-exp{font-size:11px;opacity:0.9;margin-top:2px}@media(max-width:767px){.fp-btile{width:calc(50% - 6px)}.fp-brow-deallabel{font-size:12px;padding:8px 12px}}.fp-featured{margin:12px var(--p) 0;border-radius:12px;padding:16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;background:#1a1a1a;border:2px solid #FEBD17;position:relative;overflow:hidden;text-decoration:none;color:inherit}.fp-feat-badge{display:inline-block;background:#FEBD17;color:#1a1a1a;font-size:10px;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;border-radius:4px;margin-bottom:6px;font-weight:700}.fp-feat-title{font-size:20px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:0.5px;line-height:1.1}.fp-feat-sub{font-size:12px;color:#888;margin-top:3px}.fp-feat-arr{font-size:26px;color:#FEBD17;flex-shrink:0;margin-left:10px}.fp-bundles{padding:0 var(--p) 8px;display:flex;flex-direction:column;gap:8px}.fp-bundle{background:#fff;border-radius:14px;border:1.5px solid #e5e5e3;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-bundle-head{padding:12px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer}.fp-bundle-tag{display:inline-block;font-size:10px;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;border-radius:4px;margin-bottom:4px;font-weight:700}.fp-bundle-title{font-size:18px;font-weight:700;text-transform:uppercase;line-height:1}.fp-bundle-sub{font-size:12px;color:#888;margin-top:3px}.fp-bundle-save{font-size:20px;font-weight:700;color:#2d6a4f;line-height:1}.fp-bundle-save-lbl{font-size:10px;color:#888;text-transform:uppercase}.fp-bundle-body{border-top:1px solid #e5e5e3;padding:12px;display:none}.fp-bundle-body.open{display:block}.fp-bundle-prods{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;flex-wrap:wrap}.fp-bundle-prod{flex-shrink:0;width:90px;text-align:center}.fp-bundle-prod-img{width:90px;height:90px;background:#fff;border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:4px}.fp-bundle-prod-img img{width:100%;height:100%;object-fit:contain;padding:4px}.fp-bundle-prod-name{font-size:10px;color:#555;line-height:1.3}.fp-bundle-prod-price{font-size:12px;color:#bbb;text-decoration:line-through;margin-top:2px}.fp-bundle-foot{display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px solid #e5e5e3}.fp-bundle-was{font-size:11px;color:#bbb;text-decoration:line-through}.fp-bundle-price{font-size:22px;font-weight:700;color:#0f0f0f;line-height:1}.fp-bundle-add{background:#0f0f0f;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-size:13px;letter-spacing:0.5px;text-transform:uppercase;cursor:pointer;font-weight:600}.fp-bundle-add.added{background:#2d6a4f}.fp-coupons-row{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-coupon{background:#fff;border-radius:14px;border:1.5px solid #e5e5e3;padding:12px 14px;display:flex;flex-direction:column;gap:6px;flex-shrink:0;width:calc(100% - 60px);min-width:240px;max-width:280px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-coupon-top{display:flex;align-items:center;justify-content:space-between}.fp-coupon-brand{font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;text-transform:uppercase}.fp-coupon-save{font-size:13px;font-weight:700;color:#DB2026}.fp-coupon-desc{font-size:11px;color:#555;line-height:1.3}.fp-coupon-code-row{display:flex;align-items:center;gap:6px}.fp-coupon-code{font-size:13px;letter-spacing:2px;border:1.5px dashed #ccc;padding:4px 8px;border-radius:6px;background:#fafafa;color:#0f0f0f;flex:1}.fp-coupon-copy-btn{background:#0f0f0f;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-size:10px;text-transform:uppercase;cursor:pointer;white-space:nowrap;font-weight:600}.fp-coupon-copy-btn.copied{background:#2d6a4f}.fp-coupon-expiry{font-size:10px;color:#bbb}.fp-trades{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-trades::-webkit-scrollbar{display:none}.fp-trade{flex-shrink:0;padding:10px 18px;border-radius:24px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer;border:none;display:flex;align-items:center;gap:6px}.fp-trade img{width:18px;height:18px;object-fit:contain}.fp-staff-grid{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-staff-grid::-webkit-scrollbar{display:none}.fp-staff-card{flex-shrink:0;width:260px;background:#fff;border:1.5px solid #e5e5e3;border-radius:14px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-staff-head{display:flex;align-items:center;gap:10px;margin-bottom:8px}.fp-staff-photo{width:48px;height:48px;border-radius:50%;background:#f7f7f5;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px;border:2px solid #FEBD17}.fp-staff-photo img{width:100%;height:100%;object-fit:cover}.fp-staff-name{font-size:14px;font-weight:700}.fp-staff-title{font-size:11px;color:#888}.fp-staff-quote{font-size:13px;line-height:1.4;color:#333;font-style:italic;margin-bottom:10px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.fp-staff-prods{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.fp-staff-prods::-webkit-scrollbar{display:none}.fp-staff-prod{flex-shrink:0;width:70px;text-align:center}.fp-staff-prod-img{width:70px;height:70px;background:#fff;border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center}.fp-staff-prod-img img{width:100%;height:100%;object-fit:contain;padding:4px}.fp-staff-prod-name{font-size:9px;line-height:1.2;margin-top:3px;color:#666;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fp-videos{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-videos::-webkit-scrollbar{display:none}.fp-video-card{flex-shrink:0;width:280px;background:#fff;border-radius:14px;overflow:hidden;border:1.5px solid #e5e5e3;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-video-thumb{position:relative;aspect-ratio:16/9;background:#000;overflow:hidden}.fp-video-thumb img{width:100%;height:100%;object-fit:cover}.fp-video-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:50px;height:50px;background:rgba(0,0,0,0.7);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px}.fp-video-title{padding:10px 12px;font-size:13px;font-weight:600;line-height:1.3}.fp-promo-banner{margin:8px var(--p);border-radius:10px;overflow:hidden;display:block;box-shadow:0 2px 10px rgba(0,0,0,0.1)}.fp-promo-banner img{width:100%;height:auto;display:block}.fp-recent-grid{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:-8px 0 -16px;padding:8px var(--p) 28px;-webkit-overflow-scrolling:touch}.fp-recent-grid::-webkit-scrollbar{display:none}.fp-recent{flex-shrink:0;width:120px;background:#fff;border:1px solid #e5e5e3;border-radius:14px;overflow:hidden;cursor:pointer;text-decoration:none;color:inherit}.fp-recent-img{aspect-ratio:1;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden}.fp-recent-img img{width:100%;height:100%;object-fit:contain;padding:6px}.fp-recent-name{font-size:11px;font-weight:600;padding:6px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fp-modal{position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:99998;display:none;align-items:flex-end;justify-content:center;padding:0}.fp-modal.open{display:flex}.fp-modal-box{background:#fff;width:100%;max-width:560px;max-height:90vh;border-radius:16px 16px 0 0;overflow-y:auto;position:relative;padding:20px;-webkit-overflow-scrolling:touch}.fp-modal-close{position:absolute;top:12px;right:12px;width:36px;height:36px;background:#f0f0ee;border:none;border-radius:50%;font-size:20px;cursor:pointer;z-index:2}.fp-modal-img{aspect-ratio:1;background:#fff;border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:8px}.fp-modal-img img{width:100%;height:100%;object-fit:contain;padding:20px}.fp-modal-brand-row{margin-bottom:6px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.fp-modal-brand-badge{display:inline-block;font-size:12px;font-weight:700;text-transform:uppercase;padding:3px 9px;border-radius:14px;letter-spacing:0.3px}.fp-modal-sku{font-size:11px;color:#888;margin-bottom:4px}.fp-modal-gallery{position:relative;padding:0!important;display:block!important}.fp-modal-slides{display:flex;width:100%;height:100%;transition:transform 0.3s ease}.fp-modal-slide{flex:0 0 100%;display:flex;align-items:center;justify-content:center;background:#fff}.fp-modal-slide img{width:100%;height:100%;object-fit:contain;padding:8px;display:block}.fp-modal-arrow{position:absolute;top:50%;transform:translateY(-50%);width:22px;height:40px;background:rgba(255,255,255,0.55);border:none;border-radius:6px;cursor:pointer;font-size:20px;line-height:1;color:#0f0f0f;display:flex;align-items:center;justify-content:center;z-index:2;font-family:inherit;font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,0.12);transition:background 0.15s}.fp-modal-arrow:hover{background:rgba(255,255,255,0.85)}.fp-modal-arrow-prev{left:2px}.fp-modal-arrow-next{right:2px}.fp-modal-dots{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:2}.fp-modal-dot{width:7px;height:7px;border-radius:50%;background:rgba(0,0,0,0.3);cursor:pointer;transition:background 0.15s}.fp-modal-dot.active{background:#0f0f0f}.fp-modal-thumbs{display:flex;gap:6px;overflow-x:auto;margin-bottom:14px;scrollbar-width:thin}.fp-modal-thumb{flex:0 0 56px;width:56px;height:56px;background:#fff;border-radius:6px;cursor:pointer;border:2px solid transparent;overflow:hidden;transition:border-color 0.15s}.fp-modal-thumb.active{border-color:#0f0f0f}.fp-modal-thumb img{width:100%;height:100%;object-fit:contain;padding:4px;display:block}@media(max-width:767px){.fp-modal-arrow{width:20px;height:36px;font-size:18px}.fp-modal-thumb{flex:0 0 48px;width:48px;height:48px}}.fp-modal-brand{font-size:11px;font-weight:700;text-transform:uppercase;color:#888;letter-spacing:1px}.fp-modal-name{font-size:20px;font-weight:700;margin:4px 0 8px;line-height:1.2}.fp-modal-sku{font-size:11px;color:#999;margin-bottom:8px}.fp-modal-prices{display:flex;align-items:baseline;gap:10px;margin-bottom:10px}.fp-modal-sale{font-size:28px;font-weight:800}.fp-modal-was{font-size:14px;color:#999;text-decoration:line-through}.fp-modal-off{font-size:12px;color:#2d6a4f;font-weight:600}.fp-modal-qty{display:flex;align-items:center;gap:0;margin:14px 0}.fp-modal-qty-btn{width:40px;height:40px;border:1.5px solid #ddd;background:#fff;font-size:18px;cursor:pointer;font-weight:600}.fp-modal-qty-btn:first-child{border-radius:8px 0 0 8px}.fp-modal-qty-btn:last-child{border-radius:0 8px 8px 0}.fp-modal-qty-val{width:60px;height:40px;border:1.5px solid #ddd;border-left:none;border-right:none;text-align:center;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:center}.fp-modal-add{width:100%;padding:14px;background:#1a1a1a;color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;cursor:pointer;margin-bottom:8px}.fp-modal-add.added{background:#2d6a4f}.fp-modal-view{display:block;text-align:center;padding:12px;color:#185FA5;font-size:13px;text-decoration:none;font-weight:600}.fp-checkout{position:fixed;bottom:0;left:0;right:0;background:#0f0f0f;padding:12px 16px;z-index:9999;transform:translateY(100%);transition:transform 0.25s;display:flex;align-items:center;justify-content:center;gap:20px;border-top:2px solid #1a8a3c}.fp-checkout.visible{transform:translateY(0)}.fp-cart-count{font-size:11px;color:#666;text-transform:uppercase;letter-spacing:0.5px}.fp-cart-total{font-size:20px;font-weight:700;color:#fff;line-height:1}.fp-checkout-btn{background:#1a8a3c;color:#fff;border:none;padding:11px 20px;border-radius:18px;font-size:15px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;cursor:pointer}.fp-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%) translateY(-80px);background:#1a1a1a;color:#fff;padding:9px 16px;border-radius:8px;font-size:13px;z-index:99999;transition:transform 0.25s;white-space:nowrap;border:1px solid #333}.fp-toast.show{transform:translateX(-50%) translateY(0)}.fp-ending{margin:8px var(--p);border-radius:12px;overflow:hidden;display:flex}.fp-ending-left{background:#0f0f0f;padding:16px 18px;flex:1;display:flex;align-items:center;gap:10px}.fp-ending-title{font-size:22px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:1px;line-height:1}.fp-ending-sub{font-size:12px;color:#888;margin-top:3px}.fp-ending-right{background:#DB2026;padding:16px 20px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.fp-ending-cta{font-size:16px;font-weight:700;color:#fff;text-transform:uppercase;text-align:center;line-height:1.2}.fp-faqs{padding:0 var(--p) 8px;display:flex;flex-direction:column;gap:6px}.fp-faq{background:#fff;border-radius:14px;border:1px solid #e5e5e3;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08)}.fp-faq-q{padding:14px 16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-size:13px;color:#0f0f0f;font-weight:600}.fp-faq-icon{font-size:20px;color:#aaa;transition:transform 0.2s;flex-shrink:0;margin-left:8px}.fp-faq-icon.open{transform:rotate(45deg)}.fp-faq-a{max-height:0;overflow:hidden;transition:max-height 0.3s ease}.fp-faq-a.open{max-height:400px}.fp-faq-inner{padding:0 16px 14px;font-size:13px;color:#666;line-height:1.6;border-top:1px solid #e5e5e3}.fp-pad{height:90px}@media(min-width:768px){.fp-section-head{padding-left:12px;padding-right:12px}.fp-chips-wrap{padding-left:12px;padding-right:12px}.fp-featured,.fp-ending{margin-left:12px;margin-right:12px}.fp-faqs,.fp-bundles{padding-left:12px;padding-right:12px}}@media(min-width:1600px){:root{--p:40px}.fp-rich,.fp-skel{width:260px}.fp-btile{width:260px}.fp-cd-card{width:280px}.fp-staff-card{width:320px}.fp-video-card{width:340px}.fp-coupon{width:340px;max-width:340px}.fp-section-title{font-size:24px}.fp-rich-name{font-size:15px}.fp-rich-sale,.fp-rich-reg{font-size:24px}}@media(min-width:2200px){:root{--p:80px}.fp-rich,.fp-skel{width:340px}.fp-btile{width:340px}.fp-cd-card{width:360px}.fp-staff-card{width:400px}.fp-video-card{width:440px}.fp-coupon{width:420px;max-width:420px}.fp-section-title{font-size:30px}.fp-rich-name{font-size:18px}.fp-rich-sku{font-size:13px}.fp-rich-stock,.fp-rich-viewing{font-size:13px}.fp-rich-sale,.fp-rich-reg{font-size:30px}.fp-rich-was{font-size:18px}.fp-rich-add,.fp-cd-add{font-size:14px;padding:12px}}.flyers-page .fp-rich, .flyers-page .fp-cd-card, .flyers-page .fp-brow, .flyers-page .fp-btile, .flyers-page .fp-staff-card, .flyers-page .fp-video-card, .flyers-page .fp-bundle, .flyers-page .fp-coupon, .flyers-page .fp-faq, .flyers-page .fp-recent, .flyers-page .fp-brow-deallabel, .flyers-page .fp-flyer-tab{border-radius:14px!important}.flyers-page .fp-loadmore{border-radius:999px!important}.flyers-page .fp-rich-ribbon{border-radius:12px 0 0 12px!important}.flyers-page .fp-rich-img-wrap, .flyers-page .fp-cd-img-wrap, .flyers-page .fp-recent-img{border-radius:8px!important}.flyers-page .fp-rich-brand, .flyers-page .fp-section-btn, .flyers-page .fp-rich-add, .flyers-page .fp-cd-add{border-radius:14px!important}.fp-checkout-btn{border-radius:18px!important}.flyers-page .fp-rich-coupon{border-radius:8px!important}.flyers-page .fp-cd-card{overflow:hidden}.flyers-page .fp-cd-timer{margin:-10px -10px 8px -10px!important;border-radius:14px 14px 0 0!important}.fp-modal.open{display:flex!important;align-items:center!important;justify-content:center!important}.fp-modal{align-items:center!important;padding:24px!important}.fp-modal-box{max-height:70vh!important;max-width:440px!important;border-radius:16px!important;overflow:hidden!important;padding:0!important;display:flex!important;flex-direction:column!important;margin:auto!important}.fp-modal-box #fp-modal-content{overflow-y:auto!important;overflow-x:hidden!important;padding:20px!important;-webkit-overflow-scrolling:touch!important;flex:1 1 auto!important;min-height:0!important}.fp-modal-close{top:14px!important;right:14px!important;z-index:5!important}.fp-modal-thumbs{display:none!important}.fp-modal-gallery,.fp-modal-img,.fp-modal-slide{max-height:300px!important;aspect-ratio:auto!important}.fp-modal-slide img,.fp-modal-img img{max-height:300px!important}.fp-modal-prices{display:flex!important;align-items:baseline!important;gap:10px!important;position:relative!important}.fp-modal-was{order:1!important}.fp-modal-sale{order:2!important;color:#DB2026!important}.fp-modal-off{order:3!important;position:absolute!important;right:-20px!important;top:50%!important;transform:translateY(-50%)!important;margin:0!important;background:rgba(26,138,60,0.92)!important;color:#fff!important;font-size:13px!important;font-weight:800!important;line-height:1.2!important;padding:4px 14px!important;white-space:nowrap!important;border:1px solid rgba(255,255,255,0.45)!important;border-right:none!important;border-radius:18px 0 0 18px!important;box-shadow:0 2px 5px rgba(0,0,0,0.22)!important;text-shadow:0 1px 1px rgba(0,0,0,0.35)!important}.fp-modal-actions{display:flex!important;gap:12px!important;align-items:stretch!important;margin:10px 0 4px 0!important}.fp-modal-qty{margin:0!important;flex:0 0 auto!important}.fp-modal-qty-btn{height:44px!important;width:44px!important}.fp-modal-qty-val{height:44px!important}.fp-modal-add{flex:1 1 auto!important;width:auto!important;height:44px!important;margin:0!important;padding:0 16px!important;border-radius:14px!important;display:flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap!important}.fp-modal-view{margin-top:4px!important;padding-bottom:0!important}.fp-modal-readmore{color:#185FA5!important;font-weight:600!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer!important}.fp-modal-readmore:hover{text-decoration:underline!important}.fp-modal-desc-expanded{color:#444!important}.fp-modal-desc-expanded p{margin:0 0 10px 0!important;line-height:1.55!important}.fp-modal-desc-expanded h1,.fp-modal-desc-expanded h2,.fp-modal-desc-expanded h3,.fp-modal-desc-expanded h4,.fp-modal-desc-expanded h5,.fp-modal-desc-expanded h6{font-size:14px!important;font-weight:700!important;color:#0f0f0f!important;margin:14px 0 6px 0!important;text-transform:none!important;letter-spacing:0!important;line-height:1.3!important}.fp-modal-desc-expanded ul,.fp-modal-desc-expanded ol{margin:0 0 10px 0!important;padding-left:20px!important}.fp-modal-desc-expanded li{margin:0 0 4px 0!important;line-height:1.5!important}.fp-modal-desc-expanded strong,.fp-modal-desc-expanded b{font-weight:700!important;color:#0f0f0f!important}.fp-modal-desc-expanded br{display:block!important;content:\"\"!important;margin-top:4px!important}.fp-modal-brand-badge{border-radius:14px!important}@media(max-width:380px){.fp-modal-actions{flex-direction:column!important;align-items:stretch!important}.fp-modal-qty{align-self:flex-start!important}}@media(min-width:1600px){.fp-modal-box{max-width:520px!important}.fp-modal-gallery,.fp-modal-img,.fp-modal-slide,.fp-modal-slide img,.fp-modal-img img{max-height:300px!important}}@media(min-width:2200px){.fp-modal-box{max-width:620px!important}.fp-modal-box #fp-modal-content{padding:28px!important}.fp-modal-gallery,.fp-modal-img,.fp-modal-slide,.fp-modal-slide img,.fp-modal-img img{max-height:380px!important}.fp-modal-name{font-size:24px!important}.fp-modal-sale{font-size:34px!important}.fp-modal-add,.fp-modal-qty-btn,.fp-modal-qty-val{height:52px!important}.fp-modal-qty-btn{width:52px!important}}.flyers-page .fp-rich{transition:transform .16s ease, box-shadow .16s ease}.flyers-page .fp-flyer-tab img, .flyers-page .fp-promo-banner img{transition:transform .45s ease}.flyers-page .fp-featured{transition:transform .16s ease, box-shadow .16s ease}@media (hover:hover) and (pointer:fine){.flyers-page .fp-rich:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(0,0,0,0.18)}.flyers-page .fp-flyer-tab:hover{box-shadow:0 12px 26px rgba(0,0,0,0.28)}.flyers-page .fp-flyer-tab:hover img{transform:scale(1.06)}.flyers-page .fp-promo-banner:hover{box-shadow:0 14px 30px rgba(0,0,0,0.22)}.flyers-page .fp-promo-banner:hover img{transform:scale(1.04)}.flyers-page .fp-featured:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(0,0,0,0.28)}}@media (prefers-reduced-motion: reduce){.flyers-page .fp-rich, .flyers-page .fp-flyer-tab img, .flyers-page .fp-promo-banner img, .flyers-page .fp-featured{transition:none}.flyers-page .fp-rich:hover, .flyers-page .fp-featured:hover{transform:none}.flyers-page .fp-flyer-tab:hover img, .flyers-page .fp-promo-banner:hover img{transform:none}}@media(max-width:767px){.fp-rich-grid{-webkit-overflow-scrolling:touch}}.fp-cat-grid{display:grid !important;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;overflow:visible;padding:4px 2px}@media(min-width:1600px){.fp-cat-grid{grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}}@media(min-width:2200px){.fp-cat-grid{grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:18px}}.fp-cat-grid .fp-rich{width:auto;min-width:0}.fp-rich-choose{display:flex;align-items:center;justify-content:center;text-decoration:none}@media(max-width:600px){.fp-cat-grid{grid-template-columns:repeat(2,1fr);gap:10px}}.fp-rich{border-radius:14px!important}.fp-rich-img-wrap,.fp-rich-ph{border-radius:8px!important}.fp-rich-img-wrap img{border-radius:8px!important}.fp-rich-brand,.fp-rich-add,.fp-cd-add{border-radius:14px!important}.fp-rich-coupon{border-radius:8px!important}.fp-rich-ribbon{border-radius:12px 0 0 12px!important}.fp-rich-tag{border-radius:6px!important}.fp-cat-grid .fp-rich{transition:transform .16s ease,box-shadow .16s ease}@media (hover:hover) and (pointer:fine){.fp-cat-grid .fp-rich:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(0,0,0,0.18)}}@media (prefers-reduced-motion:reduce){.fp-cat-grid .fp-rich{transition:none}.fp-cat-grid .fp-rich:hover{transform:none}}#fp-filter-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:6px 0 16px}#fp-filter-bar .fp-fb-label{background:#0f0f0f;color:#fff;font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;padding:9px 18px;border-radius:999px!important}.fp-fb-group{position:relative}.fp-fb-btn{background:#fff;border:1.5px solid #d5d5d2;border-radius:999px!important;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px}.fp-fb-btn:after{content:\"\\25BE\";font-size:11px;color:#888}.fp-fb-group.open .fp-fb-btn{border-color:#0f0f0f}.fp-fb-menu{display:none;position:absolute;top:calc(100% + 6px);left:0;z-index:60;background:#fff;border:1.5px solid #e5e5e3;border-radius:14px!important;box-shadow:0 10px 30px rgba(0,0,0,0.16);min-width:230px;max-height:340px;overflow:auto;padding:8px}.fp-fb-group.open .fp-fb-menu{display:block}.fp-fb-menu a{display:block;padding:8px 12px;font-size:13px;color:#222;text-decoration:none;border-radius:8px!important}.fp-fb-menu a:hover{background:#f4f4f2}.fp-fb-chip{background:#0f0f0f;color:#fff;font-size:12px;font-weight:600;padding:8px 14px;border-radius:999px!important;text-decoration:none;display:inline-flex;align-items:center;gap:8px}.fp-fb-chip:after{content:\"\\00D7\";font-weight:800}.fp-fb-chip.fp-fb-clear{background:#fff;color:#0f0f0f;border:1.5px solid #0f0f0f}.fp-fb-ct{color:#999;font-size:12px;margin-left:8px}.fp-fb-none{grid-column:1/-1;font-size:15px;font-weight:600;padding:26px 4px}#searchspring-content ul.productGrid>li{display:flex}#searchspring-content ul.productGrid .fp-rich{flex:1 1 auto}#fp-filter-float{position:fixed;bottom:30px;right:85px;z-index:2147483000;padding:12px 18px;background:#000;color:#fff;border:none;border-radius:8px!important;box-shadow:0 6px 18px rgba(0,0,0,.2);cursor:pointer;letter-spacing:.08em;font-weight:600;font-size:12px;display:none}@media(max-width:1024px){#fp-filter-float{bottom:78px;right:12px}}#fp-filter-sheet{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483001}#fp-filter-sheet .fp-fs-backdrop{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.45)}#fp-filter-sheet .fp-fs-panel{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0!important;box-shadow:0 -8px 30px rgba(0,0,0,.25);padding:14px 16px 22px;height:80vh;height:80dvh;overflow:auto}#fp-filter-sheet .fp-fb-group{flex:1 1 100%}#fp-filter-sheet .fp-fb-btn{width:100%;justify-content:space-between}#fp-filter-sheet .fp-fb-menu{position:static;width:100%;min-width:0;max-height:40vh;box-shadow:none;border-radius:12px!important;margin-top:6px}#fp-filter-sheet .fp-fs-head{display:flex;align-items:center;justify-content:space-between;margin:0 0 12px}#fp-filter-sheet .fp-fs-head span{font-weight:800;font-size:14px;letter-spacing:.6px;text-transform:uppercase}#fp-filter-sheet .fp-fs-close{background:#0f0f0f;color:#fff;border:none;border-radius:999px!important;padding:8px 18px;font-weight:700;cursor:pointer}@media(min-width:1025px){#fp-filter-sheet .fp-fs-panel{left:auto;right:30px;bottom:30px;width:820px;max-width:calc(100vw - 60px);height:auto;min-height:340px;max-height:80vh;border-radius:16px!important}}@media(max-width:1024px){#backToTopButton{bottom:150px!important}}.custom-product-carousel-slider .slick-slide .fp-rich{margin-left:auto!important;margin-right:auto!important}";
window.__fpCatTileCss = CAT_TILE_CSS;
var CAT_TILE_MODAL = "<div class=\"fp-modal\" id=\"fp-modal\" onclick=\"if(event.target===this)fpCloseModal()\"> <div class=\"fp-modal-box\" id=\"fp-modal-box\"> <button class=\"fp-modal-close\" onclick=\"fpCloseModal()\">\u00d7</button> <div id=\"fp-modal-content\"></div> </div> </div> <!-- Cart Bar --> <div class=\"fp-checkout\" id=\"fp-checkout\"> <div style=\"text-align:center\"> <div class=\"fp-cart-count\" id=\"fp-cart-count\">0 items</div> <div class=\"fp-cart-total\" id=\"fp-cart-total\">$0.00</div> </div> <button class=\"fp-checkout-btn\" onclick=\"location.href='/checkout'\">Express Checkout \u2192</button> </div><div class=\"fp-toast\" id=\"fp-toast\"></div>";
var CAT_SIDEBAR_HIDE = "#searchspring-sidebar,#facetedSearch,.facetedSearch,.ss__sidebar,.floating-filter-btn,.floating-mobile-filter-btn,.ssc-slideout-button,form.actionBar,.breadcrumbs,.atlas-filter-bar{display:none!important}";

function catInjectInfra(){
  if(!document.getElementById('fp-cat-style')){
    var st=document.createElement('style');
    st.id='fp-cat-style';st.textContent=CAT_TILE_CSS;
    document.head.appendChild(st);
  }
  if(!document.getElementById('fp-modal')){
    var host=document.createElement('div');
    host.innerHTML=CAT_TILE_MODAL;
    while(host.firstChild)document.body.appendChild(host.firstChild);
  }
}

function catWidenContainer(){
  var node=document.getElementById('product-listing-container')||document.querySelector('.page');
  var pad=window.innerWidth>=768?'30px':'10px';
  for(var i=0;i<12&&node;i++){
    node=node.parentElement;
    if(!node||node.tagName==='BODY')break;
    if(node.classList&&node.classList.contains('container')){
      node.style.setProperty('max-width','100%','important');
      node.style.setProperty('width','100%','important');
      node.style.setProperty('margin-left','0','important');
      node.style.setProperty('margin-right','0','important');
      node.style.setProperty('padding-left',pad,'important');
      node.style.setProperty('padding-right',pad,'important');
    }
  }
  var mainCol=document.querySelector('.page-main-content');
  if(mainCol){
    mainCol.style.setProperty('width','100%','important');
    mainCol.style.setProperty('max-width','100%','important');
    mainCol.style.setProperty('flex','0 0 100%','important');
  }
}
async function fpCatPathFromTree(){
  try{
    var ck='fp_catpath_'+location.pathname;
    var hit=fpCacheGet(ck,86400000);
    if(hit)return String(hit).replace(/\s+$/,'');
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return null;
    var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{categoryTree{name path children{name path children{name path children{name path}}}}}}'})}).then(function(r){return r.ok?r.json():null;});
    var tree=d&&d.data&&d.data.site&&d.data.site.categoryTree;
    if(!tree)return null;
    function find(nodes,trail){
      for(var i=0;i<(nodes||[]).length;i++){
        var n=nodes[i],t2=trail.concat(n.name);
        if(n.path===location.pathname)return t2;
        var r=find(n.children,t2);
        if(r)return r;
      }
      return null;
    }
    var names=find(tree,[]);
    if(!names||!names.length){
      var rb=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{route(path:'+JSON.stringify(location.pathname)+'){node{__typename ... on Brand{name}}}}}'})}).then(function(r){return r.ok?r.json():null;});
      var bn=rb&&rb.data&&rb.data.site&&rb.data.site.route&&rb.data.site.route.node;
      if(!bn||bn.__typename!=='Brand'||!bn.name)return null;
      var pb='ss:brand:'+bn.name;
      fpCacheSet(ck,pb);
      return pb;
    }
    var p=names.join('>').replace(/\s+$/,'');
    fpCacheSet(ck,p);
    return p;
  }catch(e){return null;}
}
function fpBrandNorm(s){return String(s||'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();}
async function fpBrandPathForQuery(q){
  try{
    var nq=fpBrandNorm(q).replace(/ /g,'');
    if(nq.length<2)return null;
    var map=fpCacheGet('fp_brandmap_v1',86400000);
    if(!map){
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN)return null;
      var list=[],after=null;
      for(var i=0;i<10;i++){
        var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{brands(first:50'+(after?',after:'+JSON.stringify(after):'')+'){pageInfo{hasNextPage endCursor} edges{node{name path}}}}}'})}).then(function(r){return r.ok?r.json():null;});
        var c=d&&d.data&&d.data.site&&d.data.site.brands;
        if(!c)break;
        c.edges.forEach(function(e){list.push(e.node);});
        if(!c.pageInfo.hasNextPage)break;
        after=c.pageInfo.endCursor;
      }
      if(!list.length)return null;
      var GENERIC=/ (tools?|systems|abrasives|industries|industrial|power|equipment|co|company|inc|ltd|gloves|tapes|machinery|workwear|clamps|hand tools|toolbelts|marker)$/;
      var full={},short={},dup={};
      list.forEach(function(b){
        var n=fpBrandNorm(b.name);
        full[n.replace(/ /g,'')]=b.path;
        var t=n;
        while(GENERIC.test(t)){t=t.replace(GENERIC,'');}
        var k=t.replace(/ /g,'');
        if(k&&k!==n.replace(/ /g,'')){if(short[k]&&short[k]!==b.path)dup[k]=1;short[k]=b.path;}
      });
      Object.keys(dup).forEach(function(k){delete short[k];});
      map={full:full,short:short};
      fpCacheSet('fp_brandmap_v1',map);
    }
    return map.full[nq]||(map.full[nq]===undefined?map.short[nq]:null)||null;
  }catch(e){return null;}
}
var FP_SS_DEFAULT_SORT={'/winter-gear/':'discount','/milwaukee-promotions/':'bestselling'};
var FP_PROMO_SCOPE={'/milwaukee-promotions/':'ss:brands:Milwaukee|Stiletto Tool|Empire'};
var FP_CAT_RULES={'/winter-gear/':{hide:[66308,66315,66319,66320,66321],last:[65065,65067,90757]}};
var FP_CAT_MIX={'/winter-gear/':[
  {name:'Snow Blowers and Shovels',re:/snow|shovel|scraper/i},
  {name:'Clothing and Apparel',re:/Clothing & Apparel/i},
  {name:'Gloves and Traction',re:/glove|footwear|icetred|traction/i},
  {name:'Heaters, Cords and Power',re:/\|[^|]*(heater|BTU|extension cord|SJEOOW|power source|power bank)[^|]*$/i},
  {name:'Lighting',re:/./}
]};
function fpMixGroups(results,groups){
  var buckets=groups.map(function(){return [];});
  results.forEach(function(x){
    var txt=(x.categories_hierarchy||[]).join(' | ').replace(/&gt;/g,'>').replace(/&amp;/g,'&')+' | '+String(x.name||'').replace(/&amp;/g,'&');
    for(var i=0;i<groups.length;i++){if(groups[i].re.test(txt)){buckets[i].push(x);return;}}
    buckets[buckets.length-1].push(x);
  });
  var CAP=2,PER=6,isLast={},rest=[];
  buckets[buckets.length-1].forEach(function(x){isLast[x.uid]=1;});
  results.forEach(function(x){rest.push(x);});
  var out=[];
  while(rest.length){
    var win=out.slice(-(PER-1)),n=0;
    win.forEach(function(x){if(isLast[x.uid])n++;});
    var pick=0;
    if(n>=CAP&&isLast[rest[0].uid]){
      for(var k=0;k<rest.length;k++){if(!isLast[rest[k].uid]){pick=k;break;}}
    }
    out.push(rest.splice(pick,1)[0]);
  }
  return out;
}
var FP_CAT_TOP={'/winter-gear/':{re:/snow ?blower|snow thrower|generator/i,not:/cover|attachment|shovel/i}};
function fpTopFirst(list,rule){
  if(!rule||!list)return list;
  var top=[],rest=[];
  list.forEach(function(x){var n=String(x.name||'');(rule.re.test(n)&&!rule.not.test(n)?top:rest).push(x);});
  return top.concat(rest);
}
function ssCatPath(){
  if(/^\/new-arrivals\//.test(location.pathname))return 'New Arrivals';
  var names=[].slice.call(document.querySelectorAll('.breadcrumbs li')).map(function(li){
    return (li.textContent||'').replace(/\s+/g,' ').trim();
  }).filter(Boolean);
  if(names.length&&/^home$/i.test(names[0]))names.shift();
  return names.length?names.join('>'):null;
}
function ssFParams(){
  var brands=[],cats=[],price=null,stock=false,sys=null,onsale=false,trades=[],bcat=null,specs={};
  try{
    var sp=new URLSearchParams(location.search);
    brands=sp.getAll('fbrand').filter(Boolean);
    cats=sp.getAll('fcat').filter(Boolean);
    cats=cats.filter(function(c,i){
      if(cats.indexOf(c)!==i)return false;
      return !cats.some(function(o){return o!==c&&o.indexOf(c+'>')===0;});
    });
    sys=sp.get('fsys')||null;
    bcat=sp.get('fbcat')||null;
    onsale=FP_FB_ONSALE&&sp.get('fonsale')==='1';
    trades=FP_FB_TRADE_FIELD?sp.getAll('ftrade').filter(Boolean):[];
    specs=fpSpecRead(sp);
    price=sp.get('fprice')||null;
    stock=sp.get('fstock')==='1';
  }catch(e){}
  return {brands:brands,cats:cats,bcat:bcat,sys:sys,price:price,stock:stock,onsale:onsale,trades:trades,specs:specs,any:fpSpecAny(specs)||brands.length>0||cats.length>0||!!bcat||!!sys||!!price||stock||onsale||trades.length>0};
}
var FP_FB_TAG_LABELS=true;
var FP_FB_ONSALE=false;
var FP_FB_LAYOUT='sidebar';
var FP_FB_SPECS=[
  {name:'Voltage',param:'fvolt',fields:['custom_voltage','voltage']},
  {name:'Battery Ah',param:'fah',fields:['custom_battery_ah','battery_ah']}
];
function fpSpecRead(sp){var o={};FP_FB_SPECS.forEach(function(s){o[s.param]=sp.getAll(s.param).filter(Boolean);});return o;}
function fpSpecAny(o){return FP_FB_SPECS.some(function(s){return o&&o[s.param]&&o[s.param].length>0;});}
var FP_SPEC_FIELD={};
function fpSpecField(s){return FP_SPEC_FIELD[s.param]||s.fields[0];}
function fpSpecSort(a,b){var x=parseFloat(a),y=parseFloat(b);if(!isNaN(x)&&!isNaN(y)&&x!==y)return x-y;return String(a).localeCompare(String(b));}
var FP_FB_TRADE_FIELD='';
var FP_SIDE_MORE=9;
function fpNoneClear(){
  if(!ssFParams().any)return '';
  var u=ssUrlWith(function(sp){['fbrand','fcat','fbcat','fsys','fprice','fstock','fonsale','ftrade','fvolt','fah'].forEach(function(k){sp.delete(k);});});
  return ' <a class="fp-fb-none-clear" data-fpf="clear||" href="'+String(u).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">Clear all filters</a>';
}
document.addEventListener('click',function(ev){
  var a=ev.target&&ev.target.closest?ev.target.closest('a.fp-fb-none-clear'):null;
  if(!a||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
  fpFilterTrack(a);
  if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
});
function fpBarPin(){
  if(window.__fpBarPinBound)return;
  window.__fpBarPinBound=1;
  var setTop=function(){
    var h=0;
    [].slice.call(document.querySelectorAll('.atlas-promo-bar,.sticky-header')).forEach(function(el){
      var c=getComputedStyle(el);
      if(c.position!=='fixed'||c.display==='none'||c.visibility==='hidden')return;
      var r=el.getBoundingClientRect();
      if(r.height>0&&r.top<200&&r.bottom>h)h=r.bottom;
    });
    document.documentElement.style.setProperty('--fp-bar-top',Math.round(h)+'px');
    var bg=getComputedStyle(document.body).backgroundColor;
    if(bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')document.documentElement.style.setProperty('--fp-bar-bg',bg);
  };
  var tk=null;
  var later=function(){if(tk)return;tk=setTimeout(function(){tk=null;setTop();},100);};
  window.addEventListener('scroll',later,{passive:true});
  window.addEventListener('resize',later);
  setTop();
}
async function ssPriceBounds(catPath,f){
  try{
    var ck='fp_pb_'+catPath+'|'+location.search.replace(/([?&])fprice=[^&]*&?/,'$1');
    var hit=fpCacheGet(ck,900000);
    if(hit)return hit;
    var p={brands:f.brands,cats:f.cats,bcat:f.bcat,sys:f.sys,price:null,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
    var base=ssSearchUrl(catPath,p,1,2).replace(/&sort\.[^&]+/g,'');
    var r=await Promise.all(['asc','desc'].map(function(d){
      return fetch(base+'&sort.calculated_price='+d).then(function(x){return x.ok?x.json():null;});
    }));
    var a=r[0]&&r[0].results&&r[0].results[0],b=r[1]&&r[1].results&&r[1].results[0];
    var lo=a?Number(a.price):NaN,hi=b?Number(b.price):NaN;
    if(isNaN(lo)||isNaN(hi)||hi<=lo)return null;
    var out=[lo,hi];
    fpCacheSet(ck,out);
    return out;
  }catch(e){return null;}
}
function ssPriceRange(g,catPath,f,now){
  var menu=g&&g.querySelector('.fp-fb-menu');
  if(!menu||!catPath)return;
  g.classList.add('fp-fb-group-price');
  var box=document.createElement('div');
  box.className='fp-fb-range';
  box.innerHTML='<div class="fp-fb-range-h">Or set your own range</div>'
    +'<div class="fp-fb-range-track"><div class="fp-fb-range-fill"></div>'
    +'<input type="range" class="fp-fb-range-lo" aria-label="Minimum price">'
    +'<input type="range" class="fp-fb-range-hi" aria-label="Maximum price"></div>'
    +'<div class="fp-fb-range-row"><label><span>$</span><input type="number" inputmode="numeric" class="fp-fb-range-min" aria-label="Minimum price"></label>'
    +'<span class="fp-fb-range-to">to</span>'
    +'<label><span>$</span><input type="number" inputmode="numeric" class="fp-fb-range-max" aria-label="Maximum price"></label></div>'
    +'<button type="button" class="fp-fb-range-go">Apply price range</button>';
  box.addEventListener('click',function(ev){ev.stopPropagation();});
  menu.appendChild(box);
  var lo=box.querySelector('.fp-fb-range-lo'),hi=box.querySelector('.fp-fb-range-hi');
  var mn=box.querySelector('.fp-fb-range-min'),mx=box.querySelector('.fp-fb-range-max');
  var fill=box.querySelector('.fp-fb-range-fill'),go=box.querySelector('.fp-fb-range-go');
  var ready=false,A=0,B=0,STEPS=1000,CURVE=2.6;
  function nice(v){var s=v<200?5:(v<1000?10:(v<5000?50:100));return Math.round(v/s)*s;}
  function clamp(v){v=Number(v);if(isNaN(v))return null;return Math.min(Math.max(v,A),B);}
  function toVal(pos){
    pos=Number(pos);
    if(pos<=0)return A;
    if(pos>=STEPS)return B;
    return clamp(nice(A+(B-A)*Math.pow(pos/STEPS,CURVE)));
  }
  function toPos(v){return Math.round(Math.pow((clamp(v)-A)/((B-A)||1),1/CURVE)*STEPS);}
  function paint(){
    fill.style.left=(Number(lo.value)/STEPS*100)+'%';
    fill.style.right=((STEPS-Number(hi.value))/STEPS*100)+'%';
  }
  function setBounds(a,b){
    A=Math.floor(a);B=Math.ceil(b);
    if(B<=A)B=A+1;
    [lo,hi].forEach(function(r){r.min=0;r.max=STEPS;r.step=1;});
    var cur=String(f.price||'').split(':');
    var l=(cur[0]&&cur[0]!=='*')?clamp(cur[0]):A,h=(cur[1]&&cur[1]!=='*')?clamp(cur[1]):B;
    if(l===null)l=A;if(h===null)h=B;
    lo.value=toPos(l);hi.value=toPos(h);mn.value=l;mx.value=h;
    paint();
    ready=true;box.classList.add('is-ready');
  }
  lo.addEventListener('input',function(){if(Number(lo.value)>Number(hi.value))lo.value=hi.value;mn.value=toVal(lo.value);paint();});
  hi.addEventListener('input',function(){if(Number(hi.value)<Number(lo.value))hi.value=lo.value;mx.value=toVal(hi.value);paint();});
  mn.addEventListener('change',function(){var v=clamp(mn.value);if(v===null)v=A;if(v>Number(mx.value))v=Number(mx.value);mn.value=v;lo.value=toPos(v);paint();});
  mx.addEventListener('change',function(){var v=clamp(mx.value);if(v===null)v=B;if(v<Number(mn.value))v=Number(mn.value);mx.value=v;hi.value=toPos(v);paint();});
  function apply(){
    if(!ready)return;
    var l=clamp(mn.value),h=clamp(mx.value);
    if(l===null)l=A;if(h===null)h=B;
    if(l>h){var t=l;l=h;h=t;}
    var url=ssUrlWith(function(sp){sp.set('fprice',l+':'+h);});
    var tag=document.createElement('a');
    tag.setAttribute('data-fpf','add|Price|$'+l+' - $'+h);
    fpFilterTrack(tag);
    if(!fpFilterSoftNav(url))location.href=url;
  }
  go.addEventListener('click',apply);
  [mn,mx].forEach(function(i){i.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();i.blur();apply();}});});
  var asked=false;
  function load(){
    if(asked)return;
    asked=true;
    ssPriceBounds(catPath,f).then(function(b){if(b)setBounds(b[0],b[1]);else box.style.display='none';});
  }
  g.querySelector('.fp-fb-btn').addEventListener('click',load);
  if(now)load();
}
function fpFilterTrack(a){
  try{
    var p=String(a.getAttribute('data-fpf')||'').split('|');
    if(!p[0])return;
    var data={filter_action:p[0],filter_type:p[1]||'',filter_value:p.slice(2).join('|'),page_path:location.pathname};
    if(typeof window.gtag==='function')window.gtag('event','filter_used',data);
    else if(window.dataLayer&&window.dataLayer.push)window.dataLayer.push(Object.assign({event:'filter_used'},data));
  }catch(e){}
}
function fpSheetAdopt(bar){
  var panel=document.querySelector('#fp-filter-sheet .fp-fs-panel');
  if(!panel||!bar||!bar.parentNode)return;
  var old=document.getElementById('fp-filter-ph');
  if(old&&old.parentNode)old.parentNode.removeChild(old);
  var ph=document.createElement('div');
  ph.id='fp-filter-ph';ph.style.display='none';
  bar.parentNode.replaceChild(ph,bar);
  panel.insertBefore(bar,panel.querySelector('.fp-fs-show'));
  fpSheetShowText();
}
function fpSheetShowText(busy){
  var btn=document.querySelector('#fp-filter-sheet .fp-fs-show,#fp-filter-side .fp-fs-show');
  if(!btn)return;
  var ct=document.querySelector('#fp-filter-bar .fp-fb-count');
  btn.textContent=busy?'Updating...':(ct?'Show '+ct.textContent:'Show results');
}
function fpFilterSoftNav(href){
  try{
    if(typeof window.__fpSoftRender!=='function'||!history.pushState)return false;
    var u=new URL(href,location.href);
    if(u.origin!==location.origin||u.pathname!==location.pathname)return false;
    fpSheetShowText(true);
    var top=document.querySelector('.fp-cat-grid');
    if(top){
      var y=top.getBoundingClientRect().top+window.pageYOffset-260;
      if(window.pageYOffset>y)window.scrollTo(0,Math.max(0,y));
    }
    if(!history.state||!history.state.fpSoft)history.replaceState({fpSoft:1,q:location.search},'',location.pathname+location.search+location.hash);
    history.pushState({fpSoft:1,q:u.search},'',u.pathname+u.search);
    window.__fpSoftSearch=location.search;
    fpSideStale();
    window.__fpSoftRender();
    return true;
  }catch(e){return false;}
}
window.addEventListener('popstate',function(e){
  var st=e.state;
  if(!st||!st.fpSoft)return;
  e.stopImmediatePropagation();
  if(typeof st.q==='string'&&location.search!==st.q){
    try{history.replaceState(st,'',location.pathname+st.q);}catch(x){}
  }
  if(typeof window.__fpSoftRender!=='function'){location.reload();return;}
  if(window.__fpSoftSearch===location.search)return;
  window.__fpSoftSearch=location.search;
  fpSideStale();
  try{window.__fpSoftRender();}catch(x){location.reload();}
},true);
function ssDropSys(sp){
  var s=sp.get('fsys');
  if(!s)return;
  sp.delete('fsys');
  var keep=sp.getAll('fcat').filter(function(x){return x!==s&&x.indexOf(s+'>')!==0;});
  sp.delete('fcat');
  keep.forEach(function(x){sp.append('fcat',x);});
}
function ssCatStepBack(c,scope,sys){
  c=String(c||'');
  var i=c.lastIndexOf('>');
  if(i<0)return null;
  var p=c.slice(0,i);
  if(p==='Brands')return null;
  if(sys&&(p===sys||String(sys).indexOf(p+'>')===0))return null;
  if(scope&&String(scope).indexOf('ss:')!==0&&(p===scope||String(scope).indexOf(p+'>')===0))return null;
  return p;
}
var FP_SYS_RE=/\b\d{2,3}\s?V\b|\bsystem\b|\bM12\b|\bM18\b|MX FUEL|\bXGT\b|\bLXT\b|\bCXT\b|powershift/i;
var FP_SYS_NOT=/system support/i;
var FP_KIDS_TTL=86400000,FP_KIDS_VER="v1",FP_KIDS_BASE=null,FP_KIDS_ROOTS={};
function fpPathKey(p){return String(p||'').split('>').map(function(s){return s.replace(/\s+/g,' ').trim().toLowerCase();}).join('>');}
function fpKidsQuery(q){
  STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
  if(!STORE_TOKEN)return Promise.resolve(null);
  return fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:q})})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){return (d&&d.data&&d.data.site&&d.data.site.categoryTree)||null;})
    .catch(function(){return null;});
}
function fpKidsBase(){
  if(FP_KIDS_BASE)return FP_KIDS_BASE;
  FP_KIDS_BASE=(async function(){
    var ck='fp_catkids_'+FP_KIDS_VER;
    var hit=fpCacheGet(ck,FP_KIDS_TTL);
    if(hit&&hit.k)return hit;
    var tree=await fpKidsQuery('{site{categoryTree{name children{name children{entityId name children{name}}}}}}');
    if(!tree)return {k:{},i:{}};
    var out={k:{},i:{}};
    (function walk(nodes,trail){
      (nodes||[]).forEach(function(nd){
        var t2=trail.concat(fpPathKey(nd.name));
        if(nd.children&&nd.children.length){
          out.k[t2.join('>')]=1;
          if(t2.length===3&&nd.entityId)out.i[t2.join('>')]=nd.entityId;
          walk(nd.children,t2);
        }
      });
    })(tree,[]);
    fpCacheSet(ck,out);
    return out;
  })();
  return FP_KIDS_BASE;
}
function fpKidsRoot(id,rootKey){
  if(FP_KIDS_ROOTS[id])return FP_KIDS_ROOTS[id];
  FP_KIDS_ROOTS[id]=(async function(){
    var ck='fp_catkids_'+FP_KIDS_VER+'_'+id;
    var hit=fpCacheGet(ck,FP_KIDS_TTL);
    if(hit)return hit;
    var tree=await fpKidsQuery('{site{categoryTree(rootEntityId:'+parseInt(id,10)+'){name children{name children{name children{name}}}}}}');
    var out={};
    if(!tree||!tree[0])return out;
    (function walk(nodes,trail){
      (nodes||[]).forEach(function(nd){
        var t2=trail.concat(fpPathKey(nd.name));
        if(nd.children&&nd.children.length){out[t2.join('>')]=1;walk(nd.children,t2);}
      });
    })(tree[0].children,rootKey.split('>'));
    fpCacheSet(ck,out);
    return out;
  })();
  return FP_KIDS_ROOTS[id];
}
async function fpKidsHas(path){
  try{
    var key=fpPathKey(path),parts=key.split('>');
    var base=await fpKidsBase();
    if(parts.length<=3)return !!base.k[key];
    var rootKey=parts.slice(0,3).join('>'),id=base.i[rootKey];
    if(!id)return false;
    var sub=await fpKidsRoot(id,rootKey);
    return !!sub[key];
  }catch(e){return false;}
}
function fpKidsMark(g){
  try{
    [].slice.call(g.querySelectorAll('a.fp-fo[data-p]')).forEach(function(a){
      fpKidsHas(a.getAttribute('data-p')).then(function(yes){if(yes)a.classList.add('fp-fo-kids');}).catch(function(){});
    });
  }catch(e){}
}
function fpAZ(a,b){return String((a&&(a.label||a.t))||'').localeCompare(String((b&&(b.label||b.t))||''),'en',{sensitivity:'base',numeric:true});}
var FP_SYS_MULTI_MAX=4;
var FP_CAT_HIDE={'Brands':1,'New Arrivals':1,'Best Selling Products':1};
["Heads","Handles","Grips","Aluminum","Titanium"].forEach(function(nm){FP_CAT_HIDE[nm]=1;});
var FP_TOPCAT_PATHS=["/new-arrivals/"];
var FP_SPEC_OFF_PATHS=["/new-arrivals/"];
async function fpTopCatRows(catPath,f){
  try{
    var ck='fp_topcats_'+catPath+'|'+location.search;
    var hit=fpCacheGet(ck,900000);
    if(hit)return hit;
    var tops=fpCacheGet('fp_topcat_names',86400000);
    if(!tops){
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN)return [];
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:'{site{categoryTree{name}}}'})}).then(function(r){return r.ok?r.json():null;});
      var tr=d&&d.data&&d.data.site&&d.data.site.categoryTree;
      if(!tr)return [];
      tops=tr.map(function(x){return String(x.name||'').replace(/\s+$/,'');}).filter(Boolean);
      fpCacheSet('fp_topcat_names',tops);
    }
    var f2=Object.assign({},f,{cats:[],bcat:null,sys:null});
    var base=ssSearchUrl(catPath,f2,1,1);
    var out=await Promise.all(tops.filter(function(nm){
      return !FP_CAT_HIDE[nm]&&nm!==catPath&&!/^(Sale|Hidden From Navigation)$/i.test(nm);
    }).map(function(nm){
      return fetch(base+'&filter.categories_hierarchy='+encodeURIComponent(nm)).then(function(r){return r.json();}).then(function(j){
        return {value:nm,label:nm,count:(j&&j.pagination&&j.pagination.totalResults)||0};
      }).catch(function(){return null;});
    }));
    out=out.filter(function(v){return v&&v.count>0;}).sort(function(a,b){return b.count-a.count;});
    fpCacheSet(ck,out);
    return out;
  }catch(e){return [];}
}
async function ssSystemsFor(catPath,f,brand){
  try{
    var ck='fp_sys_'+catPath+'|'+brand+'|'+location.search;
    var hit=fpCacheGet(ck,900000);
    if(hit)return hit;
    var norm=fpBrandNorm(brand);
    function isBrand(name){var b=fpBrandNorm(name);return b===norm||b.indexOf(norm+' ')===0;}
    var probe={brands:[brand],cats:['Brands'].concat(f.cats||[]),sys:null,price:f.price,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
    function probeUrl(p){
      var u=ssSearchUrl(catPath,p,1,2);
      if(String(catPath).indexOf('ss:')!==0){
        u=u.replace('&bgfilter.categories_hierarchy='+encodeURIComponent(catPath),'')
          +'&filter.categories_hierarchy='+encodeURIComponent(catPath);
      }
      return u;
    }
    async function kids(p){
      var d=await fetch(probeUrl(p)).then(function(r){return r.ok?r.json():null;});
      var fa=((d&&d.facets)||[]).filter(function(x){return x.field==='categories_hierarchy';})[0];
      return (fa&&fa.values)||[];
    }
    var vals=await kids(probe);
    if(vals.length&&vals.every(function(v){return String(v.value).split('>').length===2;})){
      var br=vals.filter(function(v){return isBrand(v.label);})[0];
      if(!br){fpCacheSet(ck,[]);return [];}
      probe.cats=[br.value].concat(f.cats||[]);
      vals=await kids(probe);
    }
    var out=vals.filter(function(v){
      var parts=String(v.value).split('>');
      if(parts.length!==3||parts[0]!=='Brands'||!isBrand(parts[1]))return false;
      return FP_SYS_RE.test(v.label)&&!FP_SYS_NOT.test(v.label);
    }).map(function(v){return {label:v.label,value:v.value,count:v.count};});
    fpCacheSet(ck,out);
    return out;
  }catch(e){return [];}
}
var FP_PL_PATHS=["/cyber-monday/"];
var FP_PL_HOST="https://fp-page-list.invalid/api/search/search.json";
var FP_PL_BANDS=[['*','49.99','Less than $50'],['50','99.99','$50 to $99'],['100','199.99','$100 to $199'],['200','499.99','$200 to $499'],['500','749.99','$500 to $749'],['750','999.99','$750 to $999'],['1000','1499.99','$1000 to $1499'],['1500','1999.99','$1500 to $1999'],['2000','2499.99','$2000 to $2499'],['2500','*','More than $2500']];
var FP_PL_FROM=Date.UTC(2026,10,28,5,0,0),FP_PL_TO=Date.UTC(2026,11,2,14,0,0);
function fpIsPageList(){
  if(FP_PL_PATHS.indexOf(location.pathname.replace(/\/+$/,'/'))<0)return false;
  var now=Date.now();
  return /[?&]bkcyber=1/.test(location.search)||(now>=FP_PL_FROM&&now<FP_PL_TO);
}
var FP_PL=null;
function fpPlData(){
  if(FP_PL)return FP_PL;
  var el=document.getElementById("fp-cyber-data");
  if(!el)return null;
  var raw;
  try{raw=JSON.parse(el.textContent||el.value||'');}catch(e){return null;}
  if(!raw||!Array.isArray(raw.p))return null;
  var anc=(raw.c||[]).map(function(path){
    var parts=String(path).split('>'),out=[];
    for(var i=1;i<=parts.length;i++)out.push(parts.slice(0,i).join('>'));
    return out;
  });
  var list=raw.p.map(function(r,i){
    var has={},paths=[];
    for(var k=4;k<r.length;k++)(anc[r[k]]||[]).forEach(function(x){if(!has[x]){has[x]=1;paths.push(x);}});
    return {id:r[0],sku:(raw.k&&raw.k[i])?String(raw.k[i]).toUpperCase():'',brand:(raw.b||[])[r[1]]||'',price:Number(r[2])||0,opt:(r[3]&2)?1:0,has:has,paths:paths,rank:i,disc:(raw.d&&Number(raw.d[i]))||0,url:(raw.u&&raw.u[r[0]])||''};
  });
  FP_PL={list:list};
  return FP_PL;
}
function fpPlAnswer(url){
  var d=fpPlData();
  if(!d)return null;
  var sp=new URL(url).searchParams;
  var brands=sp.getAll('filter.brand').concat(sp.getAll('bgfilter.brand'));
  var cats=sp.getAll('bgfilter.categories_hierarchy').concat(sp.getAll('filter.categories_hierarchy'));
  var lo=sp.get('filter.calculated_price.low'),hi=sp.get('filter.calculated_price.high');
  lo=lo===null||lo==='*'?null:Number(lo);hi=hi===null||hi==='*'?null:Number(hi);
  var okCat=function(p){for(var i=0;i<cats.length;i++)if(!p.has[cats[i]])return false;return true;};
  var okBrand=function(p){return !brands.length||brands.indexOf(p.brand)>-1;};
  var okPrice=function(p){return (lo===null||p.price>=lo)&&(hi===null||p.price<=hi);};
  var m=[],brandCt={},bandCt=FP_PL_BANDS.map(function(){return 0;});
  var offK=fpOfferKey(),src=(offK&&FP_OFFER_SETS)?d.list.filter(function(p){return fpOfferHas(offK,p);}):d.list;
  src.forEach(function(p){
    if(!okCat(p))return;
    var b=okBrand(p),pr=okPrice(p);
    if(pr&&p.brand)brandCt[p.brand]=(brandCt[p.brand]||0)+1;
    if(b)for(var i=0;i<FP_PL_BANDS.length;i++){
      var bl=FP_PL_BANDS[i][0]==='*'?null:Number(FP_PL_BANDS[i][0]),bh=FP_PL_BANDS[i][1]==='*'?null:Number(FP_PL_BANDS[i][1]);
      if((bl===null||p.price>=bl)&&(bh===null||p.price<=bh)){bandCt[i]++;break;}
    }
    if(b&&pr)m.push(p);
  });
  var first=cats.length?cats[0]:'',depth=first?first.split('>').length:0,kidCt={};
  m.forEach(function(p){
    p.paths.forEach(function(x){
      var parts=x.split('>');
      if(parts.length!==depth+1)return;
      if(first&&x.indexOf(first+'>')!==0)return;
      kidCt[x]=(kidCt[x]||0)+1;
    });
  });
  var catVals=Object.keys(kidCt).map(function(x){return {active:false,type:'value',value:x,label:x.split('>').pop(),count:kidCt[x]};})
    .sort(function(a,b){return b.count-a.count||(a.label<b.label?-1:1);});
  var brandVals=Object.keys(brandCt).sort(function(a,b){return a.toLowerCase()<b.toLowerCase()?-1:1;})
    .map(function(x){return {active:brands.indexOf(x)>-1,type:'value',value:x,label:x,count:brandCt[x]};});
  var bandVals=[];
  FP_PL_BANDS.forEach(function(b,i){if(bandCt[i])bandVals.push({active:false,type:'range',low:b[0],high:b[1],label:b[2],count:bandCt[i]});});
  var sort=sp.get('sort.calculated_price');
  if(sort==='asc')m.sort(function(a,b){return a.price-b.price||a.rank-b.rank;});
  else if(sort==='desc')m.sort(function(a,b){return b.price-a.price||a.rank-b.rank;});
  else if(sp.get('sort.ss_pct_off')==='desc')m.sort(function(a,b){return b.disc-a.disc||a.rank-b.rank;});
  var per=Math.max(1,parseInt(sp.get('resultsPerPage'),10)||40),page=Math.max(1,parseInt(sp.get('page'),10)||1);
  var pages=Math.max(1,Math.ceil(m.length/per));
  var res=m.slice((page-1)*per,page*per).map(function(p){
    return {uid:String(p.id),id:String(p.id),price:String(p.price),brand:p.brand,url:p.url,ss_has_options:p.opt?'1':'0',categories_hierarchy:p.paths};
  });
  return {results:res,facets:[
      {field:'categories_hierarchy',type:'hierarchy',values:catVals},
      {field:'brand',values:brandVals},
      {field:'calculated_price',type:'list',values:bandVals}],
    pagination:{totalResults:m.length,currentPage:page,totalPages:pages,perPage:per},
    query:{matchType:'primary'},merchandising:{redirect:'',content:{}}};
}
(function(){
  if(!fpIsPageList()||!window.fetch||window.__fpPlFetch)return;
  window.__fpPlFetch=1;
  var real=window.fetch;
  window.fetch=function(u){
    if(typeof u==='string'&&u.indexOf(FP_PL_HOST)===0){
      var wait=(fpOfferKey()&&!FP_OFFER_SETS)?fpOfferLoad():Promise.resolve();
      return wait.then(function(){
        var a=null;
        try{a=fpPlAnswer(u);}catch(e){a=null;}
        return {ok:!!a,status:a?200:500,json:function(){return Promise.resolve(a);}};
      });
    }
    return real.apply(this,arguments);
  };
})();
var FP_OFFERS=[
  {k:'bf',label:'Black Friday coupon deals',gid:'1717292712',by:'sku'},
  {k:'mil',label:'Milwaukee FORGE deals',gid:'117531773',by:'id'},
  {k:'dew',label:'DEWALT battery deals',gid:'792687229',by:'id'},
  {k:'bos',label:'Bosch Spend and Save',brand:'bosch'},
  {k:'mak',label:'Makita 40V max XGT bundles',gid:'1971726171',by:'id'},
  {k:'tb',label:'ToughBuilt Black Friday features',gid:'653360992',by:'id',onlyBrand:'toughbuilt'}];
var FP_OFFER_SETS=null,FP_OFFER_P=null;
function fpOfferKey(){
  try{var k=new URLSearchParams(location.search).get('foffer');return FP_OFFERS.some(function(o){return o.k===k;})?k:null;}catch(e){return null;}
}
function fpOfferHas(k,p){
  var o=null;FP_OFFERS.forEach(function(x){if(x.k===k)o=x;});
  if(!o)return true;
  if(o.brand)return String(p.brand||'').toLowerCase()===o.brand;
  var set=FP_OFFER_SETS&&FP_OFFER_SETS[k];
  if(!set)return false;
  if(o.onlyBrand&&String(p.brand||'').toLowerCase()!==o.onlyBrand)return false;
  return o.by==='sku'?!!(p.sku&&set[p.sku]):!!set[p.id];
}
function fpOfferLoad(){
  if(FP_OFFER_P)return FP_OFFER_P;
  FP_OFFER_P=(async function(){
    var sets={};
    try{
      var tabs=await loadFeed();
      var now=Date.now();
      FP_OFFERS.forEach(function(o){
        if(!o.gid)return;
        var set={},txt=tabs&&tabs[o.gid];
        if(typeof txt==='string')parseCSV(txt).forEach(function(r){
          var end=r['Online End']||'';
          if(end){var t=Date.parse(end.replace(' ','T')+':00-05:00');if(!isNaN(t)&&t<now)return;}
          if(o.by==='sku'){var sk=String(r['SKU']||'').trim().toUpperCase();if(sk)set[sk]=1;}
          else{var id=parseInt(r['Product ID'],10);if(id>0)set[id]=1;}
        });
        sets[o.k]=set;
      });
    }catch(e){console.warn('[Atlas] offers list failed',e&&e.message);}
    FP_OFFER_SETS=sets;
    return sets;
  })();
  return FP_OFFER_P;
}
(function(){
  if(!fpIsPageList())return;
  function paint(){
    var box=document.getElementById('bkst');
    if(!box)return false;
    var imgs=[].slice.call(box.querySelectorAll('.r img'));
    if(!imgs.length)return false;
    var cur=fpOfferKey();
    if(!document.getElementById('fp-offer-css')){
      var st=document.createElement('style');st.id='fp-offer-css';
      st.textContent='#bkst .r img{cursor:pointer;transition:transform .15s,box-shadow .15s}'
        +'#bkst .r img:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,.25)}'
        +'#bkst .r img.fp-off-on{outline:3px solid #0b6470;outline-offset:2px}'
        +'#bkst .fp-off-note{margin:10px 0 0;text-align:center;font:600 15px/1.4 Roboto,Arial,sans-serif;color:#111}'
        +'#bkst .fp-off-note a{color:#0b6470;text-decoration:underline;cursor:pointer;margin-left:8px}';
      (document.head||document.documentElement).appendChild(st);
    }
    imgs.forEach(function(img,i){
      var o=FP_OFFERS[i];if(!o)return;
      img.classList.toggle('fp-off-on',cur===o.k);
      img.setAttribute('role','button');img.setAttribute('title','Show '+o.label);
      if(img.__fpOff)return;img.__fpOff=1;
      img.addEventListener('click',function(){go(fpOfferKey()===o.k?null:o.k);});
    });
    var note=box.querySelector('.fp-off-note');
    var o2=null;FP_OFFERS.forEach(function(x){if(x.k===cur)o2=x;});
    if(o2){
      if(!note){note=document.createElement('p');note.className='fp-off-note';box.appendChild(note);}
      note.innerHTML='Showing: '+o2.label+'<a>Show all products</a>';
      note.querySelector('a').onclick=function(){go(null);};
    }else if(note)note.parentNode.removeChild(note);
    return true;
  }
  function go(k){
    var href=location.pathname+(k?'?foffer='+k:'');
    if(k)fpOfferLoad();
    if(!fpFilterSoftNav(href)){location.href=href;return;}
    paint();
    function topBar(){
      var h=0;
      try{(document.elementsFromPoint?document.elementsFromPoint(window.innerWidth/2,2):[]).forEach(function(el){
        for(var e=el;e&&e!==document.body;e=e.parentElement){var p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky'){h=Math.max(h,e.getBoundingClientRect().bottom);break;}}
      });}catch(x){}
      return Math.min(h,200);
    }
    function place(smooth){
      var box=document.getElementById('bkst');if(!box)return;
      var t=box.querySelector('.fp-off-note')||box.querySelector('h2')||box;
      var y=t.getBoundingClientRect().top+window.pageYOffset-topBar()-12;
      window.scrollTo({top:Math.max(0,y),behavior:smooth?'smooth':'auto'});
    }
  }
  if(fpOfferKey())fpOfferLoad();
  var n=0,t=setInterval(function(){if(paint()||++n>40)clearInterval(t);},250);
  window.addEventListener('popstate',function(){setTimeout(paint,0);});
})();
function ssSearchUrl(catPath,f,page,perPage){
  var u=(catPath==='ss:pagelist'?FP_PL_HOST:'https://'+SS_SITE_ID+'.a.searchspring.io/api/search/search.json')+'?siteId='+SS_SITE_ID
    +'&resultsFormat=native&page='+page+'&resultsPerPage='+perPage;
  if(catPath==='ss:all')u+='&q=*';
  else if(catPath==='ss:pagelist'){}
  else if(catPath==='ss:on-sale')u+='&bgfilter.ss_on_sale=1';
  else if(catPath&&catPath.indexOf('ss:q:')===0)u+='&q='+encodeURIComponent(catPath.slice(5));
  else if(catPath&&catPath.indexOf('ss:tag:')===0)u+='&tag='+encodeURIComponent(catPath.slice(7));
  else if(catPath&&catPath.indexOf('ss:brands:')===0)catPath.slice(10).split('|').forEach(function(b){u+='&bgfilter.brand='+encodeURIComponent(b);});
  else if(catPath&&catPath.indexOf('ss:brand:')===0)u+='&bgfilter.brand='+encodeURIComponent(catPath.slice(9));
  else u+='&bgfilter.categories_hierarchy='+encodeURIComponent(catPath);
  f.brands.forEach(function(b){u+='&filter.brand='+encodeURIComponent(b);});
  if(f.cats)f.cats.forEach(function(c){u+='&filter.categories_hierarchy='+encodeURIComponent(c);});
  if(f.bcat)u+='&filter.categories_hierarchy='+encodeURIComponent(f.bcat);
  if(f.sys)u+='&filter.categories_hierarchy='+encodeURIComponent(f.sys);
  if(f.price){
    var pr=String(f.price).split(':');
    if(pr[0]&&pr[0]!=='*')u+='&filter.calculated_price.low='+encodeURIComponent(pr[0]);
    if(pr[1]&&pr[1]!=='*')u+='&filter.calculated_price.high='+encodeURIComponent(pr[1]);
  }
  if(f.stock)u+='&filter.ss_in_stock.low=1&filter.ss_in_stock.high=1';
  if(f.onsale)u+='&filter.ss_on_sale.low=1&filter.ss_on_sale.high=1';
  if(FP_FB_TRADE_FIELD&&f.trades)f.trades.forEach(function(t){u+='&filter.'+FP_FB_TRADE_FIELD+'='+encodeURIComponent(t);});
  if(f.specs)FP_FB_SPECS.forEach(function(s){(f.specs[s.param]||[]).forEach(function(v){u+='&filter.'+fpSpecField(s)+'='+encodeURIComponent(v);});});
  var sort='';
  try{sort=new URLSearchParams(location.search).get('sort')||'';}catch(e){}
  if(!sort&&/^\/new-arrivals\//.test(location.pathname))sort='newest';
  if(!sort&&catPath==='ss:on-sale')sort='discount';
  if(!sort&&FP_SS_DEFAULT_SORT[location.pathname])sort=FP_SS_DEFAULT_SORT[location.pathname];
  var map={newest:'sort.sortable_date_created=desc',bestselling:'sort.ga_unique_purchases=desc',
    featured:'sort.is_featured=desc',priceasc:'sort.calculated_price=asc',pricedesc:'sort.calculated_price=desc',
    discount:'sort.ss_pct_off=desc'};
  if(map[sort])u+='&'+map[sort];
  return u;
}
function ssUrlWith(mod){
  var u=new URL(location.href);
  u.hash='';
  u.searchParams.delete('page');
  if(location.pathname.indexOf('/shop/')===0&&(location.hash.indexOf('ss_on_sale')>-1||/fsale=1|summer-site-wide-sale/.test(location.search)))u.searchParams.set('fsale','1');
  mod(u.searchParams);
  return u.pathname+(u.search||'');
}
var FP_MM={
  'navPages-2320':{name:'Power Tools',tilePath:'Power Tools',cols:[
    [{h:'Drilling & Fastening',items:['Impact Drivers, Wrenches & Sockets','Nailers & Staplers','Drilling']},{h:'Air & Cleanup',items:['Vacuums & Fans','Compressors & Inflators']}],
    [{h:'Sawing & Cutting',items:['Saws','Oscillating Multi-Tools','Cut-Out Tools, Mixers & Screwguns']},{h:'Grinding & Concrete',items:['Grinders','Concrete Masonry']}],
    [{h:'Woodworking & Finishing',items:['Sanders & Polishers','Routers, Planers & Joiners','Paint Sprayers']},{h:'Measuring & Specialty',items:['Speciality Tools','Lasers, Thermal & More']}],
    [{h:'Kits, Batteries & Lighting',items:['Combo Kits','Batteries, Chargers & Radios','Lighting Solutions']},{h:'Outdoor & Gas',items:['Outdoor Power Equipment','Gas Powered']}]
  ]},
  'navPages-1514':{name:'Brands',noTile:true,rows:8,wideCols:6,list:[['Milwaukee'],['DEWALT'],['Makita'],['Metabo HPT'],['Festool'],['Martinez'],['EGO'],['Stihl'],['Stabila'],['Bosch'],['Diamondback Toolbelts'],['Klein'],['Badger'],['VETO'],['Husqvarna'],['FLEX'],['Skilsaw'],['King Canada'],['Knipex'],['ToughBuilt'],['Kinetic Customs'],['Stiletto'],['Lamello'],['WERA'],['Freud'],['Occidental Leather','/occidental-leather/'],['Laguna','/shop-by-brands/laguna-tools/'],['SawStop','/shop-by-brands/sawstop/'],['Mafell','/mafell/'],['Tajima','/tajima/'],['Bessey','/bessey-clamps/'],['Pica-Marker','/pica-marker/'],['CMT','/cmt-orange-tools/'],['Mirka','/mirka-abrasives/'],['Crescent','/crescent-tools/'],['GEARWRENCH','/gearwrench/'],['Wiha','/wiha/'],['Fein','/fein/'],['Arbortech','/arbortech/'],['Bissett','/bissett/'],['Virutex','/virutex-tools/'],['Malco','/malco/'],['OX Tools','/ox-tools/'],['Stanley','/stanley/'],['Paslode','/paslode/'],['Simpson Strong-Tie','/simpson-strong-tie/'],['Kreg','/kreg-tool/'],['StealthMounts','/stealthmounts/']]},
  'navPages-781':{name:'Hand Tools',tilePath:'Hand Tools',cols:[
    [{h:'Measuring & Levels',items:['Levels','Tape Measures','Squares & Protractors']},{h:'Drywall & Caulking',items:['Caulking Guns','Drywall Accessories']}],
    [{h:'Marking & Precision',items:['Marking','Chalk, Lines, & More','Precision tools']},{h:'Lawn & Garden',items:['Gardening Tools','Shovels']}],
    [{h:'Drivers, Pliers & Wrenches',items:['Screw Drivers & Bits','Pliers','Wrenches, Ratchets and Sockets']},{h:'Clamps & Electrical',items:['Clamps','Electrical Tools']}],
    [{h:'Hammers & Axes',items:['Hammers & Pry Bars','Axes','Mallets']},{h:'Chisels & Files',items:['Chisel Sets & Files','Files & Rasps']}],
    [{h:'Cutting',items:['Knives & Replacement Blades','Scissors & Snips','Hand Saws']},{h:'Planes & Scrapers',items:['Scrapers','Hand Planes & Shaves']}]
  ]},
  'navPages-2308':{name:'Accessories',tilePath:'Accessories',skip:['Coolers & Drinkware'],cols:[
    [{h:'Storage',items:['Tool Storage','Garage Storage','Casters']},{h:'Work Support',items:['Work Tables & Stands','Portable Scaffolding']}],
    [{h:'Workwear & Safety',items:['Tool Belt Systems','Safety Equipment','Clothing & Apparel']},{h:'Doors & Fasteners',items:['Door Installation Tools','Fasteners']}],
    [{h:'Batteries & Air',items:['Batteries & Chargers','Vacuum Accessories','Air Tool Accessories']},{h:'Outdoor',items:['Outdoor Power Equipment','Chains']}],
    [{h:'Blades & Cutting',items:['Saw Accessories','Blades','Multi-Tool Accessories']},{h:'Grinding & Sanding',items:['Abrasives/Sandpaper','Grinder Accessories']}],
    [{h:'Drilling & Routing',items:['Drill Accessories','Router Bits & Accessories','Masonry Accessories']},{h:'Adhesives & Finishes',items:['Adhesives','Ecopoxy & Odies Oil']}]
  ]},
  'navPages-2334':{name:'Machinery',tilePath:'Machinery',cols:[
    [{h:'Sawing',items:['Sawing','Wood Bandsaws','Metal Bandsaws']}],
    [{h:'Planing & Jointing',items:['Planers','Jointers','Shapers']}],
    [{h:'Routing & Milling',items:['Router Tables & Accessories','Milling/Mortising Machines','Wood CNC Machines']}],
    [{h:'Drilling, Turning & Sanding',items:['Sanding/Finishing Machines','Metal & Wood Drill Presses','Metal & Wood Lathes']}],
    [{h:'Dust, Sharpening & Stands',items:['Dust Management','Universal Accessories & Stands','Bench Grinders/Sharpening']}]
  ]}
};
var FP_MM_POP={
  'navPages-2320':[['Batteries','/power-tools/batteries-chargers-radios/batteries/'],['Blowers','/power-tools/outdoor-power-equipment/blowers/'],['Impact Drivers','/power-tools/impact-drivers-impact-wrenches/impact-drivers/'],['Circular Saws','/gas-power-tools/saws/circular-saws/'],['Impact Wrenches','/power-tools/impact-drivers-impact-wrenches/impact-wrenches/'],['Reciprocating Saws','/power-tools/saws/recip-saws/'],['Track Saws','/gas-power-tools/saws/track-saws/'],['Chainsaws','/cordless-tools/saws/chainsaws/']],
  'navPages-781':[['Hammers','/shop-by-category/hand-tools/hammers-and-pry-bars/hammers/'],['Knives','/shop-by-category/hand-tools/knives-and-replacement-blades/knives/'],['Titanium Hammers','/hand-tools/hammers-and-pry-bars/titanium-hammers/'],['Screw Drivers','/hand-tools/screw-drivers-bits/screw-drivers/'],['Wrenches','/hand-tools/wrenches-and-sockets/wrenches/'],['Ratchet and Socket Set','/hand-tools/wrenches-ratchets-and-sockets/ratchet-and-socket-set/'],['Bar Clamps','/shop-by-category/clamps/bar-clamps/'],['Replacement Heads','/shop-by-category/hand-tools/hammers-and-pry-bars/replacement-heads/']],
  'navPages-2308':[['Toolboxes','/tool-storage/toolboxes/'],['Tool Bags','/tool-storage/tool-bags/'],['Milwaukee Batteries','/batteries/milwaukee-batteries/'],['Track Saw Accessories','/tool-accessories/saw-accessories/track-saw-accessories/'],['DeWALT Batteries','/batteries/dewalt-batteries/'],['Full Tool Belt Systems','/tool-belt-systems/full-tool-belt-system/'],['Tool Pouches','/tool-belt-systems/tool-pouches/'],['Bit Sets','/shop-by-category/driver-bits/bit-sets/']],
  'navPages-2334':[['Stationary Table Saws','/shop-by-category/woodworking/sawing/stationary-table-saws/'],['Dust Collector Accessories','/dust-management/dust-collector-accessories/'],['Portable Vacuum Systems','/shop-by-category/woodworking/dust-management/dust-extractors-and-vacuum-systems/'],['Miter Saws','/woodworking-machinery/miter-saws/'],['Dust Collectors','/benchtop-stationary-machinery/dust-management/dust-collectors/'],['Wood Bandsaw Blades','/woodworking-machinery/bandsaws/bandsaw-blades/'],['Planer Accessories','/machinery/planers/planer-accessories/'],['Drum Sanders','/machinery/sanding-finishing-machines/drum-sanders/']]
};
var FP_MM_GROUPED=false;
var FP_MM_MIN=992;
var FP_MM_TILE_TTL=21600000;
function fpMmNorm(s){return String(s||'').toLowerCase().replace(/&amp;/g,'&').replace(/^all\s+/,'').replace(/[^a-z0-9]+/g,' ').trim();}
function fpMmCss(){
  if(document.getElementById('fp-mm-css'))return;
  var st=document.createElement('style');st.id='fp-mm-css';
  var HF='font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;';
  var PX='.nav-pages-container .navPage-subMenu .fp-mm ';
  st.textContent='.fp-mm{display:none}li.navPages-item.fp-ls-top{display:none!important}body.hasAdminBar>:not(.adminBar):not(.atlas-promo-bar):not(header){margin-top:0!important}'
    +'.fp-scroll-wrap:not(:has(> .fp-rich-grid:not(.fp-cat-grid))) > .fp-scroll-arrow{display:none!important}'
    +'@media(min-width:'+FP_MM_MIN+'px){'
    +'.navPage-subMenu.fp-mm-on>.navPage-subMenu-list,.navPage-subMenu.fp-mm-on>.mega-view-all{display:none!important}'
    +'.nav-pages-container .navPages-list ul.nav-list>li.navPages-item>.navPage-subMenu.fp-mm-on{padding:26px 28px 0!important}'
    +'.fp-mm{display:block;text-align:left;white-space:normal}'
    +'.fp-mm-main{display:flex;align-items:flex-start;gap:28px}'
    +'.fp-mm-cols{flex:1 1 auto;min-width:0;display:grid;grid-template-columns:repeat(var(--fp-mm-n,4),minmax(0,auto));gap:0 24px;align-items:start}'
    +'.fp-mm-col,.fp-mm-links{display:contents}'
    +'.fp-mm-hw{align-self:end}'
    +'.fp-mm-hw.fp-mm-b2{padding-top:20px}'
    +'.fp-mm-cols.fp-mm-flow{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:minmax(0,1fr);grid-template-rows:repeat(var(--fp-mm-r,8),auto)}'
    +'@media(max-width:1199px){.fp-mm-cols.fp-mm-flow a.fp-mm-x{display:none!important}}'
    +PX+'.fp-mm-h{'+HF+'display:inline-block;max-width:100%;white-space:normal;text-wrap:balance;font-size:14px!important;font-weight:700!important;line-height:1.2!important;text-transform:uppercase;letter-spacing:.04em;color:#fff!important;padding:0 0 3px;margin:0 0 10px;border-bottom:1px solid #b00020}'
    +'.fp-mm a.fp-mm-a{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:14px!important;font-weight:400!important;line-height:1.3!important;text-transform:none!important;letter-spacing:0!important;color:#d4d4d4!important;padding:6px 0!important;margin:0!important;background:none!important;border:0!important;text-decoration:none!important;white-space:normal!important;overflow-wrap:break-word}'
    +'.fp-mm a.fp-mm-a:hover,.fp-mm a.fp-mm-a:focus{color:#fff!important;text-decoration:underline!important;text-underline-offset:3px}'
    +'.fp-mm a.fp-mm-tile{flex:0 0 var(--fp-mm-tw,250px);width:var(--fp-mm-tw,250px);display:block;background:#1f1f1f!important;border-radius:8px!important;overflow:hidden;text-decoration:none!important;padding:0!important;margin:0!important;text-transform:none!important}'
    +'.fp-mm.fp-mm-notile a.fp-mm-tile{display:none!important}'
    +'.fp-mm-img{display:block;background:#fff;height:150px;padding:10px;box-sizing:border-box;text-align:center}'
    +PX+'.fp-mm-img img{display:inline-block!important;float:none!important;margin:0!important;max-width:100%!important;max-height:100%!important;width:auto!important;height:auto!important;object-fit:contain;vertical-align:middle}'
    +'.fp-mm-cap{display:block;padding:12px 14px 14px}'
    +'.fp-mm-lab{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:11px!important;font-weight:500!important;line-height:1.2!important;text-transform:uppercase;letter-spacing:.09em;color:#a9a9a9!important;margin-bottom:5px}'
    +PX+'.fp-mm-name{'+HF+'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:16px!important;font-weight:700!important;line-height:1.25!important;letter-spacing:.01em;color:#fff!important}'
    +'.fp-mm-price{display:block;font-family:Roboto,Arial,sans-serif!important;font-size:14px!important;font-weight:500!important;line-height:1.2!important;color:#fff!important;margin-top:6px}'
    +'.fp-mm a.fp-mm-tile:hover .fp-mm-name{text-decoration:underline;text-underline-offset:3px}'
    +'.fp-mm-foot{border-top:1px solid #3f3f3f;margin-top:22px;padding:14px 0}'
    +'.fp-mm-pop{display:flex;flex-wrap:wrap;align-items:center;gap:8px;border-top:1px solid #3f3f3f;margin-top:22px;padding:14px 0 0}'
    +'.fp-mm-pop+.fp-mm-foot{margin-top:14px}'
    +'.fp-mm.fp-mm-poponly{width:100%;clear:both;flex:0 0 100%}'
    +'.nav-pages-container .navPage-subMenu a.mega-view-all{display:table!important;margin:16px auto 6px!important;float:none!important;border-radius:999px!important;padding:10px 26px!important;line-height:1.2!important}'
    +'.nav-pages-container .navPage-subMenu a.mega-view-all:hover,.nav-pages-container .navPage-subMenu a.mega-view-all:focus{background:#fff!important;border-color:#fff!important;color:#0f0f0f!important;text-decoration:none!important}'
    +'.fp-mm.fp-mm-poponly .fp-mm-pop{margin-top:14px;padding-bottom:4px}'
    +'@media (min-width:992px) and (max-width:1499px){#navPages-2320>.navPage-subMenu-list>.navPage-subMenu-item,#navPages-781>.navPage-subMenu-list>.navPage-subMenu-item,#navPages-2308>.navPage-subMenu-list>.navPage-subMenu-item,#navPages-2334>.navPage-subMenu-list>.navPage-subMenu-item{width:25%!important}}'
    +'.nav-pages-container .navPage-subMenu>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action{font-size:13px!important;line-height:17px!important;padding:5px 13px!important}'
    +'#navPages-2320>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-781>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-2308>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-2334>.navPage-subMenu-list>.navPage-subMenu-item>a.navPage-subMenu-action,#navPages-1514>.navPage-subMenu-list.fp-mm-bsort>.navPage-subMenu-item>a.navPage-subMenu-action{text-transform:none!important;font-size:14px!important;line-height:18px!important;letter-spacing:.1px!important}'
    +'#navPages-1514>.navPage-subMenu-list.fp-mm-bsort>.navPage-subMenu-item{order:var(--fp-o,500)}'
    +'#navPages-1514>.navPage-subMenu-list>.navPage-subMenu-item.fp-mm-xb{display:list-item!important}'
    +PX+'.fp-mm-pop-lab:before{content:"";display:inline-block;width:3px;height:12px;background:#c10200;margin-right:7px;vertical-align:-1px}'
    +'.nav-pages-container .navPage-subMenu li.view-all-brands{width:100%!important;flex:0 0 100%!important;text-align:center!important}'
    +'.nav-pages-container .navPage-subMenu li.view-all-brands>a.navPage-subMenu-action-more{display:table!important;margin:16px auto 6px!important;float:none!important;border-radius:999px!important;padding:10px 26px!important;line-height:1.2!important}'
    +'.nav-pages-container .navPage-subMenu li.view-all-brands>a.navPage-subMenu-action-more:hover,.nav-pages-container .navPage-subMenu li.view-all-brands>a.navPage-subMenu-action-more:focus{background:#fff!important;border-color:#fff!important;color:#0f0f0f!important;text-decoration:none!important}'
    +PX+'.fp-mm-pop-lab{font-family:Roboto,Arial,sans-serif!important;font-size:12px!important;font-weight:700!important;line-height:1.2!important;text-transform:uppercase;letter-spacing:.09em;color:#fff!important;margin-right:6px}'
    +'.fp-mm a.fp-mm-pop-a{display:inline-block;font-family:Roboto,Arial,sans-serif!important;font-size:13px!important;font-weight:400!important;line-height:1.2!important;text-transform:none!important;letter-spacing:0!important;color:#fff!important;background:#262626!important;border:1px solid #3f3f3f!important;border-radius:999px!important;padding:6px 12px!important;margin:0!important;text-decoration:none!important;white-space:nowrap}'
    +PX+'a.fp-mm-pop-a:hover,'+PX+'a.fp-mm-pop-a:focus{background:#fff!important;border-color:#fff!important;color:#0f0f0f!important;text-decoration:none!important}'
    +PX+'a.fp-mm-all{'+HF+'display:inline-block;font-size:14px!important;font-weight:700!important;line-height:1.2!important;text-transform:none!important;letter-spacing:.01em;color:#fff!important;padding:0!important;margin:0!important;background:none!important;text-decoration:none!important}'
    +'.fp-mm a.fp-mm-all:hover{text-decoration:underline!important;text-underline-offset:3px}'
    +'}'
    +'@media(min-width:'+FP_MM_MIN+'px) and (max-width:1199px){.fp-mm-cols{gap:0 18px}'+PX+'.fp-mm-h{font-size:13px!important;letter-spacing:.02em}}';
  document.head.appendChild(st);
}
function fpMmEl(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
var FP_MM_PICK=null;
async function fpMmTop(id,cfg){
  if(FP_MM_PICK&&FP_MM_PICK[id])return FP_MM_PICK[id];
  var ck='fp_mm_top_'+id;
  var hit=fpCacheGet(ck,FP_MM_TILE_TTL);
  if(hit)return hit;
  var site=(typeof SS_SITE_ID==='string'&&SS_SITE_ID)||'kncv3u';
  var u='https://'+site+'.a.searchspring.io/api/search/search.json?siteId='+site+'&resultsFormat=native&resultsPerPage=2'
    +'&bgfilter.categories_hierarchy='+encodeURIComponent(cfg.tilePath)+'&filter.ss_in_stock.low=1&filter.ss_in_stock.high=1&sort.ga_unique_purchases=desc';
  var d=await fetch(u).then(function(r){return r.ok?r.json():null;});
  var r=d&&d.results&&d.results[0];
  if(!r||!r.url||!r.name)return null;
  var name=String(r.name).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'");
  try{name=cleanName(name,r.sku)||name;}catch(e){}
  var out={name:name,url:String(r.url).replace(/^https?:\/\/[^\/]+/,''),img:r.imageUrl||r.thumbnailImageUrl||'',price:Number(r.price)||0};
  fpCacheSet(ck,out);
  return out;
}
var FP_MM_TILES=[250,210,170];
var FP_MM_WRAP_OK=2;
function fpMmWraps(box){
  var n=0;
  [].slice.call(box.querySelectorAll('a.fp-mm-a')).forEach(function(a){if(a.getBoundingClientRect().height>40)n++;});
  [].slice.call(box.querySelectorAll('.fp-mm-h')).forEach(function(h){if(h.getBoundingClientRect().height>33)n++;});
  return n;
}
function fpMmTile(box,px){
  if(px){box.classList.remove('fp-mm-notile');box.style.setProperty('--fp-mm-tw',px+'px');}
  else box.classList.add('fp-mm-notile');
}
function fpMmFit(box,force){
  try{
    if(window.innerWidth<FP_MM_MIN)return;
    var w=box.getBoundingClientRect().width;
    if(w<10)return;
    var tile=box.querySelector('.fp-mm-tile');
    var key=Math.round(w)+(tile?'t':'');
    if(!force&&box.__fpFit===key)return;
    box.__fpFit=key;
    if(!tile)return;
    var opts=FP_MM_TILES,least=null;
    for(var i=0;i<opts.length;i++){
      fpMmTile(box,opts[i]);
      var n=fpMmWraps(box);
      if(n<=FP_MM_WRAP_OK)return;
      if(!least||n<least.n)least={n:n,px:opts[i]};
    }
    fpMmTile(box,least.px);
  }catch(e){}
}
var FP_MM_BRANDS45=[['Milwaukee'],['DEWALT'],['Makita'],['Metabo HPT'],['Festool'],['Martinez'],['EGO'],['STIHL','','Stihl'],['Bosch'],['ToughBuilt'],
  ['Husqvarna'],['STABILA','','Stabila'],['Diamondback Toolbelts'],['Klein'],['Badger'],['FLEX'],['Veto Pro Pac','','VETO'],['King Canada'],['KNIPEX','','Knipex'],['Skilsaw'],
  ['Kinetic Customs'],['Stiletto'],['Wera','','WERA'],['Lamello'],['Freud'],['Diablo','/diablo/'],['Occidental Leather','/occidental-leather/'],['Laguna','/shop-by-brands/laguna-tools/'],['Mafell','/mafell/'],['SawStop','/shop-by-brands/sawstop/'],
  ['Tajima','/tajima/'],['BESSEY','/bessey-clamps/'],['Pica Marker','/pica-marker/'],['CMT','/cmt-orange-tools/'],['Mirka','/mirka-abrasives/'],['Wiha','/wiha/'],['GEARWRENCH','/gearwrench/'],['Bissett','/bissett/'],['Kreg','/kreg-tool/'],['FEIN','/fein/'],
  ['Honda','/honda-power-equipment/'],['Dimar','/dimar/'],['Vega','/vega/'],['Amana Tool','/amana/'],['Champion','/champion/']];
function fpMmBrands(list){
  try{
    if(list.__fpB)return;list.__fpB=1;
    var tx=function(a){return (a.textContent||'').replace(/\s+/g,' ').trim();};
    var items=[].slice.call(list.querySelectorAll(':scope > .navPage-subMenu-item')),all=null,by={},tmpl=null;
    items.forEach(function(li){
      if(li.classList.contains('view-all-brands')){all=li;return;}
      var a=li.querySelector(':scope > a.navPage-subMenu-action');
      if(!a)return;
      by[tx(a).toLowerCase()]={li:li,a:a};
      if(!tmpl&&li.children.length===1)tmpl=li;
    });
    if(!tmpl)return;
    FP_MM_BRANDS45.forEach(function(b,i){
      var o=by[(b[2]||b[0]).toLowerCase()],li,a;
      if(o){li=o.li;a=o.a;}
      else if(b[1]){
        li=tmpl.cloneNode(true);a=li.querySelector('a.navPage-subMenu-action');
        if(!a)return;
        a.removeAttribute('id');a.setAttribute('href',b[1]);
        li.classList.add('fp-mm-xb');li.style.display='none';
        list.insertBefore(li,all);
      }else return;
      if(tx(a)!==b[0]){
        var w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,null),n,done=false;
        while((n=w.nextNode())){if(!n.nodeValue.trim())continue;n.nodeValue=done?'':b[0];done=true;}
        if(!done)a.textContent=b[0];
      }
      a.setAttribute('aria-label',b[0]);
      li.style.setProperty('--fp-o',String(i+1));
    });
    if(all)all.style.setProperty('--fp-o','999');
    list.classList.add('fp-mm-bsort');
  }catch(e){}
}
var FP_LS_MENU={href:"/lifestyle/",label:"Lifestyle",into:"navPages-2308"};
function fpLifestyleMenu(){
  try{
    var top=null,topA=null;
    [].slice.call(document.querySelectorAll('li.navPages-item')).forEach(function(li){
      var a=li.querySelector(':scope > a.navPages-action');
      var h=a?(a.getAttribute('href')||'').replace(/^https?:\/\/[^\/]+/i,'').toLowerCase():'';
      if(h===FP_LS_MENU.href||h+'/'===FP_LS_MENU.href){top=li;topA=a;}
    });
    if(!top)return false;
    top.classList.add('fp-ls-top');
    top.style.setProperty('display','none','important');
    var list=document.querySelector('#'+FP_LS_MENU.into+' > .navPage-subMenu-list');
    if(!list||list.querySelector(':scope > .fp-ls-item'))return true;
    var li=document.createElement('li');li.className='navPage-subMenu-item fp-ls-item';
    var a=document.createElement('a');a.className='navPage-subMenu-action navPages-action';
    a.setAttribute('href',topA.getAttribute('href'));a.setAttribute('aria-label',FP_LS_MENU.label);
    var p=document.createElement('p');p.className='sub-categories-title';p.textContent=FP_LS_MENU.label;
    a.appendChild(p);li.appendChild(a);
    var before=null;
    [].slice.call(list.querySelectorAll(':scope > .navPage-subMenu-item')).some(function(x){
      if(x.classList.contains('view-all-brands'))return false;
      var xa=x.querySelector(':scope > a');
      var nm=xa?(xa.getAttribute('aria-label')||xa.textContent||'').replace(/\s+/g,' ').trim():'';
      if(nm&&nm.localeCompare(FP_LS_MENU.label,'en',{sensitivity:'base'})>0){before=x;return true;}
      return false;
    });
    list.insertBefore(li,before);
    return true;
  }catch(e){return false;}
}
function fpMmTopClick(){
  if(window.__fpTopClick)return;
  window.__fpTopClick=true;
  document.addEventListener('click',function(e){
    try{
      if(e.button!==0)return;
      var a=e.target&&e.target.closest?e.target.closest('li.navPages-item > a.navPages-action.has-subMenu'):null;
      if(!a)return;
      if(!window.matchMedia||!window.matchMedia('(min-width:'+FP_MM_MIN+'px) and (hover:hover) and (pointer:fine)').matches)return;
      var h=a.getAttribute('href');
      if(!h||h.charAt(0)==='#')return;
      e.stopImmediatePropagation();
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      location.href=h;
    }catch(err){}
  },true);
}
function fpMmBuild(){
  try{
    fpMmTopClick();
    fpLifestyleMenu();
    fpMmCss();
    Object.keys(FP_MM).forEach(function(id){
      var menu=document.getElementById(id),cfg=FP_MM[id];
      if(!menu||menu.querySelector(':scope > .fp-mm'))return;
      var list=menu.querySelector(':scope > .navPage-subMenu-list');
      if(!list)return;
      if(!FP_MM_GROUPED){
        if(id==='navPages-1514')fpMmBrands(list);
        var pp=FP_MM_POP[id];
        if(!pp||!pp.length)return;
        var pw=fpMmEl('div','fp-mm fp-mm-poponly');var pr0=fpMmEl('div','fp-mm-pop');pr0.appendChild(fpMmEl('span','fp-mm-pop-lab','Trending'));
        pp.forEach(function(p){var pa=fpMmEl('a','fp-mm-pop-a',p[0]);pa.href=p[1];pr0.appendChild(pa);});
        pw.appendChild(pr0);
        var va=menu.querySelector(':scope > .mega-view-all');
        if(va)menu.insertBefore(pw,va);else menu.appendChild(pw);
        return;
      }
      var live=[],byName={};
      [].slice.call(list.querySelectorAll(':scope > .navPage-subMenu-item > a.navPage-subMenu-action')).forEach(function(a){
        var nm=(a.getAttribute('aria-label')||a.textContent||'').replace(/\s+/g,' ').trim();
        var o={name:nm,href:a.getAttribute('href'),used:false};
        live.push(o);byName[fpMmNorm(nm)]=o;
      });
      var flow=null;
      if(cfg.list){
        flow=[];
        cfg.list.forEach(function(b){var o=byName[fpMmNorm(b[0])];if(o)flow.push({name:o.name,href:o.href});else if(b[1])flow.push({name:b[0],href:b[1]});});
        if(!flow.length)return;
      }
      var want=0,found=0,colsWant=cfg.cols||[],colsGot=[];
      if(cfg.auto&&live.length){
        var per=Math.ceil(live.length/cfg.auto);colsWant=[];
        for(var ai=0;ai<cfg.auto;ai++){
          var part=live.slice(ai*per,(ai+1)*per);
          if(part.length)colsWant.push([{h:'',items:part.map(function(o){return o.name;})}]);
        }
      }
      colsWant.forEach(function(col){
        var gs=[];
        col.forEach(function(g){
          var items=[];
          g.items.forEach(function(n){want++;var o=byName[fpMmNorm(n)];if(o&&!o.used){o.used=true;found++;items.push(o);}});
          if(!cfg.auto)items.sort(function(x,y){return x.name.length-y.name.length;});
          if(items.length)gs.push({h:g.h,items:items});
        });
        if(gs.length)colsGot.push(gs);
      });
      if(!live.length||found<want/2)return;
      (cfg.skip||[]).forEach(function(n){var o=byName[fpMmNorm(n)];if(o)o.used=true;});
      var rest=live.filter(function(o){return !o.used;});
      if(rest.length&&!flow)colsGot.push([{h:'More',items:rest}]);
      var box=fpMmEl('div','fp-mm');
      var main=fpMmEl('div','fp-mm-main');
      var cols=fpMmEl('div','fp-mm-cols');
      cols.style.setProperty('--fp-mm-n',String(colsGot.length));
      var bands=0,row=1;
      colsGot.forEach(function(c){bands=Math.max(bands,c.length);});
      for(var b=0;b<bands;b++){
        var deep=0,heads=0;
        colsGot.forEach(function(c){if(c[b]){deep=Math.max(deep,c[b].items.length);if(c[b].h)heads=1;}});
        colsGot.forEach(function(c,ci){
          var g=c[b];
          if(!g)return;
          if(g.h){
            var hd=fpMmEl('div','fp-mm-hw'+(b?' fp-mm-b2':''));hd.style.gridColumn=String(ci+1);hd.style.gridRow=String(row);
            hd.appendChild(fpMmEl('span','fp-mm-h',g.h));cols.appendChild(hd);
          }
          g.items.forEach(function(o,oi){var a=fpMmEl('a','fp-mm-a',o.name.split('/').join('/'+String.fromCharCode(8203)));a.href=o.href;a.setAttribute('aria-label',o.name);a.style.gridColumn=String(ci+1);a.style.gridRow=String(row+heads+oi);cols.appendChild(a);});
        });
        row+=deep+heads;
      }
      if(flow){
        var fr=cfg.rows||8,fx=fr*((cfg.wideCols||6)-1);
        cols.classList.add('fp-mm-flow');cols.style.setProperty('--fp-mm-r',String(fr));
        flow.forEach(function(o,i){var a=fpMmEl('a','fp-mm-a'+(i>=fx?' fp-mm-x':''),o.name);a.href=o.href;cols.appendChild(a);});
      }
      main.appendChild(cols);
      box.appendChild(main);
      var pop=FP_MM_POP[id];
      if(pop&&pop.length){
        var pr=fpMmEl('div','fp-mm-pop');pr.appendChild(fpMmEl('span','fp-mm-pop-lab','Trending'));
        pop.forEach(function(p){var pa=fpMmEl('a','fp-mm-pop-a',p[0]);pa.href=p[1];pr.appendChild(pa);});
        box.appendChild(pr);
      }
      var top=menu.parentNode&&menu.parentNode.querySelector(':scope > a.navPages-action');
      var foot=fpMmEl('div','fp-mm-foot');
      var all=fpMmEl('a','fp-mm-all','Shop All '+cfg.name+' \u2192');
      all.href=(top&&top.getAttribute('href'))||'#';
      foot.appendChild(all);box.appendChild(foot);
      menu.insertBefore(box,list);
      menu.classList.add('fp-mm-on');
      (function(bx){
        try{if(window.ResizeObserver)new ResizeObserver(function(){fpMmFit(bx);}).observe(bx);}catch(e){}
        var li=menu.parentNode;
        if(li)li.addEventListener('mouseenter',function(){fpMmFit(bx);if(window.requestAnimationFrame)requestAnimationFrame(function(){fpMmFit(bx);});});
        try{if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){bx.__fpFit='';});}catch(e){}
      })(box);
      (cfg.noTile?Promise.resolve(null):fpMmTop(id,cfg)).then(function(p){
        if(!p||!p.img)return;
        var t=fpMmEl('a','fp-mm-tile');t.href=p.url;
        var im=fpMmEl('span','fp-mm-img');var img=document.createElement('img');img.alt=p.name;img.loading='lazy';img.src=p.img;im.appendChild(img);t.appendChild(im);
        var cap=fpMmEl('span','fp-mm-cap');
        cap.appendChild(fpMmEl('span','fp-mm-lab','Top seller'));
        cap.appendChild(fpMmEl('span','fp-mm-name',p.name));
        if(p.price>0)cap.appendChild(fpMmEl('span','fp-mm-price','$'+p.price.toFixed(2)));
        t.appendChild(cap);main.appendChild(t);
        fpMmFit(box,true);
      }).catch(function(){});
    });
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpMmBuild);else setTimeout(fpMmBuild,0);
var FP_BRAND_TREES={"milwaukee":{"root":"Brands>Milwaukee>Milwaukee by Category","sys":["M18","M12","MX FUEL","PACKOUT","FORGE"]},"dewalt":{"root":"Brands>DEWALT>DEWALT by Category","sys":[]},"makita":{"root":"Brands>Makita>Makita by Category","sys":["40V max XGT","18V LXT","36V (18V X2) LXT","12V max CXT","ConnectX","Corded"]},"bosch":{"root":"Brands>Bosch>Bosch by Category","sys":["18V Cordless Power Tools"]},"dimar":{"root":"Brands>Dimar by Category","sys":[]},"diablo":{"root":"Brands>Diablo by Category","sys":[]},"wera tools":{"root":"Brands>WERA>Wera by Category","sys":[]},"vega industries":{"root":"Brands>Vega by Category","sys":[]},"tajima":{"root":"Brands>Tajima>Tajima by Category","sys":[]},"cmt orange tools":{"root":"Brands>CMT by Category","sys":[]},"wiha":{"root":"Brands>Wiha by Category","sys":[]},"stabila":{"root":"Brands>Stabila>Stabila by Category","sys":[]},"gearwrench":{"root":"Brands>GEARWRENCH by Category","sys":[]},"bissett":{"root":"Brands>Bissett by Category","sys":[]},"veto pro pac":{"root":"Brands>VETO>Veto Pro Pac by Category","sys":[]},"mafell":{"root":"Brands>Mafell by Category","sys":[]},"laguna":{"root":"Brands>Laguna>Laguna by Category","sys":[]},"bessey":{"root":"Brands>Bessey>BESSEY by Category","sys":[]},"occidental leather":{"root":"Brands>Occidental Leather by Category","sys":[]},"freud":{"root":"Brands>Freud>Freud by Category","sys":[]},"fein":{"root":"Brands>FEIN by Category","sys":[]},"amana":{"root":"Brands>Amana Tool by Category","sys":[]},"mirka abrasives":{"root":"Brands>Mirka by Category","sys":[]},"champion":{"root":"Brands>Champion by Category","sys":[]},"flex":{"root":"Brands>FLEX by Category","sys":[]},"kreg tool":{"root":"Brands>Kreg by Category","sys":[]},"honda power equipment":{"root":"Brands>Honda>Honda by Category","sys":[]},"festool":{"root":"Brands>Festool>Festool by Category","sys":[]},"stihl":{"root":"Brands>Stihl>STIHL by Category","sys":[]},"metabo hpt":{"root":"Brands>Metabo HPT>Metabo HPT by Category","sys":[]},"klein":{"root":"Brands>Klein>Klein by Category","sys":[]},"husqvarna":{"root":"Brands>Husqvarna>Husqvarna by Category","sys":[]},"king canada":{"root":"Brands>King Canada & Industrial>King Canada by Category","sys":[]},"knipex":{"root":"Brands>Knipex>Knipex by Category","sys":[]},"diamondback":{"root":"Brands>Diamondback Toolbelts>Diamondback by Category","sys":[]},"ego power":{"root":"Brands>EGO>EGO by Category","sys":[]},"toughbuilt":{"root":"Brands>ToughBuilt>ToughBuilt by Category","sys":["StackTech Storage"]}};
function ssBrandTree(name){return FP_BRAND_TREES[fpBrandNorm(name)]||null;}
var FP_HIER_MEMO={};
async function ssHierKids(catPath,f,first,o){
  o=o||{};
  var p={brands:o.brands||f.brands,cats:[first].concat(o.cats||[]),bcat:o.bcat===undefined?f.bcat:o.bcat,sys:o.sys===undefined?f.sys:o.sys,price:f.price,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
  var u=ssSearchUrl(catPath,p,1,2).replace(/&sort\.[^&]+/g,'');
  if(String(catPath).indexOf('ss:')!==0){
    u=u.replace('&bgfilter.categories_hierarchy='+encodeURIComponent(catPath),'')
      +'&filter.categories_hierarchy='+encodeURIComponent(catPath);
  }
  if(FP_HIER_MEMO[u])return FP_HIER_MEMO[u];
  var ck='fp_hk_'+u.split('search.json?')[1];
  var hit=fpCacheGet(ck,900000);
  if(hit){FP_HIER_MEMO[u]=hit;return hit;}
  var d=await fetch(u).then(function(r){return r.ok?r.json():null;});
  if(d&&d.query&&d.query.matchType&&d.query.matchType!=='primary')d=null;
  var fa=((d&&d.facets)||[]).filter(function(x){return x.field==='categories_hierarchy';})[0];
  var vals=(fa&&fa.values)||[];
  var depth=String(first).split('>').length,total=(d&&d.pagination)?d.pagination.totalResults:0,out=[],seen={};
  vals.forEach(function(v){
    var parts=String(v.value).split('>');
    if(parts.length<=depth||parts.slice(0,depth).join('>')!==first)return;
    var val=parts.slice(0,depth+1).join('>');
    if(seen[val])return;
    seen[val]=1;
    var direct=parts.length===depth+1;
    out.push({value:val,label:direct?v.label:parts[depth],count:direct?v.count:total});
  });
  FP_HIER_MEMO[u]=out;
  if(d)fpCacheSet(ck,out);
  return out;
}
async function ssTreeCounts(catPath,f,root,brand,only){
  var p={brands:[brand],cats:f.cats,bcat:only||null,sys:f.sys,price:f.price,stock:f.stock,onsale:f.onsale,trades:f.trades,specs:f.specs};
  var mk='tc|'+catPath+'|'+JSON.stringify(p)+'|'+root;
  if(FP_HIER_MEMO[mk])return FP_HIER_MEMO[mk];
  var dec=function(s){return String(s).replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'");};
  var base=root.split('>').length,counts={},page=1,pages=1;
  do{
    var d=await fetch(ssSearchUrl(catPath,p,page,100).replace(/&sort\.[^&]+/g,'')).then(function(x){return x.ok?x.json():null;});
    if(!d||!Array.isArray(d.results))return null;
    if(page===1&&d.query&&d.query.matchType&&d.query.matchType!=='primary')break;
    pages=(d.pagination&&d.pagination.totalPages)||1;
    if(pages>10)return null;
    d.results.forEach(function(res){
      var seen={};
      [].concat(res.categories_hierarchy||[]).forEach(function(raw){
        var path=dec(raw);
        if(path.indexOf(root+'>')!==0)return;
        var parts=path.split('>');
        for(var i=base+1;i<=parts.length;i++)seen[parts.slice(0,i).join('>')]=1;
      });
      Object.keys(seen).forEach(function(k){counts[k]=(counts[k]||0)+1;});
    });
    page++;
  }while(page<=pages);
  FP_HIER_MEMO[mk]=counts;
  return counts;
}
async function ssBrandCatRows(catPath,f,tree,brand){
  var root=tree.root,sysNames=(tree.sys||[]).map(function(s){return fpBrandNorm(s);});
  var sel=(f.bcat&&String(f.bcat).indexOf(root+'>')===0)?String(f.bcat):null;
  var chain=[];
  if(sel){var acc=root;sel.slice(root.length+1).split('>').forEach(function(s){acc+='>'+s;chain.push(acc);});}
  var ask=function(path,sysVal){return ssHierKids(catPath,f,path,{brands:[brand],cats:f.cats,sys:sysVal,bcat:null});};
  var kidsOf;
  var counts=f.sys?await ssTreeCounts(catPath,f,root,brand):null;
  if(counts){
    kidsOf=function(path){
      var d=path.split('>').length+1;
      return Object.keys(counts).filter(function(k){return k.indexOf(path+'>')===0&&k.split('>').length===d;})
        .map(function(k){return {value:k,label:k.split('>').pop(),count:counts[k]};})
        .sort(function(a,b){return b.count-a.count||(a.label<b.label?-1:1);});
    };
  }else{
    var paths=[root].concat(chain);
    var lists=await Promise.all(paths.map(function(p){return ask(p,f.sys);}));
    var byPath={};
    paths.forEach(function(p,i){byPath[p]=lists[i];});
    for(var pi=1;pi<paths.length;pi++){
      if(byPath[paths[pi]].length)continue;
      var cs=await ssTreeCounts(catPath,f,root,brand,paths[pi]);
      if(!cs)continue;
      var want=paths[pi].split('>').length+1;
      byPath[paths[pi]]=Object.keys(cs).filter(function(k){return k.indexOf(paths[pi]+'>')===0&&k.split('>').length===want;})
        .map(function(k){return {value:k,label:k.split('>').pop(),count:cs[k]};})
        .sort(function(a,b){return b.count-a.count||(a.label<b.label?-1:1);});
    }
    kidsOf=function(path){return byPath[path]||[];};
  }
  var systems=[];
  if(sysNames.length){
    var top=await ask(root,null);
    systems=top.filter(function(n){return sysNames.indexOf(fpBrandNorm(n.label))>-1;});
  }
  var rows=[];
  (function emit(level,list){
    (list||[]).slice().sort(fpAZ).forEach(function(n){
      if(level===0&&sysNames.indexOf(fpBrandNorm(n.label))>-1)return;
      var isSel=sel===n.value,isUp=!!sel&&sel.indexOf(n.value+'>')===0;
      rows.push({t:n.label,ct:n.count,p:n.value,on:isSel||isUp,ind:level,fpf:(isSel?'remove':'add')+'|Category|'+n.label,h:ssUrlWith(function(sp){
        if(!isSel){sp.set('fbcat',n.value);return;}
        var up=n.value.slice(0,n.value.lastIndexOf('>'));
        if(up===root)sp.delete('fbcat');else sp.set('fbcat',up);
      })});
      if(isSel||isUp)emit(level+1,kidsOf(n.value));
    });
  })(0,kidsOf(root));
  return {rows:rows,systems:systems};
}
function fpSideStale(){
  if(FP_FB_LAYOUT!=='sidebar')return;
  var els=[document.getElementById('fp-filter-bar'),document.getElementById('fp-filter-panel')];
  if(els[0])els[0].setAttribute('data-stale','1');
  els.forEach(function(e){if(e)e.classList.add('fp-soft-loading');});
  clearTimeout(window.__fpStaleT);
  window.__fpStaleT=setTimeout(function(){els.forEach(function(e){if(e)e.classList.remove('fp-soft-loading');});},8000);
}
function fpSideOpenSheet(on){document.documentElement.classList[on?'add':'remove']('fp-sheet-open');}
function fpSideIsDesktop(){return window.matchMedia?window.matchMedia('(min-width:992px)').matches:window.innerWidth>=992;}
function fpSideFloat(){
  if(document.getElementById('fp-filter-float'))return;
  if(!document.getElementById('fp-filter-bar'))return;
  var b=document.createElement('button');
  b.id='fp-filter-float';b.type='button';b.textContent='FILTERS & SORT';
  var fitT=0,fitT2=0;
  function fit(){
    var sd=document.getElementById('fp-filter-side');
    if(!sd)return;
    if(fpSideIsDesktop()&&!document.documentElement.classList.contains('fp-sheet-open')){
      var tp=Math.max(sd.getBoundingClientRect().top,0);
      var lim=window.innerHeight;
      var mb=document.querySelector('.mobile-sub');
      if(mb&&mb.getClientRects().length){var mr=mb.getBoundingClientRect();if(mr.height>0&&mr.top<lim&&mr.bottom>0)lim=mr.top;}
      sd.style.maxHeight=Math.max(240,lim-tp-16)+'px';
    }else sd.style.maxHeight='';
  }
  function ree(){
    fit();
    if(window.requestAnimationFrame)requestAnimationFrame(fit);
    clearTimeout(fitT);fitT=setTimeout(fit,180);
    clearTimeout(fitT2);fitT2=setTimeout(fit,700);
    var bar=document.getElementById('fp-filter-bar');
    if(!bar||document.documentElement.classList.contains('fp-sheet-open')){b.style.display='none';return;}
    var r=bar.getBoundingClientRect();
    b.style.display=(r.bottom<0||r.top>window.innerHeight)?'block':'none';
  }
  b.addEventListener('click',function(ev){
    ev.stopPropagation();
    if(fpSideIsDesktop()){var bar=document.getElementById('fp-filter-bar');if(bar)bar.scrollIntoView({block:'center'});}
    else{fpSideOpenSheet(true);b.style.display='none';}
  });
  document.body.appendChild(b);
  document.addEventListener('scroll',ree,true);
  window.addEventListener('resize',ree);
  window.addEventListener('load',ree);
  try{if(window.ResizeObserver)new ResizeObserver(function(){ree();}).observe(document.body);}catch(e){}
  ree();
}
function fpSideCss(){
  if(document.getElementById('fp-side-css'))return;
  var st=document.createElement('style');st.id='fp-side-css';
  st.textContent=''
    +'#fp-filter-bar[data-layout=side]{display:flex;flex-wrap:wrap;align-items:center;gap:10px}'
    +'#fp-filter-bar .fp-fl-toggle{background:none!important;border:0!important;padding:8px 4px 8px 0!important;height:auto;min-height:0;line-height:1.2;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:#0f0f0f}'
    +'.fp-fl-ico{font-size:15px;line-height:1}'
    +'.fp-fs-badge{display:inline-block;min-width:20px;height:20px;line-height:20px;border-radius:10px;background:#e01f26;color:#fff;font-size:11px;text-align:center;font-weight:700;padding:0 5px;margin:0 3px;box-sizing:border-box}'
    +'#fp-filter-side .fp-fb-group{border-bottom:1px solid #e5e5e3;position:static;flex:none}'
    +'#fp-filter-side .fp-fb-btn{width:100%;background:none;border:0!important;border-radius:0!important;padding:14px 2px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:15px;font-weight:700;cursor:pointer;color:#0f0f0f;text-align:left}'
    +'#fp-filter-side .fp-fb-btn:after{content:"";flex:0 0 auto;width:7px;height:7px;border-right:2px solid #0f0f0f;border-bottom:2px solid #0f0f0f;transform:rotate(-45deg);margin-right:5px;transition:transform .15s}'
    +'#fp-filter-side .fp-fb-group.open>.fp-fb-btn:after{transform:rotate(45deg)}'
    +'.fp-fg-name{flex:0 0 auto}'
    +'.fp-fg-sel{flex:1 1 auto;min-width:0;text-align:right;font-size:12px;font-weight:500;color:#767676;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'#fp-filter-side .fp-fb-group.open>.fp-fb-btn .fp-fg-sel{display:none}'
    +'#fp-filter-side .fp-fb-menu{display:none;position:static;width:auto;min-width:0;max-height:none;overflow:visible;border:0;box-shadow:none;border-radius:0!important;padding:0 0 12px;margin:0;background:none}'
    +'#fp-filter-side .fp-fb-group.open>.fp-fb-menu{display:block}'
    +'#fp-filter-side .fp-fo{display:flex;align-items:center;gap:10px;padding:7px 2px;min-height:34px;box-sizing:border-box;font-size:14px;line-height:1.25;color:#0f0f0f!important;text-decoration:none!important;background:none!important;border-radius:0!important}'
    +'.fp-fo-box{flex:0 0 auto;width:20px;height:20px;box-sizing:border-box;border:1.5px solid #c4c4c0;border-radius:4px;background:#fff;position:relative}'
    +'.fp-fo:hover .fp-fo-box{border-color:#0f0f0f}'
    +'.fp-fo.is-on .fp-fo-box{background:#0f0f0f;border-color:#0f0f0f}'
    +'.fp-fo.is-on .fp-fo-box:after{content:"";position:absolute;left:6px;top:2px;width:5px;height:10px;border-right:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(45deg)}'
    +'.fp-fo-t{flex:0 1 auto;min-width:0}'
    +'#fp-filter-side .fp-fo .fp-fb-ct{margin-left:0;font-size:12px;color:#767676}'
    +'.fp-fo-sub{padding-left:20px!important}'
    +'.fp-fo-extra{display:none!important}'
    +'.fp-fb-menu.is-finding .fp-fo-extra{display:flex!important}'
    +'.fp-fb-menu.is-finding .fp-fo.fp-fo-nomatch{display:none!important}'
    +'.fp-fb-menu.is-finding .fp-fo-more{display:none!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-chip:not(.fp-fb-clear),#fp-filter-side .fp-fs-tags .fp-fb-chip{align-items:baseline!important}'
    +'#fp-filter-side input.fp-fb-find{font-family:Roboto,Arial,sans-serif!important;border-width:1px!important;border-color:#cfcfcb!important;border-radius:6px!important;padding:8px 12px!important;height:auto!important;min-height:0!important}'
    +'#fp-filter-side input.fp-fb-find:focus{border-color:#0f0f0f!important}'
    +'@media(min-width:992px){#fp-filter-side input.fp-fb-find{font-size:13px!important;line-height:18px!important;padding:6px 10px!important;margin-bottom:4px!important}}'
    +'.fp-fo-none{font-family:Roboto,Arial,sans-serif;font-size:13px;line-height:1.4;color:#767676;padding:10px 2px 4px}'
    +'.fp-fo-more{background:none;border:0;padding:8px 2px 2px;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;cursor:pointer;color:#0f0f0f}'
    +'.fp-fsw{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 2px;font-size:14px;font-weight:700;color:#0f0f0f!important;text-decoration:none!important;border-bottom:1px solid #e5e5e3}'
    +'.fp-fsw .fp-fb-ct{font-weight:400;font-size:12px;color:#767676;margin-left:6px}'
    +'.fp-fsw-k{flex:0 0 auto;width:40px;height:22px;border-radius:11px;background:#c4c4c0;position:relative;transition:background .15s}'
    +'.fp-fsw-k:after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}'
    +'.fp-fsw.is-on .fp-fsw-k{background:#0f0f0f}'
    +'.fp-fsw.is-on .fp-fsw-k:after{left:20px}'
    +'#fp-filter-side .fp-fb-range{position:static;border-top:0;margin-top:2px;padding:8px 0 0}'
    +'@media(min-width:992px){'
    +'.fp-fl{display:flow-root}'
    +'#fp-filter-side{float:left;width:236px;box-sizing:border-box;margin:0 28px 24px 0;padding-right:8px;position:sticky;z-index:2;top:calc(var(--fp-bar-top,148px) + 12px);max-height:calc(100vh - var(--fp-bar-top,148px) - 28px);overflow-y:auto;overflow-x:hidden}'
    +'.fp-fl-col,.fp-fl>.fp-merch-header{margin-left:264px!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-toggle{display:none!important}'
    +'#fp-filter-side .fp-fs-head,#fp-filter-side .fp-fs-tags,#fp-filter-side .fp-fs-foot,#fp-filter-side .fp-fg-sort{display:none!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count{margin-left:auto}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort{order:99}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort .fp-fb-menu{left:auto;right:0}'
    +'}'
    +'@media(max-width:991px){'
    +'#fp-filter-side{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483001;background:#fff;flex-direction:column}'
    +'html.fp-sheet-open #fp-filter-side{display:flex}'
    +'html.fp-sheet-open,html.fp-sheet-open body{overflow:hidden!important}'
    +'#fp-filter-panel{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 18px}'
    +'#fp-filter-side .fp-fs-head{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid #e5e5e3;font-weight:800;font-size:16px;letter-spacing:.02em;text-transform:uppercase}'
    +'.fp-fs-x{background:none;border:0;font-size:30px;line-height:22px;padding:4px 2px;cursor:pointer;color:#0f0f0f}'
    +'#fp-filter-side .fp-fs-tags{display:flex;flex-wrap:wrap;gap:8px;padding:12px 18px;border-bottom:1px solid #e5e5e3}'
    +'#fp-filter-side .fp-fs-tags:empty{display:none}'
    +'#fp-filter-side .fp-fs-foot{display:flex;align-items:stretch;gap:12px;padding:12px 18px calc(12px + env(safe-area-inset-bottom));border-top:1px solid #e5e5e3}'
    +'.fp-fs-clear{flex:1 1 0;display:flex;align-items:center;justify-content:center;border:1.5px solid #0f0f0f;border-radius:6px!important;padding:12px 8px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#0f0f0f!important;text-decoration:none!important}'
    +'#fp-filter-side .fp-fs-show{flex:1.5 1 0;display:block;width:auto;margin:0;background:#0f0f0f;color:#fff;border:0;border-radius:6px!important;padding:14px 8px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}'
    +'#fp-filter-bar .fp-fl-toggle{border:1.5px solid #0f0f0f!important;border-radius:999px!important;padding:10px 18px!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort{display:none}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count{margin-left:auto}'
    +'#fp-filter-side .fp-fo{min-height:44px}'
    +'}'
    +'#fp-filter-side .fp-fb-btn,#fp-filter-side .fp-fsw{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:#0f0f0f}'
    +'#fp-filter-side .fp-fb-btn{padding:17px 2px 15px}'
    +'#fp-filter-side .fp-fsw{padding:16px 2px}'
    +'#fp-filter-side .fp-fb-group,#fp-filter-side .fp-fsw{border-bottom-color:#ececea}'
    +'#fp-filter-side .fp-fb-menu{padding-bottom:16px}'
    +'.fp-fg-sel{font-family:Roboto,Arial,sans-serif;text-transform:none;letter-spacing:normal;font-size:12px;font-weight:400;color:#767676}'
    +'#fp-filter-side .fp-fsw .fp-fb-ct{font-family:Roboto,Arial,sans-serif;text-transform:none;letter-spacing:normal;font-weight:400;font-size:12px;color:#8a8a8a;margin-left:8px}'
    +'#fp-filter-side .fp-fo{font-family:Roboto,Arial,sans-serif;font-size:14px;font-weight:400;color:#1f1f1f!important;padding:8px 2px;min-height:36px;gap:11px}'
    +'#fp-filter-side .fp-fo-t{flex:1 1 auto}'
    +'#fp-filter-side .fp-fo.fp-fo-kids .fp-fo-t:after{content:"\\00a0\\00a0\\203A";color:#767676;font-size:16px;line-height:1;font-weight:400}'
    +'#fp-filter-side .fp-fo.is-on .fp-fo-t{font-weight:600;color:#0f0f0f}'
    +'#fp-filter-side .fp-fo .fp-fb-ct{flex:0 0 auto;margin-left:auto;padding-left:8px;font-size:12px;color:#8a8a8a;font-variant-numeric:tabular-nums;text-align:right}'
    +'.fp-fo-box{width:18px;height:18px;border-width:1px;border-color:#b9b9b5;border-radius:3px}'
    +'.fp-fo.is-on .fp-fo-box:after{left:5px;top:1px}'
    +'.fp-fo-more{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-size:12px;font-weight:700;letter-spacing:.09em;padding-top:10px;text-decoration:underline;text-underline-offset:3px}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-chip,#fp-filter-side .fp-fs-tags .fp-fb-chip{font-size:12px;font-weight:500;padding:7px 13px;letter-spacing:.01em}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-kind,#fp-filter-side .fp-fs-tags .fp-fb-kind{font-weight:400;opacity:.62;margin-right:5px}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-clear{background:none!important;border:0!important;color:#0f0f0f!important;padding:6px 2px;border-radius:0!important;font-weight:500;text-decoration:underline;text-underline-offset:3px}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-clear:after{content:none}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count,#fp-filter-bar[data-layout=side] .fp-fl-sort .fp-fb-btn{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:#3a3a3a}'
    +'#fp-filter-side .fp-fs-head{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.08em}'
    +'#fp-filter-side .fp-fb-btn{margin-left:0!important;margin-right:0!important}'
    +'.fp-fl-toggle{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.08em}'
    +'#fp-filter-side .fp-fb-btn .fp-fg-name,#fp-filter-side .fp-fsw>span:first-child{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-weight:700!important;font-size:14px!important;letter-spacing:.07em!important;color:#000!important;text-transform:uppercase}'
    +'#fp-filter-side .fp-fb-btn{background:#f1f1ef!important;border-radius:6px!important;padding:12px 8px!important}'
    +'#fp-filter-side .fp-fb-group{border-bottom:0!important;margin-top:14px}'
    +'#fp-filter-side .fp-fb-menu{padding:8px 8px 4px!important}'
    +'#fp-filter-side .fp-fsw{padding:14px 8px!important;border-bottom-color:#e4e4e1!important}'
    +'#fp-filter-side .fp-fo{margin-left:-6px!important;margin-right:-6px!important;padding-left:calc(6px + var(--fp-ind,0px))!important;padding-right:6px!important;border-radius:6px!important}'
    +'@media(hover:hover){#fp-filter-side .fp-fo{cursor:pointer;transition:background-color .12s}#fp-filter-side .fp-fo:hover{background:#f1f1ef!important}#fp-filter-side .fp-fo:hover .fp-fo-t{color:#000}#fp-filter-side .fp-fo:hover .fp-fb-ct{color:#3a3a3a}#fp-filter-side .fp-fo:hover .fp-fo-box{border-color:#0f0f0f}}'
    +'#fp-filter-side .fp-fs-head>span,.fp-fl-toggle span{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-weight:700!important}'
    +'.fp-fsw-k{border-radius:999px!important}'
    +'.fp-fsw-k:after{border-radius:50%!important;box-shadow:0 1px 2px rgba(0,0,0,.25)}'
    +'.fp-fo-box{border-radius:4px!important}'
    +'html.fp-has-side h1.page-heading{text-transform:uppercase!important;letter-spacing:.04em!important;margin-bottom:18px!important}'
    +'@media(min-width:992px){html.fp-has-side h1.page-heading{text-align:left!important}}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-count{flex:1 1 auto!important;margin-left:0!important;text-align:right!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fl-sort{margin-left:auto!important}'
    +'#fp-filter-bar[data-layout=side] .fp-fb-kind,#fp-filter-side .fp-fs-tags .fp-fb-kind{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;font-weight:700!important;font-size:11px!important;text-transform:uppercase;letter-spacing:.09em;color:#fff!important;opacity:1!important;margin-right:6px}'
    +'@media(max-width:991px){#fp-filter-side .fp-fo{min-height:44px}#fp-filter-side .fp-fs-clear,#fp-filter-side .fp-fs-show{font-family:"Roboto Condensed",Roboto,Arial,sans-serif!important;letter-spacing:.09em}}';
  (document.head||document.documentElement).appendChild(st);
}
function ssBuildFilterSide(facets,host,hostEl,sortSpec,catPath,total,f){
  fpSideCss();
  setTimeout(function(){
    var fb=document.getElementById('fp-filter-bar');
    document.documentElement.classList[(fb&&fb.getClientRects().length)?'add':'remove']('fp-has-side');
  },0);
  facets=facets||[];
  function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined&&txt!==null)e.textContent=txt;return e;}
  function link(cls,href,fpf){var a=mk('a',cls);a.href=href;if(fpf)a.setAttribute('data-fpf',fpf);return a;}
  function leaf(p){return String(p).split('>').pop();}
  function facet(field){return facets.filter(function(x){return x.field===field;})[0]||null;}
  var clearMod=function(sp){['fbrand','fcat','fbcat','fsys','fprice','fstock','fonsale','ftrade','fvolt','fah'].forEach(function(k){sp.delete(k);});};
  var catBack=function(c){return function(sp){
    var keep=sp.getAll('fcat').filter(function(x){return x!==c&&String(c).indexOf(x+'>')!==0;});
    sp.delete('fcat');
    keep.forEach(function(x){sp.append('fcat',x);});
    var back=ssCatStepBack(c,catPath,f.sys);
    if(back&&keep.indexOf(back)<0)sp.append('fcat',back);
  };};
  var brandOff=function(b){return function(sp){
    var keep=sp.getAll('fbrand').filter(function(x){return x!==b;});
    sp.delete('fbrand');
    keep.forEach(function(x){sp.append('fbrand',x);});
    if(keep.length!==1){ssDropSys(sp);sp.delete('fbcat');}
    else{
      var sv=sp.get('fsys');
      if(sv){
        var seg=fpBrandNorm(String(sv).split('>')[1]||''),bn=fpBrandNorm(b);
        if(seg&&bn&&(seg===bn||seg.indexOf(bn+' ')===0||bn.indexOf(seg+' ')===0))ssDropSys(sp);
      }
    }
  };};
  var priceLabel='';
  if(f.price){
    var pr=String(f.price).split(':');
    priceLabel=(!pr[0]||pr[0]==='*')?'Under $'+pr[1]:((!pr[1]||pr[1]==='*')?'Over $'+pr[0]:'$'+pr[0]+' to $'+pr[1]);
  }

  var tags=[];
  f.brands.forEach(function(b){tags.push({kind:'Brand',label:b,href:ssUrlWith(brandOff(b))});});
  if(f.sys)tags.push({kind:'System',label:leaf(f.sys),href:ssUrlWith(function(sp){ssDropSys(sp);})});
  f.cats.forEach(function(c){tags.push({kind:'Category',label:leaf(c),href:ssUrlWith(catBack(c))});});
  if(f.bcat)tags.push({kind:'Category',label:leaf(f.bcat),href:ssUrlWith(function(sp){
    var up=String(f.bcat).slice(0,String(f.bcat).lastIndexOf('>'));
    if(/ by category$/i.test(up))sp.delete('fbcat');else sp.set('fbcat',up);
  })});
  FP_FB_SPECS.forEach(function(s){((f.specs&&f.specs[s.param])||[]).forEach(function(v){tags.push({kind:s.name,label:v,href:ssUrlWith(function(sp){
    var keep=sp.getAll(s.param).filter(function(x){return x!==v;});sp.delete(s.param);keep.forEach(function(x){sp.append(s.param,x);});
  })});});});
  (f.trades||[]).forEach(function(t){tags.push({kind:'Trade',label:t,href:ssUrlWith(function(sp){
    var keep=sp.getAll('ftrade').filter(function(x){return x!==t;});sp.delete('ftrade');keep.forEach(function(x){sp.append('ftrade',x);});
  })});});
  if(f.price)tags.push({kind:'Price',label:priceLabel,href:ssUrlWith(function(sp){sp.delete('fprice');})});
  if(f.stock)tags.push({kind:'Availability',label:'In Stock',href:ssUrlWith(function(sp){sp.delete('fstock');})});
  if(f.onsale)tags.push({kind:'',label:'On Sale',href:ssUrlWith(function(sp){sp.delete('fonsale');})});
  function tagEls(){
    return tags.map(function(t){
      var a=link('fp-fb-chip',t.href,'remove|'+(t.kind||t.label)+'|'+t.label);
      if(t.kind&&FP_FB_TAG_LABELS){a.appendChild(mk('span','fp-fb-kind',t.kind+':'));a.appendChild(document.createTextNode(t.label));}
      else a.textContent=t.label;
      return a;
    });
  }
  var hasTotal=total!==undefined&&total!==null&&!isNaN(Number(total));
  var countText=hasTotal?Number(total).toLocaleString('en-CA')+(Number(total)===1?' result':' results'):'';

  var bar=mk('div','fp-fl-col');
  bar.id='fp-filter-bar';bar.setAttribute('data-layout','side');
  var tg=mk('button','fp-fl-toggle');tg.type='button';
  var tp=mk('span','fp-fl-t-phone','Filter ');
  if(tags.length)tp.appendChild(mk('b','fp-fs-badge',String(tags.length)));
  tp.appendChild(document.createTextNode(' & Sort'));
  tg.appendChild(tp);
  tg.addEventListener('click',function(ev){
    ev.stopPropagation();
    if(!fpSideIsDesktop())fpSideOpenSheet(true);
  });
  bar.appendChild(tg);
  tagEls().forEach(function(a){bar.appendChild(a);});
  if(tags.length){var ca=link('fp-fb-chip fp-fb-clear',ssUrlWith(clearMod),'clear||');ca.textContent='Clear all';bar.appendChild(ca);}
  if(hasTotal)bar.appendChild(mk('span','fp-fb-count',countText));
  var sortRows=[];
  if(sortSpec&&sortSpec.names){
    var curSort=sortSpec.def;
    try{curSort=new URLSearchParams(location.search).get('sort')||sortSpec.def;}catch(e){}
    if(!sortSpec.names[curSort])curSort=sortSpec.def;
    sortRows=Object.keys(sortSpec.names).map(function(k){
      return {t:sortSpec.names[k],on:k===curSort,fpf:'sort|Sort|'+sortSpec.names[k],h:ssUrlWith(function(sp){
        if(k==='relevance'||k==='merch')sp.delete('sort');else sp.set('sort',k);
      })};
    });
    var sg=mk('div','fp-fb-group fp-fl-sort');
    var sb=mk('button','fp-fb-btn','Sort: '+sortSpec.names[curSort]);sb.type='button';
    var sm=mk('div','fp-fb-menu');
    sortRows.forEach(function(r){var a=link('',r.h,r.fpf);a.textContent=r.t;sm.appendChild(a);});
    sb.addEventListener('click',function(ev){ev.stopPropagation();sg.classList.toggle('open');});
    sg.appendChild(sb);sg.appendChild(sm);
    bar.appendChild(sg);
  }
  bar.addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('a'):null;
    if(!a||!bar.contains(a))return;
    if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    fpFilterTrack(a);
    if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
  });
  if(!window.__fpSideDocBound){
    window.__fpSideDocBound=1;
    document.addEventListener('click',function(){
      [].slice.call(document.querySelectorAll('#fp-filter-bar .fp-fb-group.open')).forEach(function(x){x.classList.remove('open');});
    });
  }

  var openState=window.__fpSideOpen||(window.__fpSideOpen={});
  var moreState=window.__fpSideMore||(window.__fpSideMore={});
  function group(name,rows,opt){
    opt=opt||{};
    if(!rows.length&&!opt.keep)return null;
    var g=mk('div','fp-fb-group fp-fg'+(opt.cls?' '+opt.cls:''));
    g.setAttribute('data-g',name);
    if(openState[name]===true||(openState[name]===undefined&&(name==='System'||(opt.cls!=='fp-fg-sort'&&rows.some(function(r){return r.on;})))))g.classList.add('open');
    var btn=mk('button','fp-fb-btn');btn.type='button';
    btn.appendChild(mk('span','fp-fg-name',name));
    var sel=rows.filter(function(r){return r.on;}).map(function(r){return r.t;});
    if(sel.length)btn.appendChild(mk('span','fp-fg-sel',sel.join(', ')));
    g.appendChild(btn);
    var menu=mk('div','fp-fb-menu');
    var list=opt.keepOrder?rows:rows.filter(function(r){return r.on;}).concat(rows.filter(function(r){return !r.on;}));
    if(opt.find&&list.length>15){
      var find=mk('input','fp-fb-find');
      find.type='search';find.placeholder='Find a brand';find.setAttribute('aria-label','Find a brand');
      find.addEventListener('input',function(){
        var q=fpBrandNorm(find.value);
        menu.classList[q?'add':'remove']('is-finding');
        var hits=0;
        [].slice.call(menu.querySelectorAll('.fp-fo')).forEach(function(x){
          var t=x.querySelector('.fp-fo-t');
          var ok=!q||fpBrandNorm(t&&t.textContent).indexOf(q)>-1;
          x.style.display='';
          x.classList[ok?'remove':'add']('fp-fo-nomatch');
          if(ok)hits++;
        });
        var none=menu.querySelector('.fp-fo-none');
        if(q&&!hits){
          if(!none){none=mk('div','fp-fo-none');menu.insertBefore(none,find.nextSibling);}
          none.textContent='No brand matches "'+find.value.trim()+'" in these results';
        }else if(none)none.parentNode.removeChild(none);
      });
      menu.appendChild(find);
    }
    list.forEach(function(r,i){
      var a=link('fp-fo'+(r.on?' is-on':'')+(opt.radio?' fp-fo-radio':'')+(r.sub?' fp-fo-sub':''),r.h,r.fpf);
      if(r.ind)a.style.setProperty('--fp-ind',(r.ind*20)+'px');
      if(r.p&&!r.on)a.setAttribute('data-p',r.p);
      a.appendChild(mk('span','fp-fo-box'));
      a.appendChild(mk('span','fp-fo-t',r.t));
      if(r.ct!==undefined&&r.ct!==null)a.appendChild(mk('span','fp-fb-ct',Number(r.ct).toLocaleString('en-CA')));
      if(i>=FP_SIDE_MORE&&!moreState[name]&&!r.on&&!r.ind)a.classList.add('fp-fo-extra');
      menu.appendChild(a);
    });
    if(list.length>FP_SIDE_MORE){
      var mb=mk('button','fp-fo-more',moreState[name]?'Show less':'Show more');
      mb.type='button';mb.setAttribute('data-more',name);
      menu.appendChild(mb);
    }
    g.appendChild(menu);
    if(name==='Category')fpKidsMark(g);
    return g;
  }
  function sw(label,on,ct,mod,fpfName){
    var a=link('fp-fsw'+(on?' is-on':''),ssUrlWith(mod),(on?'remove':'add')+'|'+fpfName+'|'+label);
    var t=mk('span','',label);
    if(ct!==undefined&&ct!==null)t.appendChild(mk('span','fp-fb-ct',Number(ct).toLocaleString('en-CA')));
    a.appendChild(t);a.appendChild(mk('span','fp-fsw-k'));
    return a;
  }
  var panel=mk('div');panel.id='fp-filter-panel';
  var fpSideMoved=false,fpSideReady=false;
  var stockF=facet('ss_in_stock'),saleF=FP_FB_ONSALE?facet('ss_on_sale'):null;
  var stockSw=null;
  if(stockF||f.stock)stockSw=(sw('In stock only',f.stock,stockF&&stockF.values&&stockF.values[0]?stockF.values[0].count:null,function(sp){if(f.stock)sp.delete('fstock');else sp.set('fstock','1');},'Availability'));
  if(saleF||f.onsale)panel.appendChild(sw('On sale only',f.onsale,saleF&&saleF.values&&saleF.values[0]?saleF.values[0].count:null,function(sp){if(f.onsale)sp.delete('fonsale');else sp.set('fonsale','1');},'On Sale'));
  var sgp=group('Sort By',sortRows,{radio:true,cls:'fp-fg-sort',keepOrder:true});
  if(sgp)panel.appendChild(sgp);
  var sysBrand=f.brands.length===1?f.brands[0]
    :((!f.brands.length&&catPath&&String(catPath).indexOf('ss:brand:')===0)?String(catPath).slice(9):null);
  var tree=sysBrand?ssBrandTree(sysBrand):null;
  var sysSlot=mk('div');sysSlot.style.display='none';
  var sysRow=function(v){
    var on=v.value===f.sys;
    return {t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|System|'+v.label,h:ssUrlWith(function(sp){
      if(on){ssDropSys(sp);return;}
      sp.set('fsys',v.value);
      var keep=sp.getAll('fcat').filter(function(x){return x.indexOf('Brands>')!==0||x.indexOf(v.value+'>')===0;});
      sp.delete('fcat');
      keep.forEach(function(x){sp.append('fcat',x);});
    })};
  };
  var putSystems=function(list){
    var rows=(list||[]).map(sysRow);
    if(f.sys&&!rows.some(function(r){return r.on;}))rows.unshift({t:leaf(f.sys),on:true,fpf:'remove|System|'+leaf(f.sys),h:ssUrlWith(function(sp){ssDropSys(sp);})});
    var g=group('System',rows,{radio:true});
    if(g&&sysSlot.parentNode){
      sysSlot.parentNode.replaceChild(g,sysSlot);
      fpSideBack();
      try{
        if(window.__fpSysShownFor!==sysBrand){
          window.__fpSysShownFor=sysBrand;
          var sdx=document.getElementById('fp-filter-side');
          if(sdx&&fpSideIsDesktop()){var grr=g.getBoundingClientRect(),srr=sdx.getBoundingClientRect();if(grr.top<srr.top||grr.bottom>srr.bottom)sdx.scrollTop+=grr.top-srr.top-8;}
        }
      }catch(e){}
    }
  };
  var sysInCat=async function(list){
    if(!f.bcat||!list||!list.length)return list;
    try{
      var base=String(list[0].value).split('>').slice(0,2).join('>');
      var cs=await ssTreeCounts(catPath,Object.assign({},f,{sys:null}),base,sysBrand,f.bcat);
      if(!cs)return list;
      return list.map(function(v){return {value:v.value,label:v.label,count:cs[v.value]||0};})
        .filter(function(v){return v.count>0||v.value===f.sys;});
    }catch(e){return list;}
  };
  var treeHasSys=!!(tree&&tree.sys&&tree.sys.length);
  if(sysBrand&&catPath&&!treeHasSys){
    var fSys=Object.assign({},f,{cats:f.cats.filter(function(c){return String(c).indexOf('Brands>')!==0;})});
    ssSystemsFor(catPath,fSys,sysBrand).then(sysInCat).then(putSystems).catch(function(){});
  }
  if(!sysBrand&&catPath&&f.brands.length>1&&f.brands.length<=FP_SYS_MULTI_MAX){
    var fMulti=Object.assign({},f,{cats:f.cats.filter(function(c){return String(c).indexOf('Brands>')!==0;}),bcat:null,sys:null});
    Promise.all(f.brands.map(function(b){
      var tr=ssBrandTree(b);
      var ask=(tr&&tr.sys&&tr.sys.length)
        ?ssBrandCatRows(catPath,Object.assign({},fMulti,{brands:[b]}),tr,b).then(function(res){return (res&&res.systems)||[];})
        :ssSystemsFor(catPath,fMulti,b);
      return ask.then(function(list){
        var bn=fpBrandNorm(b);
        return (list||[]).map(function(v){
          var has=fpBrandNorm(v.label).indexOf(bn)===0;
          return {value:v.value,label:has?v.label:(b+' '+v.label),count:v.count};
        });
      }).catch(function(){return [];});
    })).then(function(lists){
      var all=[].concat.apply([],lists).filter(function(v){return v.count>0||v.value===f.sys;});
      if(all.length||f.sys)putSystems(all);
    }).catch(function(){});
  }
  var catRows=[];
  f.cats.forEach(function(c){catRows.push({t:leaf(c),on:true,fpf:'remove|Category|'+leaf(c),h:ssUrlWith(catBack(c))});});
  var catF=facet('categories_hierarchy');
  ((catF&&catF.values)||[]).slice().sort(fpAZ).forEach(function(v){
    var val=v.value||v.label;
    if(v.active||FP_CAT_HIDE[val]||/ by category$/i.test(val))return;
    catRows.push({t:v.label,ct:v.count,p:val,sub:f.cats.length>0,fpf:'add|Category|'+v.label,h:ssUrlWith(function(sp){sp.delete('fcat');sp.append('fcat',val);})});
  });
  var storeCat=function(){return group('Category',catRows,{keepOrder:true});};
  if(tree&&catPath){
    var catSlot=mk('div','fp-fb-group fp-fg');
    catSlot.setAttribute('data-g','Category');
    var catHd=mk('button','fp-fb-btn');catHd.type='button';
    catHd.appendChild(mk('span','fp-fg-name','Category'));
    catSlot.appendChild(catHd);
    panel.appendChild(catSlot);
    var swapCat=function(g){
      if(!catSlot.parentNode)return;
      if(g)catSlot.parentNode.replaceChild(g,catSlot);else catSlot.parentNode.removeChild(catSlot);
      fpSideBack();
    };
    ssBrandCatRows(catPath,f,tree,sysBrand).then(function(res){
      if(treeHasSys)sysInCat(res.systems).then(putSystems).catch(function(){putSystems(res.systems);});
      swapCat(res.rows.length?group('Category',res.rows,{keepOrder:true}):storeCat());
    }).catch(function(){swapCat(storeCat());});
  }else{
    var cg=storeCat();
    if(cg)panel.appendChild(cg);
    else if(catPath&&String(catPath).indexOf('ss:')!==0&&FP_TOPCAT_PATHS.indexOf(location.pathname)>-1){
      var topSlot=mk('div');topSlot.style.display='none';
      panel.appendChild(topSlot);
      fpTopCatRows(catPath,f).then(function(list){
        if(!topSlot.parentNode||!list||!list.length)return;
        var g=group('Category',list.slice().sort(fpAZ).map(function(v){
          return {t:v.label,ct:v.count,p:v.value,fpf:'add|Category|'+v.label,h:ssUrlWith(function(sp){sp.delete('fcat');sp.append('fcat',v.value);})};
        }),{keepOrder:true});
        if(g){topSlot.parentNode.replaceChild(g,topSlot);fpSideBack();}
      }).catch(function(){});
    }
  }
  var brandF=facet('brand'),brandRows=[],seenB={};
  ((brandF&&brandF.values)||[]).forEach(function(v){
    var on=!!v.active||f.brands.indexOf(v.label)>-1;
    seenB[v.label]=1;
    brandRows.push({t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|Brand|'+v.label,h:ssUrlWith(on?brandOff(v.label):function(sp){
      if(sp.getAll('fbrand').indexOf(v.label)<0)sp.append('fbrand',v.label);
      if(sp.getAll('fbrand').length!==1){ssDropSys(sp);sp.delete('fbcat');}
    })});
  });
  f.brands.forEach(function(b){if(!seenB[b])brandRows.push({t:b,on:true,fpf:'remove|Brand|'+b,h:ssUrlWith(brandOff(b))});});
  var bg=group('Brand',brandRows,{find:true});
  panel.appendChild(sysSlot);
  if(bg)panel.appendChild(bg);
  FP_FB_SPECS.forEach(function(s){
    var sf=null;
    for(var i=0;i<s.fields.length&&!sf;i++){var c=facet(s.fields[i]);if(c&&c.values&&c.values.length){sf=c;FP_SPEC_FIELD[s.param]=s.fields[i];}}
    var picked=(f.specs&&f.specs[s.param])||[];
    if(!picked.length&&(FP_SPEC_OFF_PATHS.indexOf(location.pathname)>-1||catPath==='ss:all'))return;
    if(!sf&&!picked.length)return;
    var vals=((sf&&sf.values)||[]).slice().sort(function(a,b){return fpSpecSort(a.value||a.label,b.value||b.label);});
    var rows=vals.map(function(v){
      var val=String(v.value||v.label),on=picked.indexOf(val)>-1;
      return {t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|'+s.name+'|'+v.label,h:ssUrlWith(function(sp){
        var keep=sp.getAll(s.param).filter(function(x){return x!==val;});
        sp.delete(s.param);
        keep.forEach(function(x){sp.append(s.param,x);});
        if(!on)sp.append(s.param,val);
      })};
    });
    picked.forEach(function(v){if(!vals.some(function(x){return String(x.value||x.label)===v;}))rows.unshift({t:v,on:true,fpf:'remove|'+s.name+'|'+v,h:ssUrlWith(function(sp){
      var keep=sp.getAll(s.param).filter(function(x){return x!==v;});sp.delete(s.param);keep.forEach(function(x){sp.append(s.param,x);});
    })});});
    var sg=group(s.name,rows,{keepOrder:true});
    if(sg)panel.appendChild(sg);
  });
  if(FP_FB_TRADE_FIELD){
    var trF=facet(FP_FB_TRADE_FIELD),trRows=[];
    ((trF&&trF.values)||[]).forEach(function(v){
      var val=String(v.value||v.label),on=(f.trades||[]).indexOf(val)>-1;
      trRows.push({t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|Trade|'+v.label,h:ssUrlWith(function(sp){
        var keep=sp.getAll('ftrade').filter(function(x){return x!==val;});
        sp.delete('ftrade');
        keep.forEach(function(x){sp.append('ftrade',x);});
        if(!on)sp.append('ftrade',val);
      })});
    });
    var tgp=group('By Trade',trRows,{});
    if(tgp)panel.appendChild(tgp);
  }
  var priceF=facet('calculated_price'),priceRows=[];
  ((priceF&&priceF.values)||[]).forEach(function(v){
    var key=(v.low||'*')+':'+(v.high||'*'),on=f.price===key;
    priceRows.push({t:v.label,ct:v.count,on:on,fpf:(on?'remove':'add')+'|Price|'+v.label,h:ssUrlWith(function(sp){if(on)sp.delete('fprice');else sp.set('fprice',key);})});
  });
  if(priceRows.length||f.price){
    var pg=group('Price',priceRows,{keep:true,radio:true,keepOrder:true});
    if(pg){
      if(f.price&&!priceRows.some(function(r){return r.on;}))pg.querySelector('.fp-fb-btn').appendChild(mk('span','fp-fg-sel',priceLabel));
      panel.appendChild(pg);
      ssPriceRange(pg,catPath,f,!!openState.Price);
    }
  }

  if(stockSw)panel.appendChild(stockSw);
  var side=document.getElementById('fp-filter-side');
  var fresh=!side;
  var keepScroll=0;
  if(fresh){
    side=mk('aside');side.id='fp-filter-side';side.setAttribute('aria-label','Filters');
    side.addEventListener('click',function(ev){
      var t=ev.target;
      if(!t||!t.closest)return;
      if(t.closest('.fp-fs-x')||t.closest('.fp-fs-show')){fpSideOpenSheet(false);return;}
      var more=t.closest('.fp-fo-more');
      if(more){
        var nm=more.getAttribute('data-more');
        window.__fpSideMore[nm]=!window.__fpSideMore[nm];
        var on=window.__fpSideMore[nm];
        [].slice.call(more.parentNode.querySelectorAll('.fp-fo')).forEach(function(x,i){x.classList[(i>=FP_SIDE_MORE&&!on)?'add':'remove']('fp-fo-extra');});
        more.textContent=on?'Show less':'Show more';
        return;
      }
      var hb=t.closest('.fp-fb-btn');
      if(hb&&hb.parentNode&&hb.parentNode.getAttribute('data-g')){
        var gEl=hb.parentNode,was=gEl.classList.contains('open');
        gEl.classList[was?'remove':'add']('open');
        window.__fpSideOpen[gEl.getAttribute('data-g')]=!was;
        return;
      }
      var a=t.closest('a');
      if(!a||!side.contains(a))return;
      if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
      fpFilterTrack(a);
      if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
    });
  }else{
    var oldPanel=side.querySelector('#fp-filter-panel');
    keepScroll=oldPanel?(fpSideIsDesktop()?side.scrollTop:oldPanel.scrollTop):0;
  }
  var sideScroll=side.scrollTop;
  side.textContent='';
  var head=mk('div','fp-fs-head');
  var ht=mk('span','','Filter & Sort ');
  if(tags.length)ht.appendChild(mk('b','fp-fs-badge',String(tags.length)));
  head.appendChild(ht);
  var x=mk('button','fp-fs-x','\u00D7');x.type='button';x.setAttribute('aria-label','Close');
  head.appendChild(x);
  side.appendChild(head);
  var tagRow=mk('div','fp-fs-tags');
  tagEls().forEach(function(a){tagRow.appendChild(a);});
  side.appendChild(tagRow);
  side.appendChild(panel);
  var foot=mk('div','fp-fs-foot');
  if(tags.length){var fc=link('fp-fs-clear',ssUrlWith(clearMod),'clear||');fc.textContent='Clear all';foot.appendChild(fc);}
  var show=mk('button','fp-fs-show',hasTotal?'Show '+countText:'Show results');show.type='button';
  foot.appendChild(show);
  side.appendChild(foot);

  var old=document.getElementById('fp-filter-bar');
  if(old&&old.parentNode)old.parentNode.replaceChild(bar,old);
  else{
    var hd=!hostEl&&host.querySelector(':scope > h1.page-heading');
    if(hd){var rg=hd.nextElementSibling;hd.parentNode.insertBefore(bar,(rg&&rg.matches('[data-content-region]'))?rg.nextSibling:hd.nextSibling);}
    else host.parentNode.insertBefore(bar,host);
  }
  var par=bar.parentNode;
  if(side.parentNode!==par||side.nextElementSibling!==bar)par.insertBefore(side,bar);
  par.classList.add('fp-fl');
  if(par===host){
    var nx=bar.nextElementSibling;
    while(nx){nx.classList.add('fp-fl-col');nx=nx.nextElementSibling;}
  }else host.classList.add('fp-fl-col');
  try{side.scrollTop=sideScroll;panel.scrollTop=keepScroll;}catch(e){}
  fpSideMoved=false;
  try{
    var fpMovedOnce=function(){fpSideMoved=true;};
    side.addEventListener('wheel',fpMovedOnce,{once:true,passive:true});
    side.addEventListener('touchmove',fpMovedOnce,{once:true,passive:true});
  }catch(e){}
  fpSideReady=true;
  function fpSideBack(){
    try{
      if(!fpSideReady||fpSideMoved||!side||!side.contains(panel))return;
      if(fpSideIsDesktop()){if(sideScroll>0&&side.scrollTop<sideScroll-2)side.scrollTop=sideScroll;}
      else if(keepScroll>0&&panel.scrollTop<keepScroll-2)panel.scrollTop=keepScroll;
    }catch(e){}
  }
}
function ssBuildFilterBar(facets,hostEl,sortSpec,catPath,total){
  var fpOldBar=document.getElementById('fp-filter-bar');
  if(fpOldBar&&!(FP_FB_LAYOUT==='sidebar'&&fpOldBar.getAttribute('data-stale')))return;
  var host=hostEl||document.querySelector('#product-listing-container');
  if(!host)return;
  var f=ssFParams();
  var bar=document.createElement('div');
  bar.id='fp-filter-bar';
  if(!document.getElementById('fp-fb-v172')){
    var st172=document.createElement('style');st172.id='fp-fb-v172';
    st172.textContent='.fp-fb-count{margin-left:auto;font-size:13px;font-weight:600;color:#555;white-space:nowrap}'
      +'.fp-fb-kind{font-weight:400;opacity:.8}'
      +':is(#fp-filter-bar,#fp-filter-side) input.fp-fb-find{display:block;width:100%!important;max-width:100%;box-sizing:border-box!important;-webkit-appearance:none;margin:0 0 6px;padding:9px 12px;border:1.5px solid #d5d5d2;border-radius:10px!important;font-size:16px;outline:none;background:#fff;color:#0f0f0f}'
      +'#fp-filter-sheet .fp-fs-show{display:block;width:100%;margin:16px 0 0;padding:14px;background:#0f0f0f;color:#fff;border:none;border-radius:999px!important;font-weight:700;font-size:14px;cursor:pointer}'
      +'.fp-soft-loading{opacity:.4;pointer-events:none}'
      +'.fp-fb-none-clear{display:inline-block;margin-left:14px;background:#0f0f0f;color:#fff!important;border-radius:999px!important;padding:9px 18px;font-size:13px;font-weight:700;text-decoration:none!important;vertical-align:middle}'
      +'@media(min-width:992px){#fp-filter-bar{position:sticky;top:var(--fp-bar-top,148px);z-index:90;background:var(--fp-bar-bg,#fff);padding:10px 0;margin:0 0 8px}'
      +'#fp-filter-sheet #fp-filter-bar{position:static;padding:0}}'
      +'.fp-fb-group-price .fp-fb-menu{max-height:min(620px,calc(100vh - 230px))}'
      +'#fp-filter-sheet .fp-fb-group-price .fp-fb-menu{max-height:none}'
      +'.fp-fb-range{border-top:1px solid #e5e5e3;margin-top:8px;padding:12px 6px 8px;position:sticky;bottom:-8px;background:#fff}'
      +'.fp-fb-range:not(.is-ready){opacity:.45;pointer-events:none}'
      +'.fp-fb-range-h{font-size:11px;font-weight:700;color:#555;margin:0 0 10px;text-transform:uppercase;letter-spacing:.05em}'
      +'.fp-fb-range-track{position:relative;height:28px;margin:0 2px 10px}'
      +'.fp-fb-range-track:before{content:"";position:absolute;left:0;right:0;top:12px;height:4px;border-radius:4px;background:#dededb}'
      +'.fp-fb-range-fill{position:absolute;top:12px;height:4px;border-radius:4px;background:#0f0f0f}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]{position:absolute;left:0;top:0;width:100%!important;height:28px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;outline:none;pointer-events:none;-webkit-appearance:none;appearance:none}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-webkit-slider-runnable-track{background:none;border:0;height:28px}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid #0f0f0f;box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer;margin-top:2px}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-moz-range-track{background:none;border:0}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-track input[type=range]::-moz-range-thumb{pointer-events:auto;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #0f0f0f;box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer}'
      +'.fp-fb-range-row{display:flex;align-items:center;gap:8px;margin:0 0 10px}'
      +'.fp-fb-range-row label{display:flex;align-items:center;gap:4px;flex:1 1 0;min-width:0;margin:0;font-size:14px;font-weight:600;color:#555}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-row input[type=number]{flex:1 1 0;min-width:0;width:100%!important;box-sizing:border-box!important;height:38px!important;margin:0!important;padding:6px 8px!important;border:1.5px solid #d5d5d2!important;border-radius:8px!important;font-size:16px!important;background:#fff;color:#0f0f0f;-moz-appearance:textfield}'
      +':is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-row input[type=number]::-webkit-outer-spin-button,:is(#fp-filter-bar,#fp-filter-side) .fp-fb-range-row input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}'
      +'.fp-fb-range-to{font-size:13px;color:#555}'
      +'.fp-fb-range-go{display:block;width:100%;background:#0f0f0f;color:#fff;border:0;border-radius:999px!important;padding:10px 14px;font-weight:700;font-size:13px;cursor:pointer}';
  fpBarPin();
    (document.head||document.documentElement).appendChild(st172);
  }
  if(FP_FB_LAYOUT==='sidebar')return ssBuildFilterSide(facets,host,hostEl,sortSpec,catPath,total,f);
  bar.addEventListener('click',function(ev){
    var a=ev.target&&ev.target.closest?ev.target.closest('a'):null;
    if(!a||!bar.contains(a))return;
    if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    fpFilterTrack(a);
    if(fpFilterSoftNav(a.getAttribute('href')))ev.preventDefault();
  });
  function chip(label,removeMod,extraClass,kind){
    var c=document.createElement('a');
    c.className='fp-fb-chip'+(extraClass?' '+extraClass:'');
    c.href=ssUrlWith(removeMod);
    c.setAttribute('data-fpf',extraClass==='fp-fb-clear'?'clear||':'remove|'+(kind||label)+'|'+label);
    if(kind&&FP_FB_TAG_LABELS){
      var k=document.createElement('span');k.className='fp-fb-kind';k.textContent=kind+':';
      c.appendChild(k);c.appendChild(document.createTextNode(label));
    }else c.textContent=label;
    bar.appendChild(c);
  }
  f.brands.forEach(function(b){
    chip(b,function(sp){
      var keep=sp.getAll('fbrand').filter(function(x){return x!==b;});
      sp.delete('fbrand');
      keep.forEach(function(x){sp.append('fbrand',x);});
      if(keep.length!==1)ssDropSys(sp);
    },'','Brand');
  });
  if(f.sys)chip(String(f.sys).split('>').pop(),function(sp){ssDropSys(sp);},'','System');
  f.cats.forEach(function(c){
    chip(String(c).split('>').pop(),function(sp){
      var keep=sp.getAll('fcat').filter(function(x){return x!==c&&String(c).indexOf(x+'>')!==0;});
      sp.delete('fcat');
      keep.forEach(function(x){sp.append('fcat',x);});
      var back=ssCatStepBack(c,catPath,f.sys);
      if(back&&keep.indexOf(back)<0)sp.append('fcat',back);
    },'','Category');
  });
  if(f.price){
    var pr=String(f.price).split(':');
    var lbl=(!pr[0]||pr[0]==='*')?'Under $'+pr[1]:((!pr[1]||pr[1]==='*')?'Over $'+pr[0]:'$'+pr[0]+' to $'+pr[1]);
    chip(lbl,function(sp){sp.delete('fprice');},'','Price');
  }
  if(f.stock)chip('In Stock',function(sp){sp.delete('fstock');});
  if(f.onsale)chip('On Sale',function(sp){sp.delete('fonsale');});
  function addGroup(name,opts){
    if(!opts.length)return;
    var g=document.createElement('div');
    g.className='fp-fb-group';
    var btn=document.createElement('button');
    btn.className='fp-fb-btn';btn.type='button';btn.textContent=name;
    var menu=document.createElement('div');
    menu.className='fp-fb-menu';
    if(name==='Brand'&&opts.length>15){
      var find=document.createElement('input');
      find.type='search';find.className='fp-fb-find';find.placeholder='Find a brand';
      find.setAttribute('aria-label','Find a brand');
      find.addEventListener('click',function(ev){ev.stopPropagation();});
      find.addEventListener('input',function(){
        var q=fpBrandNorm(find.value);
        [].slice.call(menu.querySelectorAll('a')).forEach(function(x){
          var nm=fpBrandNorm(x.firstChild&&x.firstChild.nodeValue);
          x.style.display=(!q||nm.indexOf(q)>-1)?'':'none';
        });
      });
      menu.appendChild(find);
    }
    opts.forEach(function(o){
      var a=document.createElement('a');
      a.href=o.h;a.textContent=o.t;
      a.setAttribute('data-fpf',(name.indexOf('Sort')===0?'sort|Sort':'add|'+name)+'|'+o.t);
      if(o.ct){var s=document.createElement('span');s.className='fp-fb-ct';s.textContent='('+o.ct+')';a.appendChild(s);}
      menu.appendChild(a);
    });
    btn.addEventListener('click',function(ev){
      ev.stopPropagation();
      var was=g.classList.contains('open');
      [].slice.call(bar.querySelectorAll('.fp-fb-group.open')).forEach(function(x){x.classList.remove('open');});
      if(!was){
        g.classList.add('open');
        if(!bar.closest('#fp-filter-sheet')){
          menu.style.left='';menu.style.maxHeight='';
          var mr=menu.getBoundingClientRect();
          var over=mr.right-(window.innerWidth-8);
          if(over>0)menu.style.left=(-Math.min(over,Math.max(0,mr.left-8)))+'px';
          var room=window.innerHeight-mr.top-(window.innerWidth<768?86:16);
          if(mr.height>room&&room>=260)menu.style.maxHeight=Math.floor(room)+'px';
        }
      }
    });
    g.appendChild(btn);g.appendChild(menu);
    bar.appendChild(g);
    return g;
  }
  var catGroup=null,brandGroup=null;
  (facets||[]).forEach(function(fa){
    var vals=fa.values||[];
    if(fa.field==='categories_hierarchy'){
      catGroup=addGroup('Category',vals.filter(function(v){var vv=(v.value||v.label);return !v.active&&!FP_CAT_HIDE[vv]&&!/ by category$/i.test(vv);}).map(function(v){
        var val=v.value||v.label;
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          sp.delete('fcat');
          sp.append('fcat',val);
        })};
      }))||null;
    }else if(fa.field==='brand'){
      brandGroup=addGroup('Brand',vals.filter(function(v){return !v.active;}).map(function(v){
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          if(sp.getAll('fbrand').indexOf(v.label)<0)sp.append('fbrand',v.label);
          if(sp.getAll('fbrand').length!==1)ssDropSys(sp);
        })};
      }))||null;
    }else if(fa.field==='calculated_price'){
      var priceGroup=addGroup('Price',vals.map(function(v){
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          sp.set('fprice',(v.low||'*')+':'+(v.high||'*'));
        })};
      }));
      if(priceGroup)ssPriceRange(priceGroup,catPath,f);
    }else if(fa.field==='ss_in_stock'&&!f.stock){
      addGroup('Availability',vals.map(function(v){
        return {t:v.label||'Show In Stock Items',ct:v.count,h:ssUrlWith(function(sp){sp.set('fstock','1');})};
      }));
    }else if(fa.field==='ss_on_sale'&&FP_FB_ONSALE&&!f.onsale){
      addGroup('On Sale',vals.slice(0,1).map(function(v){
        return {t:'Show On Sale Items',ct:v.count,h:ssUrlWith(function(sp){sp.set('fonsale','1');})};
      }));
    }
  });
  if(sortSpec&&sortSpec.names){
    var curSort=sortSpec.def;
    try{curSort=new URLSearchParams(location.search).get('sort')||sortSpec.def;}catch(e){}
    addGroup('Sort: '+(sortSpec.names[curSort]||sortSpec.names[sortSpec.def]),
      Object.keys(sortSpec.names).map(function(k){
        return {t:sortSpec.names[k],h:ssUrlWith(function(sp){
          if(k==='relevance'||k==='merch')sp.delete('sort');else sp.set('sort',k);
        })};
      }));
  }
  if(f.any)chip('Clear all',function(sp){sp.delete('fbrand');sp.delete('fcat');sp.delete('fbcat');sp.delete('fsys');sp.delete('fprice');sp.delete('fstock');sp.delete('fonsale');},'fp-fb-clear');
  if(total!==undefined&&total!==null&&!isNaN(Number(total))){
    var ctEl=document.createElement('span');
    ctEl.className='fp-fb-count';
    ctEl.textContent=Number(total).toLocaleString('en-CA')+(Number(total)===1?' result':' results');
    bar.appendChild(ctEl);
  }
  var sysBrand=f.brands.length===1?f.brands[0]
    :((!f.brands.length&&catPath&&String(catPath).indexOf('ss:brand:')===0)?String(catPath).slice(9):null);
  if(sysBrand&&!f.sys&&catPath){
    ssSystemsFor(catPath,f,sysBrand).then(function(list){
      if(!list||!list.length)return;
      var g=addGroup('System',list.map(function(v){
        return {t:v.label,ct:v.count,h:ssUrlWith(function(sp){
          sp.set('fsys',v.value);
          var keep=sp.getAll('fcat').filter(function(x){return x.indexOf('Brands>')!==0||x.indexOf(v.value+'>')===0;});
          sp.delete('fcat');
          keep.forEach(function(x){sp.append('fcat',x);});
        })};
      }));
      if(!g)return;
      var after=brandGroup||catGroup;
      var before=(after&&after.parentNode===bar)?after.nextSibling:(bar.querySelector('.fp-fb-group')||bar.querySelector('.fp-fb-clear'));
      if(before&&before!==g)bar.insertBefore(g,before);
    }).catch(function(){});
  }
  document.addEventListener('click',function(){
    [].slice.call(bar.querySelectorAll('.fp-fb-group.open')).forEach(function(x){x.classList.remove('open');});
  });
  var hd=!hostEl&&host.querySelector(':scope > h1.page-heading');
  if(hd){var rg=hd.nextElementSibling;hd.parentNode.insertBefore(bar,(rg&&rg.matches('[data-content-region]'))?rg.nextSibling:hd.nextSibling);}
  else host.parentNode.insertBefore(bar,host);
  fpSheetAdopt(bar);
}
function fpFilterFloat(){
  if(FP_FB_LAYOUT==='sidebar')return fpSideFloat();
  if(document.getElementById('fp-filter-float'))return;
  if(!document.getElementById('fp-filter-bar'))return;
  var b=document.createElement('button');
  b.id='fp-filter-float';
  b.type='button';
  b.textContent='FILTERS & SORT';
  var overlay=null,placeholder=null;
  function ree(){
    if(overlay){b.style.display='none';return;}
    var bar=document.getElementById('fp-filter-bar');
    if(!bar){b.style.display='none';return;}
    var r=bar.getBoundingClientRect();
    b.style.display=(r.bottom<0||r.top>window.innerHeight)?'block':'none';
  }
  function close(){
    var bar=document.getElementById('fp-filter-bar');
    var ph=document.getElementById('fp-filter-ph')||placeholder;
    if(bar&&ph&&ph.parentNode)ph.parentNode.replaceChild(bar,ph);
    else if(ph&&ph.parentNode)ph.parentNode.removeChild(ph);
    placeholder=null;
    if(overlay&&overlay.parentNode)overlay.parentNode.removeChild(overlay);
    overlay=null;
    ree();
  }
  b.addEventListener('click',function(ev){
    ev.stopPropagation();
    var bar=document.getElementById('fp-filter-bar');
    if(!bar||overlay)return;
    overlay=document.createElement('div');
    overlay.id='fp-filter-sheet';
    overlay.innerHTML='<div class="fp-fs-backdrop"></div><div class="fp-fs-panel"><div class="fp-fs-head"><span>Filter &amp; Sort</span><button type="button" class="fp-fs-close">Done</button></div></div>';
    var stalePh=document.getElementById('fp-filter-ph');
    if(stalePh&&stalePh.parentNode)stalePh.parentNode.removeChild(stalePh);
    placeholder=document.createElement('div');
    placeholder.id='fp-filter-ph';
    placeholder.style.display='none';
    bar.parentNode.replaceChild(placeholder,bar);
    overlay.querySelector('.fp-fs-panel').appendChild(bar);
    var showBtn=document.createElement('button');
    showBtn.type='button';showBtn.className='fp-fs-show';showBtn.textContent='Show results';
    overlay.querySelector('.fp-fs-panel').appendChild(showBtn);
    showBtn.addEventListener('click',close);
    overlay.querySelector('.fp-fs-backdrop').addEventListener('click',close);
    overlay.querySelector('.fp-fs-close').addEventListener('click',close);
    document.body.appendChild(overlay);
    fpSheetShowText();
    b.style.display='none';
  });
  document.body.appendChild(b);
  document.addEventListener('scroll',ree,true);
  window.addEventListener('resize',ree);
  ree();
}
function catCollectItems(gridEl){
  var items=[];
  [].slice.call(gridEl.children).forEach(function(li){
    var card=li.querySelector('.card')||li;
    var idEl=card.querySelector('[data-product-id],[data-id],[data-entity-id]')||(card.getAttribute&&card.getAttribute('data-entity-id')?card:null);
    var id=idEl?parseInt(idEl.getAttribute('data-product-id')||idEl.getAttribute('data-id')||idEl.getAttribute('data-entity-id'),10):NaN;
    if(isNaN(id)||id<=0)return;
    var hasAdd=!!card.querySelector('[data-button-type="add-cart"]');
    var pdpA=card.querySelector('a.card-figure__link')||card.querySelector('.card-title a')||card.querySelector('a[href]');
    items.push({id:id,optionsUrl:hasAdd?null:(pdpA?pdpA.getAttribute('href'):null)});
  });
  return items;
}
function catNextUrl(doc){
  var n=doc.querySelector('link[rel="next"]')||doc.querySelector('.pagination-item--next a');
  if(!n)return null;
  var raw=n.getAttribute('href');
  if(!raw)return null;
  try{return new URL(raw,location.href).href;}catch(e){return null;}
}
async function initCategoryTiles(rerun){
  if(window.__fpCatBusy)return;
  window.__fpCatBusy=true;
  try{
    if(document.querySelector('.flyers-page'))return;
    var ssTarget=document.getElementById('searchspring-content');
    if(ssTarget){
      var path=location.pathname;
      if(path.indexOf('/shop/')===0||path.indexOf('/brands/')===0||path.indexOf('/search')===0)return;
      [].slice.call(document.querySelectorAll('#searchspring-content')).forEach(function(el){el.removeAttribute('id');});
      var sb=document.getElementById('searchspring-sidebar');
      if(sb)sb.removeAttribute('id');
    }
    var grid=document.querySelector('#product-listing-container .productGrid');
    if(!grid)return;
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN){console.warn('[Atlas Tiles] no storefront token \u2014 native grid kept');return;}

    if(location.hash.slice(0,2)==='#/'&&location.hash.indexOf('#/sort:')!==0){
      try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
    }
    var newestModeEarly=/^\/new-arrivals\//.test(location.pathname);
    var catPath=FP_PROMO_SCOPE[location.pathname]||await fpCatPathFromTree();
    if(!catPath)catPath=ssCatPath();
    if(!catPath)catPath=({"/winter-gear/":"Winter Gear","/lifestyle/drinkware-coolers/":"Drinkware & Coolers","/lifestyle/coffee-machines/":"Coffee Machines","/lifestyle/coffee-care-accessories/":"Coffee Care & Accessories","/lifestyle/pets-outdoor/":"Pets & Outdoor"})[location.pathname]||null;
    var fParams=ssFParams();
    var themeSort='';
    try{themeSort=new URLSearchParams(location.search).get('sort')||'';}catch(e){}
    if(location.hash.indexOf('#/sort:')===0||fParams.any||themeSort){
      var fpShowGrid=function(){
        var mcEl=document.getElementById('main-content');
        var hbEl=document.querySelector('div[data-content-region="header_bottom"]');
        if(mcEl&&hbEl&&mcEl.style.display==='none'){mcEl.style.display='block';hbEl.style.display='none';}
      };
      fpShowGrid();
      document.addEventListener('DOMContentLoaded',function(){setTimeout(fpShowGrid,0);});
      window.addEventListener('load',fpShowGrid);
    }
    var ssMode=(fParams.any||(newestModeEarly&&themeSort&&themeSort!=='newest')||!!FP_SS_DEFAULT_SORT[location.pathname])&&!!catPath;
    var items=newestModeEarly?[]:catCollectItems(grid);
    if(!newestModeEarly&&!items.length&&!FP_PROMO_SCOPE[location.pathname])return;

    await fpEnsureTileData();
    catInjectInfra();
    if(!document.getElementById('fp-cat-sidebar-hide')){
      var shSt=document.createElement('style');
      shSt.id='fp-cat-sidebar-hide';
      shSt.textContent=CAT_SIDEBAR_HIDE;
      document.head.appendChild(shSt);
    }
    var seen={};
    var catRule=FP_CAT_RULES[location.pathname]||{},heldLast=[];
    function cardsHtml(list){
      return list.filter(function(x){
        if(!PRODUCT_CACHE[x.id]||seen[x.id])return false;
        if((catRule.hide||[]).indexOf(x.id)>=0)return false;
        if((catRule.last||[]).indexOf(x.id)>=0){if(heldLast.indexOf(x)<0&&!heldLast.some(function(h){return h.id===x.id;}))heldLast.push(x);return false;}
        seen[x.id]=1;return true;
      }).map(function(x){
        return richCard(PRODUCT_CACHE[x.id],{showTag:false,_sectionKey:'categoryPage',optionsUrl:x.optionsUrl});
      }).join('');
    }
    var wrap=document.createElement('div');
    wrap.className='fp-rich-grid fp-cat-grid';
    var ssPage=0,ssTotalPages=1,mixQueue=null,ssTotal=null;
    var themeSortNow='';try{themeSortNow=new URLSearchParams(location.search).get('sort')||'';}catch(e){}
    var mixGroups=(!fParams.any&&!themeSortNow)?FP_CAT_MIX[location.pathname]:null;
    function ssResultItem(x){
      var id=parseInt(x&&x.uid,10);
      if(!(id>0))return null;
      var opt=null;
      if(String(x.ss_has_options)==='1'&&x.url){try{opt=new URL(x.url,location.href).pathname;}catch(e){}}
      return {id:id,optionsUrl:opt};
    }
    if(ssMode){
      var d1=null;
      if(mixGroups){
        try{
          var all=[],mp=1,mTot=1;
          do{
            var dm=await fetch(ssSearchUrl(catPath,fParams,mp,100)).then(function(r){return r.ok?r.json():null;});
            if(!dm||!Array.isArray(dm.results)){all=null;break;}
            all=all.concat(dm.results);
            mTot=(dm.pagination&&dm.pagination.totalPages)||1;
            mp++;
          }while(mp<=mTot&&mp<=10);
          if(all&&all.length){
            ssTotal=all.length;
            mixQueue=fpTopFirst(fpMixGroups(all,mixGroups),FP_CAT_TOP[location.pathname]);
            d1={results:mixQueue.splice(0,40),pagination:{totalPages:1}};
          }
        }catch(e){mixQueue=null;d1=null;}
      }
      if(!d1)try{d1=await fetch(ssSearchUrl(catPath,fParams,1,40)).then(function(r){return r.ok?r.json():null;});}catch(e){}
      if(d1&&Array.isArray(d1.results)){
        ssPage=1;
        ssTotalPages=(d1.pagination&&d1.pagination.totalPages)||1;
        if(ssTotal===null&&d1.pagination&&d1.pagination.totalResults!==undefined)ssTotal=d1.pagination.totalResults;
        var ssIts=d1.results.map(ssResultItem).filter(Boolean);
        await fpFetchProductsCached(ssIts.map(function(x){return x.id;}));
        wrap.innerHTML=cardsHtml(ssIts);fpSinkOos(wrap);
        if(!wrap.children.length){
          wrap.innerHTML='<div class="fp-fb-none">No products match these filters.'+fpNoneClear()+'</div>';
        }
      }else{
        console.warn('[Atlas Tiles] SS filter fetch failed \u2014 unfiltered grid kept');
        ssMode=false;
      }
    }
    if(!ssMode){
      if(newestModeEarly){
        var sk='';for(var si=0;si<10;si++)sk+='<div class="fp-skel"></div>';
        wrap.innerHTML=sk;
      }else{
        await fpFetchProductsCached(items.map(function(x){return x.id;}));
        var got=items.filter(function(x){return PRODUCT_CACHE[x.id];});
        if(got.length<items.length*0.7){console.warn('[Atlas Tiles] GraphQL incomplete ('+got.length+'/'+items.length+') \u2014 native grid kept');return;}
        wrap.innerHTML=cardsHtml(got);fpSinkOos(wrap);
        if(!wrap.children.length)return;
      }
    }
    var myRun=(window.__fpCatRun=(window.__fpCatRun||0)+1);
    catWidenContainer();
    if(!window.__fpSortBound){
      window.__fpSortBound=true;
      document.addEventListener('change',function(e){
        var t=e.target;
        if(!t||t.tagName!=='SELECT'||(t.id!=='sort'&&t.name!=='sort'))return;
        e.stopImmediatePropagation();
        var u=new URL(location.href);
        u.hash='';
        u.searchParams.delete('page');
        u.searchParams.set('sort',t.value);
        location.href=u.pathname+u.search;
      },true);
    }
    (async function(){
      try{
        if(!catPath)return;
        var ck='fp_facets_'+catPath+'|'+location.search;
        var facets=fpCacheGet(ck,900000);
        if(!facets||(!ssMode&&fpCacheGet(ck+'|total',900000)===null)){
          var fr=await fetch(ssSearchUrl(catPath,fParams,1,2)).then(function(r){return r.ok?r.json():null;});
          facets=(fr&&fr.facets)||null;
          if(fr&&fr.pagination&&fr.pagination.totalResults!==undefined)fpCacheSet(ck+'|total',fr.pagination.totalResults);
          if(facets)fpCacheSet(ck,facets);
        }
        if(facets&&catPath.indexOf('ss:brand:')===0){
          facets=facets.map(function(fa){
            if(fa.field!=='categories_hierarchy')return fa;
            return Object.assign({},fa,{values:(fa.values||[]).filter(function(v){return !/^(Brands|New Arrivals|Sale|Hidden From Navigation)$/i.test(String(v.label||'').trim());})});
          });
        }
        if(facets){
          ssBuildFilterBar(facets,null,{
            names:FP_SS_DEFAULT_SORT[location.pathname]==='discount'
              ?{discount:'Biggest % Off',featured:'Featured',newest:'Newest',bestselling:'Best Selling',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'}
              :{featured:'Featured',newest:'Newest',bestselling:'Best Selling',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},
            def:newestModeEarly?'newest':(FP_SS_DEFAULT_SORT[location.pathname]||'featured')
          },catPath,ssMode?ssTotal:(function(){
            var tot=fpCacheGet(ck+'|total',900000);
            if(!newestModeEarly)return tot;
            var sf=null;for(var i=0;i<facets.length;i++){if(facets[i]&&facets[i].field==='ss_in_stock'){sf=facets[i];break;}}
            var c=sf&&sf.values&&sf.values[0]?Number(sf.values[0].count):NaN;
            return (c>0&&(tot===null||tot===undefined||c<=tot))?c:tot;
          })());
          fpFilterFloat();
        }
      }catch(e){}
    })();
    if(!window.__fpNativeGrid)window.__fpNativeGrid=grid.cloneNode(true);
    window.__fpSoftRender=fpCatSoftRender;
    grid.parentNode.replaceChild(wrap,grid);
    applyCartStateToButtons();
    console.log('[Atlas Tiles] category grid: '+wrap.children.length+' rich cards');

    var newestMode=newestModeEarly&&!ssMode;
    if(!newestMode&&!ssMode&&!catNextUrl(document))return;
    var pag=document.querySelector('#product-listing-container .pagination');
    if(pag)pag.style.display='none';
    var sentinel=document.createElement('div');
    sentinel.className='fp-cat-sentinel';
    sentinel.style.cssText='height:1px;width:100%';
    wrap.parentNode.insertBefore(sentinel,wrap.nextSibling);
    var pageN=1,newestCursor=null,exhausted=false,loading=false;
    async function loadNextPage(){
      var u=new URL(location.href);
      u.hash='';
      u.searchParams.set('page',String(pageN+1));
      var html=await fetch(u.href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():null;});
      var doc=html?new DOMParser().parseFromString(html,'text/html'):null;
      var g=doc&&doc.querySelector('#product-listing-container .productGrid');
      var pageItems=g?catCollectItems(g):[];
      if(!pageItems.length){exhausted=true;return;}
      pageN++;
      await fpFetchProductsCached(pageItems.map(function(x){return x.id;}));
      var h=cardsHtml(pageItems);
      if(h){
        wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
        applyCartStateToButtons();
        console.log('[Atlas Tiles] +page '+pageN+': grid now '+wrap.children.length+' cards');
      }
      if(!(doc&&catNextUrl(doc)))exhausted=true;
    }
    var FP_NA_CATEGORY_ID=2826;
    async function loadNewest(){
      var FIELDS='pageInfo{hasNextPage endCursor}edges{node{name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}} defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}}}';
      var body={query:'query($after:String){site{category(entityId:'+FP_NA_CATEGORY_ID+'){products(first:40,after:$after,sortBy:FEATURED){'+FIELDS+'}}}}',variables:{after:newestCursor}};
      var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify(body)}).then(function(r){return r.ok?r.json():null;});
      var np=d&&d.data&&d.data.site&&d.data.site.category&&d.data.site.category.products;
      if(!np||!np.edges.length){exhausted=true;[].slice.call(wrap.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});return;}
      var items=[];
      np.edges.forEach(function(ed){
        var pr=ed.node;
        var id=parseInt(pr.entityId,10);
        if(!(id>0))return;
        var naPre=pr.availabilityV2&&pr.availabilityV2.status==="Preorder";
        if(pr.inventory&&pr.inventory.isInStock===false&&!naPre)return;
        PRODUCT_CACHE[id]=pr;
        var hasOpts=pr.productOptions&&pr.productOptions.edges&&pr.productOptions.edges.length>0;
        items.push({id:id,optionsUrl:hasOpts?pr.path:null});
      });
      newestCursor=np.pageInfo.endCursor;
      if(!np.pageInfo.hasNextPage)exhausted=true;
      [].slice.call(wrap.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});
      var h=cardsHtml(items);
      if(h){
        wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
        applyCartStateToButtons();
        console.log('[Atlas Tiles] +newest: grid now '+wrap.children.length+' cards');
      }
    }
    async function loadSS(){
      if(mixQueue){
        if(!mixQueue.length){exhausted=true;appendHeldLast();return;}
        var mi=mixQueue.splice(0,40).map(ssResultItem).filter(Boolean);
        await fpFetchProductsCached(mi.map(function(x){return x.id;}));
        var mh=cardsHtml(mi);
        if(mh){wrap.insertAdjacentHTML('beforeend',mh);fpSinkOos(wrap);applyCartStateToButtons();}
        if(!mixQueue.length){exhausted=true;appendHeldLast();}
        return;
      }
      if(ssPage>=ssTotalPages){exhausted=true;appendHeldLast();return;}
      ssPage++;
      var d=await fetch(ssSearchUrl(catPath,fParams,ssPage,40)).then(function(r){return r.ok?r.json():null;});
      var res=(d&&Array.isArray(d.results))?d.results:null;
      if(!res||!res.length){exhausted=true;appendHeldLast();return;}
      ssTotalPages=(d.pagination&&d.pagination.totalPages)||ssTotalPages;
      var its=res.map(ssResultItem).filter(Boolean);
      await fpFetchProductsCached(its.map(function(x){return x.id;}));
      var h=cardsHtml(its);
      if(h){
        wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
        applyCartStateToButtons();
        console.log('[Atlas Tiles] +ss page '+ssPage+': grid now '+wrap.children.length+' cards');
      }
      if(ssPage>=ssTotalPages){exhausted=true;appendHeldLast();}
    }
    function appendHeldLast(){
      if(!heldLast.length)return;
      var keep=catRule.last;catRule.last=[];
      var h2=cardsHtml(heldLast);heldLast=[];catRule.last=keep;
      if(h2){wrap.insertAdjacentHTML('beforeend',h2);applyCartStateToButtons();}
    }
    async function loadMore(){
      if(myRun!==window.__fpCatRun){exhausted=true;return;}
      if(loading||exhausted)return;
      loading=true;
      try{ if(ssMode)await loadSS();else if(newestMode)await loadNewest();else await loadNextPage(); }
      catch(e){exhausted=true;}
      finally{loading=false;}
    }
    function nearBottom(){
      var r=sentinel.getBoundingClientRect();
      return r.top<innerHeight+900;
    }
    async function maybeLoad(){
      if(exhausted||loading||!nearBottom())return;
      await loadMore();
      if(!exhausted&&nearBottom())setTimeout(maybeLoad,150);
    }
    document.addEventListener('scroll',maybeLoad,true);
    window.addEventListener('wheel',maybeLoad,{passive:true});
    window.addEventListener('touchmove',maybeLoad,{passive:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(en){if(en.isIntersecting)maybeLoad();});
      },{rootMargin:'900px 0px'}).observe(sentinel);
    }
    for(var k=0;k<5&&!exhausted;k++){
      await loadMore();
      await new Promise(function(r){setTimeout(r,600);});
    }
  }catch(e){console.warn('[Atlas Tiles] left native grid:',e&&e.message);}
  finally{window.__fpCatBusy=false;}
}
function fpCatSoftRender(){
  var plc=document.querySelector('#product-listing-container');
  var cur=plc&&plc.querySelector('.fp-cat-grid');
  if(!plc||!cur||!window.__fpNativeGrid){location.reload();return;}
  window.__fpCatRun=(window.__fpCatRun||0)+1;
  cur.classList.add('fp-soft-loading');
  var want=location.pathname+location.search;
  function swap(native){
    var tries=0;
    (function again(){
      if(location.pathname+location.search!==want)return;
      if(window.__fpCatBusy&&tries++<80){setTimeout(again,120);return;}
      var now=plc.querySelector('.fp-cat-grid');
      if(!now||!now.parentNode){location.reload();return;}
      [].slice.call(document.querySelectorAll('.fp-cat-sentinel')).forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
      var b=document.getElementById('fp-filter-bar');
      if(b&&b.parentNode&&FP_FB_LAYOUT!=='sidebar')b.parentNode.removeChild(b);
      native.style.visibility='hidden';
      setTimeout(function(){native.style.visibility='';},8000);
      now.parentNode.replaceChild(native,now);
    })();
  }
  if(ssFParams().any){swap(window.__fpNativeGrid.cloneNode(true));return;}
  fetch(location.href,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():null;}).then(function(html){
    var doc=html?new DOMParser().parseFromString(html,'text/html'):null;
    var g=doc&&doc.querySelector('#product-listing-container .productGrid');
    if(!g){location.reload();return;}
    swap(document.importNode(g,true));
  }).catch(function(){location.reload();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){initCategoryTiles(false);});else initCategoryTiles(false);
if('MutationObserver' in window){
  (function(){
    var t=null;
    new MutationObserver(function(){
      if(!document.querySelector('#product-listing-container .productGrid'))return;
      if(document.querySelector('#product-listing-container .fp-cat-grid'))return;
      clearTimeout(t);
      t=setTimeout(function(){initCategoryTiles(true);},120);
    }).observe(document.body||document.documentElement,{childList:true,subtree:true});
  })();
}

(function(){
  try{
    if(location.pathname.indexOf('/shop/')!==0)return;
    var tag=new URLSearchParams(location.search).get('tag');
    if(!tag||tag==='monthly-flyer')return;
    if(document.getElementById('fp-tag-notitle'))return;
    var s=document.createElement('style');s.id='fp-tag-notitle';
    s.textContent='h1.page-heading,.ss__header>.ss__title,.breadcrumbs{display:none!important}'
      +'main.page{margin-top:0!important;padding-top:0!important}';
    (document.head||document.documentElement).appendChild(s);
  }catch(e){}
})();

(function(){
  var MF_PATH='/monthlyflyer/';
  var BB_PATH='/battery-bonanza/';
  var MK_PATH='/makita-promotions/';
  var BS_PATH='/bestsellers/';
  var HF_PATH='/holiday-flyer/';
  var HF_DEFAULT_BOOK='https://flyer.atlas-machinery.com/flip-book/788627/2732164';
  var MF_DEFAULT_BOOK='https://flyer.atlas-machinery.com/flip-book/788627/2654093';
  var MF_PER=24;
  var path=location.pathname.replace(/\/*$/,'/').toLowerCase();
  try{
    var sp0=new URLSearchParams(location.search);
    if(location.pathname.indexOf('/shop/')===0&&sp0.get('tag')==='monthly-flyer'){location.replace(MF_PATH);return;}
  }catch(e){}
  function fixChips(){
    var chipUrl=(typeof window.ATLAS_FLYER_CHIP_URL==='string'&&window.ATLAS_FLYER_CHIP_URL.charAt(0)==='/')?window.ATLAS_FLYER_CHIP_URL:'';
    [].slice.call(document.querySelectorAll('a[href*="tag=monthly-flyer"]')).forEach(function(a){a.setAttribute('href',chipUrl||MF_PATH);});
    if(chipUrl)[].slice.call(document.querySelectorAll('a.atlas-flyer-chip,a#fp-mob-flyer')).forEach(function(a){a.setAttribute('href',chipUrl);});
  }
  fixChips();
  document.addEventListener('DOMContentLoaded',fixChips);
  setTimeout(fixChips,1500);setTimeout(fixChips,4000);
  var isHF=(path===HF_PATH);
  var isBB=(path===BB_PATH);
  var isMK=(path===MK_PATH);
  var isBS=(path===BS_PATH);
  if(path!==MF_PATH&&path!=='/monthly-flyer/'&&!isHF&&!isBB&&!isMK&&!isBS)return;
  (function(){
    if(document.getElementById('fp-mf-top'))return;
    var s=document.createElement('style');s.id='fp-mf-top';
    s.textContent='h1.page-heading{display:none!important}'
      +'.body{margin-top:14px!important}'
      +'main.page{margin-top:0!important;padding-top:0!important}'
      +'.page-content>p:empty{display:none!important}';
    (document.head||document.documentElement).appendChild(s);
  })();

  function mfCss(){
    if(document.getElementById('fp-mf-style'))return;
    var st=document.createElement('style');st.id='fp-mf-style';
    st.textContent='#fp-mf-wrap{width:100%}'
      +'#fp-mf-book{margin:0 0 22px;border-radius:14px;overflow:hidden;background:#111;box-shadow:0 8px 30px rgba(0,0,0,.18)}'
      +'#fp-mf-book iframe{display:block;width:100%;height:min(82vh,920px);min-height:420px;border:0}'
      +'@media(max-width:767px){#fp-mf-book iframe{height:72vh;min-height:360px}#fp-mf-book{border-radius:10px;margin-bottom:14px}}'
      +'#fp-mf-grid{min-height:200px}'
      +'.fp-mf-none{padding:40px 16px;text-align:center;color:#666;font:600 15px Roboto,Arial,sans-serif}'
      +'.breadcrumbs{display:none!important}';
    (document.head||document.documentElement).appendChild(st);
  }
  function mfIds(rows){
    var ids=[],seen={};
    (rows||[]).forEach(function(r){
      var cell=(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').toString();
      parseIds(cell).forEach(function(id){if(!seen[id]){seen[id]=1;ids.push(id);}});
    });
    return ids;
  }
  async function run(){
    if(window.__fpMonthlyRun)return;window.__fpMonthlyRun=1;
    var host=document.getElementById(isBS?'fp-bestsellers':isMK?'fp-makita-promotions':isBB?'fp-battery-bonanza':isHF?'fp-holiday-flyer':'fp-monthly-flyer')||document.querySelector('.page-content')||document.querySelector('main.page')||document.getElementById('main-content');
    if(!host){console.warn('[Atlas Monthly] no host element');return;}
    if(isMK&&host.id!=='fp-makita-promotions'){console.warn('[Atlas Monthly] Makita page: host div missing');return;}
    if(isMK)host.innerHTML='';
    if(isBS&&host.id!=='fp-bestsellers'){console.warn('[Atlas Monthly] Best sellers page: host div missing');return;}
    if(isBS)host.innerHTML='';
    if(isBB&&host.id==='fp-battery-bonanza')host.innerHTML='';
    mfCss();
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    await fpEnsureTileData();
    catInjectInfra();
    catWidenContainer();
    var wrapAll=document.createElement('div');wrapAll.id='fp-mf-wrap';
    host.appendChild(wrapAll);
    var book=(isMK||isBS)?'none':isBB?(SETTINGS.battery_bonanza_flipbook_url||'').trim():isHF?((SETTINGS.holiday_flyer_flipbook_url||'').trim()||HF_DEFAULT_BOOK):((SETTINGS.monthly_flyer_flipbook_url||'').trim()||MF_DEFAULT_BOOK);
    if(book&&book.toLowerCase()!=='none'&&book.toLowerCase()!=='no'){
      wrapAll.insertAdjacentHTML('beforeend','<div id="fp-mf-book"><iframe src="'+esc(book)+'" title="'+(isBB?'Battery Bonanza Flyer':isHF?'Holiday Flyer':'Monthly Flyer')+'" loading="eager" allowfullscreen allow="fullscreen; clipboard-write"></iframe></div>');
    }
    var rows=isBS?await fetchCSV('bestSellers',GIDS.bestSellers):isMK?await fetchCSV('makitaPromo',GIDS.makitaPromo):isBB?await fetchCSV('batteryCoupons',GIDS.batteryCoupons):isHF?await fetchCSV('holidayCoupons',GIDS.holidayCoupons):await fetchCSV('allCoupons',GIDS.allCoupons);
    var ids=mfIds(rows);
    var grid=document.createElement('div');grid.id='fp-mf-grid';grid.className='fp-rich-grid fp-cat-grid';
    wrapAll.appendChild(grid);
    if(!ids.length){grid.innerHTML='<div class="fp-mf-none">The new flyer is being loaded — please check back shortly.</div>';return;}
    var sk='';for(var i=0;i<10;i++)sk+='<div class="fp-skel"></div>';
    grid.innerHTML=sk;
    var pos=0,loading=false,exhausted=false,painted=0;
    async function loadPage(){
      var batch=ids.slice(pos,pos+MF_PER);pos+=batch.length;
      if(!batch.length){exhausted=true;return;}
      await fpFetchProductsCached(batch);
      if(!batch.some(function(id){return PRODUCT_CACHE[id];})){
        STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
        await fpFetchProductsCached(batch);
      }
      [].slice.call(grid.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});
      var h=batch.map(function(id){
        var p=PRODUCT_CACHE[id];
        return (p&&isShowable(p))?richCard(p,{showTag:false,_sectionKey:'monthlyFlyerPage'}):'';
      }).join('');
      if(h){grid.insertAdjacentHTML('beforeend',h);painted+=batch.length;applyCartStateToButtons();}
      if(pos>=ids.length){exhausted=true;if(!grid.querySelector('.fp-rich'))grid.innerHTML='<div class="fp-mf-none">No flyer products are available right now.</div>';}
    }
    var sentinel=document.createElement('div');sentinel.style.cssText='height:1px;width:100%';
    grid.parentNode.insertBefore(sentinel,grid.nextSibling);
    async function loadMore(){if(loading||exhausted)return;loading=true;try{await loadPage();}catch(e){exhausted=true;}finally{loading=false;}}
    function nearBottom(){var r=sentinel.getBoundingClientRect();return r.top<innerHeight+900;}
    async function maybeLoad(){if(exhausted||loading||!nearBottom())return;await loadMore();if(!exhausted&&nearBottom())setTimeout(maybeLoad,150);}
    document.addEventListener('scroll',maybeLoad,true);
    window.addEventListener('wheel',maybeLoad,{passive:true});
    window.addEventListener('touchmove',maybeLoad,{passive:true});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)maybeLoad();});},{rootMargin:'900px 0px'}).observe(sentinel);
    }
    await loadMore();
    maybeLoad();
    console.log('[Atlas Monthly] '+path+' rendered from sheet — '+ids.length+' ids');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

(function(){
  var mode=null,q='';
  var sp=null;
  try{sp=new URLSearchParams(location.search);}catch(e){}
  if(location.pathname.indexOf('/search.php')===0&&sp&&sp.get('search_query')&&!sp.get('section')&&!sp.get('mode')){
    try{location.replace('/shop/'+location.search);}catch(e){}
    return;
  }
  var tag=sp?(sp.get('tag')||''):'';
  var onShop=location.pathname.indexOf('/shop/')===0;
  if(onShop&&(location.hash.indexOf('ss_on_sale')>-1||tag==='summer-site-wide-sale'||(sp&&sp.get('fsale')==='1'))){
    mode='sale';
  }else if((onShop||location.pathname.indexOf('/search')===0)&&sp&&sp.get('search_query')&&!tag){
    q=sp.get('search_query');
    mode='search';
  }else if(onShop&&tag&&tag!=='monthly-flyer'){
    mode='tag';
  }else if(onShop&&location.pathname.replace(/\/+$/,'/')==='/shop/'&&!(sp&&(sp.has('search_query')||sp.get('section')||sp.get('mode')))&&!tag){
    mode='all';
  }
  if(!mode&&fpIsPageList())mode='pagelist';
  if(!mode)return;
  var catPath=mode==='pagelist'?'ss:pagelist':mode==='all'?'ss:all':(mode==='sale'?'ss:on-sale':(mode==='search'?'ss:q:'+q:'ss:tag:'+tag));
  if(mode==='all'){
    var fpAllTitle=function(){
      var h=document.querySelector('h1.page-heading');
      if(h&&h.textContent!=="Shop All Products")h.textContent="Shop All Products";
      try{if(document.title.indexOf("Shop All Products")!==0)document.title="Shop All Products"+' | Atlas Tools & Machinery';}catch(e){}
    };
    fpAllTitle();
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpAllTitle);
    setTimeout(fpAllTitle,1500);setTimeout(fpAllTitle,4000);
  }
  var sortSpec=mode==='pagelist'
    ?{names:{featured:'Featured',discount:'Biggest Discount',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'featured'}
    :mode==='all'
    ?{names:{bestselling:'Best Selling',newest:'Newest',featured:'Featured',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'bestselling'}
    :mode==='search'
    ?{names:{relevance:'Relevance',bestselling:'Best Selling',newest:'Newest',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'relevance'}
    :(mode==='tag'
      ?{names:{merch:'Featured',bestselling:'Best Selling',newest:'Newest',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'merch'}
      :{names:{discount:'Biggest Discount',bestselling:'Best Selling',newest:'Newest',priceasc:'Price: Low to High',pricedesc:'Price: High to Low'},def:'discount'});
  var hideSt=document.createElement('style');
  hideSt.id='fp-sale-hide';
  hideSt.textContent='#searchspring-content{display:none!important}'
    +'#searchspring-sidebar,#facetedSearch,.facetedSearch,.ss__sidebar,'
    +'.floating-filter-btn,.floating-mobile-filter-btn,.ssc-slideout-button,.breadcrumbs,.atlas-filter-bar{display:none!important}'
    +(mode==='sale'?'h1.page-heading{display:none!important}':'');
  (document.head||document.documentElement).appendChild(hideSt);
  function saleFail(wrap){
    if(hideSt&&hideSt.parentNode)hideSt.parentNode.removeChild(hideSt);
    if(wrap&&wrap.parentNode)wrap.parentNode.removeChild(wrap);
    var b=document.getElementById('fp-filter-bar');
    if(b&&b.parentNode)b.parentNode.removeChild(b);
    console.warn('[Atlas Tiles] sale takeover failed open \u2014 Snap view restored');
  }
  async function initSale(){
    if(window.__fpSaleRun)return;
    window.__fpSaleRun=1;
    var myGen=window.__fpSaleGen||0;
    var wrap=null;
    try{
      var anchor=(mode==='pagelist'&&document.getElementById("fp-cyber-list"))||document.getElementById('searchspring-content')||document.querySelector('#product-listing-container')||document.querySelector('.page');
      if(mode==='pagelist'&&!fpPlData()){saleFail(null);return;}
      if(!anchor){saleFail(null);return;}
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(mode==='search'&&!ssFParams().any&&!(sp&&sp.get('page'))){
        var bp=await fpBrandPathForQuery(q);
        if(bp&&bp!==location.pathname){location.replace(bp);return;}
      }
      await fpEnsureTileData();
      if(myGen!==(window.__fpSaleGen||0))return;
      catInjectInfra();
      catWidenContainer();
      var fParams=ssFParams();
      var seen={};
      function cardsHtml(list){
        return list.filter(function(x){
          if(!PRODUCT_CACHE[x.id]||seen[x.id])return false;
          seen[x.id]=1;return true;
        }).map(function(x){
          return richCard(PRODUCT_CACHE[x.id],{showTag:false,_sectionKey:'salePage',optionsUrl:x.optionsUrl});
        }).join('');
      }
      function ssResultItem(x){
        var id=parseInt(x&&x.uid,10);
        if(!(id>0))return null;
        var opt=null;
        if(String(x.ss_has_options)==='1'&&x.url){try{opt=new URL(x.url,location.href).pathname;}catch(e){}}
        return {id:id,optionsUrl:opt};
      }
      wrap=document.createElement('div');
      wrap.className='fp-rich-grid fp-cat-grid fp-sale-wrap';
      var sk='';for(var i=0;i<10;i++)sk+='<div class="fp-skel"></div>';
      wrap.innerHTML=sk;
      anchor.parentNode.insertBefore(wrap,anchor);
      var ssPage=0,ssTotalPages=1,exhausted=false,loading=false;
      async function loadSS(){
        if(ssPage>=ssTotalPages){exhausted=true;return;}
        ssPage++;
        var d=await fetch(ssSearchUrl(catPath,fParams,ssPage,40)).then(function(r){return r.ok?r.json():null;});
        if(myGen!==(window.__fpSaleGen||0)){exhausted=true;return;}
        var res=(d&&Array.isArray(d.results))?d.results:null;
        if(!res){exhausted=true;if(ssPage===1)saleFail(wrap);return;}
        if(ssPage===1&&mode==='search'){
          var red=d.merchandising&&d.merchandising.redirect;
          if(red){location.replace(red);return;}
        }
        ssTotalPages=(d.pagination&&d.pagination.totalPages)||ssTotalPages;
        if(ssPage===1){
          [].slice.call(wrap.querySelectorAll('.fp-skel')).forEach(function(el){el.parentNode.removeChild(el);});
          try{ssBuildFilterBar(d.facets||[],wrap,sortSpec,catPath,d.pagination&&d.pagination.totalResults);fpFilterFloat();}catch(e){}
          try{
            var mc=d.merchandising&&d.merchandising.content;
            ((mc&&mc.header)||[]).forEach(function(en){
              var html=(en&&(en.value||en))||'';
              if(typeof html!=='string'||!html)return;
              var sec=document.createElement('div');
              sec.className='fp-merch-header';
              sec.innerHTML=html;
              [].slice.call(sec.querySelectorAll('script')).forEach(function(sx){sx.parentNode.removeChild(sx);});
              var bar=document.getElementById('fp-filter-bar');
              var anchorEl=bar||wrap;
              anchorEl.parentNode.insertBefore(sec,anchorEl);
            });
          }catch(e){}
          if(!res.length){
            var noneMsg=mode==='search'?'No results for "'+q.replace(/</g,'&lt;').replace(/"/g,'&quot;')+'".':'No products match these filters.';
            wrap.insertAdjacentHTML('beforeend','<div class="fp-fb-none">'+noneMsg+fpNoneClear()+'</div>');
            exhausted=true;return;
          }
        }
        var its=res.map(ssResultItem).filter(Boolean);
        await fpFetchProductsCached(its.map(function(x){return x.id;}));
        if(its.length&&!its.some(function(x){return PRODUCT_CACHE[x.id];})){
          STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
          await fpFetchProductsCached(its.map(function(x){return x.id;}));
          if(!its.some(function(x){return PRODUCT_CACHE[x.id];}))console.warn('[Atlas Tiles] sale: page '+ssPage+' hydration failed');
        }
        var h=cardsHtml(its);
        if(h){
          wrap.insertAdjacentHTML('beforeend',h);fpSinkOos(wrap);
          applyCartStateToButtons();
          console.log('[Atlas Tiles] '+mode+': +page '+ssPage+' \u2014 '+wrap.children.length+' cards');
        }
        if(ssPage>=ssTotalPages)exhausted=true;
      }
      var sentinel=document.createElement('div');
      sentinel.className='fp-sale-sentinel';
      sentinel.style.cssText='height:1px;width:100%';
      wrap.parentNode.insertBefore(sentinel,wrap.nextSibling);
      async function loadMore(){
        if(myGen!==(window.__fpSaleGen||0)){exhausted=true;return;}
        if(loading||exhausted)return;
        loading=true;
        try{await loadSS();}catch(e){exhausted=true;}
        finally{loading=false;}
      }
      function nearBottom(){
        var r=sentinel.getBoundingClientRect();
        return r.top<innerHeight+900;
      }
      async function maybeLoad(){
        if(exhausted||loading||!nearBottom())return;
        await loadMore();
        if(!exhausted&&nearBottom())setTimeout(maybeLoad,150);
      }
      document.addEventListener('scroll',maybeLoad,true);
      window.addEventListener('wheel',maybeLoad,{passive:true});
      window.addEventListener('touchmove',maybeLoad,{passive:true});
      if('IntersectionObserver' in window){
        new IntersectionObserver(function(es){
          es.forEach(function(en){if(en.isIntersecting)maybeLoad();});
        },{rootMargin:'900px 0px'}).observe(sentinel);
      }
      for(var k=0;k<5&&!exhausted;k++){
        await loadMore();
        await new Promise(function(r){setTimeout(r,600);});
      }
    }catch(e){
      console.warn('[Atlas Tiles] sale takeover error:',e&&e.message);
      saleFail(wrap);
    }
  }
  window.__fpSoftRender=function(){
    window.__fpSaleGen=(window.__fpSaleGen||0)+1;
    [].slice.call(document.querySelectorAll('.fp-sale-wrap,.fp-sale-sentinel,.fp-merch-header')).forEach(function(el){
      if(el.parentNode)el.parentNode.removeChild(el);
    });
    var b=document.getElementById('fp-filter-bar');
    if(b&&b.parentNode&&FP_FB_LAYOUT!=='sidebar')b.parentNode.removeChild(b);
    window.__fpSaleRun=0;
    initSale();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initSale);else initSale();
})();

(function(){
  var mq=window.matchMedia('(min-width:768px)');
  function wire(){
    [].slice.call(document.querySelectorAll('.fp-rich-grid[data-fp-autoscroll]')).forEach(function(grid){
      if(grid.getAttribute('data-fp-scrolling'))return;
      grid.setAttribute('data-fp-scrolling','1');
      var sec=grid.closest('.fp-section')||grid.parentElement;
      var paused=false,pauseUntil=0;
      sec.addEventListener('mouseenter',function(){paused=true;});
      sec.addEventListener('mouseleave',function(){paused=false;pauseUntil=Date.now()+400;});
      sec.addEventListener('touchstart',function(){pauseUntil=Date.now()+4000;},{passive:true});
      sec.addEventListener('click',function(e){
        if(e.target.closest('.fp-scroll-arrow'))pauseUntil=Date.now()+1800;
      },true);
      var pos=null;
      (function tick(){
        if(!paused&&Date.now()>=pauseUntil&&mq.matches&&grid.scrollWidth>grid.clientWidth){
          if(pos===null||Math.abs(grid.scrollLeft-pos)>2)pos=grid.scrollLeft;
          pos+=0.7;
          if(pos>=grid.scrollWidth-grid.clientWidth-1)pos=0;
          grid.scrollLeft=pos;
        }else{pos=null;}
        requestAnimationFrame(tick);
      })();
    });
    if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
  [1500,4000,8000,12000,16000].forEach(function(ms){setTimeout(wire,ms);});
})();

(function(){
  var FP_AS_SEL=".attach-save-section[data-shortcode-params]",FP_AS_MAX=50,FP_AS_SORT="BEST_SELLING";
  var cache={},busy={};
  function esc2(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function nums(a){return (a||[]).map(function(x){return parseInt(x,10);}).filter(function(x){return x>0;});}
  async function load(key,cats,brands){
    if(cache[key])return cache[key];
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return null;
    var f='categoryEntityIds:['+cats.join(',')+']'+(brands.length?',brandEntityIds:['+brands.join(',')+']':'')+',hideOutOfStock:true';
    var q='query{site{search{searchProducts(filters:{'+f+'},sort:'+FP_AS_SORT+'){products(first:'+FP_AS_MAX+'){edges{node{entityId name path brand{name} defaultImage{url(width:300)} prices{price{value} basePrice{value} salePrice{value} retailPrice{value}} availabilityV2{status} inventory{isInStock}}}}}}}}';
    var r=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify({query:q})});
    var d=await r.json();
    var edges=(((((d||{}).data||{}).site||{}).search||{}).searchProducts||{}).products;
    edges=edges&&edges.edges||[];
    var list=edges.map(function(e){return e.node;}).filter(function(p){
      var st=String((p.availabilityV2||{}).status||'').toLowerCase();
      var pr=p.prices||{};
      var onSale=!!(pr.salePrice&&pr.basePrice&&pr.salePrice.value<pr.basePrice.value)||!!(pr.retailPrice&&pr.price&&pr.retailPrice.value>pr.price.value);
      return p&&p.entityId&&!onSale&&(st==='available'||st==='preorder')&&(!p.inventory||p.inventory.isInStock!==false);
    });
    for(var i=list.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=list[i];list[i]=list[j];list[j]=x;}
    cache[key]=list;
    return list;
  }
  function cardHtml(p){
    var img=p.defaultImage&&p.defaultImage.url||'';
    var price=p.prices&&p.prices.price&&typeof p.prices.price.value==='number'?'$'+p.prices.price.value.toFixed(2):'';
    var b=p.brand&&p.brand.name||'';
    return '<article class="fp-rich fp-theme-card shortcode-card" data-entity-id="'+p.entityId+'">'
      +'<div class="fp-rich-top">'+(b?'<span class="fp-rich-brand" data-fp-brand="'+esc2(b)+'">'+esc2(b)+'</span>':'<span></span>')+'<span></span></div>'
      +'<a class="fp-rich-img-wrap" href="'+esc2(p.path||'#')+'">'+(img?'<img src="'+esc2(img)+'" alt="'+esc2(p.name)+'" loading="lazy">':'')+'</a>'
      +'<a class="fp-rich-name" href="'+esc2(p.path||'#')+'">'+esc2(p.name)+'</a>'
      +'<div class="fp-rich-prices"><span class="fp-rich-price">'+price+'</span></div>'
      +'</article>';
  }
  async function fill(el){
    try{
      if(el.querySelector('.fp-rich'))return;
      var prm;try{prm=JSON.parse(el.getAttribute('data-shortcode-params')||'{}');}catch(e){return;}
      var cats=nums(prm.categoryIds),brands=nums(prm.brandIds);
      if(!cats.length)return;
      var key=cats.join(',')+'|'+brands.join(',');
      if(busy[key])return;
      busy[key]=1;
      var list;try{list=await load(key,cats,brands);}finally{busy[key]=0;}
      if(!list||!list.length)return;
      if(el.querySelector('.fp-rich'))return;
      var count=parseInt(prm.count,10)||10;
      var here=(document.querySelector('.productView [name="product_id"]')||{}).value;
      var html=list.filter(function(p){return String(p.entityId)!==String(here);}).slice(0,count).map(cardHtml).join('');
      if(!html)return;
      var grid=el.querySelector('.fp-rich-grid');
      if(grid)grid.innerHTML=html;
      else el.innerHTML='<div class="fp-section fp-home-strip"><div class="fp-rich-grid" data-fp-autoscroll="1">'+html+'</div></div>';
      if(typeof enrichThemeCards==='function')enrichThemeCards();
      if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
      console.log('[Atlas Tiles] v183 filled an Attach & Save row ('+key+')');
    }catch(e){console.warn('[Atlas Tiles] Attach & Save row skipped:',e&&e.message);}
  }
  function themeDone(el){
    return !el.querySelector('.loader-container');
  }
  function sweep(force){
    [].slice.call(document.querySelectorAll(FP_AS_SEL)).forEach(function(el){
      if(el.querySelector('.fp-rich'))return;
      if(force||themeDone(el))fill(el);
    });
  }
  function boot(){
    if(!document.querySelector(FP_AS_SEL)&&!document.querySelector('.milwaukee-attach-save-template'))return;
    [0,1500,4000,8000,12000,16000].forEach(function(ms,i,a){setTimeout(function(){sweep(i===a.length-1);},ms);});
    try{
      var box=document.querySelector('.milwaukee-attach-save-template')||document.body;
      var mo=new MutationObserver(function(){sweep(false);});
      mo.observe(box,{childList:true,subtree:true});
      setTimeout(function(){try{mo.disconnect();}catch(e){}},30000);
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

(function(){
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  function convert(){
    [].slice.call(document.querySelectorAll('.product-carousel.slick-initialized, ul.custom-product-carousel-slider.slick-initialized, ul.productGrid.slick-initialized')).forEach(function(el){
      try{
        if(el.getAttribute('data-fp-stripped'))return;
        if(el.closest('.fp-home-strip'))return;
        var cards=[].slice.call(el.querySelectorAll('.slick-slide:not(.slick-cloned) .fp-rich'));
        if(!cards.length)return;
        el.setAttribute('data-fp-stripped','1');
        var sec=document.createElement('div');
        sec.className='fp-section fp-home-strip';
        sec.innerHTML='<div class="fp-rich-grid" data-fp-autoscroll="1"></div>';
        var grid=sec.querySelector('.fp-rich-grid');
        cards.forEach(function(c){grid.appendChild(c);});
        var host=el.closest('.custom-product-carousel')||el;
        host.parentNode.insertBefore(sec,host);
        host.style.setProperty('display','none','important');
        console.log('[Atlas Tiles] legacy carousel -> strip ('+cards.length+' cards)');
      }catch(e){}
    });
  }
  [2500,5000,9000,14000].forEach(function(ms){setTimeout(convert,ms);});
})();

(function(){
  async function fill(){
    try{
      if(window.__fpNaFill)return;
      var grid=document.querySelector('.fp-rich-grid[data-product-type="new"]');
      if(!grid||!grid.children.length)return;
      window.__fpNaFill=1;
      STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
      if(!STORE_TOKEN){window.__fpNaFill=0;return;}
      await fpEnsureTileData();
      var FIELDS='pageInfo{hasNextPage endCursor}edges{node{name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}} defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}}}';
      var haveId={},haveSku={};
      [].slice.call(grid.querySelectorAll('[data-entity-id],[data-pid]')).forEach(function(n){
        haveId[n.getAttribute('data-entity-id')||n.getAttribute('data-pid')]=1;
      });
      [].slice.call(grid.querySelectorAll('.fp-rich-sku')).forEach(function(n){
        haveSku[(n.textContent||'').replace(/^SKU#\s*/,'').trim()]=1;
      });
      var count=grid.children.length,cursor=null,guard=0;
      while(count<100&&guard<4){
        guard++;
        var body={query:'query($after:String){site{newestProducts(first:50,after:$after){'+FIELDS+'}}}',variables:{after:cursor}};
        var d=await fetch(STORE+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+STORE_TOKEN},body:JSON.stringify(body)}).then(function(r){return r.ok?r.json():null;});
        var np=d&&d.data&&d.data.site&&d.data.site.newestProducts;
        if(!np||!np.edges.length)break;
        for(var i=0;i<np.edges.length&&count<100;i++){
          var pr=np.edges[i].node;
          var id=parseInt(pr.entityId,10);
          if(!(id>0)||haveId[id]||haveSku[(pr.sku||'').trim()])continue;
          haveId[id]=1;
          PRODUCT_CACHE[id]=pr;
          var hasOpts=pr.productOptions&&pr.productOptions.edges&&pr.productOptions.edges.length>0;
          grid.insertAdjacentHTML('beforeend',richCard(pr,{showTag:false,_sectionKey:'themeCards',optionsUrl:hasOpts?pr.path:null}));
          count++;
        }
        cursor=np.pageInfo.endCursor;
        if(!np.pageInfo.hasNextPage)break;
      }
      applyCartStateToButtons();
      if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
      console.log('[Atlas Tiles] New Arrivals strip filled to '+count+' products');
    }catch(e){console.warn('[Atlas Tiles] NA fill:',e&&e.message);}
  }
  [2500,6000,10000].forEach(function(ms){setTimeout(fill,ms);});
})();

(function(){
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  var PER=40;
  function tabIds(rows,limit){
    var ids=[],seen={};
    (rows||[]).forEach(function(r){
      var cell=(r['Product ID']||r['Big Commerce Product ID']||'').toString();
      parseIds(cell).forEach(function(id){if(!seen[id]){seen[id]=1;ids.push(id);}});
    });
    return ids.slice(0,limit||PER);
  }
  async function cards(ids,key){
    if(!ids.length)return '';
    await fpFetchProductsCached(ids);
    if(!ids.some(function(id){return PRODUCT_CACHE[id];})){
      STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
      await fpFetchProductsCached(ids);
    }
    return ids.map(function(id){
      var p=PRODUCT_CACHE[id];
      if(!p||!isShowable(p))return '';
      var hasOpts=p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length>0;
      return richCard(p,{showTag:false,_sectionKey:key,optionsUrl:hasOpts?p.path:null});
    }).join('');
  }
  function strip(title,url,html,type){
    var head=url?'<a href="'+esc(url)+'" class="heading-link"><h2 class="main-heading">'+title+'</h2></a>':'<h2 class="main-heading">'+title+'</h2>';
    var sec=document.createElement('div');
    sec.className='container-wide alternative-background fp-home-sheet';
    sec.setAttribute('data-fp-home',type);
    sec.innerHTML='<div>'+head+'<div class="custom-product-carousel"><div class="fp-section fp-home-strip"><div class="fp-rich-grid" data-fp-autoscroll="1" data-product-type="'+esc(type)+'">'+html+'</div></div></div></div>';
    return sec;
  }
  async function run(){
    if(window.__fpHomeSheet)return;window.__fpHomeSheet=1;
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    await fpEnsureTileData();
    var tabs=await Promise.all([
      fetchCSV('homeFeatured',GIDS.homeFeatured),
      fetchCSV('homeShopDeals',GIDS.homeShopDeals),
      fetchCSV('homeYmal',GIDS.homeYmal)
    ]);
    var featIds=tabIds(tabs[0],100),dealIds=tabIds(tabs[1]),ymalIds=tabIds(tabs[2]);
    var painted=[];
    var featGrid=document.querySelector('.fp-rich-grid[data-product-type="featured"]');
    if(featGrid&&featIds.length){
      var fh=await cards(featIds,'homeFeatured');
      if(fh){featGrid.innerHTML=fh;featGrid.setAttribute('data-fp-sheet','1');painted.push('featured '+featIds.length);}
      var fhead=featGrid.closest('.container-wide');
      var ft=getSetting('home_featured_title','');
      if(fhead&&ft){var h2=fhead.querySelector('h2.main-heading');if(h2)h2.innerHTML=esc(ft);}
    }
    if(dealIds.length&&!document.querySelector('[data-fp-home="shopdeals"]')){
      var dh=await cards(dealIds,'homeShopDeals');
      function legacyDealsGrid(){
        var h=[].slice.call(document.querySelectorAll('h2.main-heading')).filter(function(x){return /^shop\s*deals$/i.test((x.textContent||'').replace(/\s+/g,' ').trim())&&!x.closest('[data-fp-home]');})[0];
        if(!h)return null;
        var wrap=h.closest('[data-sub-layout-container]')||h.closest('.container-wide');
        return wrap?wrap.querySelector('.fp-rich-grid[data-fp-autoscroll]'):null;
      }
      var grid=null;
      for(var t=0;t<14&&!grid;t++){grid=legacyDealsGrid();if(!grid)await new Promise(function(r){setTimeout(r,1000);});}
      if(dh&&grid){
        grid.innerHTML=dh;grid.setAttribute('data-fp-sheet','1');
        (grid.closest('[data-sub-layout-container]')||grid.closest('.container-wide')).setAttribute('data-fp-home','shopdeals');
        painted.push('shopdeals '+dealIds.length+' (existing carousel)');
      }else if(dh){
        var featSec=featGrid?featGrid.closest('.container-wide'):null;
        var hero=document.querySelector('#main-content > .hero-section');
        if(featSec||hero){
          var dsec=strip(esc(getSetting('home_shop_deals_title','<span>Shop </span>Deals')).replace(/&lt;(\/?span)&gt;/g,'<$1>'),'/flyers-and-deals/',dh,'shopdeals');
          (featSec||hero).insertAdjacentElement('afterend',dsec);
          painted.push('shopdeals '+dealIds.length+' (inserted)');
        }
      }
    }
    if(ymalIds.length){
      var yh=await cards(ymalIds,'homeYmal');
      var recs=document.querySelector('.home-recommended');
      if(yh&&recs&&!document.querySelector('[data-fp-home="ymal"]')){
        var ysec=strip(esc(getSetting('home_ymal_title','You May Also Like')),'',yh,'ymal');
        recs.insertAdjacentElement('afterend',ysec);
        recs.style.setProperty('display','none','important');
        painted.push('ymal '+ymalIds.length);
      }
    }
    if(painted.length){
      applyCartStateToButtons();
      if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
      console.log('[Atlas Home] sheet sections: '+painted.join(', '));
    }
  }
  function start(){run().catch(function(e){console.warn('[Atlas Home] sheet sections:',e&&e.message);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

(function(){
  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  function sweep(){[].slice.call(document.querySelectorAll('.fp-home-strip .fp-rich-grid, .fp-rich-grid[data-product-type]')).forEach(fpSinkOos);}
  [2500,5000,8000,12000,18000].forEach(function(ms){setTimeout(sweep,ms);});
})();
var _fpTileDataP=null;
function fpEnsureTileData(){
  if(_fpTileDataP)return _fpTileDataP;
  _fpTileDataP=Promise.all([
    fetchCSV('settings',GIDS.settings),
    fetchCSV('brandStyles',GIDS.brandStyles),
    fetchCSV('allCoupons',GIDS.allCoupons),
    loadServerCart()
  ]).then(function(rows){
    (rows[0]||[]).forEach(function(r){
      var k=(r['Setting Name']||r['setting']||r['key']||'').trim();
      var v=(r['Value']||r['value']||'').trim();
      if(k&&SETTINGS[k]===undefined)SETTINGS[k]=v;
    });
    (rows[1]||[]).forEach(function(r){
      var k=(r['Brand ID']||r['brandKey']||r['key']||'').toLowerCase().trim();
      if(!k||BRAND_STYLES[k])return;
      BRAND_STYLES[k]={key:k,name:r['Brand Name']||r['name']||k,
        logoUrl:r['Logo Image URL']||r['logoUrl']||'',
        brandIconUrl:r['Brand Icon URL']||r['imageUrl']||'',
        accentBg:r['Background Color']||r['accentBg']||'#1a1a1a',
        accentText:r['Text Color']||r['accentText']||'#ffffff'};
    });
    (rows[2]||[]).forEach(function(r){
      var idCell=(r['Big Commerce Product ID']||r['BigCommerce Product ID']||r['Product ID']||'').toString();
      var code=(r['Coupon Code']||'').toString().trim();
      if(!code)return;
      idCell.split(',').forEach(function(pid){
        pid=pid.trim();
        if(pid&&!PRODUCT_COUPONS[pid])PRODUCT_COUPONS[pid]=code;
      });
    });
  });
  return _fpTileDataP;
}

function fpCardTargets(){
  var out=[];
  [].slice.call(document.querySelectorAll('.custom-product-carousel-slider .fp-rich[data-entity-id],.productCarousel .fp-rich[data-entity-id],.fp-home-strip .fp-rich[data-entity-id]')).forEach(function(el){
    var id=parseInt(el.getAttribute('data-entity-id'),10);
    if(!(id>0))return;
    var choose=el.querySelector('.fp-rich-choose');
    out.push({el:el,id:id,opt:choose?choose.getAttribute('href'):null});
  });
  [].slice.call(document.querySelectorAll('article.card.shortcode-card,article.fp-slide-wrap')).forEach(function(el){
    if(el.querySelector('.fp-rich'))return;
    var m=String(el.className).match(/shortcode-product-(\d+)/);
    var id=m?parseInt(m[1],10):0;
    if(!(id>0)){
      var d=el.querySelector('[data-id]');
      id=d?parseInt(d.getAttribute('data-id'),10):0;
    }
    if(!(id>0))return;
    var choose=[].slice.call(el.querySelectorAll('a')).filter(function(a){return /choose options|pre-order|view details/i.test(a.textContent||'');})[0];
    out.push({el:el,id:id,opt:choose?choose.getAttribute('href'):null,legacy:true});
  });
  return out;
}
async function enrichThemeCards(){
  try{
    if(document.querySelector('.flyers-page'))return;
    var targets=fpCardTargets();
    if(!targets.length)return;
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN)return;
    var ids=[],seen={};
    targets.forEach(function(t){if(!seen[t.id]){seen[t.id]=1;ids.push(t.id);}});
    await fpEnsureTileData();
    await fpFetchProductsCached(ids);
    catInjectInfra();
    var done=0;
    targets.forEach(function(t){
      if(!t.el.parentNode)return;
      var pr=PRODUCT_CACHE[t.id];
      if(!pr)return;
      var host=document.createElement('div');
      host.innerHTML=richCard(pr,{showTag:false,_sectionKey:'themeCards',optionsUrl:t.opt});
      var fresh=host.firstElementChild;
      if(!fresh)return;
      if(t.legacy){
        var keep=(String(t.el.className).match(/slick-[\w-]+/g)||[]).join(' ');
        t.el.className=('fp-slide-wrap shortcode-product-'+t.id+' '+keep).trim();
        t.el.style.padding='6px 8px';
        t.el.style.boxSizing='border-box';
        while(t.el.firstChild)t.el.removeChild(t.el.firstChild);
        t.el.appendChild(fresh);
      }else{
        t.el.parentNode.replaceChild(fresh,t.el);
      }
      done++;
    });
    if(done){
      applyCartStateToButtons();
      if(window.jQuery&&window.jQuery.fn&&window.jQuery.fn.slick){
        window.jQuery('.slick-initialized').each(function(){
          if(this.querySelector('.fp-rich')){
            try{window.jQuery(this).slick('setPosition');}catch(e){}
          }
        });
      }
      console.log('[Atlas Tiles] enriched '+done+' theme/shortcode card(s)');
    }
  }catch(e){console.warn('[Atlas Tiles] theme-card enrichment skipped:',e&&e.message);}
}
function fpEnrichBoot(){
  enrichThemeCards();
  [2000,4000,7000,12000,20000].forEach(function(ms){setTimeout(enrichThemeCards,ms);});
  window.addEventListener('resize',function(){
    if(window.jQuery&&window.jQuery.fn&&window.jQuery.fn.slick){
      try{window.jQuery('.slick-initialized').slick('setPosition');}catch(e){}
    }
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpEnrichBoot);else fpEnrichBoot();

var SS_SITE_ID='kncv3u';
var _fpRecsSeed=null;
function prettyTag(tag){
  return String(tag).replace(/-snap$/,'').replace(/-/g,' ').replace(/(^|\s)\w/g,function(c){return c.toUpperCase();});
}
async function recProfileTitle(tag){
  try{
    var r=await fetch('https://'+SS_SITE_ID+'.a.searchspring.io/api/personalized-recommendations/profile.json?tag='+encodeURIComponent(tag)+'&siteId='+SS_SITE_ID+'&branch=production');
    if(!r.ok)return null;
    var d=await r.json();
    var tp=d&&d.profile&&d.profile.display&&d.profile.display.templateParameters;
    return (tp&&tp.title)||null;
  }catch(e){return null;}
}
function fpPageBrand(){
  var b=null;
  [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){
    if(b)return;
    try{var d=JSON.parse(s.textContent);var v=d&&d.brand&&(d.brand.name||d.brand);if(v)b=String(v);}catch(e){}
  });
  return b;
}
var FP_STIHL_BATTERY_SKU=/^STIHL-(MSA|FSA|HSA|BGA|KMA|RMA|SEA|HLA|GTA|TSA|SGA|HTA|KGA|SHA|RGA|ASA|BRA|AP|AK|AS|AL|AR|AB|IMOW|IMI)\d/i;
var FP_BATTERY_WORDS=/\b(battery|cordless|lithium|36v|10\.8v)\b/i;
var FP_GAS_ENGINE_ITEM=/moto ?mix|pre-?mix|\b2[ -]?cycle\b|two[ -]?stroke|\b2[ -]?stroke\b|hp ultra/i;
var FP_CHAIN_OIL=/chain oil|bar oil|bar (and|&) chain/i;
function fpPageProductName(){
  var n='';
  [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){
    if(n)return;
    try{var d=JSON.parse(s.textContent);if(d&&d['@type']==='Product'&&d.name)n=String(d.name);}catch(e){}
  });
  if(!n){var h=document.querySelector('h1');n=h?h.textContent:'';}
  return n;
}
function fpIsStihlBatteryPage(){
  if(!/stihl/i.test(fpPageBrand()||''))return false;
  var skuEl=document.querySelector('[data-product-sku]');
  var sku=(_fpRecsSeed||(skuEl?skuEl.textContent:'')||'').replace(/^\s*SKU:?\s*/i,'').trim();
  return FP_STIHL_BATTERY_SKU.test(sku)||FP_BATTERY_WORDS.test(fpPageProductName());
}
function fpIsGasEngineItem(p){
  var n=(p&&p.name)||'';
  if(FP_CHAIN_OIL.test(n))return false;
  return FP_GAS_ENGINE_ITEM.test(n);
}
function fpSsViewedIds(){
  try{
    var d=JSON.parse(localStorage.getItem('ssViewedProducts')||'null');
    var v=d&&d.value;
    if(typeof v==='string')v=JSON.parse(v);
    return (Array.isArray(v)?v:[]).map(function(x){return parseInt(x&&x.uid,10);}).filter(function(n){return n>0;});
  }catch(e){return [];}
}
function recHideNow(entry){
  var css='#ss__recommendation--'+entry.tag+'{display:none!important}';
  if(entry.selector)css+=entry.selector+'{display:none!important}';
  var st=document.createElement('style');
  st.textContent=css;
  (document.head||document.documentElement).appendChild(st);
  return st;
}
function recUnhide(entry){
  if(entry.hideNode&&entry.hideNode.parentNode)entry.hideNode.parentNode.removeChild(entry.hideNode);
}
function fpCacheGet(k,ttlMs){
  try{var d=JSON.parse(localStorage.getItem(k)||'null');if(d&&Date.now()-d.t<ttlMs)return d.v;}catch(e){}
  return null;
}
function fpCacheSet(k,v){
  var s=JSON.stringify({t:Date.now(),v:v});
  try{localStorage.setItem(k,s);}catch(e){fpCacheFree(s.length*2);try{localStorage.setItem(k,s);}catch(e2){}}
}
function fpCacheFree(need){
  try{
    var rows=[],freed=0;
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);if(k.indexOf('fp_prod2_')!==0)continue;
      var raw=localStorage.getItem(k)||'',m=/^\{"t":(\d+)/.exec(raw),t=m?+m[1]:0;
      rows.push({k:k,t:t,n:raw.length+k.length});
    }
    rows.sort(function(a,b){return a.t-b.t;});
    var cut=Date.now()-900000;
    rows.forEach(function(r){
      if(r.t<cut||(need&&freed<need)){localStorage.removeItem(r.k);freed+=r.n;}
    });
  }catch(e){}
}
fpCacheFree(0);
async function fpFetchProductsCached(ids){
  var missing=[];
  ids.forEach(function(id){
    if(PRODUCT_CACHE[id])return;
    var c=fpCacheGet('fp_prod2_'+id,900000);
    if(c)PRODUCT_CACHE[id]=c;else missing.push(id);
  });
  if(missing.length){
    await fetchProducts(missing);
    missing.forEach(function(id){if(PRODUCT_CACHE[id])fpCacheSet('fp_prod2_'+id,PRODUCT_CACHE[id]);});
  }
}
function recRenderSkeleton(entry){
  var sec=document.createElement('div');
  sec.className='fp-section';
  var sk='';for(var i=0;i<5;i++)sk+='<div class="fp-skel"></div>';
  sec.innerHTML='<div class="fp-section-head" style="border-top:none"><span class="fp-section-title"></span></div><div class="fp-rich-grid">'+sk+'</div>';
  sec.querySelector('.fp-section-title').textContent=fpCacheGet('fp_rectitle_'+entry.tag,86400000)||prettyTag(entry.tag);
  var selEl=entry.selector?document.querySelector(entry.selector):null;
  if(selEl)selEl.parentNode.insertBefore(sec,selEl);
  else entry.node.parentNode.insertBefore(sec,entry.node.nextSibling);
  entry.secNode=sec;
  catInjectInfra();
}
function recCollectEntries(){
  var entries=[];
  [].slice.call(document.querySelectorAll('script[type="searchspring/personalized-recommendations"]:not([data-fp-done])')).forEach(function(s){
    var tag=s.getAttribute('profile');
    if(!tag)return;
    s.setAttribute('data-fp-done','1');
    var m=(s.textContent||'').match(/seed\s*=\s*["']([^"']+)["']/);
    if(m&&!_fpRecsSeed)_fpRecsSeed=m[1];
    entries.push({tag:tag,limit:15,node:s,selector:null});
  });
  [].slice.call(document.querySelectorAll('script[type="searchspring/recommendations"]:not([data-fp-done])')).forEach(function(s){
    s.setAttribute('data-fp-done','1');
    var t=s.textContent||'';
    var objs=t.match(/\{[^{}]*tag\s*:[\s\S]*?\}\s*\}|\{[^{}]*tag[^{}]*\}/g)||[];
    objs.forEach(function(o){
      var tag=(o.match(/tag\s*:\s*['"]([^'"]+)['"]/)||[])[1];
      if(!tag)return;
      var sel=(o.match(/selector\s*:\s*['"]([^'"]+)['"]/)||[])[1]||null;
      var lim=parseInt((o.match(/limit\s*:\s*(\d+)/)||[])[1],10)||12;
      entries.push({tag:tag,limit:lim,node:s,selector:sel});
    });
  });
  return entries;
}
function recRenderSection(entry,title,ids){
  var sec=entry.secNode;
  if(!sec){
    sec=document.createElement('div');
    sec.className='fp-section';
    sec.innerHTML='<div class="fp-section-head" style="border-top:none"><span class="fp-section-title"></span></div><div class="fp-rich-grid"></div>';
    var selEl=entry.selector?document.querySelector(entry.selector):null;
    if(selEl)selEl.parentNode.insertBefore(sec,selEl);
    else entry.node.parentNode.insertBefore(sec,entry.node.nextSibling);
    entry.secNode=sec;
  }
  var t=title||prettyTag(entry.tag);
  sec.querySelector('.fp-section-title').textContent=t;
  if(title)fpCacheSet('fp_rectitle_'+entry.tag,title);
  sec.querySelector('.fp-rich-grid').innerHTML=ids.map(function(id){
    return richCard(PRODUCT_CACHE[id],{showTag:false,_sectionKey:'recsDirect'});
  }).join('');
  entry._rendered=true;
}
function recRemoveSkeleton(entry){
  if(entry.secNode&&entry.secNode.parentNode)entry.secNode.parentNode.removeChild(entry.secNode);
  entry.secNode=null;
}
async function initRecsDirect(){
  var entries=[];
  try{
    if(document.querySelector('.flyers-page'))return;
    entries=recCollectEntries();
    if(!entries.length)return;
    entries.forEach(function(e){e.hideNode=recHideNow(e);recRenderSkeleton(e);});
    STORE_TOKEN=STORE_TOKEN||window.BC_STOREFRONT_TOKEN||window.global_bct||'';
    if(!STORE_TOKEN){entries.forEach(recUnhide);return;}
    var pSheets=fpEnsureTileData();
    var pTitles=Promise.all(entries.map(function(e){return recProfileTitle(e.tag);}));
    var brand=fpPageBrand();
    var pSearchByEntry=entries.map(function(e){
      if(!/^trending/.test(e.tag)||!brand)return null;
      return fetch('https://'+SS_SITE_ID+'.a.searchspring.io/api/search/search.json?siteId='+SS_SITE_ID+'&resultsFormat=native&resultsPerPage='+e.limit+'&bgfilter.brand='+encodeURIComponent(brand)+'&sort.popularity=desc&q=')
        .then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});
    });
    var cartSkus=await fetch('/api/storefront/carts',{credentials:'same-origin'})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(carts){var sk=[];if(carts&&carts[0]&&carts[0].lineItems)(carts[0].lineItems.physicalItems||[]).forEach(function(it){if(it.sku)sk.push(it.sku);});return sk;})
      .catch(function(){return [];});
    var url='https://'+SS_SITE_ID+'.a.searchspring.io/boost/'+SS_SITE_ID+'/recommend?tags='+entries.map(function(e){return encodeURIComponent(e.tag);}).join(',')+'&limits='+entries.map(function(e){return e.limit;}).join(',');
    if(_fpRecsSeed)url+='&product='+encodeURIComponent(_fpRecsSeed);
    if(cartSkus.length)url+='&cart='+encodeURIComponent(cartSkus.slice(0,20).join(','));
    var recs=await fetch(url).then(function(r){return r.ok?r.json():null;})||[];
    var byTag={};
    recs.forEach(function(b){var t=b&&b.profile&&(b.profile.tag||b.profile);if(t)byTag[t]=b;});
    var done=0;
    await Promise.all(entries.map(async function(e,i){
      var cacheKey='fp_recs_'+e.tag+'_'+(_fpRecsSeed||'');
      var block=byTag[e.tag];
      var ids=((block&&block.results)||[]).map(function(x){return parseInt(x.mappings&&x.mappings.core&&x.mappings.core.uid,10);}).filter(function(n){return n>0;});
      if(ids.length)fpCacheSet(cacheKey,ids);
      if(!ids.length)ids=fpCacheGet(cacheKey,900000)||[];
      if(!ids.length&&/recently-viewed/.test(e.tag)){
        var pidEl=document.querySelector('input[name="product_id"]');
        var curPid=pidEl?parseInt(pidEl.value,10):0;
        for(var t=0;t<12&&!ids.length;t++){
          ids=fpSsViewedIds().filter(function(n){return n!==curPid;});
          if(!ids.length)await new Promise(function(r){setTimeout(r,500);});
        }
        if(!ids.length&&typeof RECENT!=='undefined'&&RECENT.length)ids=RECENT.filter(function(n){return n!==curPid;});
        ids=ids.slice(0,e.limit);
      }
      if(!ids.length&&pSearchByEntry[i]){
        var sr=await pSearchByEntry[i];
        ids=((sr&&sr.results)||[]).map(function(x){return parseInt(x.uid,10);}).filter(function(n){return n>0;});
      }
      if(!ids.length){recRemoveSkeleton(e);recUnhide(e);return;}
      fpCacheSet(cacheKey,ids);
      await pSheets;
      await fpFetchProductsCached(ids);
      ids=ids.filter(function(n){return isShowable(PRODUCT_CACHE[n]);});
      if(fpIsStihlBatteryPage())ids=ids.filter(function(n){return !fpIsGasEngineItem(PRODUCT_CACHE[n]);});
      if(!ids.length){recRemoveSkeleton(e);recUnhide(e);return;}
      catInjectInfra();
      recRenderSection(e,(await pTitles)[i],ids);
      applyCartStateToButtons();
      if(typeof setupScrollArrows==='function')setupScrollArrows();
      done++;
    }));
    if(done)console.log('[Atlas Tiles] direct-rendered '+done+'/'+entries.length+' recommendation section(s)');
  }catch(err){
    entries.forEach(function(e){if(!e._rendered){recRemoveSkeleton(e);recUnhide(e);}});
    console.warn('[Atlas Tiles] recs direct render skipped:',err&&err.message);
  }
}
function fpRecsBoot(){
  initRecsDirect();
  setTimeout(initRecsDirect,4000);
  setTimeout(initRecsDirect,10000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fpRecsBoot);else fpRecsBoot();


(function(){
  var KEY='fp_cw';
  function now(){return Date.now();}
  function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');if(!s.items)s.items=[];if(!s.cartIds)s.cartIds=[];return s;}catch(e){return {items:[],cartIds:[]};}}
  function save(s){var j=JSON.stringify(s);try{localStorage.setItem(KEY,j);}catch(e){fpCacheFree(1e9);try{localStorage.setItem(KEY,j);}catch(e2){}}}
  function maxItems(){return 20;}
  function track(id,info){
    id=parseInt(id,10);if(!(id>0))return;
    info=info||{};
    var s=load();
    var old=null;
    s.items=s.items.filter(function(x){if(x.id===id){old=x;return false;}return true;});
    var it=old||{id:id};
    it.t=now();
    if(info.sku)it.sku=info.sku;
    if(info.via==='cart'){it.c=now();}
    else{
      it.v=now();
      if(typeof info.price==='number'&&info.price>0)it.p=info.price;
      if(typeof info.inStock==='boolean')it.s=info.inStock?1:0;
    }
    s.items.unshift(it);
    s.items=s.items.slice(0,maxItems());
    save(s);
  }
  window.fpCwTrack=track;
  function cwEvent(name,data){
    try{if(typeof window.gtag==='function')window.gtag('event',name,Object.assign({transport_type:'beacon'},data||{}));}catch(e){}
    try{if(typeof window.clarity==='function')window.clarity('event',name);}catch(e){}
  }
  window.fpCwClear=function(){
    cwEvent('continue_strip_clear',{tiles:document.querySelectorAll('[data-fp-home="continue"] [data-cw-id]').length});
    var s=load();s.items=[];s.cleared=now();save(s);
    var sec=document.querySelector('[data-fp-home="continue"]');if(sec)sec.remove();
  };
  var L=window.fpCwLogic={
    dropLine:function(seen,current){
      if(!(seen>0)||!(current>0)||current>=seen)return '';
      var diff=seen-current,pct=Math.round(diff/seen*100);
      if(diff>=20)return '$'+(diff%1?diff.toFixed(2):diff)+' less than when you looked';
      if(pct>=10)return pct+'% less than when you looked';
      return '';
    },
    ago:function(t,ref){
      var d=(ref||now())-t;if(!(d>=0))return '';
      var m=d/60000,h=m/60,dd=h/24;
      if(m<60)return 'just now';
      if(h<24)return Math.floor(h)+(h<2?' hour ago':' hours ago');
      if(dd<2)return 'yesterday';
      if(dd<7)return Math.floor(dd)+' days ago';
      if(dd<14)return 'last week';
      return Math.floor(dd/7)+' weeks ago';
    },
    badge:function(it,p,qty,inCart,lowMax){
      var pr=p.prices&&p.prices.price?p.prices.price.value:null;
      var sl=p.prices&&p.prices.salePrice?p.prices.salePrice.value:null;
      var cur=(sl&&pr&&sl<pr)?sl:pr;
      var line=L.dropLine(it.p,cur);
      if(line)return {kind:'drop',label:'▼ Price dropped',sub:line};
      if(it.s===0&&isPurchasable(p))return {kind:'back',label:'✓ Back in stock',sub:''};
      if(qty!=null&&qty>0&&qty<=lowMax)return {kind:'low',label:'⚠ Only '+qty+' left',sub:''};
      if(inCart)return {kind:'cart',label:'🛒 Still in your cart',sub:''};
      return null;
    },
    rank:{drop:0,back:1,low:2,cart:3},
    reconcile:function(prev,cart){
      var purchased=[],added=[];
      var liveIds=cart?cart.ids:[];
      if(prev.cartId&&cart&&cart.id!==prev.cartId){
        purchased=prev.cartIds.filter(function(id){return liveIds.indexOf(id)===-1;});
      }
      added=liveIds.slice();
      return {purchased:purchased,added:added};
    }
  };

  function pdpTrack(){
    var inp=document.querySelector('input[name="product_id"]');
    if(!inp||!document.body.classList.contains('product-page'))return;
    var a=window.BCData&&BCData.product_attributes;
    var price=a&&a.price&&a.price.without_tax?a.price.without_tax.value:null;
    var skuEl=document.querySelector('.title-sku span,.productView-info [data-product-sku],.productView .sku');
    track(inp.value,{price:price,inStock:a?!!a.instock:undefined,sku:(a&&a.sku)||(skuEl&&skuEl.textContent.trim())||'',via:'view'});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pdpTrack);else pdpTrack();

  if(/order-confirmation/.test(location.pathname)){
    var so=load();
    if(so.cartIds.length){so.items=so.items.filter(function(x){return so.cartIds.indexOf(x.id)===-1;});so.cartIds=[];so.cartId=null;save(so);}
  }

  if(typeof window.fpAdd==='function'){
    var _cwAdd=window.fpAdd;
    window.fpAdd=async function(id){var r=await _cwAdd.apply(this,arguments);if(CART_QTY[id]>0)track(id,{via:'cart'});return r;};
  }

  if(!(location.pathname==='/'||location.pathname==='/index.php'))return;
  var CSS='.fp-cw-badge{position:absolute;top:44px;left:8px;z-index:2;font-size:10px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;padding:4px 8px;border-radius:6px;box-shadow:rgba(0,0,0,.18) 0 2px 4px;display:inline-flex;align-items:center;gap:4px;line-height:1.1;color:#fff}'
    +'.fp-cw-drop{background:#db2026}.fp-cw-back{background:#1a8a3c}.fp-cw-low{background:#ff6b00}.fp-cw-cart{background:#0f0f0f}'
    +'.fp-cw-viewed{font-size:10px;color:#999;margin-top:-2px}.fp-cw-sub{font-size:10px;font-weight:600;color:#db2026;margin-top:-3px}'
    +'a.fp-rich-add.fp-cw-checkout{background:#1a8a3c;color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none}'
    +'.fp-cw-head{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}.fp-cw-clear{font-size:12px;color:#888;text-decoration:underline;cursor:pointer;background:none;border:0;padding:0;font-family:inherit}'
    +'.fp-cw-note{font-size:13px;color:#666;margin:0 0 6px}';
  async function liveCart(){
    try{
      var r=await fetch('/api/storefront/carts',{credentials:'same-origin'});
      if(!r.ok)return null;
      var carts=await r.json();
      if(!carts||!carts.length)return null;
      var li=carts[0].lineItems||{};
      var ids=(li.physicalItems||[]).concat(li.digitalItems||[]).map(function(x){return parseInt(x.productId,10);}).filter(function(x){return x>0;});
      return {id:carts[0].id,ids:ids};
    }catch(e){return null;}
  }
  async function ssQty(skus){
    var out={};
    if(!skus.length)return out;
    try{
      var u='https://'+SS_SITE_ID+'.a.searchspring.io/api/search/search.json?siteId='+SS_SITE_ID+'&resultsFormat=native&resultsPerPage='+Math.max(20,skus.length)+skus.map(function(s){return '&filter.sku='+encodeURIComponent(s);}).join('');
      var d=await fetch(u).then(function(r){return r.ok?r.json():null;});
      ((d&&d.results)||[]).forEach(function(r){var q=parseInt(r.inventory_level,10);if(r.sku&&!isNaN(q))out[r.sku]=q;});
    }catch(e){}
    return out;
  }
  function featuredSection(){
    var g=document.querySelector('.fp-rich-grid[data-product-type="featured"]');
    return g?g.closest('.container-wide'):null;
  }
  async function run(){
    if(window.__fpCw)return;window.__fpCw=1;
    await fpEnsureTileData();
    var preview=/[?&]fpcw=1/.test(location.search);
    if(!getSetting('show_continue_strip',false)&&!preview)return;
    var s=load();
    var cart=await liveCart();
    var rec=L.reconcile({cartId:s.cartId,cartIds:s.cartIds},cart);
    if(rec.purchased.length)s.items=s.items.filter(function(x){return rec.purchased.indexOf(x.id)===-1;});
    s.cartId=cart?cart.id:s.cartId;s.cartIds=cart?cart.ids:s.cartIds;
    save(s);
    rec.added.forEach(function(id){if(!s.items.some(function(x){return x.id===id;}))track(id,{via:'cart'});});
    s=load();
    var days=getSetting('continue_strip_days',30),cut=now()-days*86400000;
    s.items=s.items.filter(function(x){return (x.t||0)>=cut;});save(s);
    if(!s.items.length)return;
    var ids=s.items.map(function(x){return x.id;});
    await fpFetchProductsCached(ids);
    if(!ids.some(function(id){return PRODUCT_CACHE[id];})){
      STORE_TOKEN=window.BC_STOREFRONT_TOKEN||window.global_bct||STORE_TOKEN||'';
      await fpFetchProductsCached(ids);
    }
    var live=s.items.filter(function(x){var p=PRODUCT_CACHE[x.id];return p&&isShowable(p)&&isPurchasable(p);});
    if(!live.length)return;
    var qty=await ssQty(live.map(function(x){return (PRODUCT_CACHE[x.id].sku||x.sku||'').trim();}).filter(Boolean));
    var lowMax=getSetting('continue_strip_low_stock_max',3);
    var inCartIds=cart?cart.ids:[];
    var rows=live.map(function(x){
      var p=PRODUCT_CACHE[x.id];
      var q=qty[(p.sku||'').trim()];
      var b=L.badge(x,p,q==null?null:q,inCartIds.indexOf(x.id)!==-1,lowMax);
      return {it:x,p:p,b:b};
    });
    rows.sort(function(a,b){
      var ra=a.b?L.rank[a.b.kind]:9,rb=b.b?L.rank[b.b.kind]:9;
      return ra!==rb?ra-rb:(b.it.t||0)-(a.it.t||0);
    });
    rows=rows.slice(0,getSetting('continue_strip_max',20));
    var tmp=document.createElement('div');
    var html=rows.map(function(r){
      var p=r.p,hasOpts=p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length>0;
      tmp.innerHTML=richCard(p,{showTag:false,_sectionKey:'homeContinue',optionsUrl:hasOpts?p.path:null});
      var el=tmp.firstElementChild;if(!el)return '';
      el.setAttribute('data-cw-id',p.entityId);
      if(r.b)el.insertAdjacentHTML('afterbegin','<span class="fp-cw-badge fp-cw-'+r.b.kind+'">'+esc(r.b.label)+'</span>');
      var meta=el.querySelector('.fp-rich-meta');
      var inCartNow=inCartIds.indexOf(r.it.id)!==-1;
      var when=(inCartNow&&r.it.c&&(!r.it.v||r.it.c>r.it.v))?'Added to cart '+L.ago(r.it.c):'Viewed '+L.ago(r.it.v||r.it.t);
      if(meta)meta.insertAdjacentHTML('afterend','<div class="fp-cw-viewed">'+esc(when)+'</div>');
      if(r.b&&r.b.sub){var pr=el.querySelector('.fp-rich-prices');if(pr)pr.insertAdjacentHTML('afterend','<div class="fp-cw-sub">'+esc(r.b.sub)+'</div>');}
      if(r.b&&r.b.kind==='cart'){var btn=el.querySelector('.fp-rich-add');if(btn)btn.outerHTML='<a class="fp-rich-add fp-cw-checkout" href="/checkout">Checkout Now</a>';}
      return el.outerHTML;
    }).join('');
    if(!html)return;
    if(!document.getElementById('fp-cw-css')){var st=document.createElement('style');st.id='fp-cw-css';st.textContent=CSS;document.head.appendChild(st);}
    var title=esc(getSetting('continue_strip_title','<span>Continue </span>where you left off')).replace(/&lt;(\/?span)&gt;/g,'<$1>');
    var sec=document.createElement('div');
    sec.className='container-wide fp-home-sheet';
    sec.setAttribute('data-fp-home','continue');
    sec.innerHTML='<div><div class="fp-cw-head"><h2 class="main-heading">'+title+'</h2><button type="button" class="fp-cw-clear" onclick="fpCwClear()">Clear history</button></div>'
      +'<div class="custom-product-carousel"><div class="fp-section fp-home-strip"><div class="fp-rich-grid" data-product-type="continue">'+html+'</div></div></div></div>';
    var feat=null;
    for(var t=0;t<14&&!feat;t++){feat=featuredSection();if(!feat)await new Promise(function(r){setTimeout(r,1000);});}
    var anchor=feat||document.querySelector('#main-content > .hero-section');
    if(!anchor)return;
    anchor.insertAdjacentElement('afterend',sec);
    applyCartStateToButtons();
    if(typeof setupScrollArrows==='function'){try{setupScrollArrows();}catch(e){}}
    var kinds={};rows.forEach(function(r){var k=r.b?r.b.kind:'none';kinds[k]=(kinds[k]||0)+1;});
    cwEvent('continue_strip_shown',{tiles:rows.length,badges:Object.keys(kinds).map(function(k){return k+':'+kinds[k];}).join(',')});
    try{if(typeof window.clarity==='function'){window.clarity('set','continue_strip','shown');window.clarity('set','continue_strip_tiles',String(rows.length));}}catch(e){}
    sec.addEventListener('click',function(ev){
      var t=ev.target;if(!t||!t.closest)return;
      var tile=t.closest('[data-cw-id]');if(!tile)return;
      var what='other';
      if(t.closest('.fp-cw-checkout'))what='checkout';
      else if(t.closest('.fp-rich-add'))what='add_to_cart';
      else if(t.closest('.fp-rich-img-wrap'))what='photo';
      else if(t.closest('.fp-rich-name'))what='name';
      var pos=Array.prototype.indexOf.call(tile.parentNode.children,tile)+1;
      var bd=tile.querySelector('.fp-cw-badge'),bk='none';
      if(bd){var m=/fp-cw-(drop|back|low|cart)/.exec(bd.className);if(m)bk=m[1];}
      var row=null;for(var i=0;i<rows.length;i++){if(String(rows[i].p.entityId)===tile.getAttribute('data-cw-id')){row=rows[i];break;}}
      cwEvent('continue_strip_click',{product_id:tile.getAttribute('data-cw-id'),sku:row?String(row.p.sku||''):'',position:pos,badge:bk,clicked:what});
      try{if(typeof window.clarity==='function')window.clarity('set','continue_strip_click',what);}catch(e){}
    },true);
    console.log('[Atlas Home] continue strip: '+rows.length+' products'+(preview?' (preview)':''));
  }
  function start(){run().catch(function(e){console.warn('[Atlas Home] continue strip:',e&&e.message);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

})();



(function(){
  var pth=location.pathname;
  if(pth!=='/'&&pth!=='/index.php')return;
  var SHEET='https://docs.google.com/spreadsheets/d/1T4QrN-C-eQOq6vfTjRIQFx3Duces5zB-a_jTgMSPIpY/export?format=csv&gid=108791889';
  var SEL={
    HERO:'#ath-hero', TRENDING:'.ath-trendsec', TOPDEALS:'#atlas-top-deals', CLEARANCE:'.ath-clrsec',
    EVENTS:'.ath-evsec', TENOFF:'.ath-slimsec', EXPLORE:'.ath-xp',
    CATEGORIES:'.ath-mega-sec', BRANDS:'.ath-brands', HAMMERS:'.hammer-section',
    FEATUREDBRAND:'.ath-fbrand', INDUSTRIAL:'.ath-indus', WHYATLAS:'.ath-why',
    REVIEWS:'.ath-revs', FEATUREDVIDEO:'#atlas-featured-video', HOWTO:'.ath-howto',
    RECOMMENDED:'#ath-recs', ABOUT:'.ath-about', SOCIAL:'.social-media-section'
  };
  function rootOf(key){
    var el=document.querySelector(SEL[key]);
    if(!el)return null;
    if(key==='HAMMERS')el=el.closest('.container-wide')||el;
    return el;
  }
  function extraNodes(key){
    if(key!=='SOCIAL')return [];
    var out=[]; var e=document.querySelector('[class*="elfsight-app-"]');
    if(e)out.push(e);
    return out;
  }
  function parseCSV(t){
    var rows=[],row=[],cur='',q=false;
    for(var i=0;i<t.length;i++){var c=t[i];
      if(q){ if(c==='"'){ if(t[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
      else if(c==='"')q=true;
      else if(c===','){row.push(cur);cur='';}
      else if(c==='\n'||c==='\r'){ if(c==='\r'&&t[i+1]==='\n')i++; row.push(cur);cur=''; if(row.length>1||row[0]!=='')rows.push(row); row=[]; }
      else cur+=c;
    }
    if(cur!==''||row.length){row.push(cur);rows.push(row);}
    return rows;
  }
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function safeUrl(u){u=String(u||'').trim();return /^(https?:\/\/|\/|#|mailto:)/i.test(u)?u:'';}
  function money(v){return '$'+Number(v).toFixed(2);}
  function tok(){return window.BC_STOREFRONT_TOKEN||window.global_bct||'';}
  var GQL_FIELDS='entityId name sku path addToCartUrl availabilityV2{status} inventory{isInStock} prices{price{value}basePrice{value}retailPrice{value}} brand{name} defaultImage{url(width:400)} productOptions(first:1){edges{node{entityId}}}';
  function gql(q,vars){
    return fetch(location.origin+'/graphql',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+tok()},body:JSON.stringify({query:q,variables:vars})}).then(function(r){return r.ok?r.json():null;});
  }
  function catTile(p){
    if(window.__athTile)return window.__athTile(p);
    var pr=p.prices&&p.prices.price?p.prices.price.value:null;
    var base=p.prices&&p.prices.basePrice?p.prices.basePrice.value:null;
    var rp=p.prices&&p.prices.retailPrice?p.prices.retailPrice.value:null;
    var was=null;
    if(base&&pr&&base>pr)was=base; else if(rp&&pr&&rp>pr)was=rp;
    var st=p.availabilityV2&&p.availabilityV2.status;
    var inStock=p.inventory?p.inventory.isInStock!==false:true;
    var stock = st==='Preorder' ? '<div class="fp-rich-stock fp-rich-stock-ord">&#10003; Available to Order</div>'
      : (st==='Unavailable'||!inStock) ? '<div class="fp-rich-stock fp-rich-stock-oos">Out of Stock</div>'
      : '<div class="fp-rich-stock">&#10003; In Stock</div>';
    var img=p.defaultImage?p.defaultImage.url:'';
    var hasOpts=p.productOptions&&p.productOptions.edges&&p.productOptions.edges.length>0;
    var add;
    if(st==='Unavailable'||!inStock){ add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-add-oos">Out of Stock</a>'; }
    else if(st==='Preorder'){ add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-choose">Pre-Order Now</a>'; }
    else if(hasOpts){ add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-choose">Choose Options</a>'; }
    else if(p.addToCartUrl){ add='<a href="'+esc(p.addToCartUrl)+'" class="fp-rich-add">Add to Cart</a>'; }
    else { add='<a href="'+esc(p.path)+'" class="fp-rich-add fp-rich-choose">View Details</a>'; }
    return '<article class="fp-rich fp-theme-card" data-entity-id="'+p.entityId+'">'
      +'<div class="fp-rich-top">'+(p.brand&&p.brand.name?'<span class="fp-rich-brand" data-fp-brand="'+esc(p.brand.name)+'">'+esc(p.brand.name)+'</span>':'<span></span>')+'<span></span></div>'
      +'<a href="'+esc(p.path)+'" class="fp-rich-img-wrap" aria-label="'+esc(p.name)+'">'+(img?'<img src="'+esc(img)+'" alt="'+esc(p.name)+'" loading="lazy">':'')+'</a>'
      +'<a class="fp-rich-name" href="'+esc(p.path)+'">'+esc(p.name)+'</a>'
      +'<div class="fp-rich-meta"><div class="fp-rich-sku">SKU# '+esc(p.sku||'')+'</div>'+stock+'</div>'
      +'<div class="fp-rich-prices">'+(was!=null?'<div class="fp-rich-was">'+money(was)+'</div><div class="fp-rich-sale">'+money(pr)+'</div>':'<div class="fp-rich-reg">'+(pr!=null?money(pr):'')+'</div>')+'</div>'
      +add+'</article>';
  }
  function fromRoute(path){
    return gql('query($p:String!){site{route(path:$p){node{__typename ... on Category{products(first:12){edges{node{'+GQL_FIELDS+'}}}} ... on Brand{products(first:12){edges{node{'+GQL_FIELDS+'}}}}}}}}',{p:path})
      .then(function(d){var n=d&&d.data&&d.data.site&&d.data.site.route&&d.data.site.route.node;
        return (n&&n.products&&n.products.edges||[]).map(function(e){return e.node;});});
  }
  function fromSearchspring(src){
    var params='siteId=kncv3u&resultsFormat=native&resultsPerPage=12';
    var m; var re=/filter:([\w.]+):([^:\/]*)(?::([^:\/]*))?/g;
    while((m=re.exec(src))){
      if(m[3]!==undefined&&m[3]!==''&&m[2]!==m[3]){ params+='&filter.'+m[1]+'.low='+encodeURIComponent(m[2])+'&filter.'+m[1]+'.high='+encodeURIComponent(m[3]); }
      else { params+='&filter.'+m[1]+'='+encodeURIComponent(m[2]); }
    }
    var q=(src.match(/search_query=([^&#]*)/)||[])[1];
    if(q)params+='&q='+q;
    var tg=(src.match(/[?&]tag=([^&#]*)/)||[])[1];
    if(tg)params+='&filter.tags='+tg;
    return fetch('https://kncv3u.a.searchspring.io/api/search/search.json?'+params)
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){
        var ids=(d&&d.results||[]).map(function(r){return parseInt(r.uid,10);}).filter(Boolean).slice(0,12);
        if(!ids.length)return [];
        return gql('query($ids:[Int!]){site{products(entityIds:$ids first:12){edges{node{'+GQL_FIELDS+'}}}}}',{ids:ids})
          .then(function(g){
            var nodes=(g&&g.data&&g.data.site&&g.data.site.products&&g.data.site.products.edges||[]).map(function(e){return e.node;});
            var by={}; nodes.forEach(function(n){by[n.entityId]=n;});
            return ids.map(function(i){return by[i];}).filter(Boolean);
          });
      });
  }
  function isSSUrl(src){return /\/shop\/|search_query|filter:|[?&]tag=/.test(src);}
  function makeCatstrip(row,idx){
    var sec=document.createElement('div');
    sec.className='container-wide alternative-background ath-catstrip-dyn';
    sec.setAttribute('data-ath-key','CATSTRIP'+idx);
    sec.hidden=true;
    var href=safeUrl(row.source)||'#';
    sec.innerHTML='<div><a href="'+esc(href)+'" class="heading-link"><h2 class="main-heading">'+esc(row.title||'Shop Products')+'</h2></a>'
      +'<div class="fp-scroll-wrap"><div class="fp-rich-grid" data-fp-autoscroll="1"></div></div></div>';
    var grid=sec.querySelector('.fp-rich-grid');
    (isSSUrl(href)?fromSearchspring(href):fromRoute(href)).then(function(items){
      if(items&&items.length){grid.innerHTML=items.map(catTile).join('');sec.hidden=false;}
    }).catch(function(){});
    return sec;
  }
  function applySource(it){
    var src=safeUrl(it.source); if(!src&&it.key!=='FEATUREDVIDEO')return;
    if(it.key==='TOPDEALS'){ var a=document.querySelector('#atlas-top-deals .ath-go'); if(a&&src)a.setAttribute('href',src); }
    else if(it.key==='CLEARANCE'){ var c=document.querySelector('.ath-clr'); if(c&&src)c.setAttribute('href',src); }
    else if(it.key==='TENOFF'){ var s=document.querySelector('.ath-slim'); if(s&&src)s.setAttribute('href',src); }
    else if(it.key==='FEATUREDBRAND'){
      if(!src)return;
      var sec=document.querySelector('.ath-fbrand');
      if(sec&&sec.getAttribute('data-source')===src)return;
      if(window.__athFbLoad){ window.__athFbLoad(src); return; }
      var grid=document.getElementById('ath-fbgrid'); if(!grid)return;
      (isSSUrl(src)?fromSearchspring(src):fromRoute(src)).then(function(items){
        if(items&&items.length>=3){grid.innerHTML=items.map(catTile).join('');if(sec)sec.setAttribute('data-source',src);}
      }).catch(function(){});
    }
    else if(it.key==='FEATUREDVIDEO'){
      var parts=String(it.source||'').split('|');
      var purl=(parts[0]||'').trim(), vurl=(parts[1]||'').trim();
      if((purl||vurl)&&window.__athVideoSet)window.__athVideoSet(purl,vurl);
    }
  }
  function applyExploreTabs(list){
    var tabs=document.getElementById('ath-xtabs'); if(!tabs)return;
    var wrap=tabs.parentNode;
    tabs.querySelectorAll('button[data-panel^="ath-xp-dyn"]').forEach(function(b){b.remove();});
    wrap.querySelectorAll('.ath-xpanel[id^="ath-xp-dyn"]').forEach(function(p){p.remove();});
    tabs.querySelectorAll('button[data-src]').forEach(function(b){
      var p=document.getElementById(b.getAttribute('data-panel'));
      if(p)p.remove(); b.remove();
    });
    list.forEach(function(it,i){
      var src=safeUrl(it.source); if(!src)return;
      var id='ath-xp-dyn'+(i+1);
      var b=document.createElement('button');
      b.type='button'; b.setAttribute('data-panel',id); b.setAttribute('data-src',src);
      b.textContent=it.title||('Tab '+(i+1));
      tabs.appendChild(b);
      var p=document.createElement('div');
      p.className='ath-xpanel'; p.id=id; p.hidden=true;
      p.innerHTML='<div class="fp-scroll-wrap"><div class="fp-rich-grid" data-fp-autoscroll="1"></div></div>';
      wrap.appendChild(p);
    });
    if(!tabs.querySelector('button.on')){
      var f=tabs.querySelector('button'); if(f){f.classList.add('on');
        var fp=document.getElementById(f.getAttribute('data-panel')); if(fp)fp.hidden=false;}
    }
  }
  function apply(rows){
    if(!rows||rows.length<2)return;
    var head=rows[0].map(function(h){return h.trim().toUpperCase();});
    function col(r,n){var i=head.indexOf(n);return i<0?'':String(r[i]||'').trim();}
    var items=[];
    rows.slice(1).forEach(function(r){
      var key=col(r,'SECTION').toUpperCase(); if(!key)return;
      items.push({key:key,order:parseFloat(col(r,'ORDER'))||9999,
        active:/^(YES|Y|TRUE|1)$/i.test(col(r,'ACTIVE')),
        title:col(r,'TITLE'),source:col(r,'SOURCE')});
    });
    if(!items.length)return;
    document.querySelectorAll('.ath-catstrip-dyn').forEach(function(n){n.remove();});
    var exploreTabs=items.filter(function(it){return it.key==='EXPLORETAB'&&it.active;})
                         .sort(function(a,b){return a.order-b.order;});
    items.forEach(function(it){
      if(it.key==='CATSTRIP'||it.key==='EXPLORETAB')return;
      var el=rootOf(it.key); if(!el)return;
      var nodes=[el].concat(extraNodes(it.key));
      nodes.forEach(function(n){n.style.display=it.active?'':'none';});
      if(!it.active)return;
      if(it.title){
        var h=el.querySelector('.ath-hd')||el.querySelector('h2.main-heading');
        if(h){
          var keepLink=h.querySelector('.ath-go');
          h.textContent=it.title;
          if(keepLink)h.appendChild(keepLink);
        }
      }
      if(it.source)applySource(it);
      else if(it.key==='FEATUREDVIDEO')applySource(it);
    });
    if(exploreTabs.length)applyExploreTabs(exploreTabs);
    var ci=0;
    var ordered=items.filter(function(it){return it.key!=='HERO'&&it.key!=='EXPLORETAB';})
                     .sort(function(a,b){return a.order-b.order;});
    var parent=null;
    var probe=rootOf('TOPDEALS')||rootOf('EXPLORE')||rootOf('ABOUT');
    if(probe)parent=probe.parentNode;
    if(parent){
      ordered.forEach(function(it){
        var el;
        if(it.key==='CATSTRIP'){ if(!it.active)return; el=makeCatstrip(it,++ci); }
        else { el=rootOf(it.key); if(el&&el.parentNode!==parent)el=null; }
        if(!el)return;
        parent.appendChild(el);
        extraNodes(it.key).forEach(function(n){ if(n.parentNode===parent)parent.appendChild(n); });
      });
    } else {
      items.forEach(function(it){ if(it.key!=='CATSTRIP'||!it.active)return;
        var b=rootOf('BRANDS'); if(b&&b.parentNode)b.parentNode.insertBefore(makeCatstrip(it,++ci),b.nextSibling); });
    }
  }
  function boot(){
    try{
      var KEY='ath_homesections_v1';
      var cached=null;
      try{cached=sessionStorage.getItem(KEY);}catch(e){}
      if(cached){ try{apply(parseCSV(cached));}catch(e){} }
      (window.fpLoadFeed?window.fpLoadFeed():Promise.resolve(null)).then(function(f){
        if(f&&typeof f['108791889']==='string')return f['108791889'];
        return fetch(SHEET).then(function(r){return r.ok?r.text():'';});
      }).then(function(t){
        if(!t||t.charAt(0)==='<')return;
        var changed=(t!==cached);
        try{sessionStorage.setItem(KEY,t);}catch(e){}
        if(changed)apply(parseCSV(t));
      }).catch(function(){});
    }catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();




})();

(function(){
  var CONFIG={
    sections:[
      ['760549607','Doorbusters',true],
      ['391526627','Everyday Savings',true],
      ['653360992','Half Price & More',true],
      ['1096079495',"What Everyone’s Buying",false],
      ['1594260201','Small Price, Big Savings',true]
    ],
    minTiles:4, firstRow:12, loadMore:24, shuffleGroup:24, prefetch:20, batch:15
  };
  function boot(){
    var root=document.getElementById('atlas-sale-page');if(!root||root.getAttribute('data-done'))return;root.setAttribute('data-done','1');
    run(root).catch(function(e){console.warn('[Atlas Sale] failed',e);root.classList.add('sp-ready');});
  }
  function css(){
    if(document.getElementById('fp-sale-css'))return;
    var base=(window.__fpCatTileCss||'').split('.flyers-page').join('.atlas-sale-root');
    var own=[
      '#atlas-sale-page{opacity:0!important;transition:opacity .2s!important;background:#fff!important;overflow:visible!important;width:100%!important}',
      '#atlas-sale-page.sp-ready{opacity:1!important}',
      'body:has(#atlas-sale-page) .page-heading,body:has(#atlas-sale-page) .breadcrumbs{display:none!important}',
      '#sp-bar{position:sticky!important;top:var(--sp-top,0px)!important;z-index:50!important;background:#111!important;padding:0 18px!important;box-shadow:0 4px 12px rgba(0,0,0,.25)!important}',
      '#sp-nav{display:flex!important;justify-content:center!important;gap:10px!important;overflow-x:auto!important;padding:12px 4px!important;scrollbar-width:none!important}',
      '#sp-nav::-webkit-scrollbar{display:none!important}',
      '#sp-nav a{flex:0 0 auto!important;display:flex!important;align-items:center!important;background:#fff!important;color:#111!important;text-decoration:none!important;font-family:Roboto,Arial,sans-serif!important;font-weight:900!important;font-size:15px!important;letter-spacing:.8px!important;text-transform:uppercase!important;padding:11px 20px!important;border-radius:999px!important;border:2px solid #fff!important;transition:all .15s!important;white-space:nowrap!important}',
      '#sp-nav a:hover,#sp-nav a.on{background:#e31b23!important;border-color:#e31b23!important;color:#fff!important}',
      '@media(max-width:900px){#sp-nav{justify-content:flex-start!important}#sp-nav a{font-size:13px!important;padding:9px 14px!important}}',
      '#atlas-sale-page .sp-band{padding:22px 0 8px!important;border-top:4px solid #e31b23!important;background:#e9e9e9!important}',
      '#atlas-sale-page #sp-bar+.sp-band{margin-top:28px!important}',
      '#atlas-sale-page .sp-band.sp-dark{background:#2b2b2b!important}',
      '#atlas-sale-page .sp-band>.fp-section{background:transparent!important;box-shadow:none!important;margin:0!important}',
      '#atlas-sale-page .fp-section-title{display:inline-block!important;background:#e31b23!important;color:#fff!important;padding:6px 16px!important;border-radius:0 0 6px 6px!important;box-shadow:3px 3px 0 #111!important;font-family:Roboto,sans-serif!important;font-size:20px!important;font-weight:700!important;letter-spacing:1.2px!important}',
      '#atlas-sale-page .sp-dark .fp-section-title{box-shadow:3px 3px 0 #fff!important}',
      '#atlas-sale-page .fp-section-btn{background:#fff!important;color:#185fa5!important;border:1px solid #185fa5!important;border-radius:14px!important;padding:4px 14px!important;font-size:11px!important;font-weight:700!important;letter-spacing:1px!important;text-transform:uppercase!important;box-shadow:0 2px 6px rgba(0,0,0,.12)!important;cursor:pointer!important}',
      '#atlas-sale-page .fp-section-head{border-top:0!important;margin:0 0 12px!important;padding:0 var(--p,16px) 6px!important}',
      '#atlas-sale-page .fp-rich-grid{padding-top:8px!important}',
      '#atlas-sale-page .fp-loadmore{display:block!important;margin:14px auto 6px!important;border-radius:999px!important}'
    ].join('\n');
    var st=document.createElement('style');st.id='fp-sale-css';st.textContent=base+'\n'+own;document.head.appendChild(st);
  }
  function parseCSV(t){
    t=String(t||'');if(!/\n$/.test(t))t+='\n';var rows=[],row=[],re=/("([^"]|"")*"|[^,\r\n]*)(,|\r?\n|$)/g,m;
    while((m=re.exec(t))&&m[0]!==''){row.push(m[1].replace(/^"|"$/g,'').replace(/""/g,'"'));if(m[3]!==','){rows.push(row);row=[];}}
    var h=rows.shift()||[];return rows.filter(function(r){return r.some(function(x){return x.trim();});}).map(function(r){var o={};h.forEach(function(k,i){o[k.trim()]=(r[i]||'').trim();});return o;});
  }
  function token(){return window.BC_STOREFRONT_TOKEN||window.global_bct||'';}
  var CACHE={};
  function fetchProducts(ids){
    var need=ids.filter(function(id){return !(id in CACHE);});var chunks=[];for(var i=0;i<need.length;i+=CONFIG.batch)chunks.push(need.slice(i,i+CONFIG.batch));
    var F='name entityId sku brand{name path} prices{price{value}salePrice{value}retailPrice{value}}defaultImage{url(width:400)} images{edges{node{urlOriginal url(width:800) isDefault altText}}} path description inventory{isInStock} availabilityV2{status} productOptions(first:1){edges{node{entityId}}}';
    function one(c,tries){
      var q='{site{'+c.map(function(id,i){return 'p'+i+':product(entityId:'+id+'){'+F+'}';}).join(' ')+'}}';
      return fetch('/graphql',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token()},body:JSON.stringify({query:q})})
        .then(function(r){return r.json();}).then(function(d){var s=d&&d.data&&d.data.site;if(!s&&tries>0)return one(c,tries-1);
          c.forEach(function(id,i){var p=s&&s['p'+i];if(p)CACHE[id]=p;else if(!CACHE[id])CACHE[id]=null;});})
        .catch(function(){if(tries>0)return one(c,tries-1);c.forEach(function(id){if(!CACHE[id])CACHE[id]=null;});});
    }
    return Promise.all(chunks.map(function(c){return one(c,1);}));
  }
  function v(o){return o?o.value:null;}
  function ok(n){
    if(!n||!n.inventory||!n.inventory.isInStock||!n.availabilityV2||n.availabilityV2.status!=='Available')return false;
    if(n.productOptions&&n.productOptions.edges&&n.productOptions.edges.length)return false;
    var p=v(n.prices.price),s=v(n.prices.salePrice),r=v(n.prices.retailPrice);
    return !!((s&&p&&s<p)||(r&&p&&r>p));
  }
  function rng(seed){var h=1779033703^seed.length;for(var i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19;}
    return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296;};}
  function dayShuffle(ids,key){
    var d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),r=rng(day+'|'+key),out=[];
    for(var i=0;i<ids.length;i+=CONFIG.shuffleGroup){var g=ids.slice(i,i+CONFIG.shuffleGroup);for(var j=g.length-1;j>0;j--){var k=Math.floor(r()*(j+1)),t=g[j];g[j]=g[k];g[k]=t;}out=out.concat(g);}
    return out;
  }
  function take(list,pos,n){
    var got=[];
    function step(){
      if(got.length>=n||pos>=list.length)return Promise.resolve({ids:got,pos:pos});
      var slice=list.slice(pos,pos+Math.max(CONFIG.prefetch,n-got.length+6));
      return fetchProducts(slice).then(function(){
        for(var i=0;i<slice.length&&got.length<n;i++){pos++;if(ok(CACHE[slice[i]]))got.push(slice[i]);}
        return step();
      });
    }
    return step();
  }
  function card(id){return ok(CACHE[id])?window.fpRichCard(CACHE[id]):'';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  function stickyTop(root){
    function upd(){var h=document.querySelector('.sticky-header.active');var b=h?Math.max(0,h.getBoundingClientRect().bottom):0;root.style.setProperty('--sp-top',b+'px');}
    upd();window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
  }
  function widen(root){
    var n=root.parentElement;
    for(var i=0;i<10&&n&&n.tagName!=='BODY';i++,n=n.parentElement){
      if(n.classList.contains('page-content')){n.style.setProperty('padding-left','0','important');n.style.setProperty('padding-right','0','important');}
      if(n.classList.contains('container')){var pad=window.innerWidth>=768?'30px':'0px';n.style.setProperty('max-width','100%','important');n.style.setProperty('margin-left','0','important');n.style.setProperty('margin-right','0','important');n.style.setProperty('padding-left',pad,'important');n.style.setProperty('padding-right',pad,'important');break;}
    }
  }
  async function run(root){
    root.classList.add('atlas-sale-root');css();widen(root);
    var feed=await window.fpLoadFeed();if(!feed)throw new Error('no feed');
    if(window.fpTileDataReady)await window.fpTileDataReady();
    var secs=CONFIG.sections.map(function(s,i){
      var rows=parseCSV(feed[s[0]]||''),manual=[],rest=[];
      rows.forEach(function(r){var id=+(r['Product ID']||0);if(!id)return;(/^y/i.test(r.Manual||'')?manual:rest).push(id);});
      var ids=manual.concat(s[2]?dayShuffle(rest,s[1]):rest).filter(function(id,k,a){return a.indexOf(id)===k;});
      return {i:i,title:s[1],list:ids,pos:0,shown:[]};
    }).filter(function(s){return s.list.length>=CONFIG.minTiles;});
    await Promise.all(secs.map(function(s){return take(s.list,0,CONFIG.firstRow).then(function(r){s.shown=r.ids;s.pos=r.pos;});}));
    secs=secs.filter(function(s){return s.shown.length>=CONFIG.minTiles;});
    var h='<div id="sp-bar"><div id="sp-nav">'+secs.map(function(s){return '<a href="#sp-sec-'+s.i+'" data-t="sp-sec-'+s.i+'">'+esc(s.title)+'</a>';}).join('')+'</div></div>';
    secs.forEach(function(s,k){
      h+='<div class="sp-band'+(k%2?' sp-dark':'')+'"><div class="fp-section" id="sp-sec-'+s.i+'"><div class="fp-section-head"><span class="fp-section-title">'+esc(s.title)+'</span><button class="fp-section-btn" type="button">VIEW ALL</button></div>'+
        '<div class="fp-scroll-wrap"><div class="fp-rich-grid" id="sp-grid-'+s.i+'" data-ex="0">'+s.shown.map(card).join('')+'</div>'+
        '<button class="fp-scroll-arrow fp-scroll-arrow-l" aria-label="Scroll left" hidden>‹</button><button class="fp-scroll-arrow fp-scroll-arrow-r" aria-label="Scroll right" hidden>›</button></div></div></div>';
    });
    root.innerHTML=h;
    secs.forEach(wire);
    stickyTop(root);
    var links=[].slice.call(root.querySelectorAll('#sp-nav a'));
    links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById(a.getAttribute('data-t')),bar=document.getElementById('sp-bar');
      window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-bar.getBoundingClientRect().bottom-10,behavior:'smooth'});});});
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('data-t')===x.target.id);});});},{rootMargin:'-200px 0px -60% 0px'});
      root.querySelectorAll('.fp-section').forEach(function(x){io.observe(x);});}
    root.classList.add('sp-ready');
  }
  function wire(s){
    var g=document.getElementById('sp-grid-'+s.i),w=g.parentNode,sec=g.closest('.fp-section'),hb=sec.querySelector('.fp-section-head .fp-section-btn'),L=w.querySelector('.fp-scroll-arrow-l'),R=w.querySelector('.fp-scroll-arrow-r'),lm=null,busy=false;
    function ref(){var ex=g.getAttribute('data-ex')==='1',ov=g.scrollWidth>g.clientWidth+4;if(ex||!ov){L.hidden=R.hidden=true;return;}L.hidden=g.scrollLeft<=2;R.hidden=g.scrollLeft>=g.scrollWidth-g.clientWidth-2;}
    L.onclick=function(){g.scrollBy({left:-Math.round(g.clientWidth*.8),behavior:'smooth'});};R.onclick=function(){g.scrollBy({left:Math.round(g.clientWidth*.8),behavior:'smooth'});};
    g.addEventListener('scroll',ref,{passive:true});window.addEventListener('resize',ref);
    g.querySelectorAll('img').forEach(function(img){if(!img.complete)img.addEventListener('load',ref,{once:true});});
    function loadNext(n){if(busy||s.pos>=s.list.length)return Promise.resolve();busy=true;return take(s.list,s.pos,n).then(function(r){s.pos=r.pos;g.insertAdjacentHTML('beforeend',r.ids.map(card).join(''));busy=false;ref();});}
    g.addEventListener('scroll',function(){if(g.getAttribute('data-ex')!=='1'&&g.scrollLeft+g.clientWidth>=g.scrollWidth-g.clientWidth*1.5)loadNext(12);},{passive:true});
    function upd(){var ex=g.getAttribute('data-ex')==='1';if(!ex){if(lm)lm.style.display='none';return;}
      if(!lm){lm=document.createElement('button');lm.type='button';lm.className='fp-loadmore';w.parentNode.insertBefore(lm,w.nextSibling);}
      lm.style.display='';
      if(s.pos<s.list.length){lm.textContent='Load More';lm.classList.remove('fp-loadmore-less');
        lm.onclick=function(){if(busy)return;lm.textContent='Loading…';loadNext(CONFIG.loadMore).then(upd);};}
      else{lm.textContent='Show Less';lm.classList.add('fp-loadmore-less');lm.onclick=function(){hb.click();sec.scrollIntoView({behavior:'smooth'});};}}
    hb.onclick=function(){var ex=g.getAttribute('data-ex')==='1';g.setAttribute('data-ex',ex?'0':'1');hb.textContent=ex?'VIEW ALL':'COLLAPSE';hb.classList.toggle('expanded',!ex);ref();upd();};
    setTimeout(ref,300);setTimeout(ref,1500);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
(function fpMobileBarTrack(){
  var CONFIG={ ga4:'G-EH7G0XY03S', bar:'.mobile-sub', prefix:'mobile_bar_' };
  if(window.fpMobileBarTracked)return;window.fpMobileBarTracked=true;
  function slug(s){return (s||'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'');}
  document.addEventListener('click',function(e){
    try{
      var t=e.target;if(!t||!t.closest)return;
      var bar=t.closest(CONFIG.bar);if(!bar)return;
      var hit=t.closest('ul.msb-new a,ul.msb-new button'),name='';
      if(hit){var l=hit.querySelector('.msb-l');name=slug((l||hit).textContent);}
      else{hit=t.closest('.shop-by-container a');if(hit)name='shop_by_'+slug(hit.textContent);}
      if(!hit||!name||name==='shop_by_')return;
      name=(CONFIG.prefix+name).slice(0,40);
      if(typeof window.gtag==='function')window.gtag('event',name,{send_to:CONFIG.ga4,transport_type:'beacon'});
      if(typeof window.clarity==='function')window.clarity('event',name);
    }catch(err){}
  },true);
})();

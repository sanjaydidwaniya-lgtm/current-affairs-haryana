(function(){
var btn=document.getElementById("langbtn");if(!btn)return;
function get(){try{return localStorage.getItem("lang")}catch(e){return null}}
function set(v){try{localStorage.setItem("lang",v)}catch(e){}}
function setCk(v){document.cookie="googtrans="+v+";path=/";document.cookie="googtrans="+v+";path=/;domain="+location.hostname}
function clrCk(){var p="expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";document.cookie="googtrans=;"+p;document.cookie="googtrans=;"+p+";domain="+location.hostname}
function load(){
 if(window.google&&window.google.translate)return;
 window.gtInit=function(){new google.translate.TranslateElement({pageLanguage:"hi",includedLanguages:"en,hi",autoDisplay:false},"gt")};
 var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=gtInit";s.async=true;document.head.appendChild(s)}
function toEn(){setCk("/hi/en");set("en");document.body.classList.add("is-en");btn.querySelector("span").textContent="हिंदी में पढ़ें";btn.setAttribute("aria-pressed","true");load()}
function toHi(){clrCk();set("hi");location.reload()}
btn.addEventListener("click",function(){document.body.classList.contains("is-en")?toHi():toEn()});
if(get()==="en")toEn();
})();

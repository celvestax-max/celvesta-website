(function(){
document.querySelectorAll(".cv-video-frame").forEach(function(f){
var id=f.getAttribute("data-yt")||"";
if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
var b=f.querySelector(".cv-video-play"),img=f.querySelector("img");
/* maxresdefault does not exist for every video: YouTube then sends a 120x90 placeholder or an error */
var fallback=function(){if(img&&img.src.indexOf("maxresdefault")>-1)img.src="https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"};
if(img){img.addEventListener("error",fallback);img.addEventListener("load",function(){if(img.naturalWidth<=120)fallback()});if(img.complete&&img.naturalWidth&&img.naturalWidth<=120)fallback()}
if(!b)return;
b.addEventListener("click",function(){
var i=document.createElement("iframe");
i.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0&modestbranding=1";
i.title="Celvesta Console overview";
i.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
i.allowFullscreen=true;
f.innerHTML="";f.appendChild(i);i.focus();
});
});
})();

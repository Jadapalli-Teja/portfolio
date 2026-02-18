// Typing Effect
const roles=["Aspiring Software Engineer","Python Developer","Web Developer"];
let i=0,j=0,isDeleting=false;
const typing=document.querySelector(".typing");

function type(){
const word=roles[i];
if(!isDeleting){
typing.textContent=word.slice(0,++j);
if(j===word.length){
isDeleting=true;
setTimeout(type,1000);
return;
}
}else{
typing.textContent=word.slice(0,--j);
if(j===0){
isDeleting=false;
i=(i+1)%roles.length;
}
}
setTimeout(type,100);
}
type();

// Skill Bar Animation
const bars=document.querySelectorAll(".progress div");

window.addEventListener("scroll",()=>{
bars.forEach(bar=>{
const top=bar.getBoundingClientRect().top;
if(top<window.innerHeight){
bar.style.width=bar.dataset.width+"%";
}
});
});

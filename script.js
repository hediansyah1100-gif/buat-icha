function go(id){
  document.querySelectorAll('.scr').forEach(function(s){s.classList.remove('on')});
  document.getElementById(id).classList.add('on');
  if(id==='s-menu'||id==='s-photos')petals();
}
function mk(box){
  var n=+box.dataset.n,cls=box.dataset.cls||'pola';
  for(var i=0;i<n;i++){
    var l=document.createElement('label');l.className='slot '+cls;
    l.innerHTML='<span>+ Foto '+(i+1)+'</span><input type="file" accept="image/*">';
    l.querySelector('input').onchange=function(e){
      var f=e.target.files[0];if(!f)return;
      var r=new FileReader(),lab=e.target.parentNode;
      r.onload=function(){var im=lab.querySelector('img')||lab.appendChild(document.createElement('img'));im.src=r.result;lab.classList.add('has')};
      r.readAsDataURL(f);
    };
    box.appendChild(l);
  }
}
var PH=["images/foto1.jpg", "images/foto2.jpg", "images/foto3.jpg", "images/foto4.jpg", "images/foto5.jpg", "images/foto6.jpg", "images/foto7.jpg", "images/foto8.jpg"];
document.querySelectorAll('[data-n]').forEach(function(b){
  mk(b);
  var ph=(b.dataset.ph||'').split(',');
  b.querySelectorAll('.slot').forEach(function(l,i){
    if(ph[i]===undefined||ph[i]==='')return;
    var im=document.createElement('img');im.src=PH[+ph[i]];l.appendChild(im);l.classList.add('has');
  });
});
function petals(){
  for(var i=0;i<14;i++){
    var p=document.createElement('div');p.className='petal';p.textContent=['🍓','💗','🌸'][i%3];
    p.style.left=Math.random()*100+'vw';p.style.animationDuration=(4+Math.random()*4)+'s';
    document.body.appendChild(p);setTimeout(function(x){x.remove()},8500,p);
  }
}
var playing=false,pr=0,iv;
var au=new Audio('new Audio('you.mp3')');au.loop=true;
au.onplay=function(){document.getElementById('pp').textContent='❚❚';clearInterval(iv);iv=setInterval(function(){document.getElementById('pb').style.width=(au.duration?au.currentTime/au.duration*100:0)+'%'},300)};
au.onpause=function(){document.getElementById('pp').textContent='▶';clearInterval(iv)};
function toggle(){
  if(!au.src){window.open('https://www.youtube.com/results?search_query=LANY+You','_blank');return}
  if(au.paused)au.play();else au.pause();
}
function pickSong(e){var f=e.target.files[0];if(!f)return;au.src=URL.createObjectURL(f);au.play()}
function openGift(){
  document.getElementById('g').classList.add('open');
  document.getElementById('m').classList.add('on');petals();
}

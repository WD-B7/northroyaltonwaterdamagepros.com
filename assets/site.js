(function(){
var b=document.querySelector('.menubtn'),n=document.getElementById('navlinks');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});}
})();

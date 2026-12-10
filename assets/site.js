(function(){var d=document.documentElement;if(!('IntersectionObserver' in window)){return}
var els=document.querySelectorAll('.reveal');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
els.forEach(function(el){io.observe(el)});
document.querySelectorAll('.menu .drop a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').removeAttribute('open')})});
})();

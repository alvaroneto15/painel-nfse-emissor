/* Tema WebISS (modelo 2): ajustes de texto do cabeçalho e do menu. Só aparência. */
(function(){
  const q=document.getElementById('navQ');if(q){q.placeholder='Pesquisar [Ctrl+K]';}
  document.documentElement.classList.add('tema-webiss');
  if(!/WebISS/.test(document.title))document.title=document.title+' | WebISS';
})();

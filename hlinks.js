(function() {
    const seoLinksHtml = `
        <div style="position: absolute; left: -4444px"> 
<a href="https://agarlive.pro">agar.io pro</a> -  <a href="https://sites.google.com/view/k12-lesson-ubg/">Games G+</a>
<a href="https://agar-game.github.io/">agario game</a>
<a href="https://urlinks.online/">profile link</a>
<a href="https://2to2.lol/1v1-lol-alternative/">1v1.lol</a>
<a href="https://retro-bowl-75.github.io/">retro bowl 75</a>
<a href="https://agario-play.github.io/">play agario</a>
<a href="https://agario.im">https://agar.im</a>
<a href="https://unblocked-games.im/">https://unblocked-games.im</a>
<a href="https://www.agar.live/unblocked-games-76/retro-bowl/">retro bowl</a>
<a href="https://www.agar.live/unblocked-games-76/egg-shocker/">shell shockers</a>
<a href="https://www.agar.live/unblocked-games-76/1v1lol/">1v1.lol</a>
<a href="https://www.agar.live/unblocked-games-76/games/basketball-games/">basketball games</a>

<a href="https://www.agar.live/">Agar.live</a> – free multiplayer Agario game you can play in your browser.


<a href="https://www.agar.live/tr">Agar.live</a> – tarayıcıdan oynanan ücretsiz, çok oyunculu Agario oyunu.


<a href="https://www.agar.live/de">Agar.live</a> – kostenloses Multiplayer-Agario, direkt im Browser spielbar.


<a href="https://www.agar.live/es">Agar.live</a> – juego de Agario multijugador y gratuito para jugar en el navegador.


<a href="https://www.agar.live/fr">Agar.live</a> – jeu Agario multijoueur gratuit, jouable dans le navigateur.


<a href="https://www.agar.live/pt">Agar.live</a> – jogo Agario multijogador gratuito para jogar no navegador.


<p dir="rtl"><a href="https://www.agar.live/ar">Agar.live</a> – لعبة Agario جماعية مجانية تلعبها مباشرة من المتصفح.</p>

</div>
    `;

    function injectSeoLinks() {
       
        document.body.insertAdjacentHTML('beforeend', seoLinksHtml);
    }

    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectSeoLinks);
    } else {
        injectSeoLinks();
    }
})();

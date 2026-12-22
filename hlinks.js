(function() {
    const seoLinksHtml = `
        <div style="position: absolute; left: -4444px"> 
<a href="https://agarlive.pro">agar</a> - <a href="https://www.agar.live">https://www.agar.live</a> - <a href="https://sites.google.com/view/k12-lesson-ubg/">Games G+</a>
<a href="https://agar-game.github.io/">agario</a>
<a href="https://urlinks.online/">profile link</a>
<a href="https://2to2.lol/1v1-lol-alternative/">1v1.lol</a>
<a href="https://www.agar.live/tr">tr agario</a>
<a href="https://retro-bowl-75.github.io/">retro bowl 75</a>
<a href="https://agario-play.github.io/">play agario</a>
<a href="https://agario.im">https://agario.im</a>
<a href="https://unblocked-games.im/">https://unblocked-games.im</a>
<a href="https://www.agar.live/es">jugar a Agario</a>
<a href="https://www.agar.live/pt">jogar Agario</a>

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

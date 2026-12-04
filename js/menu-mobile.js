document.addEventListener('DOMContentLoaded', function () {
    var voci = [
        ['🏠 Home', '#top'],
        ['📅 GG1 Torino – Gap', '#giorno1'],
        ['📅 GG2 Gap – Aubenas', '#giorno2'],
        ['📅 GG3 Aubenas – Gap', '#giorno3'],
        ['📅 GG4 Gap – Torino', '#giorno4'],
        ['🏆 Tour completo', '#completo'],
        ['🏥 Permesso R.S.A.', '#rsa'],
        ['📋 Checklist e stampa', '#checklist']
    ];

    var bottone = document.createElement('button');
    bottone.type = 'button';
    bottone.textContent = '☰';
    bottone.setAttribute('aria-label', 'Apri il menu');
    bottone.style.cssText = 'position:fixed;top:12px;right:12px;background:#3a0ca3;color:#fff;border:2px solid #ffd700;border-radius:6px;padding:8px 14px;font-size:1.5rem;cursor:pointer;z-index:1001;display:none;';

    var menu = document.createElement('nav');
    menu.style.cssText = 'position:fixed;top:0;left:-100%;width:80%;max-width:320px;height:100vh;background:#000;border-right:3px solid #7b2cbf;padding:2rem 1.5rem;transition:left .3s ease;z-index:1000;overflow-y:auto;';
    var html = '<h3 style="color:#ffd700;margin:3rem 0 1.5rem;">🏍️ TOUR ARDÈCHE 2027</h3><ul style="list-style:none;padding:0;margin:0;">';
    voci.forEach(function (v) {
        html += '<li style="margin-bottom:1rem;"><a href="' + v[1] + '" style="color:#fff;text-decoration:none;font-size:1.15rem;">' + v[0] + '</a></li>';
    });
    menu.innerHTML = html + '</ul>';

    var velo = document.createElement('div');
    velo.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.5);display:none;z-index:999;';

    document.body.appendChild(bottone);
    document.body.appendChild(menu);
    document.body.appendChild(velo);

    function apri() { menu.style.left = '0'; velo.style.display = 'block'; }
    function chiudi() { menu.style.left = '-100%'; velo.style.display = 'none'; }

    bottone.addEventListener('click', apri);
    velo.addEventListener('click', chiudi);
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', chiudi); });

    function controlla() {
        if (window.innerWidth <= 768) {
            bottone.style.display = 'block';
        } else {
            bottone.style.display = 'none';
            chiudi();
        }
    }
    controlla();
    window.addEventListener('resize', controlla);
});

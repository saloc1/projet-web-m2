const canvas = document.querySelector('.plan');
let objet_selctionne, decalageX, decalageY;

canvas.onpointerdown = event => {
    if(!event.target.classList.contains('meuble')) {
        return;
    };
    objet_selctionne = event.target;
    decalageX = event.offsetX;
    decalageY = event.offsetY;
    obejet_selctionne.setPointerCapture(event.pointerId);
}

canvas.onpointermove = event => {
    if (objet_selctionne) {
        const zone = canvas.getBoundingClientRect();
        const x = Math.max(0, Math.min(event.clientX - zone.left - decalageX, zone.width - objet_selctionne.offsetWidth));
        const y = Math.max(0, Math.min(event.clientY - zone.top - decalageY, zone.height - objet_selctionne.offsetHeight));
        objet_selctionne.style.left = `${x}px`;
        objet_selctionne.style.top = `${y}px`;
    }
}

canvas.onpointerup = event => {
    if (objet_selctionne) {
        objet_selctionne.releasePointerCapture(event.pointerId);
        objet_selctionne = null;
    }
}
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let korosal = document.querySelector('.korosal');
let items = document.querySelectorAll('.korosal .item');
let hitungItem = items.length;
let aktif = 1;
let lain1 = null;
let lain2 = null;

next.onclick = () => {
    korosal.classList.remove('prev');
    korosal.classList.add('next');
    aktif = aktif + 1 >= hitungItem ? 0 : aktif + 1;
    lain1 = aktif - 1 < 0 ? hitungItem - 1 : aktif - 1;
    lain2 = aktif + 1 >= hitungItem ? 0 : aktif + 1;
    ubahSlider();
}
prev.onclick = () => {
    korosal.classList.remove('next');
    korosal.classList.add('prev');
    aktif = aktif - 1 < 0 ? hitungItem - 1 : aktif - 1;
    lain1 = aktif + 1 >= hitungItem ? 0 : aktif + 1;
    lain2 = lain1 + 1 >= hitungItem ? 0 : lain1 + 1;  
    ubahSlider();
}
const ubahSlider = () => {
    let itemLamaAktif = document.querySelector('.korosal .item.active');
    if(itemLamaAktif) itemLamaAktif.classList.remove('active');

    let itemLamaLain1 = document.querySelector('.korosal .item.other_one');
    if(itemLamaLain1) itemLamaLain1.classList.remove('other_one');

    let itemLamaLain2 = document.querySelector('.korosal .item.other_two');
    if(itemLamaLain2) itemLamaLain2.classList.remove('other_two');

    items.forEach(e => {
        e.querySelector('.img img').style.animation = 'none';
        e.querySelector('.img figcaption').style.animation ='none';
        void e.offsetWidth;
        e.querySelector('.img img').style.animation = '';
        e.querySelector('.img figcaption').style.animation ='';
    })

    items[aktif].classList.add('active');
    items[lain1].classList.add('other_one');
    items[lain2].classList.add('other_two');

    clearInterval(autoPlay);
    autoPlay = setInterval(() => {
        next.click();
    }, 5000);
}

let autoPlay = setInterval(() => {
    next.click();
}, 5000);
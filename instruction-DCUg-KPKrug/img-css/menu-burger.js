document.addEventListener('DOMContentLoaded', function () {
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    const body = document.body;

    if (!burger || !menu) return;

    function setMenuState(isOpen) {
        menu.classList.toggle('active', isOpen);
        burger.classList.toggle('active', isOpen);
        body.classList.toggle('no-scroll', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    }

    burger.addEventListener('click', function () {
        setMenuState(!menu.classList.contains('active'));
    });

    menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenuState(false);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menu.classList.contains('active')) {
            setMenuState(false);
            burger.focus();
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1100 && menu.classList.contains('active')) {
            setMenuState(false);
        }
    });
});

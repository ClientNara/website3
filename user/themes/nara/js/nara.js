const menuButton = document.querySelector('.menu-toggle');

if (menuButton) {
    const menu = document.getElementById(menuButton.getAttribute('aria-controls'));
    const compact = window.matchMedia('(max-width: 52rem)');

    function setMenu(open) {
        menuButton.hidden = !compact.matches;
        menuButton.setAttribute('aria-expanded', String(compact.matches && open));
        menu.hidden = compact.matches && !open;
    }

    setMenu(false);
    compact.addEventListener('change', () => setMenu(false));
    menuButton.addEventListener('click', () => setMenu(menu.hidden));
    menu.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && compact.matches) {
            setMenu(false);
            menuButton.focus();
        }
    });
}

for (const group of document.querySelectorAll('[data-testimonials]')) {
    const quotes = [...group.querySelectorAll('[data-testimonial]')];
    const controls = group.querySelector('.testimonial-controls');

    if (controls) {
        let active = 0;
        const display = () => {
            quotes.forEach((quote, index) => {
                quote.hidden = index !== active;
            });
        };

        display();
        controls.hidden = false;
        group.setAttribute('aria-live', 'polite');
        for (const button of controls.querySelectorAll('button')) {
            button.addEventListener('click', () => {
                active = (active + Number(button.dataset.step) + quotes.length) % quotes.length;
                display();
            });
        }
    }
}

for (const topics of document.querySelectorAll('#knowledge .knowledge-topics')) {
    const visibleRows = 5;
    if (topics.children.length < visibleRows || !Element.prototype.animate || !window.ResizeObserver) {
        continue;
    }

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const playback = document.createElement('div');
    playback.className = 'knowledge-rotation';
    const viewport = document.createElement('div');
    viewport.className = 'knowledge-rotation__window';
    viewport.setAttribute('aria-hidden', 'true');
    const track = topics.cloneNode(true);
    for (const question of track.children) {
        const label = document.createElement('span');
        label.textContent = question.textContent;
        question.dataset.question = label.textContent;
        question.replaceChildren(label);
    }
    track.prepend(...Array.from(track.children).slice(-2));
    viewport.append(track);

    playback.append(viewport);
    topics.after(playback);
    topics.classList.add('knowledge-topics--original');

    let animation;
    let step = 0;

    function fitRows() {
        const first = track.firstElementChild;
        const second = first.nextElementSibling;
        const last = track.children[visibleRows - 1];
        step = second.offsetTop - first.offsetTop;
        viewport.style.height = `${last.offsetTop - first.offsetTop + last.offsetHeight}px`;
    }

    const observer = new ResizeObserver(fitRows);
    observer.observe(track);
    fitRows();

    window.setInterval(() => {
        if (!motion.matches || viewport.matches(':hover') || document.hidden || !step || animation) {
            return;
        }

        // With exactly five questions, also bring the departing question in from below.
        const first = track.firstElementChild;
        const spare = track.children.length === visibleRows ? first.cloneNode(true) : null;
        if (spare) {
            track.append(spare);
        }

        const timing = { duration: 460, easing: 'ease-in-out' };
        animation = track.animate([{ transform: 'none' }, { transform: `translateY(-${step}px)` }], timing);
        const rows = Array.from(track.children).slice(0, visibleRows + 1);
        const opacity = rows.map((row) => getComputedStyle(row).opacity);
        const currentLabel = rows[2].firstElementChild;
        const nextLabel = rows[3].firstElementChild;
        const large = getComputedStyle(currentLabel).fontSize;
        const small = getComputedStyle(nextLabel).fontSize;
        const effects = [
            ...rows.map((row, index) => row.animate([
                { opacity: opacity[index] },
                { opacity: opacity[index - 1] ?? 0 },
            ], timing)),
            currentLabel.animate([{ fontSize: large }, { fontSize: small }], timing),
            nextLabel.animate([{ fontSize: small }, { fontSize: large }], timing),
        ];

        animation.onfinish = () => {
            if (spare) {
                spare.remove();
            }
            track.append(first);
            animation.cancel();
            effects.forEach((effect) => effect.cancel());
            animation = undefined;
        };
    }, 3000);
}

const programOptions = document.getElementById('program-options');

if (programOptions) {
    function openLinkedProgram() {
        const program = document.getElementById(window.location.hash.slice(1));

        if (program?.matches('details.program-details') && programOptions.contains(program)) {
            program.open = true;
        }
    }

    openLinkedProgram();
    window.addEventListener('hashchange', openLinkedProgram);
}

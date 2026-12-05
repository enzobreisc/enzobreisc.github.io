export function followChapter(header: HTMLElement): void {
    const chapters = [...document.querySelectorAll<HTMLElement>('.chapter')];
    const links = [...header.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    let isScheduled = false;

    function update(): void {
        isScheduled = false;

        const edge = header.offsetHeight + 1;
        const below = chapters
            .filter((chapter) => chapter.getBoundingClientRect().top <= edge)
            .at(-1);
        // The last section is too short to ever reach the header.
        const isAtEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        const current = isAtEnd ? chapters.at(-1) : below;

        if (below) {
            const style = getComputedStyle(below);
            header.style.setProperty('--bar-background', style.backgroundColor);
        } else {
            header.style.removeProperty('--bar-background');
        }

        header.style.setProperty(
            '--bar-accent',
            current ? getComputedStyle(current).getPropertyValue('--brand-accent') : '',
        );

        for (const link of links) {
            if (current?.id && link.hash === `#${current.id}`) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        }
    }

    function schedule(): void {
        if (!isScheduled) {
            isScheduled = true;
            requestAnimationFrame(update);
        }
    }

    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    update();
}

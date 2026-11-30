// @ts-nocheck

/*
 * Reveal-on-scroll. Content ships visible (server render, no JS, crawlers,
 * reduced motion). Only once this action runs does the page opt in to hiding
 * below-the-fold sections until they scroll into view.
 */
const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function reveal(node, options = {}) {
    const { threshold = 0.15, once = true, disabled = false } = options;

    if (disabled || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
        node.classList.add('reveal-visible');
        return {};
    }

    // Anything already on screen when the page loads stays put; no entrance.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        node.classList.add('reveal-visible');
        if (once) {
            document.documentElement.classList.add('reveal-ready');
            return {};
        }
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                node.classList.add('reveal-visible');
                if (once) {
                    observer.unobserve(node);
                }
            }
            else if (!once) {
                node.classList.remove('reveal-visible');
            }
        });
    }, { threshold, rootMargin: '0px 0px -5% 0px' });

    observer.observe(node);

    return {
        destroy() {
            observer.disconnect();
        }
    };
}

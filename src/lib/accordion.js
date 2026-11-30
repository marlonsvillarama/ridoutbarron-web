/*
 * An eased accordion on top of native <details>. Without JavaScript the details still
 * open and close, and a shared `name` keeps one open at a time. With it, this action
 * animates the height (open 320 ms, close 240 ms, a quick start and a soft landing),
 * lets the answer rise into place, can be reversed mid-way, and closes the open sibling
 * in the same group as another opens, so the list moves as one.
 * Reduced motion: the native behaviour, instantly.
 *
 * Use: <details name="faq" use:accordion> <summary>…</summary> <div>…</div> </details>
 * The `name` is taken over by the action so the closing sibling can animate too.
 */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const OPEN_MS = 320;
const CLOSE_MS = 240;

/** group name → the controllers of the details in it */
const groups = new Map();

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function accordion(details) {
    const summary = details.querySelector('summary');
    const content = summary?.nextElementSibling;
    if (!summary || !content) return {};

    const group = details.getAttribute('name');
    if (group) details.removeAttribute('name');

    let anim = null;
    let closing = false;

    const closedHeight = () => summary.offsetHeight + (details.offsetHeight - details.clientHeight);

    const settle = () => {
        anim = null;
        details.style.height = '';
        details.style.overflow = '';
    };

    const run = (from, to, duration, done) => {
        anim?.cancel();
        details.style.overflow = 'hidden';
        const a = details.animate({ height: [`${from}px`, `${to}px`] }, { duration, easing: EASE });
        anim = a;
        a.onfinish = () => { if (anim !== a) return; done?.(); settle(); };
    };

    const setClosing = (on) => {
        closing = on;
        details.classList.toggle('is-closing', on);
    };

    const controller = {
        close() {
            if (!details.open || closing) return;
            const from = details.getBoundingClientRect().height;
            setClosing(true);
            run(from, closedHeight(), CLOSE_MS, () => {
                details.open = false;
                setClosing(false);
            });
        },
        closeNow() {
            anim?.cancel();
            settle();
            setClosing(false);
            details.open = false;
        }
    };

    const others = () => [...(groups.get(group) ?? [])].filter(c => c !== controller);

    const open = () => {
        const from = details.getBoundingClientRect().height;
        setClosing(false);
        details.open = true;
        run(from, details.scrollHeight, OPEN_MS);
        content.animate(
            [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
            { duration: OPEN_MS, easing: EASE }
        );
        others().forEach(c => c.close());
    };

    const onClick = (event) => {
        if (reduced()) {
            // native toggle, instantly, still one at a time
            if (!details.open) others().forEach(c => c.closeNow());
            return;
        }
        event.preventDefault();
        if (details.open && !closing) controller.close();
        else open();
    };

    if (group) {
        if (!groups.has(group)) groups.set(group, new Set());
        groups.get(group).add(controller);
    }
    summary.addEventListener('click', onClick);

    return {
        destroy() {
            summary.removeEventListener('click', onClick);
            anim?.cancel();
            if (group) {
                groups.get(group)?.delete(controller);
                details.setAttribute('name', group);
            }
        }
    };
}

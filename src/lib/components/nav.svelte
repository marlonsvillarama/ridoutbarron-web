<script>
    import { page } from "$app/state";
    import { afterNavigate } from "$app/navigation";
    import { office } from "#lib/office.js";

    let scrollY = $state(0);
    let mobileMenu = $state();

    /* Keep Tab inside the open menu; Escape is handled by the popover itself. */
    const trapFocus = (e) => {
        if (e.key !== 'Tab' || !mobileMenu?.matches(':popover-open')) return;
        const items = [...mobileMenu.querySelectorAll('a[href], button')];
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };

    afterNavigate(() => {
        if (mobileMenu && mobileMenu.matches(':popover-open')) {
            mobileMenu.hidePopover();
        }
    })
</script>

<svelte:window bind:scrollY />

<nav>
    <a class="call-mobile" href={office.phoneHref} aria-label="Call {office.phoneShort}">
        <i class="ph ph-phone" aria-hidden="true"></i>
    </a>
    <button type="button" class={[ 'menu', scrollY > 50 ? 'light' : '' ]} aria-label="Open menu" popovertarget="mobile-menu">
        <i class="menu ph ph-list" aria-hidden="true"></i>
    </button>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="mobile-menu" id="mobile-menu" popover bind:this={mobileMenu} onkeydown={trapFocus}>
        <button class="btn-mobile-menu-close" type="button" aria-label="Close menu" popovertarget="mobile-menu" popovertargetaction="hide">
            <i class="ph ph-x" aria-hidden="true"></i>
        </button>
        <a href="/"
            class:active={page.url.pathname === '/'}
            >Home</a>
        <a href="/expertise"
            class:active={page.url.pathname.startsWith('/expertise')}
            >Expertise</a>
        <!-- The practice areas are one tap away on /expertise; listing them here doubled the menu. -->
        <a href="/team"
            class:active={page.url.pathname.startsWith('/team')}
            >The Team</a>
        <a href="/guide"
            class:active={page.url.pathname.startsWith('/guide')}
            >Guide</a>
        <a href="/contact"
            class:active={page.url.pathname.startsWith('/contact')}
            >Contact Us</a>
        <a class="finder" href="/services" class:active={page.url.pathname.startsWith('/services')}>Find a lawyer</a>
        <a class="call" href={office.phoneHref}>
            <!-- <i class="ph ph-phone" aria-hidden="true"></i> -->
            Call {office.phoneShort}
        </a>
    </div>
    <ul>
        <li><a href="/" class:active={page.url.pathname === '/'} aria-current={page.url.pathname === '/' ? 'page' : undefined}>Home</a></li>
        <li><a href="/expertise" class:active={page.url.pathname.startsWith('/expertise')} aria-current={page.url.pathname.startsWith('/expertise') ? 'page' : undefined}>Expertise</a></li>
        <li><a href="/team" class:active={page.url.pathname.startsWith('/team')} aria-current={page.url.pathname.startsWith('/team') ? 'page' : undefined}>The Team</a></li>
        <li><a href="/guide" class:active={page.url.pathname.startsWith('/guide')} aria-current={page.url.pathname.startsWith('/guide') ? 'page' : undefined}>Guide</a></li>
        <li><a href="/contact" class:active={page.url.pathname.startsWith('/contact')} aria-current={page.url.pathname.startsWith('/contact') ? 'page' : undefined}>Contact Us</a></li>
    </ul>
    <!-- The questionnaire, one step from every page: outlined, so the menu's links still lead. -->
    <a class="finder" href="/services" class:active={page.url.pathname.startsWith('/services')}
        aria-current={page.url.pathname.startsWith('/services') ? 'page' : undefined}>Find a lawyer</a>
    <a class="phone" href={office.phoneHref}>
        <!-- <i class="ph ph-phone" aria-hidden="true"></i> -->
        <span>{office.phoneShort}</span>
    </a>
</nav>

<style>
    nav {
        display: none;
    }
    nav {
        display: flex;
        align-items: first baseline;
        gap: 1rem;
    }
    nav > button.menu {
        /* margin-top: -0.5rem; */
        /* border: 1px solid red; */
    }
    nav > button.menu > i {
        font-size: 1.75rem;
    }
    nav > ul {
        list-style-type: none;
        display: none;
        gap: 1rem;
    }
    nav > .call-mobile {
        display: grid;
        place-items: center;
        width: 2.75rem;
        height: 2.75rem;
        margin: -0.5rem 0;
        border-radius: 50%;
        border: 1px solid rgb(255 255 255 / 0.45);
        color: var(--white);
        font-size: 1.25rem;
        text-decoration: none;
        align-self: center;
    }
    nav > .call-mobile:hover { background-color: rgb(255 255 255 / 0.12); }
    @media (min-width: 72rem) {
        nav > .call-mobile { display: none; }
    }
    nav > .menu {
        background: transparent;
        border: 0;
        cursor: pointer;
        display: inline-block;
        padding: 0.5rem;
        margin: -0.5rem;
        /* color: var(--darkest); */
        color: var(--white);
        font-size: 1.25rem;
    }
    nav > .menu.light {
        color: var(--white);
    }

    @media (min-width: 72rem) {
        nav > ul {
            display: flex;
        }
        nav > .menu {
            display: none;
        }
    }
    nav > ul > li > a {
        border-radius: 3rem;
        color: var(--white);
        font-size: 0.875rem;
        padding: 0.5rem 1rem;
        text-decoration: none;
        transition: background-color 150ms ease;
    }
    nav > ul > li > :global(a.active) {
        background-color: var(--accent-ink);
    }
    nav > ul > li > a:not(.active):hover {
        background-color: var(--darker);
    }
    .phone,
    nav > .finder {
        display: none;
    }
    @media (min-width: 72rem) {
        nav > .finder {
            display: inline-flex;
            align-items: center;
            margin-left: 0.5rem;
            border: 1px solid var(--accent);
            border-radius: 3rem;
            color: var(--white);
            font: 500 0.875rem var(--font-default);
            padding: 0.4375rem 1rem;
            text-decoration: none;
            white-space: nowrap;
            transition: background-color 150ms ease, border-color 150ms ease;
        }
        nav > .finder:hover,
        nav > .finder.active {
            background-color: var(--accent-ink);
            border-color: var(--accent-ink);
        }
    }
    @media (min-width: 72rem) {
        .phone {
            display: flex;
            align-items: center;
            gap: 0.25rem;
            color: var(--white);
            margin-left: 1rem;
            text-decoration: none;
            border-radius: 3rem;
            padding: 0.5rem 0.75rem;
            transition: background-color 150ms ease;
        }
        .phone:hover {
            background-color: var(--darker);
        }
        .phone > .ph-phone {
            font-size: 1rem;
        }
        .phone > span {
            font: 500 0.875rem var(--font-default);
            color: var(--white);
        }
    }
    nav > .mobile-menu {
        border: 0;
        background-color: var(--darker);
        border-top: 3px solid var(--accent);
        /* Closed popovers keep the UA's display:none, so the menu is out of the
           tab order and the accessibility tree; display is animated discretely. */
        transform: translateX(100%);
        transition:
            transform 400ms cubic-bezier(0.16, 1, 0.3, 1),
            display 400ms allow-discrete,
            overlay 400ms allow-discrete;
        width: 100vw;
        inset: unset;
        right: 0;
        top: 0;
        height: 100dvh;
        flex-direction: column;
        padding-top: 1rem;
    }
    nav > .mobile-menu:popover-open {
        display: flex;
        transform: translateX(0);
    }
    @starting-style {
        nav > .mobile-menu:popover-open {
            transform: translateX(100%);
        }
    }
    @media (min-width: 72rem) {
        nav > .mobile-menu,
        nav > .mobile-menu:popover-open {
            display: none;
        }
    }
    nav > .mobile-menu::backdrop {
        background-color: var(--dark-bg-semi-light);
    }
    nav > .mobile-menu > .btn-mobile-menu-close {
        position: absolute;
        right: 0rem;
        top: 0;
        border: 0;
        background-color: transparent;
        color: var(--off-white);
        text-align: right;
        padding: 1rem 1.5rem;
        font-size: 1.5rem;
        display: flex;
        align-items: center;
        justify-content: end;
        gap: 0.5rem;
    }
    nav > .mobile-menu > a {
        background-color: transparent;
        color: var(--white);
        font: 400 1.5rem/1.2 var(--font-serif);
        padding: 1rem 2rem;
        text-decoration: none;
    }
    nav > .mobile-menu > a:first-of-type { margin-top: 3rem; }
    nav > .mobile-menu > a.active {
        color: var(--accent-on-dark);
    }
    /* the questionnaire: an outlined pill above the call button */
    nav > .mobile-menu > a.finder {
        display: flex;
        justify-content: center;
        margin: auto 2rem 0.75rem;
        padding: 1rem 1.5rem;
        border: 1px solid var(--accent);
        border-radius: 3rem;
        font: 600 1rem var(--font-default);
    }
    nav > .mobile-menu > a.finder.active { color: var(--white); background-color: var(--accent-ink); }
    nav > .mobile-menu > a.finder + a.call { margin-top: 0; }
    nav > .mobile-menu > a.call {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin: auto 2rem 2rem;
        padding: 1rem 1.5rem;
        border-radius: 3rem;
        background-color: var(--accent-ink);
        font: 600 1rem var(--font-default);
    }
    /* nav > .mobile-menu > a:not(:last-child) {
        border-bottom: 1px solid var(--accent-bg-lightest);
    } */
</style>
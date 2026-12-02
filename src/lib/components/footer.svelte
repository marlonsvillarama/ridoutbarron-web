<script>
// @ts-nocheck

    import { office } from '#lib/office.js';
    import { practiceAreas } from '#lib/expertise.js';
</script>

<footer>
    <div class="container split">
        <section class="logo">
            <!-- the header's wordmark, so the brand reads the same at both ends of the page -->
            <a class="wordmark" href="/" aria-label="Ridout Barron, home">
                <span class="name">ridout barron</span>
                <span class="tagline">Barristers &amp; Solicitors</span>
            </a>
            <p class="serves">
                Ridout Barron serves clients in Calgary, Red Deer, Lethbridge, Medicine Hat, Canmore, Okotoks, Airdrie, High River, Chestermere, Strathmore, Cochrane, and surrounding areas of southern Alberta.
            </p>
        </section>

        <section>
            <h2>Contact Us</h2>
            {@render officeDetails("clock", "Office Hours", `${office.days}<br/>${office.hours}`)}
            {@render officeDetails("map-pin", "Address", `${office.street}<br/>${office.city}`)}
            {@render officeDetails("phone", "Phone", `<a href="${office.phoneHref}">${office.phone}</a>`)}
            {@render officeDetails("printer", "Fax", office.fax)}
            {@render officeDetails("envelope", "Email", `<a href="${office.emailHref}">${office.email}</a>`)}
        </section>

        <section>
            <h2>Practice Areas</h2>
            <div class="links">
                {#each practiceAreas as area (area.id)}
                    <a href="/expertise/{area.id}">{area.label}</a>
                {/each}
            </div>
        </section>

        <!-- The guide's categories share the practice areas' names, so the footer lists the areas
             once and points to the guide as a whole. -->
        <section>
            <h2>Explore</h2>
            <div class="links">
                <a href="/team">Meet the team</a>
                <a href="/guide">Guides & Resources</a>
                <a href="/services">Find the right lawyer</a>
                <a href="/contact">Contact us</a>
            </div>
        </section>
        
        <section class="details">
            <div class="disclaimer">
                <h2>Disclaimer</h2>
                <p>
                    The information you obtain at this site is not, nor is it intended to be, legal advice.
                    You should consult a lawyer for advice regarding your individual situation.
                    We invite you to contact us and welcome your calls, letters, and electronic mail.
                    Contacting us does not create a lawyer-client relationship.
                    Please do not send any confidential information to us until such time as a lawyer-client relationship has been established.
                </p>
            </div>
        </section>
    </div>
    <div class="container bottom">
        <p>&copy;2026 Ridout Barron. All rights reserved.</p>
        <a href="/privacy">Privacy Policy</a>
    </div>
</footer>

{#snippet officeDetails(icon, title, text)}
<div class="contact-row">
    <i class="ph ph-{icon}" aria-hidden="true"></i>
    <div class="details">
        <span class="title">{title}</span>
        <p>{@html text}</p>
    </div>
</div>
{/snippet}

<style>
    footer {
        background-color: var(--darkest);
        padding: var(--section-space) 0;
        width: 100%;
        color: var(--white);
    }
    /* One text style for everything in the footer, one label style, one link style. */
    footer p {
        font-size: 0.9375rem;
        line-height: 1.6;
        color: var(--accent-lightest);
        text-wrap: pretty;
    }
    footer > .container {
        margin: 0 auto;
        display: flex;
        align-items: flex-start;
        flex-direction: column;
        gap: 3rem;
    }
    @media (min-width: 40rem) {
        footer > .container {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }
    @media (min-width: 60rem) {
        footer > .container {
            /* the contact column is widest, so the email address never breaks mid-word */
            grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr);
        }
    }
    footer > .container > * {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    /* The disclaimer runs the full width beneath the columns, in small type. */
    footer > .container > .details {
        grid-column: 1 / -1;
        padding-top: 2rem;
        border-top: 1px solid rgb(255 255 255 / 0.12);
    }
    footer > .container > .details h2 {
        border-bottom: 0;
        padding-bottom: 0;
        margin-bottom: 0.25rem;
        font-size: 0.9375rem;
    }
    footer > .container > .details p {
        font-size: 0.8125rem;
        color: var(--accent-lighter);
        max-width: 110ch;
    }
    /* the header's wordmark, with the firm's descriptor beneath */
    .wordmark {
        display: inline-flex;
        flex-direction: column;
        gap: 0.375rem;
        margin-bottom: 1rem;
        color: var(--white);
        text-decoration: none;
        width: max-content;
    }
    .wordmark > .name {
        position: relative;
        font: 400 2rem/1 var(--font-default);
        letter-spacing: -0.5px;
    }
    .wordmark > .name::before {
        content: "";
        position: absolute;
        width: 0.875rem;
        height: 3px;
        background-color: var(--accent);
        top: -0.5rem;
        left: 0.375rem;
    }
    .wordmark > .tagline {
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--accent-on-dark);
    }
    footer section h2 {
        font: 500 1.125rem/1.3 var(--font-default);
        color: var(--white);
        padding-bottom: 0.625rem;
        border-bottom: 2px solid var(--accent);
        margin-bottom: 0.75rem;
    }
    /* one line, not a grid row like the columns above */
    footer > .container.bottom {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0.5rem 1.5rem;
        margin: 1.5rem auto 0;
    }
    footer > .bottom > p,
    footer > .bottom > a {
        font-size: 0.8125rem;
        color: var(--accent-lighter);
    }
    footer > .bottom > a {
        text-decoration-color: var(--accent);
        text-underline-offset: 0.25em;
    }
    footer > .bottom > a:hover { color: var(--white); }
    footer .contact-row {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 0.75rem;
    }
    footer .contact-row > i {
        margin-top: 0.25rem;
        color: var(--accent-on-dark);
    }
    footer .contact-row > .details {
        display: grid;
        gap: 0.125rem;
    }
    footer .contact-row > .details > .title {
        font-size: 0.8125rem;
        font-weight: 500;
        color: var(--accent-lighter);
    }
    footer .contact-row > .details > p > :global(a) {
        color: var(--off-white);
        text-decoration-color: var(--accent);
        text-underline-offset: 0.25rem;
        overflow-wrap: anywhere;
    }
    footer .contact-row > .details > p > :global(a:hover) {
        color: var(--accent-on-dark);
    }
    footer section > .links {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    footer section > .links > a {
        color: var(--off-white);
        font-size: 0.9375rem;
        line-height: 1.6;
        padding: 0.375rem 0;
        margin: -0.375rem 0;
        text-decoration-color: var(--accent);
        text-underline-offset: 0.25rem;
        width: max-content;
    }
    footer section > .links > a:hover {
        color: var(--accent-on-dark);
        /* text-decoration: underline; */
    }
</style>

<script>
    import Hero from "#lib/components/hero.svelte";
    import { office } from "#lib/office.js";

    /*
     * The firm's privacy policy, carried over word for word from the previous site
     * (ridoutbarron.com/privacy, effective September 14, 2015). The wording is the firm's;
     * change it only with their approval. The run-in labels (User-supplied information,
     * Web server logs…) stay as bold run-ins, as in the original.
     */
    const sections = [
        { id: 'collection', title: 'What personal information is collected through this website and how is it used?' },
        { id: 'protection', title: 'How is personal information protected?' },
        { id: 'access', title: 'Who has access to the information?' },
        { id: 'choices', title: 'How can I correct, amend or delete my personal information and/or opt out of future communications?' }
    ];
</script>

<svelte:head>
    <title>Privacy Policy | Ridout Barron</title>
    <meta name="description" content="How Ridout Barron collects, uses and protects information from visitors to this website." />
</svelte:head>

<Hero
    title={['Privacy Policy']}
    blurb="Effective September 14, 2015"
    media="ground"
    short
    actions={false}
/>

<div class="page-main container policy">
    <div class="layout">
        <nav class="toc" aria-labelledby="toc-heading">
            <h2 id="toc-heading">On this page</h2>
            <ol>
                {#each sections as section (section.id)}
                    <li><a href="#{section.id}">{section.title}</a></li>
                {/each}
            </ol>
        </nav>

        <article>
            <p class="lead">This privacy policy applies to information collected online from users of this website. In this policy, you can learn what kind of information we collect, when and how we might use that information, how we protect the information, and the choices you have with respect to your personal information.</p>

            <section id="collection" aria-labelledby="collection-heading">
                <h2 id="collection-heading">{sections[0].title}</h2>
                <p>We collect information about our users in three ways: directly from the user, from our Web server logs and through cookies. We use the information primarily to provide you with a personalized Internet experience that delivers the information, resources, and services that are most relevant and helpful to you. We don’t share any of the information you provide with others, unless we say so in this Privacy Policy, or when we believe in good faith that the law requires it.</p>

                <p><strong>User-supplied information:</strong> If you fill out the “contact” form on this website, we will ask you to provide some personal information (such as e-mail address, name, phone number and state). We only require that you provide an e-mail address on the contact form. Further, if chat is available through this site, you may be asked to provide information if you participate in an online chat. Please do not submit any confidential, proprietary or sensitive personally identifiable information (e.g. Social Security Number; date of birth; drivers license number; or credit card, bank account or other financial information) (collectively, “Sensitive Information”). If you submit any Sensitive Information, you do so at your own risk and we will not be liable to you or responsible for consequences of your submission.</p>
                <p>Information that you provide to us through the contact form or an online chat will be used so that we may respond to your inquiry. We may also use information you provide to us to communicate with you in the future. If you do not wish to receive such communications, you may opt out (unsubscribe) as described below.</p>

                <p><strong>Web server logs:</strong> When you visit our website, we may track information about your visit and store that information in web server logs, which are records of the activities on our sites. The servers automatically capture and save the information electronically. Examples of the information we may collect include:</p>
                <ul>
                    <li>your unique Internet protocol address;</li>
                    <li>the name of your unique Internet service provider;</li>
                    <li>the town/city, county/state and country from which you access our website;</li>
                    <li>the kind of browser or computer you use;</li>
                    <li>the number of links you click within the site;</li>
                    <li>the date and time of your visit;</li>
                    <li>the web page from which you arrived to our site;</li>
                    <li>the pages you viewed on the site; and</li>
                    <li>certain searches/queries that you conducted via our website(s).</li>
                </ul>
                <p>The information we collect in web server logs helps us administer the site, analyze its usage, protect the website and its content from inappropriate use and improve the user’s experience.</p>

                <p><strong>Cookies:</strong> In order to offer and provide a customized and personal service, our websites and applications may use cookies and similar technologies to store and help track information about you. Cookies are simply small pieces of data that are sent to your browser from a Web server and stored on your computer’s hard drive. We use cookies to help remind us who you are and to help you navigate our sites during your visits. Cookies also can tell us where visitors go on a website and allow us to save preferences for you so you won’t have to re-enter them each time you visit. The use of cookies is relatively standard. Most Internet browsers are initially set up to accept cookies, but you can use your browser to either notify you when you receive a cookie or to disable cookies.</p>
                <p>If you wish to disable cookies from this site, you can do so using your browser. You should understand that some features of many sites may not function properly if you don’t accept cookies. For more information about using browsers to manage cookies, please see <a href="http://www.allaboutcookies.org/manage-cookies/" target="_blank" rel="noopener noreferrer">All About Cookies</a>. You can also refuse to accept Flash cookies from this website using <a href="http://www.adobe.com/devnet/security.html" target="_blank" rel="noopener noreferrer">Adobe’s Flash management tools</a>. You can opt out of Google’s use of cookies by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google’s Ad Settings</a>.</p>
                <p>By visiting this website, you consent to the use of cookies and similar technologies in accordance with this Privacy Statement.</p>

                <p><strong>Third-party Services:</strong> We may use services hosted by third parties, including Adobe Site Catalyst, to assist in providing our services and to help us understand the use of our site by our visitors. These services may collect information sent by your browser as part of a web page request, including your IP address or cookies. If these third-party services collect information, they do so anonymously and in the aggregate to provide information helpful to us such as website trends, without identifying individual visitors.</p>
                <p>In addition, we may use services provided by third parties to display relevant content, products, services and advertising to you. These third parties may use cookies, web beacons and similar technologies to collect or receive information from this website and elsewhere on the internet. They may then use that information to provide measurement services so we can understand your interests and retarget advertisements based on your previous visits to this website. Please keep in mind that we do not share your personal information with any third-party advertiser, ad server or ad network.</p>
                <p>You may be able to opt-out of the collection and use of information for ad targeting by some third parties by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info/choices</a>. You can opt out of Google’s use of cookies by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google’s Ad Settings</a>. You can visit this <a href="http://www.networkadvertising.org/choices/" target="_blank" rel="noopener noreferrer">page</a> to opt out of AdRoll’s and their partners’ targeted advertising. Please see “Cookies” in the section above for more information on how you can control the use of cookies on your computer.</p>

                <p><strong>California Do Not Track:</strong> Our web services do not alter, change, or respond upon receiving Do Not Track (DNT) requests or signals in browsers. As described in more detail above, we track user activity using web server logs, cookies and similar technologies. Information collected in web server logs helps us analyze website usage and improve the user’s experience. Cookies allow us to offer you a customized experience and present relevant advertising to you.</p>
            </section>

            <section id="protection" aria-labelledby="protection-heading">
                <h2 id="protection-heading">{sections[1].title}</h2>
                <p>We take certain appropriate security measures to help protect your personal information from accidental loss and from unauthorized access, use or disclosure. However, we cannot guarantee that unauthorized persons will always be unable to defeat our security measures.</p>
            </section>

            <section id="access" aria-labelledby="access-heading">
                <h2 id="access-heading">{sections[2].title}</h2>
                <p>We will not sell, rent, or lease mailing lists or other user data to others, and we will not make your personal information available to any unaffiliated parties, except as follows:</p>
                <ul>
                    <li>to agents, website vendors and/or contractors who may use it on our behalf or in connection with their relationship with us;</li>
                    <li>if we are unable to assist with your matter, but know an unaffiliated attorney or firm that may be able to help you, we may refer you and share information you provided us with that party; and</li>
                    <li>as required by law, in a matter of public safety or policy, as needed in connection with the transfer of our business assets (for example, if we are acquired by another firm or if we are liquidated during bankruptcy proceedings), or if we believe in good faith that sharing the data is necessary to protect our rights or property.</li>
                </ul>
            </section>

            <section id="choices" aria-labelledby="choices-heading">
                <h2 id="choices-heading">{sections[3].title}</h2>
                <p>You may opt out of any future contacts from us at any time. Contact us via the phone number, contact form or mailing address on our website at any time to:</p>
                <ul>
                    <li>see what data we have about you, if any;</li>
                    <li>change/correct any data we have about you;</li>
                    <li>ask us to delete any data we have about you; and/or</li>
                    <li>opt out of future communications from us.</li>
                </ul>
                <p>If you have any additional questions or concerns about this privacy policy, please contact us via the phone number, contact form or mailing address listed on this website. If our information practices change in a significant way, we will post the policy changes here.</p>
                <p class="effective">Effective September 14, 2015</p>
            </section>

            <!-- The three ways the policy names (phone, contact form, mailing address), in one place. -->
            <aside class="reach" aria-labelledby="reach-heading">
                <h2 id="reach-heading">Contact us about your information</h2>
                <dl>
                    <div>
                        <dt><i class="ph ph-phone" aria-hidden="true"></i>Phone</dt>
                        <dd><a href={office.phoneHref}>{office.phoneShort}</a></dd>
                    </div>
                    <div>
                        <dt><i class="ph ph-envelope-simple" aria-hidden="true"></i>Contact form</dt>
                        <dd><a href="/contact">Send us a message</a></dd>
                    </div>
                    <div>
                        <dt><i class="ph ph-map-pin" aria-hidden="true"></i>Mailing address</dt>
                        <dd>Ridout Barron<br />{office.street}<br />{office.city}</dd>
                    </div>
                </dl>
            </aside>
        </article>
    </div>
</div>

<style>
    .policy {
        margin: 0 auto;
        padding: var(--section-space) 0;
    }
    /* Contents beside the text on wide screens, the pair centred; stacked above it otherwise. */
    .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 2.5rem;
    }
    @media (min-width: 64rem) {
        .layout {
            grid-template-columns: minmax(0, 17rem) minmax(0, 42rem);
            justify-content: center;
            gap: clamp(3rem, 5vw, 5rem);
            align-items: start;
        }
        .toc {
            position: sticky;
            top: 7rem;
        }
    }

    /* The contents list: the site's open sidebar panel (a gold rule, a serif heading). */
    .toc {
        border-top: 2px solid var(--accent);
        padding-top: 1.5rem;
    }
    .toc h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 0.75rem;
    }
    .toc ol {
        list-style: none;
        display: grid;
    }
    .toc li + li { border-top: 1px solid var(--accent-lightest); }
    .toc a {
        display: block;
        padding: 0.75rem 0;
        color: var(--darker);
        font-size: 0.9375rem;
        line-height: 1.45;
        text-decoration: none;
        text-wrap: pretty;
        transition: color 150ms ease;
    }
    .toc a:hover {
        color: var(--accent-ink);
        text-decoration: underline;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.25em;
    }

    /* The policy itself: one reading measure, generous leading. */
    article {
        display: grid;
        gap: 3rem;
    }
    .lead {
        font: 400 clamp(1.1875rem, 1.6vw, 1.3125rem)/1.6 var(--font-serif);
        color: var(--darkest);
        text-wrap: pretty;
    }
    section {
        display: grid;
        gap: 1rem;
        scroll-margin-top: 6.5rem;
    }
    section h2 {
        font: 500 clamp(1.375rem, 2.2vw, 1.75rem)/1.3 var(--font-serif);
        letter-spacing: -0.01em;
        color: var(--darkest);
        text-wrap: balance;
        padding-top: 1.5rem;
        border-top: 1px solid var(--accent-lighter);
        margin-bottom: 0.25rem;
    }
    section p,
    section li {
        color: var(--darker);
        font-size: 1.0625rem;
        line-height: 1.75;
    }
    section p > strong { color: var(--darkest); font-weight: 600; }
    section ul {
        display: grid;
        gap: 0.375rem;
        padding-left: 1.25rem;
    }
    section li::marker { color: var(--accent); }
    section a {
        color: var(--accent-ink);
        font-weight: 500;
        text-decoration-color: var(--accent-lighter);
        text-underline-offset: 0.2em;
        overflow-wrap: anywhere;
    }
    section a:hover { text-decoration-color: currentColor; }
    .effective {
        margin-top: 0.5rem;
        font-size: 0.9375rem !important;
        color: var(--text-muted) !important;
    }

    /* The three ways to reach the firm that the policy names, set out plainly at its end. */
    .reach {
        background-color: var(--off-white);
        border: 1px solid var(--accent-lightest);
        border-radius: 1rem;
        padding: clamp(1.5rem, 3vw, 2rem);
    }
    .reach h2 {
        font: 500 1.375rem/1.3 var(--font-serif);
        color: var(--darkest);
        margin-bottom: 1.25rem;
    }
    .reach dl {
        display: grid;
        gap: 1.25rem;
    }
    @media (min-width: 40rem) {
        .reach dl { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    .reach dt {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--text-muted);
    }
    .reach dt i { color: var(--accent-ink); font-size: 1.125rem; }
    .reach dd {
        margin-top: 0.25rem;
        color: var(--darkest);
        line-height: 1.55;
    }
    .reach dd a {
        color: var(--accent-ink);
        font-weight: 600;
        text-underline-offset: 0.2em;
    }

    @media (prefers-reduced-motion: reduce) {
        .toc a { transition: none; }
    }
</style>

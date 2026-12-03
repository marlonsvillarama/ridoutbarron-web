<script>
    import Hero from "#lib/components/hero.svelte";
    import PracticeCards from "#lib/components/home/practice-cards.svelte";
    import Lawyers from "#lib/components/home/lawyers.svelte";
    import Chapters from "#lib/components/home/chapters.svelte";
    import Quotes from "#lib/components/home/quotes.svelte";
    import Faq from "#lib/components/home/faq.svelte";
    import Closing from "#lib/components/home/closing.svelte";
</script>

<svelte:head>
    <title>Ridout Barron | Calgary law firm for families and businesses</title>
    <meta name="page-type" content="service" />
    <meta name="site-kind" content="other" />
</svelte:head>

<Hero
    title={['Calgary law firm for families and businesses']}
    blurb="Wills and estates, real estate, corporate work and litigation, in Calgary since 1913. You work directly with the lawyer handling your file."
    callLabel="Call"
    media="image"
    image={{
        src: '/images/team/team_bw-1920.webp',
        srcset: '/images/team/team_bw-960.webp 960w, /images/team/team_bw-1920.webp 1920w',
        alt: 'Lillian Howard, Jacqueline Barron and Peter Ridout of Ridout Barron',
        position: '50% 30%'
    }}
/>

<div class="page-main home v2">
    <PracticeCards />
    <Lawyers />
</div>

<!-- Full width: the history holds on screen as the page scrolls. -->
<Chapters />

<div class="page-main home v2">
    <Quotes />
    <Faq start more={{ text: 'Not sure who you need? Answer a few questions and we’ll point you to the right person.', label: 'Find the right lawyer', href: '/services', button: true }} />
    <Closing
        title="Start with a message or a phone call"
        text="Send a few lines about what’s happening and a member of our team will be in touch shortly."
    />
</div>

<!-- Type, buttons and section heights for the redesigned pages: static/styles/v2.css -->

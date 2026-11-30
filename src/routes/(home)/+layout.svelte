<script>
	import Header from "#lib/components/header.svelte";
    import Footer from "#lib/components/footer.svelte";
	let { children } = $props();
</script>

<Header />

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

<Footer />

<style>
	#main-content:focus { outline: none; }
</style>

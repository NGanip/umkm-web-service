<script lang="ts">
	import { buildWhatsAppLink } from '$lib/utils.js';
	import config from '../data/site-config.js';

	let waNumber = import.meta.env.VITE_WA_NUMBER;
	let waMessage = 'Halo, saya ingin pesan website untuk UMKM saya';
	let waLink = $derived(
		waNumber ? buildWhatsAppLink(waNumber, waMessage) : 'https://wa.me/'
	);
</script>

<section class="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white">
	<!-- Decorative pattern -->
	<div class="absolute inset-0 opacity-10">
		<div class="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
		<div class="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
	</div>

	<div class="relative max-w-5xl mx-auto px-4 py-20 md:py-32 text-center">
		<!-- Trust badge -->
		<div class="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-6">
			<span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
			<span>Menerima pesanan sekarang</span>
		</div>

		<h1 class="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
			{config.tagline}
		</h1>

		<p class="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto mb-8">
			{config.subheadline}
		</p>

		<!-- CTA buttons -->
		<div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
			<a
				href="/order"
				class="inline-flex items-center gap-2 bg-white text-emerald-700 font-semibold px-8 py-4 rounded-xl text-lg hover:bg-emerald-50 transition shadow-lg shadow-emerald-900/20"
			>
				🛒 Pesan Sekarang
			</a>
			<a
				href="#pricing"
				class="inline-flex items-center gap-2 border-2 border-white/30 text-white font-medium px-8 py-4 rounded-xl text-lg hover:bg-white/10 transition"
			>
				Lihat Harga
			</a>
		</div>

		<!-- Trust signals -->
		<div class="mt-12 flex flex-wrap justify-center gap-6 text-sm text-emerald-200">
			<div class="flex items-center gap-2">
				<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
				<span>Dibuat oleh developer berpengalaman</span>
			</div>
			<div class="flex items-center gap-2">
				<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
				<span>Pembayaran aman via QRIS</span>
			</div>
			<div class="flex items-center gap-2">
				<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
				<span>Jadi dalam 1-3 hari</span>
			</div>
		</div>
	</div>
</section>

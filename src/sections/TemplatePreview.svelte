<script lang="ts">
	import config from '../data/site-config.js';

	const template = config.templates[0];
</script>

<section id="template" class="py-16 md:py-24 bg-gray-50">
	<div class="max-w-5xl mx-auto px-4">
		<div class="text-center mb-12">
			<h2 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
				Template yang Tersedia
			</h2>
			<p class="text-gray-600 max-w-xl mx-none">
				Template dirancang khusus untuk bisnis F&B — warung makan, kafe, dan UMKM kuliner lainnya.
			</p>
		</div>

		<div class="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
			<!-- Template preview mockup -->
			<div class="bg-gradient-to-br from-orange-500 to-red-600 p-8 md:p-12 text-white text-center">
				<div class="inline-block bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm mb-4">
					{template.category}
				</div>
				<h3 class="text-3xl md:text-4xl font-bold mb-2">{template.name}</h3>
				<p class="text-orange-100">Template F&B Premium</p>

				<!-- Fake browser mockup -->
				<div class="mt-8 mx-auto max-w-md bg-gray-900 rounded-t-xl overflow-hidden shadow-2xl">
					<div class="flex items-center gap-2 px-4 py-2 bg-gray-800">
						<div class="flex gap-1.5">
							<div class="w-3 h-3 rounded-full bg-red-500"></div>
							<div class="w-3 h-3 rounded-full bg-yellow-500"></div>
							<div class="w-3 h-3 rounded-full bg-green-500"></div>
						</div>
						<div class="flex-1 bg-gray-700 rounded px-3 py-1 text-xs text-gray-400 ml-2">
							warung-makan.com
						</div>
					</div>
					<div class="bg-gradient-to-b from-orange-400 to-orange-600 p-6 text-left">
						<p class="text-xs text-orange-200 mb-1">WARUNG MAKAN</p>
						<p class="text-lg font-bold mb-3">Makanan Enak, Harga Bersahabat</p>
						<div class="grid grid-cols-2 gap-2 mt-4">
							<div class="bg-white/20 rounded p-2 text-center text-xs">🍛 Nasi Goreng</div>
							<div class="bg-white/20 rounded p-2 text-center text-xs">🍜 Mie Ayam</div>
							<div class="bg-white/20 rounded p-2 text-center text-xs">🥤 Es Teh</div>
							<div class="bg-white/20 rounded p-2 text-center text-xs">🍢 Sate</div>
						</div>
						<div class="mt-4 inline-block bg-green-500 text-white px-4 py-2 rounded-lg text-sm">
							📱 Pesan via WhatsApp
						</div>
					</div>
				</div>
			</div>

			<!-- Features list -->
			<div class="p-6 md:p-8">
				<h4 class="font-semibold text-gray-900 mb-4">Fitur Template:</h4>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
					{#each template.features as feature}
						<div class="flex items-start gap-3">
							<svg class="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
								<path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
							</svg>
							<span class="text-gray-700">{feature}</span>
						</div>
					{/each}
				</div>

				<div class="mt-6 text-center">
					<a
						href="/order"
						class="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-emerald-700 transition"
					>
						Pilih Template Ini
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<script lang="ts">
	const portfolioItems = [
		{
			name: 'HalalinProdukmu',
			description: 'Biro jasa sertifikasi halal UMKM',
			url: 'https://halalin-produkmu.vercel.app',
			category: 'Jasa'
		}
	];
</script>

<section id="portfolio" class="py-16 md:py-24 bg-white">
	<div class="max-w-5xl mx-auto px-4">
		<div class="text-center mb-12">
			<h2 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
				Portofolio Kami
			</h2>
			<p class="text-gray-600 max-w-xl mx-auto">
				Beberapa project yang sudah kami bangun. Website UMKM Anda selanjutnya.
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each portfolioItems as item}
				<a
					href={item.url}
					target="_blank"
					rel="noopener"
					class="group block bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition"
				>
					<!-- Fake browser preview -->
					<div class="bg-gray-800 p-3">
						<div class="flex items-center gap-2 mb-3">
							<div class="flex gap-1.5">
								<div class="w-2.5 h-2.5 rounded-full bg-red-500"></div>
								<div class="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
								<div class="w-2.5 h-2.5 rounded-full bg-green-500"></div>
							</div>
							<div class="bg-gray-700 rounded px-2 py-0.5 text-xs text-gray-400 flex-1 truncate">
								{item.url.replace('https://', '')}
							</div>
						</div>
						<div class="h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
							<span class="text-white text-lg font-semibold">{item.name}</span>
						</div>
					</div>
					<div class="p-5">
						<div class="text-xs text-emerald-600 font-medium mb-1">{item.category}</div>
						<h3 class="font-bold text-gray-900 group-hover:text-emerald-600 transition">{item.name}</h3>
						<p class="text-sm text-gray-500 mt-1">{item.description}</p>
					</div>
				</a>
			{/each}

			<!-- Placeholder for next project -->
			<div class="flex flex-col items-center justify-center bg-emerald-50 rounded-2xl border-2 border-dashed border-emerald-200 p-8 text-center">
				<div class="text-4xl mb-3">🚀</div>
				<h3 class="font-bold text-gray-900 mb-2">Website Anda Di Sini</h3>
				<p class="text-sm text-gray-500 mb-4">Jadilah customer pertama dan tampil di portofolio kami</p>
				<a
					href="/order"
					class="text-emerald-600 font-semibold hover:text-emerald-700 transition"
				>
					Pesan Sekarang →
				</a>
			</div>
		</div>
	</div>
</section>

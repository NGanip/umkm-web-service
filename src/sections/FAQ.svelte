<script lang="ts">
	import config from '../data/site-config.js';
	let { faq } = config;

	let openIndex = $state<number | null>(null);

	function toggle(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section id="faq" class="py-16 md:py-24 bg-gray-50">
	<div class="max-w-3xl mx-auto px-4">
		<div class="text-center mb-12">
			<h2 class="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
				Pertanyaan yang Sering Ditanyakan
			</h2>
			<p class="text-gray-600">
				Punya pertanyaan lain? Langsung chat kami via WhatsApp.
			</p>
		</div>

		<div class="space-y-3">
			{#each faq as item, index}
				<div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
					<button
						class="w-full flex items-center justify-between p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition"
						onclick={() => toggle(index)}
					>
						<span>{item.question}</span>
						<svg
							class="w-5 h-5 text-gray-400 transition-transform {openIndex === index ? 'rotate-180' : ''}"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
						</svg>
					</button>
					{#if openIndex === index}
						<div class="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
							{item.answer}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>

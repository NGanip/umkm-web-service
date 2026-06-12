<script lang="ts">
	import { goto } from '$app/navigation';

	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function login() {
		loading = true;
		error = '';

		try {
			const response = await fetch('/api/admin', {
				method: 'GET',
				headers: {
					Authorization: `Bearer ${password}`
				}
			});

			if (response.ok) {
				// Store password in sessionStorage for subsequent requests
				sessionStorage.setItem('adminPassword', password);
				goto('/admin');
			} else {
				error = 'Password salah';
			}
		} catch {
			error = 'Gagal login. Coba lagi.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Admin Login — DigitalkanUsahamu</title>
</svelte:head>

<div class="min-h-screen bg-gray-100 flex items-center justify-center px-4">
	<div class="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
		<div class="text-center mb-8">
			<div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
				<svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
				</svg>
			</div>
			<h1 class="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
			<p class="text-gray-500 mt-1">Masukkan password untuk melanjutkan</p>
		</div>

		{#if error}
			<div class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-4 text-sm">
				{error}
			</div>
		{/if}

		<form
			onsubmit={(e) => {
				e.preventDefault();
				login();
			}}
		>
			<input
				type="password"
				bind:value={password}
				placeholder="Password admin"
				class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition mb-4"
				autofocus
			/>
			<button
				type="submit"
				disabled={loading || !password}
				class="w-full bg-emerald-600 text-white font-semibold py-3 rounded-xl hover:bg-emerald-700 transition disabled:opacity-50"
			>
				{loading ? 'Memproses...' : 'Masuk'}
			</button>
		</form>

		<a href="/" class="block text-center text-sm text-gray-500 mt-6 hover:text-gray-700">
			← Kembali ke Beranda
		</a>
	</div>
</div>

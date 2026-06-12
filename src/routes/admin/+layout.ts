import { browser } from '$app/environment';
import { goto } from '$app/navigation';

export async function load() {
	if (browser) {
		const password = sessionStorage.getItem('adminPassword');
		if (!password) {
			goto('/admin/login');
			return;
		}
	}
}

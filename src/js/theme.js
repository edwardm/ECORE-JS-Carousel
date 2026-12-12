const KEY = 'portfolio-theme';
const root = document.documentElement;
const button = document.querySelector('.theme-toggle');

const read = () => {
	try {
		const stored = localStorage.getItem(KEY);
		return stored === 'dark' || stored === 'light' ? stored : null;
	} catch {
		return null;
	}
};

const sync = () => {
	if (!button) return;
	button.hidden = false;
	button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
};

root.dataset.theme = read() ?? 'dark';
sync();

button?.addEventListener('click', () => {
	const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
	root.dataset.theme = theme;
	sync();
	try {
		localStorage.setItem(KEY, theme);
	} catch (error) {
		console.error('Could not save the theme preference.', error);
	}
});

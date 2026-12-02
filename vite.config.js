import { defineConfig } from 'vite';

export default defineConfig({
	root: 'src',
	base: './',
	build: {
		outDir: '../dist',
		emptyOutDir: true,
		sourcemap: true
	},
	css: {
		preprocessorOptions: {
			scss: { silenceDeprecations: ['import'] }
		}
	}
});

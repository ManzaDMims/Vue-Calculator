export default {
  name: "vue-calculator",
  version: "1.0.0",
  private: true,
  type: "module",
  scripts: {
	dev: "vite",
	build: "vite build",
	preview: "vite preview",
	cli: "node cli/cli.js"
  },
  dependencies: {
	vue: "^3.4.0"
  },
  devDependencies: {
	"@vitejs/plugin-vue": "^5.0.0",
	vite: "^5.0.0"
  }
};
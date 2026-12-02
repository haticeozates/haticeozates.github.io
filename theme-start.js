let preference;
try { preference = localStorage.getItem('hatice-portfolio-theme'); } catch { /* Browser default below. */ }
document.documentElement.dataset.theme = ['light', 'dark'].includes(preference) ? preference : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

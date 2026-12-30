(function () {
  try {
    var saved = localStorage.getItem('gd-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = saved || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();

function toggleTheme() {
  var root = document.documentElement;
  var isDark = root.classList.toggle('dark');
  try {
    localStorage.setItem('gd-theme', isDark ? 'dark' : 'light');
  } catch (e) {}
}

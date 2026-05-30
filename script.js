// ============ DARK MODE / LIGHT MODE ============

// Obtém o botão de toggle do tema
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;
const bodyElement = document.body;

// Chave para armazenar a preferência no localStorage
const THEME_KEY = 'theme-preference';

// Define o tema inicial baseado na preferência salva ou preferência do sistema
function initializeTheme() {
    // Verifica se há preferência salva no localStorage
    const savedTheme = localStorage.getItem(THEME_KEY);
    
    if (savedTheme) {
        // Usa a preferência salva
        applyTheme(savedTheme);
    } else {
        // Verifica a preferência do sistema operacional
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = prefersDark ? 'dark' : 'light';
        applyTheme(theme);
    }
}

// Aplica o tema ao documento
function applyTheme(theme) {
    if (theme === 'dark') {
        bodyElement.classList.add('dark-mode');
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️'; // Sol para indicar que pode mudar para light
        localStorage.setItem(THEME_KEY, 'dark');
    } else {
        bodyElement.classList.remove('dark-mode');
        htmlElement.setAttribute('data-theme', 'light');
        themeIcon.textContent = '🌙'; // Lua para indicar que pode mudar para dark
        localStorage.setItem(THEME_KEY, 'light');
    }
}

// Alterna entre dark e light mode
function toggleTheme() {
    const isDarkMode = bodyElement.classList.contains('dark-mode');
    const newTheme = isDarkMode ? 'light' : 'dark';
    applyTheme(newTheme);
    
    // Animação ao clicar
    themeIcon.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeIcon.style.transform = 'rotate(0deg)';
    }, 300);
}

// Event listener para o botão de toggle
themeToggle.addEventListener('click', toggleTheme);

// Observer para detectar mudanças na preferência do sistema operacional
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
darkModeQuery.addEventListener('change', (e) => {
    // Só muda automaticamente se o usuário não tem preferência salva
    if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
    }
});

// Inicializa o tema quando o documento está pronto
document.addEventListener('DOMContentLoaded', initializeTheme);

// Se o script carregar depois do DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTheme);
} else {
    initializeTheme();
}

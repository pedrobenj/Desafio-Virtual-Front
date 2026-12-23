export type Theme = "dark" | "light";

export const DEFAULT_THEME: Theme = "dark";
const STORAGE_KEY = "tema";
const CHANGE_EVENT = "tema:mudou";
/** Cor da barra do navegador no celular, igual à do topo de cada tema. */
const BAR_COLOR: Record<Theme, string> = { dark: "#000000", light: "#f5f4fb" };

/** Roda antes de a página aparecer: quem escolheu o claro não vê o escuro piscar. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${STORAGE_KEY}")==="light"){document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]')?.setAttribute("content","${BAR_COLOR.light}")}}catch{}`;

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : DEFAULT_THEME);

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR_COLOR[theme]);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Navegador sem armazenamento: a escolha vale até recarregar.
  }
  applyTheme(theme);
}

export function subscribeToTheme(onChange: () => void) {
  // Outra aba aberta acompanha a troca.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) applyTheme(event.newValue === "light" ? "light" : DEFAULT_THEME);
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

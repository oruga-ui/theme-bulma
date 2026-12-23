import { ref, watch } from "vue";

export type ColorScheme = "auto" | "light" | "dark";

const STORAGE_KEY = "color-scheme";
const media = window.matchMedia("(prefers-color-scheme: dark)");

/**
 * Read the stored color scheme.
 * @returns the stored scheme or "auto"
 */
function read(): ColorScheme {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        if (value === "light" || value === "dark") return value;
    } catch {
        // storage not available
    }
    return "auto";
}

/**
 * Apply the scheme to <html>. Bulma reacts to `data-theme` (auto removes it and
 * follows prefers-color-scheme), the `.dark` class is used by the examples package.
 * @param scheme color scheme to apply
 */
function apply(scheme: ColorScheme): void {
    const root = document.documentElement;
    if (scheme === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", scheme);
    root.classList.toggle(
        "dark",
        scheme === "dark" || (scheme === "auto" && media.matches),
    );
}

const colorScheme = ref<ColorScheme>(read());

watch(colorScheme, (scheme) => {
    apply(scheme);
    try {
        if (scheme === "auto") localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, scheme);
    } catch {
        // storage not available
    }
});

// keep the `.dark` class in sync with the system while in auto mode
media.addEventListener("change", () => apply(colorScheme.value));
apply(colorScheme.value);

/**
 * Composable for the demo color scheme switch.
 * @returns the reactive color scheme
 */
export function useColorScheme(): { colorScheme: typeof colorScheme } {
    return { colorScheme };
}

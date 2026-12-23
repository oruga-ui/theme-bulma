import { ref, watch } from "vue";

export type ColorScheme = "auto" | "light" | "dark";

export const colorSchemes: ColorScheme[] = ["auto", "light", "dark"];

const STORAGE_KEY = "color-scheme";

const media = window.matchMedia("(prefers-color-scheme: dark)");

/**
 * Read the stored color scheme.
 * @returns the stored color scheme or `auto`
 */
function read(): ColorScheme {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        if (value === "light" || value === "dark") return value;
    } catch {
        // storage is not available
    }
    return "auto";
}

/**
 * Apply the color scheme to the <html> element. `auto` follows the system setting.
 * @param scheme color scheme to apply
 */
function apply(scheme: ColorScheme): void {
    const root = document.documentElement;
    const dark = scheme === "dark" || (scheme === "auto" && media.matches);

    // the examples package styles the demo with a `dark` class
    root.classList.toggle("dark", dark);

    // the theme reacts to `data-theme`, auto removes it and follows the system
    if (scheme === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", scheme);
}

const colorScheme = ref<ColorScheme>(read());

watch(colorScheme, (scheme) => {
    apply(scheme);
    try {
        if (scheme === "auto") localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, scheme);
    } catch {
        // storage is not available
    }
});

// follow the system setting while in auto mode
media.addEventListener("change", () => apply(colorScheme.value));

apply(colorScheme.value);

/**
 * Shared color scheme state of the demo.
 * @returns the reactive color scheme
 */
export function useColorScheme(): { colorScheme: typeof colorScheme } {
    return { colorScheme };
}

<script setup lang="ts">
import components from "@/components";
import { RouterLink, RouterView } from "vue-router";
import { useColorScheme, type ColorScheme } from "@/color-scheme";

const { colorScheme } = useColorScheme();
const schemes: ColorScheme[] = ["auto", "light", "dark"];
</script>

<template>
    <div id="app">
        <aside id="nav">
            <RouterLink to="/" class="theme-label">
                <img
                    class="image__oruga"
                    src="https://raw.githubusercontent.com/oruga-ui/theme-bulma/master/public/logo.svg"
                    alt="Logo Oruga Theme Bulma" />
                <b>Oruga Bulma Theme</b>
            </RouterLink>

            <div class="color-scheme" role="group" aria-label="Color scheme">
                <button
                    v-for="scheme in schemes"
                    :key="scheme"
                    type="button"
                    :class="{ active: colorScheme === scheme }"
                    :aria-pressed="colorScheme === scheme"
                    @click="colorScheme = scheme">
                    {{ scheme }}
                </button>
            </div>

            <hr />

            <RouterLink
                v-for="component in components"
                :key="component"
                :to="{ name: component }">
                {{ component }}
            </RouterLink>
        </aside>

        <main class="main">
            <RouterView />
        </main>
    </div>
</template>

<style lang="scss">
#app {
    display: flex;
    width: 100%;

    main {
        flex-grow: 1;
        width: 100%;
        height: 100vh;
        padding: 2rem;
        padding-bottom: 6rem;
        padding-left: calc(var(--vp-sidebar-width) + 2rem);

        > section {
            padding: 1rem 0;

            h3 {
                font-size: 1.75rem;
            }

            .buttons > * {
                margin-right: 0.5rem;
                margin-bottom: 0.5rem;
            }
        }
    }

    #nav {
        position: fixed;
        left: 0;
        display: flex;
        flex-direction: column;
        height: 100vh;
        min-width: var(--vp-sidebar-width);
        padding: 20px;
        padding-top: 0px;
        overflow-y: scroll;
        background-color: var(--vp-sidebar-bg-color);

        .theme-label {
            font-size: 1.25rem;
            text-align: center;
            padding: 1rem 0;
        }

        hr {
            width: 100%;
            margin-top: 0;
        }

        .color-scheme {
            display: flex;
            flex-shrink: 0;
            margin-bottom: 0.75rem;
            border: 1px solid var(--vp-c-divider);
            border-radius: 6px;
            overflow: hidden;

            button {
                flex: 1;
                padding: 4px 0;
                font-size: 0.85rem;
                text-transform: capitalize;
                color: var(--vp-c-text-2);
                background: transparent;
                border: 0;
                cursor: pointer;

                &.active {
                    color: var(--vp-c-brand-1);
                    background-color: var(--vp-c-bg-soft);
                    font-weight: 600;
                }
            }
        }

        a {
            font-weight: 500;
            color: var(--vp-c-text-1);
            text-decoration: none;
            padding: 5px;
            font-size: 1rem;

            &.router-link-exact-active {
                color: var(--vp-c-brand-1);
            }
        }
    }
}

.image__oruga {
    height: 64px;
    display: flex;
    margin: 0 auto;
}

@media (max-width: 576px) {
    #app {
        #nav {
            display: none;
        }
    }
}
</style>

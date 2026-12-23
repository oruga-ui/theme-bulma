<script setup lang="ts">
import { colorSchemes, useColorScheme } from "@/composables/colorScheme";

const { colorScheme } = useColorScheme();
</script>

<template>
    <div class="color-scheme" role="radiogroup" aria-label="Color scheme">
        <button
            v-for="scheme in colorSchemes"
            :key="scheme"
            type="button"
            role="radio"
            :aria-checked="colorScheme === scheme"
            :class="{ active: colorScheme === scheme }"
            @click="colorScheme = scheme">
            {{ scheme }}
        </button>
    </div>
</template>

<style scoped lang="scss">
.color-scheme {
    display: flex;
    flex-shrink: 0;
    margin-bottom: 0.75rem;
    overflow: hidden;
    border: 1px solid var(--vp-c-divider);
    border-radius: 6px;

    button {
        flex: 1;
        padding: 4px 0;
        font: inherit;
        font-size: 0.85rem;
        text-transform: capitalize;
        cursor: pointer;
        color: var(--vp-c-text-2);
        background: transparent;
        border: 0;

        &:hover {
            color: var(--vp-c-text-1);
        }

        &.active {
            font-weight: 600;
            color: var(--vp-c-brand-1);
            background-color: var(--vp-c-bg-soft);
        }
    }
}
</style>

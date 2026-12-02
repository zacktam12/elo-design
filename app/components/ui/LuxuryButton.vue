<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'gold'

const props = withDefaults(
  defineProps<{
    to?: string
    variant?: ButtonVariant
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    to: undefined,
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
)

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-burgundy text-ivory border border-burgundy hover:bg-burgundy-dark hover:border-burgundy-dark'
    case 'secondary':
      return 'bg-cream text-espresso border border-espresso/15 hover:border-gold hover:bg-ivory'
    case 'gold':
      return 'bg-gold text-espresso border border-gold hover:bg-gold-dark hover:text-ivory hover:border-gold-dark'
    case 'outline':
    default:
      return 'bg-transparent text-burgundy border border-burgundy/40 hover:border-burgundy hover:bg-burgundy hover:text-ivory'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-4 py-2 text-[11px] tracking-[0.18em]'
    case 'lg':
      return 'px-8 py-4 text-xs tracking-[0.2em]'
    case 'md':
    default:
      return 'px-6 py-3 text-[11px] tracking-[0.19em]'
  }
})
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="inline-flex items-center justify-center gap-2.5 font-sans font-medium uppercase transition-all duration-300"
    :class="[variantClasses, sizeClasses]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    class="inline-flex cursor-pointer items-center justify-center gap-2.5 font-sans font-medium uppercase transition-all duration-300"
    :class="[variantClasses, sizeClasses]"
  >
    <slot />
  </button>
</template>

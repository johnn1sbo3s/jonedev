<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, compact: down, 'is-dark': isDark, 'is-open': isMenuOpen }">
    <div class="shell header-inner">
      <NuxtLink :to="localePath('/')" class="wordmark" :aria-label="$t('nav.home')" @click="closeMenu"> jone<span>.</span> </NuxtLink>

      <nav ref="nav" class="desktop-nav" :aria-label="$t('nav.primaryLabel')">
        <span class="indicator" aria-hidden="true" :style="indicator" />

        <NuxtLink v-for="item in navItems" :key="item.name" :to="item.to" class="nav-link" :class="{ 'is-active': current === item.name }">
          <span v-if="item.index" class="nav-index">{{ item.index }}</span>

          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <div class="desktop-language">
          <LanguageSwitcher />
        </div>

        <a class="header-cta" :href="contactLink">
          {{ $t('nav.contact') }}

          <Icon name="lucide:arrow-up-right" :size="13" />
        </a>

        <button ref="toggle" class="menu-toggle" :aria-expanded="isMenuOpen" :aria-label="isMenuOpen ? $t('nav.close') : $t('nav.menu')" @click="toggleMenu">
          <span />

          <span />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <div v-if="isMenuOpen" class="mobile-menu">
        <nav class="mobile-nav" :aria-label="$t('nav.mobileLabel')">
          <NuxtLink v-for="item in navItems" :key="`mobile-${item.name}`" :to="item.to" class="mobile-link" @click="closeMenu">
            <span v-if="item.index" class="mobile-index mono">{{ item.index }}</span>

            <span class="mobile-label">{{ item.label }}</span>

            <Icon class="mobile-arrow" name="lucide:arrow-up-right" :size="22" />
          </NuxtLink>
        </nav>

        <div class="mobile-footer">
          <LanguageSwitcher />

          <a class="mobile-contact" :href="contactLink">{{ $t('nav.contact') }}</a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { CONTACT_EMAIL } from '~/utils/constants'

const props = withDefaults(
  defineProps<{
    activeNavItem?: string
    forceDark?: boolean
  }>(),
  {
    activeNavItem: 'home',
    forceDark: false,
  },
)

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const toggle = ref<HTMLButtonElement>()
const nav = ref<HTMLElement>()
const down = ref(false)
const current = ref(props.activeNavItem)
const indicator = ref({})
let previous = 0
let observer: ResizeObserver | undefined

function measure() {
  const link = nav.value?.querySelector<HTMLElement>('.is-active')
  indicator.value = link ? { transform: 'translateX(' + link.offsetLeft + 'px) scaleX(' + link.offsetWidth + ')', opacity: 1 } : { opacity: 0 }
}

watch(current, measure, { flush: 'post' })
const scrolled = ref(false)
const isDarkSection = ref(false)
const isMenuOpen = ref(false)
let frame = 0

const navItems = computed(() => [
  { name: 'journey', label: t('nav.journey'), to: `${localePath('/')}#journey`, index: '01' },
  { name: 'work', label: t('nav.work'), to: `${localePath('/')}#work`, index: '02' },
  { name: 'archive', label: t('nav.archive'), to: localePath('/portfolio'), index: '' },
  { name: 'contact', label: t('nav.contact'), to: `${localePath('/')}#contact`, index: '03' },
])

const isDark = computed(() => props.forceDark || isDarkSection.value)
const contactLink = computed(() => `mailto:${CONTACT_EMAIL}`)

function updateHeaderState() {
  scrolled.value = window.scrollY > 20
  if (Math.abs(scrollY - previous) > 6) {
    down.value = scrollY > previous && scrollY > 100
    previous = scrollY
  }

  if (props.forceDark) {
    isDarkSection.value = true
    return
  }

  const workSection = document.querySelector<HTMLElement>('#work')

  if (!workSection) {
    isDarkSection.value = false
    return
  }

  const rect = workSection.getBoundingClientRect()
  const journey = document.getElementById('journey')
  const mark = innerHeight * 0.35
  current.value = rect.bottom <= mark || scrollY + innerHeight >= document.documentElement.scrollHeight - 1 ? 'contact' : rect.top <= mark ? 'work' : journey && journey.getBoundingClientRect().top <= mark ? 'journey' : 'home'
  isDarkSection.value = rect.top <= 80 && rect.bottom >= 80
}

function handleScroll() {
  if (frame) return

  frame = requestAnimationFrame(() => {
    updateHeaderState()
    frame = 0
  })
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (isMenuOpen.value && event.key === 'Escape') {
    closeMenu()
    toggle.value?.focus()
  }
}

onMounted(() => {
  observer = new ResizeObserver(measure)
  if (nav.value) observer.observe(nav.value)
  updateHeaderState()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', updateHeaderState)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', updateHeaderState)
  window.removeEventListener('keydown', handleKeydown)
  document.documentElement.style.overflow = ''
  document.getElementById('main')?.removeAttribute('inert')
})

watch(isMenuOpen, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  const main = document.getElementById('main')
  if (main) main.inert = isOpen
})

watch(
  () => route.fullPath,
  () => closeMenu(),
)
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 60;
  color: var(--header-ink);
  border-bottom: 1px solid transparent;
  --header-ink: var(--ink);
  --header-muted: var(--muted);
  --lang-active: var(--violet);
  transition:
    background-color 300ms ease,
    border-color 300ms ease,
    color 300ms ease;
}

.site-header.is-scrolled {
  background: color-mix(in srgb, var(--paper) 84%, transparent);
  backdrop-filter: blur(14px);
  border-bottom-color: var(--line);
}

.site-header.is-dark {
  --header-ink: var(--night-text);
  --header-muted: var(--night-muted);
  --lang-active: var(--night-violet);
}

.site-header.is-dark.is-scrolled {
  background: color-mix(in srgb, var(--night) 84%, transparent);
  border-bottom-color: var(--night-line);
}

.site-header.is-open {
  background: var(--paper);
}

.site-header.is-dark.is-open {
  background: var(--night);
}

.header-inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  height: var(--header-height);
}

.wordmark {
  justify-self: start;
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.055em;
  color: var(--header-ink);
}

.wordmark span {
  color: var(--lang-active);
}

.desktop-nav {
  display: flex;
  align-items: center;
  justify-self: center;
  gap: 26px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 8px 0;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--header-muted);
  transition: color 200ms ease;
}

.nav-index {
  font-size: 11px;
  font-weight: 600;
  color: var(--lang-active);
}

.nav-link::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 2px;
  left: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 300ms var(--ease-out);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--header-ink);
}

.nav-link:hover::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 18px;
}

.header-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border: 1px solid color-mix(in srgb, var(--header-ink) 28%, transparent);
  border-radius: 999px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--header-ink);
  transition:
    background-color 220ms ease,
    color 220ms ease,
    border-color 220ms ease;
}

.header-cta:hover {
  background: var(--header-ink);
  border-color: var(--header-ink);
  color: var(--paper);
}

.is-dark .header-cta:hover {
  color: var(--night);
}

.menu-toggle {
  display: none;
  position: relative;
  width: 38px;
  height: 38px;
  border: 1px solid color-mix(in srgb, var(--header-ink) 28%, transparent);
  border-radius: 50%;
}

.menu-toggle span {
  position: absolute;
  left: 11px;
  width: 15px;
  height: 1px;
  background: currentColor;
  transition:
    transform 260ms var(--ease-out),
    top 260ms var(--ease-out);
}

.menu-toggle span:first-child {
  top: 16px;
}

.menu-toggle span:last-child {
  top: 21px;
}

.site-header.is-open .menu-toggle span:first-child {
  top: 18px;
  transform: rotate(45deg);
}

.site-header.is-open .menu-toggle span:last-child {
  top: 18px;
  transform: rotate(-45deg);
}

.mobile-menu {
  position: fixed;
  inset: var(--header-height) 0 0;
  z-index: -1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  overflow-y: auto;
  padding: 6vh var(--gutter) 5vh;
  background: var(--paper);
}

.site-header.is-dark .mobile-menu {
  background: var(--night);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
}

.mobile-link {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
  color: var(--header-ink);
}

.site-header.is-dark .mobile-link {
  border-color: var(--night-line);
}

.mobile-index {
  font-size: 10px;
  color: var(--lang-active);
}

.mobile-label {
  flex: 1;
  font-family: var(--font-display);
  font-size: clamp(34px, 9vw, 54px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.mobile-arrow {
  align-self: center;
  color: var(--header-muted);
}

.mobile-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 4vh;
}

.mobile-contact {
  font-family: var(--font-body);
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--header-ink);
  border-bottom: 1px solid currentColor;
  padding-bottom: 3px;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 260ms var(--ease-out),
    transform 380ms var(--ease-out);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 1180px) {
  .desktop-nav {
    gap: 18px;
  }

  .nav-index {
    display: none;
  }
}

@media (max-width: 1023px) {
  .header-inner {
    grid-template-columns: 1fr auto;
  }

  .desktop-nav,
  .desktop-language,
  .header-cta {
    display: none;
  }

  .menu-toggle {
    display: block;
  }
}

.desktop-nav {
  position: relative;
}
.indicator {
  position: absolute;
  bottom: 2px;
  left: 0;
  width: 1px;
  height: 2px;
  opacity: 0;
  background: var(--lang-active);
  transform-origin: left;
  transition:
    transform 480ms var(--ease-soft),
    opacity 200ms;
}
.site-header {
  transition:
    translate 440ms cubic-bezier(0.23, 1.24, 0.4, 1),
    background-color 300ms,
    color 300ms;
}
.header-inner {
  transition: transform 440ms var(--ease-out);
}
.compact:not(.is-open):not(:focus-within) {
  translate: 0 -12px;
}
.compact:not(.is-open):not(:focus-within) .header-inner {
  transform: translateY(6px);
}
.site-header.is-open {
  backdrop-filter: none;
}
.mobile-menu {
  height: calc(100dvh - var(--header-height));
  background: color-mix(in srgb, var(--paper) 92%, transparent);
  backdrop-filter: blur(18px);
}
.site-header.is-dark .mobile-menu {
  background: color-mix(in srgb, var(--night) 92%, transparent);
}
.mobile-link {
  animation: fadeUp 460ms var(--ease-out) both;
}
.mobile-link:nth-child(2) {
  animation-delay: 50ms;
}
.mobile-link:nth-child(3) {
  animation-delay: 100ms;
}
.mobile-link:nth-child(4) {
  animation-delay: 150ms;
}
</style>

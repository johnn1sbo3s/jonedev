<template>
  <footer id="contact" class="site-footer" :class="tone === 'dark' ? 'is-dark' : ''">
    <div class="shell">
      <p class="eyebrow footer-eyebrow" data-reveal="up">03 — {{ $t('footer.label') }}</p>

      <div class="footer-title-wrap" data-reveal="words">
        <h2 class="footer-title"><MotionWords :text="$t('footer.title')" /></h2>
      </div>

      <button class="footer-email" :class="{ copied }" :aria-label="$t('footer.copy') + ' ' + contactEmail" @click="copyEmail">
        <span>{{ contactEmail }}</span>

        <Icon name="lucide:copy" :size="20" />

        <span class="feedback" role="status">{{ copied ? $t('footer.copied') : '' }}</span>
      </button>

      <div class="footer-lower">
        <div class="footer-main">
          <p class="footer-description">{{ $t('footer.description') }}</p>

          <div class="footer-actions">
            <SimpleButton :link="`mailto:${contactEmail}`" :variant="'primary'" :inverse="tone === 'dark'" :title="$t('footer.emailCta')" arrow="lucide:arrow-up-right" />

            <SimpleButton :link="cvLink" variant="ghost" :inverse="tone === 'dark'" :title="$t('hero.downloadCv')" download />
          </div>
        </div>

        <div class="footer-side">
          <div class="footer-block">
            <p class="mono">{{ $t('footer.socialLabel') }}</p>

            <a href="https://www.linkedin.com/in/joaopaulo-castro/" target="_blank" rel="noopener noreferrer">LinkedIn</a>

            <a href="https://github.com/johnn1sbo3s/" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>

          <div class="footer-block">
            <p class="mono">{{ $t('footer.languagesLabel') }}</p>

            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span class="mono">{{ $t('footer.copyright') }}</span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CONTACT_EMAIL, CV_URL } from '~/utils/constants'

withDefaults(
  defineProps<{
    tone?: 'light' | 'dark'
  }>(),
  {
    tone: 'light',
  },
)

const contactEmail = CONTACT_EMAIL
const cvLink = CV_URL
const copied = ref(false)
let timer: ReturnType<typeof setTimeout>

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(contactEmail)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1900)
  } catch {
    window.location.href = 'mailto:' + contactEmail
  }
}

onUnmounted(() => clearTimeout(timer))
</script>

<style scoped>
.site-footer {
  position: relative;
  padding: clamp(88px, 11vw, 152px) 0 36px;
  border-top: 1px solid var(--line);
  background: var(--paper);
  color: var(--ink);
  --header-ink: var(--ink);
  --header-muted: var(--muted);
  --lang-active: var(--violet);
}

.site-footer.is-dark {
  border-top-color: var(--night-line);
  background: var(--night);
  color: var(--night-text);
  --header-ink: var(--night-text);
  --header-muted: var(--night-muted);
  --lang-active: var(--night-violet);
}

.footer-eyebrow {
  margin-bottom: 28px;
}

.footer-title {
  max-width: 20ch;
  font-family: var(--font-display);
  font-size: clamp(38px, 5.6vw, 88px);
  font-weight: 650;
  line-height: 0.98;
  letter-spacing: -0.045em;
  color: var(--ink);
}

.site-footer.is-dark .footer-title {
  color: var(--night-text);
}

.footer-email {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-top: clamp(36px, 5vw, 56px);
  padding-bottom: 8px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  font-family: var(--font-display);
  font-size: clamp(20px, 2.7vw, 36px);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--ink);
  transition:
    color 240ms ease,
    border-color 240ms ease;
}

.site-footer.is-dark .footer-email {
  color: var(--night-text);
}

.footer-email:hover {
  color: var(--violet);
  border-color: var(--violet);
}

.site-footer.is-dark .footer-email:hover {
  color: var(--night-violet);
  border-color: var(--night-violet);
}

.footer-lower {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: clamp(44px, 7vw, 100px);
  margin-top: clamp(52px, 7vw, 88px);
}

.footer-main {
  display: flex;
  flex-direction: column;
  gap: 28px;
  align-items: flex-start;
}

.footer-description {
  max-width: 46ch;
  font-size: 16px;
  line-height: 1.65;
  color: var(--muted);
}

.site-footer.is-dark .footer-description {
  color: var(--night-muted);
}

.footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.footer-side {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.footer-block {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
}

.site-footer.is-dark .footer-block {
  border-color: var(--night-line);
}

.footer-block p {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--muted);
}

.site-footer.is-dark .footer-block p {
  color: var(--night-muted);
}

.footer-block a {
  width: fit-content;
  color: var(--ink);
  transition: color 220ms ease;
}

.site-footer.is-dark .footer-block a {
  color: var(--night-text);
}

.footer-block a:hover {
  color: var(--violet);
}

.site-footer.is-dark .footer-block a:hover {
  color: var(--night-violet);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: clamp(52px, 7vw, 88px);
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.site-footer.is-dark .footer-bottom {
  border-color: var(--night-line);
}

.footer-bottom .mono {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--muted);
}

.site-footer.is-dark .footer-bottom .mono {
  color: var(--night-muted);
}

@media (max-width: 900px) {
  .footer-lower {
    grid-template-columns: 1fr;
  }

  .footer-side {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}

@media (max-width: 560px) {
  .footer-side {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}

.footer-email {
  position: relative;
  cursor: pointer;
}
.footer-email > * {
  transition:
    opacity 220ms,
    transform 360ms var(--ease-out);
}
.feedback {
  position: absolute;
  opacity: 0;
  transform: translateY(10px);
  color: var(--lang-active);
}
.copied > :not(.feedback) {
  opacity: 0;
  transform: translateY(-10px);
}
.copied .feedback {
  opacity: 1;
  transform: none;
}
</style>

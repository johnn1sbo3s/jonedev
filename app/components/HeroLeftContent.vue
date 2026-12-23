<template>
  <div class="hero-copy">
    <p class="hero-eyebrow hero-fade" style="--delay: 90ms">{{ $t('hero.eyebrow') }}</p>

    <h1 class="hero-name">
      <span class="hero-line">
        <span class="hero-line-inner hero-rise" style="--delay: 160ms">{{ $t('hero.firstName') }}</span>
      </span>

      <span class="hero-line">
        <span class="hero-line-inner hero-rise is-violet" style="--delay: 250ms"> {{ $t('hero.lastName') }}<span class="hero-dot">.</span> </span>
      </span>
    </h1>

    <p class="hero-description hero-fade" style="--delay: 420ms">{{ $t('hero.description') }}</p>

    <div class="hero-actions hero-fade" style="--delay: 520ms">
      <SimpleButton link="#work" variant="primary" :title="$t('hero.ctaWork')" arrow="lucide:arrow-down-right" />

      <SimpleButton :link="cvLink" variant="ghost" :title="$t('hero.downloadCv')" download />
    </div>

    <div class="hero-meta hero-fade" style="--delay: 620ms">
      <div class="hero-socials">
        <a class="social-link" href="https://www.linkedin.com/in/joaopaulo-castro/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <Icon name="lucide:linkedin" :size="15" />
        </a>

        <a class="social-link" href="https://github.com/johnn1sbo3s/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <Icon name="lucide:github" :size="15" />
        </a>
      </div>
    </div>

    <p class="hero-scroll mono hero-fade" style="--delay: 760ms">
      {{ $t('hero.scroll') }}

      <Icon name="lucide:arrow-down" :size="14" />
    </p>
  </div>
</template>

<script setup lang="ts">
import { CV_URL } from '~/utils/constants'

const cvLink = CV_URL
</script>

<style scoped>
.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 26px;
  max-width: 760px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--muted);
}

.hero-eyebrow::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--violet);
}

.hero-name {
  font-family: var(--font-display);
  font-size: clamp(58px, 8.4vw, 132px);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.06em;
  color: var(--ink);
}

.hero-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.05em;
  padding-inline: 0.06em;
  margin-inline: -0.06em;
}

.hero-line-inner {
  display: inline-block;
}

.hero-line-inner.is-violet {
  color: var(--violet);
}

.hero-dot {
  color: var(--ink);
}

.hero-description {
  max-width: 52ch;
  font-size: clamp(16px, 1.35vw, 18px);
  line-height: 1.62;
  color: var(--ink-soft);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 4px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
  width: 100%;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.hero-socials {
  display: flex;
  align-items: center;
  gap: 6px;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--muted);
  transition:
    color 220ms ease,
    border-color 220ms ease,
    transform 220ms var(--ease-out);
}

.social-link:hover {
  color: var(--violet);
  border-color: var(--violet);
  transform: translateY(-2px);
}

.hero-scroll {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 4px;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--muted);
}

.hero-scroll svg {
  animation: scrollHint 2.6s ease-in-out infinite;
}

@keyframes scrollHint {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(4px);
  }
}

@media (max-width: 1359px) {
  .hero-copy {
    align-items: center;
    text-align: center;
  }

  .hero-meta {
    justify-content: center;
  }

  .hero-description {
    max-width: 46ch;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-scroll {
    display: none;
  }
}

@media (max-width: 640px) {
  .hero-copy {
    gap: 18px;
  }
  .hero-actions {
    gap: 8px;
  }
  .hero-actions :deep(a) {
    padding: 13px 15px;
    font-size: 13px;
  }
  .hero-meta {
    padding-top: 12px;
  }
}
@media (min-width: 1360px) and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll()) {
    .hero-copy {
      animation: drift linear both;
      animation-timeline: scroll(root);
      animation-range: 0 80vh;
    }
  }
}
@keyframes drift {
  to {
    transform: translateY(42px);
  }
}
</style>

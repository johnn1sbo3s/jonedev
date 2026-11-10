<template>
  <div class="orbit-stage" aria-hidden="true">
    <div class="orbit-halo" />

    <svg class="orbit-lines" viewBox="0 0 600 600" fill="none">
      <ellipse cx="300" cy="300" rx="248" ry="248" stroke="currentColor" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="2 7" />

      <ellipse cx="300" cy="300" rx="196" ry="196" stroke="currentColor" stroke-opacity="0.12" stroke-width="1" />

      <ellipse cx="300" cy="300" rx="290" ry="196" transform="rotate(-24 300 300)" stroke="currentColor" stroke-opacity="0.09" stroke-width="1" />

      <ellipse class="orbit-draw" cx="300" cy="300" rx="232" ry="232" stroke="var(--violet)" stroke-opacity="0.5" stroke-width="1.5" />
    </svg>

    <div class="portrait-frame">
      <img class="portrait" src="/img/projects/portrait.webp" alt="Portrait of João Paulo Castro" width="1000" height="1000" >

      <span class="portrait-tint" />

      <span class="portrait-shade" />
    </div>

    <div class="orbit-rotator">
      <div v-for="(role, index) in roles" :key="role.title" class="orbit-path" :style="{ animationDelay: `${index * -20}s` }">
        <div class="orbit-card-wrap" :style="{ animationDelay: `${index * -20}s` }">
          <OrbitCard :title="role.title" :detail="role.detail" :index="`0${index + 1}`" />
        </div>
      </div>
    </div>

    <p class="orbit-caption mono">Design × Code × Data</p>
  </div>

  <div class="orbit-compact" aria-hidden="true">
    <svg class="compact-lines" viewBox="0 0 420 340" fill="none">
      <ellipse cx="210" cy="170" rx="152" ry="152" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="2 6" />

      <ellipse cx="210" cy="170" rx="118" ry="158" transform="rotate(-16 210 170)" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />
    </svg>

    <div class="compact-portrait">
      <img src="/img/projects/portrait.webp" alt="" width="1000" height="1000" >

      <span class="portrait-tint" />

      <span class="portrait-shade" />
    </div>

    <div v-for="(role, index) in roles" :key="`compact-${role.title}`" class="compact-card" :class="`compact-card-${index + 1}`">
      <span class="compact-title">{{ role.title }}</span>

      <span class="compact-detail mono">{{ role.detail }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const { tm, rt } = useI18n()

const roles = computed(() => {
  const translated = tm('hero.roles') as Array<{ title: string; detail: string }>
  if (!Array.isArray(translated)) return []
  return translated.map((item) => ({ title: rt(item.title), detail: rt(item.detail) }))
})
</script>

<style scoped>
.orbit-stage {
  position: relative;
  width: 600px;
  height: 600px;
  flex-shrink: 0;
  color: var(--ink);
}

.orbit-compact {
  display: none;
}

.orbit-halo {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 440px;
  height: 440px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, rgba(124, 58, 237, 0) 68%);
  transform: translate(-50%, -50%);
}

.orbit-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.orbit-draw {
  stroke-dasharray: 1600;
  stroke-dashoffset: 1600;
  animation: orbitDraw 1800ms var(--ease-out) 350ms forwards;
}

.portrait-frame {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 296px;
  height: 366px;
  overflow: hidden;
  border: 1px solid rgba(23, 20, 27, 0.18);
  border-radius: 50% 50% 10px 10px / 42% 42% 10px 10px;
  background: var(--violet-soft);
  box-shadow: 0 40px 80px rgba(23, 20, 27, 0.16);
  transform: translate(-50%, -50%);
  z-index: 2;
}

.portrait {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 26%;
  filter: grayscale(1) contrast(1.06) brightness(0.96);
  transform: scale(1.06);
}

.portrait-tint {
  position: absolute;
  inset: 0;
  background: linear-gradient(165deg, #8b5cf6 0%, #21adfe 100%);
  mix-blend-mode: soft-light;
  opacity: 0.75;
}

.portrait-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(242, 244, 249, 0.08) 0%, rgba(25, 22, 34, 0) 42%, rgba(10, 10, 16, 0.5) 100%);
}

.orbit-rotator {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 3;
  width: 0;
  height: 0;
}

.orbit-path {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  animation: orbitSpin 60s linear infinite;
}

.orbit-card-wrap {
  position: absolute;
  top: 0;
  left: 0;
  animation: orbitCounterSpin 60s linear infinite;
}

.orbit-stage:hover .orbit-path,
.orbit-stage:hover .orbit-card-wrap {
  animation-play-state: paused;
}

.orbit-stage:hover .orbit-draw {
  stroke-opacity: 0.85;
}

.orbit-caption {
  position: absolute;
  right: 18px;
  bottom: 20px;
  font-size: 12px;
  font-weight: 500;
  color: var(--muted);
}

@media (max-width: 1439px) {
  .orbit-stage {
    width: 540px;
    height: 540px;
    transform: scale(0.94);
    transform-origin: center;
  }
}

@media (max-width: 1359px) {
  .orbit-stage {
    display: none;
  }

  .orbit-compact {
    position: relative;
    display: block;
    width: min(100%, 460px);
    height: 340px;
    margin: 8px auto 0;
    color: var(--ink);
  }

  .compact-lines {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .compact-portrait {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 204px;
    height: 252px;
    overflow: hidden;
    border: 1px solid rgba(23, 20, 27, 0.18);
    border-radius: 50% 50% 8px 8px / 42% 42% 8px 8px;
    background: var(--violet-soft);
    box-shadow: 0 24px 60px rgba(23, 20, 27, 0.16);
    transform: translate(-50%, -50%);
  }

  .compact-portrait img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 26%;
    filter: grayscale(1) contrast(1.06) brightness(0.96);
  }

  .compact-card {
    position: absolute;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 9px 12px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--paper-raised);
    box-shadow: 0 12px 30px rgba(23, 20, 27, 0.1);
  }

  .compact-card-1 {
    top: 24px;
    left: 0;
  }

  .compact-card-2 {
    bottom: 22px;
    left: 8px;
  }

  .compact-card-3 {
    top: 50%;
    right: 0;
  }

  .compact-title {
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 650;
    color: var(--ink);
  }

  .compact-detail {
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
  }
}

@media (max-width: 640px) {
  .orbit-compact {
    height: 300px;
  }

  .compact-portrait {
    width: 172px;
    height: 214px;
  }

  .compact-card {
    padding: 7px 10px;
  }

  .compact-title {
    font-size: 13px;
  }

  .compact-card-1 {
    top: 16px;
    left: 2px;
  }

  .compact-card-2 {
    bottom: 14px;
    left: 6px;
  }

  .compact-card-3 {
    right: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-path,
  .orbit-card-wrap {
    animation-duration: 60s !important;
    animation-iteration-count: infinite !important;
    animation-play-state: paused !important;
  }

  .orbit-draw {
    animation: none !important;
    stroke-dashoffset: 0 !important;
  }
}
</style>

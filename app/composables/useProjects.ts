import type { ProjectTranslation, WorkProject } from '~/types/project'

export function useProjects() {
  const { tm, rt } = useI18n()

  const projects = computed<WorkProject[]>(() => {
    const translated = tm('portfolio.projects') as ProjectTranslation[]
    if (!Array.isArray(translated)) return []
    return translated.map((item) => ({
      name: rt(item.name),
      role: rt(item.role),
      year: rt(item.year),
      stack: rt(item.stack),
      summary: rt(item.summary),
      result: rt(item.result),
      image: rt(item.imageSrc),
      logo: rt(item.logoSrc),
      accent: rt(item.accent),
      link: rt(item.link),
    }))
  })

  const featuredProjects = computed(() => projects.value.slice(0, 3))

  return { projects, featuredProjects }
}

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useWindowsStore } from './windows'

describe('useWindowsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }))
  })

  it('opens a window and makes it active', () => {
    const store = useWindowsStore()

    store.open({
      id: 'about',
      title: 'About',
      icon: '/wordpad.ico',
      folder: 'about',
    })

    expect(store.windows).toHaveLength(1)
    expect(store.activeId).toBe('about')
    expect(store.windows[0].minimized).toBe(false)
  })

  it('focuses an existing window instead of opening a duplicate', () => {
    const store = useWindowsStore()
    const window = {
      id: 'projects',
      title: 'Projects',
      icon: '/directory.ico',
      folder: 'projects' as const,
    }

    store.open(window)
    store.minimize(window.id)
    store.open(window)

    expect(store.windows).toHaveLength(1)
    expect(store.windows[0].minimized).toBe(false)
    expect(store.activeId).toBe(window.id)
  })

  it('minimizes and closes windows while clearing active state', () => {
    const store = useWindowsStore()
    store.open({
      id: 'skills',
      title: 'Skills',
      icon: '/paint.ico',
      folder: 'skills',
    })

    store.minimize('skills')
    expect(store.windows[0].minimized).toBe(true)
    expect(store.activeId).toBeNull()

    store.close('skills')
    expect(store.windows).toHaveLength(0)
  })

  it('updates window position', () => {
    const store = useWindowsStore()
    store.open({
      id: 'contact',
      title: 'Experience',
      icon: '/contact.ico',
      folder: 'contact',
    })

    store.move('contact', { x: 40, y: 90 })

    expect(store.windows[0].position).toEqual({ x: 40, y: 90 })
  })
})

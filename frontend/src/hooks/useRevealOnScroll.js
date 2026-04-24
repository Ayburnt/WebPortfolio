import { useEffect, useRef, useState } from 'react'

/**
 * Returns a [ref, isVisible] tuple.
 * Attach the ref to any element — it becomes visible (one-shot) when it enters
 * the viewport. Elements already in view on mount are shown immediately.
 */
function useRevealOnScroll() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // If already in viewport on mount, reveal immediately with no flash
    const rect = element.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      requestAnimationFrame(() => setIsVisible(true))
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [])

  return [ref, isVisible]
}

export default useRevealOnScroll

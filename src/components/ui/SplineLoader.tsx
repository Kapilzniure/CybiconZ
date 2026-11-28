import { useState, useEffect, useRef, Suspense, lazy, Component, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLoadingManager } from '@/contexts/LoadingContext'

const SplineComponent = lazy(() =>
  import('@splinetool/react-spline').then((m) => ({ default: m.default }))
)

class SplineErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

interface SplineLoaderProps {
  scene: string
  width?: string | number
  height?: string | number
  className?: string
  placeholderColor?: string
  rootMargin?: string
  onLoad?: () => void
  placeholder?: ReactNode
  critical?: boolean
  interactive?: boolean
  blendScreen?: boolean
}

export function SplineLoader({
  scene,
  width = '100%',
  height = '100%',
  className = '',
  placeholderColor = 'transparent',
  rootMargin = '320px',
  onLoad,
  placeholder,
  critical = false,
  interactive = true,
  blendScreen = false,
}: SplineLoaderProps) {
  const [shouldLoad, setShouldLoad] = useState(critical)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isVisible, setIsVisible] = useState(critical)
  const containerRef = useRef<HTMLDivElement>(null)

  let loadingManager: ReturnType<typeof useLoadingManager> | null = null
  try {
    loadingManager = useLoadingManager()
  } catch {
    // Ignore outside LoadingProvider
  }

  useEffect(() => {
    if (critical && loadingManager) loadingManager.registerAsset()
  }, [critical, loadingManager])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
        if (entry.isIntersecting && !critical && !shouldLoad) {
          setShouldLoad(true)
        }
      },
      { rootMargin }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [rootMargin, critical, shouldLoad])

  function handleLoad() {
    setIsLoaded(true)
    if (critical && loadingManager) loadingManager.markAssetLoaded()
    onLoad?.()
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width,
        height,
        position: 'relative',
        overflow: 'hidden',
        mixBlendMode: blendScreen ? 'screen' : 'normal',
      }}
    >
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="skeleton"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: placeholder ? 'transparent' : placeholderColor,
              pointerEvents: 'none',
            }}
          >
            {placeholder ?? <RobotSkeleton />}
          </motion.div>
        )}
      </AnimatePresence>

      {shouldLoad && (
        <motion.div
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: interactive ? 'auto' : 'none',
            visibility: isVisible || critical ? 'visible' : 'hidden',
          }}
        >
          <SplineErrorBoundary>
            <Suspense fallback={null}>
              <SplineComponent
                scene={scene}
                style={{ width: '100%', height: '100%' }}
                onLoad={handleLoad}
              />
            </Suspense>
          </SplineErrorBoundary>
        </motion.div>
      )}
    </div>
  )
}

function RobotSkeleton() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="w-10 h-10 rounded-full animate-spin"
        style={{
          border: '1.5px solid rgba(245,242,236,0.14)',
          borderTopColor: '#FF4D3D',
        }}
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F2EC]/45">
        Loading 3D Scene
      </span>
    </div>
  )
}

export function HeroPlaceholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-transparent">
      <div
        className="w-11 h-11 rounded-full animate-spin"
        style={{
          border: '1.5px solid rgba(245,242,236,0.14)',
          borderTopColor: '#FF4D3D',
        }}
      />
    </div>
  )
}

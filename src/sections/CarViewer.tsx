import '@google/model-viewer'
import { useEffect, useState } from 'react'
import { heroImage } from '../data/cars'

type CarViewerProps = {
  src?: string
}

function CarViewer({ src }: CarViewerProps) {
  const [defaultModelStatus, setDefaultModelStatus] = useState<'checking' | 'ready' | 'missing' | 'error'>('checking')
  const modelStatus = src ? 'ready' : defaultModelStatus

  useEffect(() => {
    if (src) return

    let active = true

    fetch('/car.glb', { method: 'HEAD' })
      .then((response) => {
        if (!active) return

        if (!response.ok) {
          setDefaultModelStatus(response.status === 404 ? 'missing' : 'error')
          return
        }

        const contentType = response.headers.get('content-type') ?? ''
        setDefaultModelStatus(contentType.includes('text/html') ? 'missing' : 'ready')
      })
      .catch(() => {
        if (active) setDefaultModelStatus('error')
      })

    return () => {
      active = false
    }
  }, [src])

  return (
    <div className="hero-car-viewer">
      {modelStatus === 'ready' ? (
        <model-viewer
          src={src ?? '/car.glb'}
          alt="Interactive 360-degree view of a rental car"
          camera-controls
          auto-rotate
          auto-rotate-delay="3000"
          touch-action="pan-y"
          shadow-intensity="1"
          environment-image="neutral"
          poster={heroImage.src}
          loading="eager"
        />
      ) : (
        <>
          <img className="hero-car-poster" src={heroImage.src} alt="" />
          <p className="hero-car-status" role="status">
            {modelStatus === 'checking' && 'Loading 3D model...'}
            {modelStatus === 'missing' && 'Add your car.glb to public/ to enable the 3D view.'}
            {modelStatus === 'error' && 'The 3D model could not be checked. Refresh to try again.'}
          </p>
        </>
      )}
    </div>
  )
}

export default CarViewer

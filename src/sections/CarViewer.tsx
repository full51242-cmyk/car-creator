import '@google/model-viewer'
import { useEffect, useState } from 'react'
import { heroImage } from '../data/cars'

function CarViewer() {
  const [modelStatus, setModelStatus] = useState<'checking' | 'ready' | 'missing' | 'error'>('checking')

  useEffect(() => {
    let active = true

    fetch('/car.glb', { method: 'HEAD' })
      .then((response) => {
        if (!active) return

        if (!response.ok) {
          setModelStatus(response.status === 404 ? 'missing' : 'error')
          return
        }

        const contentType = response.headers.get('content-type') ?? ''
        setModelStatus(contentType.includes('text/html') ? 'missing' : 'ready')
      })
      .catch(() => {
        if (active) setModelStatus('error')
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="hero-car-viewer">
      {modelStatus === 'ready' ? (
        <model-viewer
          src="/car.glb"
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

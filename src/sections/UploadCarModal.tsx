import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { X } from 'lucide-react'
import type { CarUploadKind } from '../data/carCreator'

type UploadCarModalProps = {
  onClose: () => void
  onUseInHero: (file: File, kind: CarUploadKind) => void
}

type SelectedCarFile = {
  file: File
  src: string
  kind: CarUploadKind
}

const acceptedExtensions = ['glb', 'gltf', 'png', 'jpg', 'jpeg', 'webp']
const maxUploadBytes = 50 * 1024 * 1024

function UploadCarModal({ onClose, onUseInHero }: UploadCarModalProps) {
  const [selectedFile, setSelectedFile] = useState<SelectedCarFile | null>(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previewUrlRef = useRef<string | null>(null)

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [onClose])

  const selectFile = (file: File | undefined) => {
    if (!file) return

    if (file.size > maxUploadBytes) {
      setError('File too large (maximum 50 MB).')
      return
    }

    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!extension || !acceptedExtensions.includes(extension)) {
      setError('Unsupported file type. Choose a GLB, GLTF, PNG, JPG, JPEG, or WebP file.')
      return
    }

    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    const src = URL.createObjectURL(file)
    previewUrlRef.current = src
    setSelectedFile({
      file,
      src,
      kind: extension === 'glb' || extension === 'gltf' ? 'model' : 'image',
    })
    setError('')
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFile(event.currentTarget.files?.[0])
    event.currentTarget.value = ''
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    selectFile(event.dataTransfer.files[0])
  }

  const removeFile = () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = null
    setSelectedFile(null)
    setError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div
      className="upload-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="upload-car-title"
        aria-modal="true"
        className="upload-car-modal"
        role="dialog"
      >
        <button
          aria-label="Close upload dialog"
          className="upload-modal-close"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <X size={19} />
        </button>
        <h2 id="upload-car-title">Upload your car</h2>
        <p className="upload-modal-intro">Choose a 3D model or image to preview in the hero.</p>

        <div
          className={`upload-dropzone${dragging ? ' is-dragging' : ''}`}
          onDragEnter={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={(event) => {
            event.preventDefault()
            if (event.currentTarget === event.target) setDragging(false)
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <input
            accept=".glb,.gltf,.png,.jpg,.jpeg,.webp"
            aria-hidden="true"
            className="sr-only"
            id="upload-car-file"
            onChange={handleFileChange}
            ref={fileInputRef}
            tabIndex={-1}
            type="file"
          />
          <p>Drag and drop your car file here</p>
          <span>or</span>
          <button
            className="button button-ghost upload-choose-button"
            onClick={() => fileInputRef.current?.click()}
            type="button"
          >
            Choose file
          </button>
          <small>GLB, GLTF, PNG, JPG, JPEG, or WebP · up to 50 MB</small>
        </div>

        {error && <p className="upload-modal-error" role="alert">{error}</p>}

        {selectedFile && (
          <div className="upload-preview">
            {selectedFile.kind === 'image' ? (
              <img src={selectedFile.src} alt={`Preview of ${selectedFile.file.name}`} />
            ) : (
              <model-viewer
                src={selectedFile.src}
                alt={`3D preview of ${selectedFile.file.name}`}
                camera-controls
                auto-rotate
                auto-rotate-delay="0"
                touch-action="pan-y"
              />
            )}
            <div className="upload-preview-info">
              <span title={selectedFile.file.name}>{selectedFile.file.name}</span>
              <button className="upload-remove-button" onClick={removeFile} type="button">Remove</button>
            </div>
          </div>
        )}

        <p className="upload-modal-note">Preview only. Your file is not uploaded to any server.</p>
        <button
          className="button button-primary upload-use-button"
          disabled={!selectedFile}
          onClick={() => {
            if (!selectedFile) return
            onUseInHero(selectedFile.file, selectedFile.kind)
            onClose()
          }}
          type="button"
        >
          Use in hero
        </button>
      </section>
    </div>
  )
}

export default UploadCarModal

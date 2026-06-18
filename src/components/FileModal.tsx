import { useEffect, useState } from 'react'
import type { FileItem } from '../api/files'
import { getDownloadUrl } from '../api/files'

interface Props {
  file: FileItem | null
  onClose: () => void
}

export default function FileModal({ file, onClose }: Props) {
  const [url, setUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!file) { setUrl(null); return }
    setLoading(true)
    getDownloadUrl(file.id)
      .then(setUrl)
      .finally(() => setLoading(false))
  }, [file])

  if (!file) return null

  const isImage = file.mime_type?.startsWith('image/')
  const isPdf = file.mime_type === 'application/pdf'

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-3xl w-full">
        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>✕</button>
        <h3 className="font-bold text-lg mb-4 pr-8 truncate">{file.filename}</h3>

        <div className="flex items-center justify-center min-h-48">
          {loading && <span className="loading loading-spinner loading-lg" />}

          {!loading && url && isImage && (
            <img src={url} alt={file.filename} className="max-w-full max-h-[60vh] rounded-lg object-contain" />
          )}

          {!loading && url && isPdf && (
            <iframe src={url} title={file.filename} className="w-full h-[60vh] rounded-lg border border-base-300" />
          )}

          {!loading && url && !isImage && !isPdf && (
            <div className="flex flex-col items-center gap-4">
              <span className="text-6xl">📄</span>
              <p className="text-base-content/70">{file.filename}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Download
              </a>
            </div>
          )}
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </dialog>
  )
}

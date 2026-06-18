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
      <div className="modal-box max-w-3xl w-full bg-white/80 backdrop-blur-xl border border-dashed border-base-200 rounded-3xl shadow-sm p-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-dashed border-base-200">
          <h3 className="text-sm font-medium text-base-content truncate pr-4">{file.filename}</h3>
          <button className="btn btn-ghost btn-xs rounded-xl text-base-content/30 hover:text-base-content" onClick={onClose}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-center min-h-64 p-6">
          {loading && <span className="loading loading-spinner loading-md text-base-content/20" />}

          {!loading && url && isImage && (
            <img src={url} alt={file.filename} className="max-w-full max-h-[60vh] rounded-2xl object-contain" />
          )}

          {!loading && url && isPdf && (
            <iframe src={url} title={file.filename} className="w-full h-[60vh] rounded-2xl border border-dashed border-base-200" />
          )}

          {!loading && url && !isImage && !isPdf && (
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-base-100 border border-dashed border-base-200 flex items-center justify-center text-3xl">
                📄
              </div>
              <p className="text-sm text-base-content/50">{file.filename}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-neutral btn-sm rounded-xl">
                Download
              </a>
            </div>
          )}
        </div>
      </div>
      <div className="modal-backdrop bg-black/10 backdrop-blur-sm" onClick={onClose} />
    </dialog>
  )
}

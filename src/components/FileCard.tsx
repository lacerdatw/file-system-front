import type { FileItem } from '../api/files'

function fileIcon(mimeType: string | null) {
  if (!mimeType) return '📄'
  if (mimeType.startsWith('image/')) return null
  if (mimeType === 'application/pdf') return '📕'
  if (mimeType.includes('word') || mimeType.includes('document')) return '📝'
  if (mimeType.includes('sheet') || mimeType.includes('excel')) return '📊'
  if (mimeType.includes('zip') || mimeType.includes('compressed')) return '🗜️'
  return '📄'
}

function formatSize(bytes: number | null) {
  if (bytes === null) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

interface Props {
  file: FileItem
  onClick: () => void
  onDelete: () => void
}

export default function FileCard({ file, onClick, onDelete }: Props) {
  const icon = fileIcon(file.mime_type)
  const isImage = file.mime_type?.startsWith('image/')

  return (
    <div
      className="group relative rounded-2xl overflow-hidden bg-base-200 cursor-pointer hover:shadow-lg transition-shadow aspect-square"
      onClick={onClick}
    >
      {isImage ? (
        <img
          src={`http://localhost:3005/files/${file.id}/thumbnail`}
          alt={file.filename}
          className="w-full h-full object-cover"
          onError={(e) => {
            const el = e.currentTarget
            el.style.display = 'none'
            el.nextElementSibling?.classList.remove('hidden')
          }}
        />
      ) : null}

      <div className={`${isImage ? 'hidden' : ''} w-full h-full flex flex-col items-center justify-center gap-2`}>
        <span className="text-5xl">{icon}</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
        <p className="text-white text-xs font-medium truncate">{file.filename}</p>
        <p className="text-white/70 text-xs">{formatSize(file.size)}</p>
      </div>

      <button
        className="absolute top-2 right-2 btn btn-circle btn-xs btn-error opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => { e.stopPropagation(); onDelete() }}
        title="Delete"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

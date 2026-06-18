import type { FileItem } from '../api/files'

function mimeIcon(mimeType: string | null) {
  if (!mimeType) return '📄'
  if (mimeType === 'application/pdf') return '📕'
  if (mimeType.includes('word') || mimeType.includes('document')) return '📝'
  if (mimeType.includes('sheet') || mimeType.includes('excel')) return '📊'
  if (mimeType.includes('zip') || mimeType.includes('compressed')) return '🗜️'
  if (mimeType.startsWith('video/')) return '🎬'
  if (mimeType.startsWith('audio/')) return '🎵'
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
  view: 'grid' | 'list'
  onClick: () => void
  onDelete: () => void
}

export default function FileCard({ file, view, onClick, onDelete }: Props) {
  const isImage = file.mime_type?.startsWith('image/')

  if (view === 'list') {
    return (
      <div
        className="group flex items-center gap-4 px-4 py-3 bg-white/60 backdrop-blur-sm border border-dashed border-base-200 rounded-2xl cursor-pointer hover:bg-white/90 hover:border-base-300 transition-all duration-200"
        onClick={onClick}
      >
        <div className="w-9 h-9 rounded-xl bg-base-100 border border-dashed border-base-200 flex items-center justify-center shrink-0 text-base overflow-hidden">
          {isImage
            ? <img src={`http://localhost:3005/files/${file.id}/preview`} alt="" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            : mimeIcon(file.mime_type)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-base-content truncate">{file.filename}</p>
          <p className="text-xs text-base-content/30">{formatSize(file.size)}</p>
        </div>
        <p className="text-xs text-base-content/25 shrink-0 hidden sm:block">
          {new Date(file.created_at).toLocaleDateString()}
        </p>
        <button
          className="btn btn-ghost btn-xs rounded-xl text-base-content/20 hover:text-error hover:bg-error/10 opacity-0 group-hover:opacity-100 transition-all"
          onClick={(e) => { e.stopPropagation(); onDelete() }}
          title="Delete"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    )
  }

  return (
    <div
      className="group relative bg-white/60 backdrop-blur-sm border border-dashed border-base-200 rounded-2xl overflow-hidden cursor-pointer hover:bg-white/90 hover:border-base-300 hover:shadow-sm transition-all duration-200 aspect-square"
      onClick={onClick}
    >
      {isImage ? (
        <img
          src={`http://localhost:3005/files/${file.id}/preview`}
          alt={file.filename}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const fallback = e.currentTarget.nextElementSibling as HTMLElement | null
            if (fallback) fallback.style.display = 'flex'
          }}
        />
      ) : null}

      <div
        className={`${isImage ? 'hidden' : 'flex'} w-full h-full flex-col items-center justify-center`}
        style={isImage ? { display: 'none' } : {}}
      >
        <span className="text-2xl">{mimeIcon(file.mime_type)}</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/20 to-transparent p-2.5">
        <p className="text-white text-[10px] font-medium truncate drop-shadow">{file.filename}</p>
        <p className="text-white/60 text-[10px] drop-shadow">{formatSize(file.size)}</p>
      </div>

      <button
        className="absolute top-1.5 right-1.5 btn btn-circle btn-xs bg-white/80 backdrop-blur-sm border border-dashed border-base-200 text-base-content/30 hover:text-error hover:border-error/30 hover:bg-white opacity-0 group-hover:opacity-100 transition-all duration-200"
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

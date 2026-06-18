import { useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useUpload } from '../hooks/useFiles'
import logo from '../assets/logo.png'

interface Props {
  view: 'grid' | 'list'
  onViewChange: (v: 'grid' | 'list') => void
}

export default function Navbar({ view, onViewChange }: Props) {
  const { logout } = useAuth()
  const inputRef = useRef<HTMLInputElement>(null)
  const { mutate: upload, isPending } = useUpload()

  function handleFiles(files: FileList | null) {
    if (!files) return
    Array.from(files).forEach((file) => upload(file))
  }

  return (
    <div className="sticky top-0 z-10 bg-white/70 backdrop-blur-xl border-b border-dashed border-base-200 px-6 h-14 flex items-center gap-4">
      <img src={logo} alt="FileSystem" className="h-7 flex-1" style={{ objectFit: 'contain', objectPosition: 'left' }} />

      {/* view toggle */}
      <div className="join border border-dashed border-base-200 rounded-xl overflow-hidden">
        <button
          className={`join-item btn btn-xs border-0 rounded-none px-3 ${view === 'grid' ? 'bg-base-content text-base-100' : 'bg-transparent text-base-content/40 hover:bg-base-200'}`}
          onClick={() => onViewChange('grid')}
          title="Grid view"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
            <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zm8 0A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm-8 8A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm8 0A1.5 1.5 0 0 1 10.5 9h3A1.5 1.5 0 0 1 15 10.5v3A1.5 1.5 0 0 1 13.5 15h-3A1.5 1.5 0 0 1 9 13.5v-3z"/>
          </svg>
        </button>
        <button
          className={`join-item btn btn-xs border-0 rounded-none px-3 ${view === 'list' ? 'bg-base-content text-base-100' : 'bg-transparent text-base-content/40 hover:bg-base-200'}`}
          onClick={() => onViewChange('list')}
          title="List view"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"/>
          </svg>
        </button>
      </div>

      <button
        className="btn btn-sm btn-neutral rounded-xl h-8 min-h-0 px-4 text-xs"
        onClick={() => inputRef.current?.click()}
        disabled={isPending}
      >
        {isPending ? <span className="loading loading-spinner loading-xs" /> : 'Upload'}
      </button>

      <button className="btn btn-ghost btn-sm rounded-xl h-8 min-h-0 px-3 text-xs text-base-content/40 hover:text-base-content" onClick={logout}>
        Logout
      </button>

      <input ref={inputRef} type="file" className="hidden" multiple onChange={(e) => handleFiles(e.target.files)} />
    </div>
  )
}

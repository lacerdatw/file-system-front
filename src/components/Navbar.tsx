import { useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useUpload } from '../hooks/useFiles'

export default function Navbar() {
  const { logout } = useAuth()
  const inputRef = useRef<HTMLInputElement>(null)
  const { mutate: upload, isPending } = useUpload()

  function handleFiles(files: FileList | null) {
    if (!files) return
    Array.from(files).forEach((file) => upload(file))
  }

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="flex-1">
        <span className="text-xl font-semibold">FileSystem</span>
      </div>
      <div className="flex gap-2">
        <button
          className="btn btn-primary btn-sm"
          onClick={() => inputRef.current?.click()}
          disabled={isPending}
        >
          {isPending ? <span className="loading loading-spinner loading-xs" /> : 'Upload'}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
      </div>
      <input ref={inputRef} type="file" className="hidden" multiple onChange={(e) => handleFiles(e.target.files)} />
    </div>
  )
}

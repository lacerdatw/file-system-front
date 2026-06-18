import { useRef } from 'react'
import type { DragEvent } from 'react'
import { useUpload } from '../hooks/useFiles'

export default function EmptyState() {
  const inputRef = useRef<HTMLInputElement>(null)
  const { mutate: upload, isPending } = useUpload()

  function handleFiles(files: FileList | null) {
    if (!files) return
    Array.from(files).forEach((file) => upload(file))
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f8fb]">
      <div
        className="flex flex-col items-center justify-center w-64 h-64 rounded-full border-2 border-dashed border-base-300 bg-white/50 backdrop-blur-sm cursor-pointer hover:border-base-content/30 hover:bg-white/70 transition-all duration-300"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
      >
        {isPending ? (
          <span className="loading loading-spinner loading-md text-base-content/30" />
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12V4m0 0L8 8m4-4 4 4" />
            </svg>
            <p className="mt-3 text-xs text-base-content/30 text-center leading-relaxed">Drop files here<br />or click to upload</p>
          </>
        )}
        <input ref={inputRef} type="file" className="hidden" multiple onChange={(e) => handleFiles(e.target.files)} />
      </div>
    </div>
  )
}

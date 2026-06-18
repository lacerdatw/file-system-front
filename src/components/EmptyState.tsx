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
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div
        className="flex flex-col items-center justify-center w-72 h-72 rounded-full border-4 border-dashed border-primary cursor-pointer hover:bg-primary/5 transition-colors"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
      >
        {isPending ? (
          <span className="loading loading-spinner loading-lg text-primary" />
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12V4m0 0L8 8m4-4 4 4" />
            </svg>
            <p className="mt-4 text-sm text-base-content/60 text-center px-6">Drop files here or click to upload</p>
          </>
        )}
        <input ref={inputRef} type="file" className="hidden" multiple onChange={(e) => handleFiles(e.target.files)} />
      </div>
    </div>
  )
}

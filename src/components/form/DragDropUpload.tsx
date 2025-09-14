import { useCallback, useState } from 'react'

export function DragDropUpload({ onFiles }: { onFiles: (files: File[]) => void }) {
  const [over, setOver] = useState(false)
  const [previews, setPreviews] = useState<string[]>([])
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); setOver(false)
    const files = Array.from(e.dataTransfer.files)
    setPreviews(files.map(f => URL.createObjectURL(f)))
    onFiles(files)
  }, [onFiles])
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setPreviews(files.map(f => URL.createObjectURL(f)))
    onFiles(files)
  }
  return (
    <div
      onDragOver={e => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
      className={`rounded-xl border-2 border-dashed p-6 text-center ${over ? 'border-cyan-400 bg-cyan-500/10' : 'border-white/20 bg-white/5'}`}
    >
      <input aria-label="Upload files" type="file" multiple className="hidden" id="file-input" onChange={handleChange} />
      <label htmlFor="file-input" className="cursor-pointer">
        <div className="font-medium">Drag & drop files here</div>
        <div className="text-sm text-gray-400">or click to browse</div>
      </label>
      {previews.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mt-4">
          {previews.map((src, i) => (
            <img alt={`preview-${i}`} key={i} src={src} className="rounded-lg h-24 w-full object-cover" />
          ))}
        </div>
      )}
    </div>
  )
}

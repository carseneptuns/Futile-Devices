import { Upload } from 'lucide-react'
import { useDropzone } from 'react-dropzone'

import { ACCEPTED_IMAGES, MAX_UPLOAD_BYTES } from '../utils/files.js'

export default function PhotoDropzone({ onFile, onReject, label = 'Upload your photograph' }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPTED_IMAGES,
    maxSize: MAX_UPLOAD_BYTES,
    multiple: false,
    onDrop: (accepted, rejected) => {
      if (accepted[0]) onFile(accepted[0])
      else if (rejected[0]) {
        const tooLarge = rejected[0].errors.some((e) => e.code === 'file-too-large')
        onReject(tooLarge ? 'That file is over 7.5 MB. Choose a smaller one.' : 'Choose a single JPEG, PNG or WebP photograph.')
      }
    },
  })

  return (
    <div
      {...getRootProps({ role: 'button', 'aria-label': label })}
      className={`flex cursor-pointer flex-col items-center gap-2 border border-dashed border-umber/60 px-4 py-6 text-center ${
        isDragActive ? 'bg-parchment' : ''
      }`}
    >
      <input {...getInputProps()} />
      <Upload aria-hidden="true" className="size-5" />
      <span className="text-base">{label}</span>
      <span className="text-xs">JPEG, PNG or WebP, up to 7.5 MB</span>
    </div>
  )
}

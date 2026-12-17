import { Download, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { apiAsset } from '../services/api.js'
import { canvasToBlob, downloadBlob, loadImage } from '../utils/files.js'
import PostcardCanvas from './PostcardCanvas.jsx'

export default function SavedPostcard({ postcard, onDelete }) {
  const canvas = useRef(null)
  const [image, setImage] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadImage(apiAsset(postcard.image_url))
      .then((loaded) => !cancelled && setImage(loaded))
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [postcard.image_url])

  const download = async () => {
    const blob = await canvasToBlob(canvas.current, 'image/png')
    downloadBlob(blob, `futile-devices-postcard-${postcard.id}.png`)
  }

  return (
    <li>
      <PostcardCanvas
        ref={canvas}
        className="shadow-lg"
        card={{
          image,
          story: postcard.story,
          creatorName: postcard.creator_name,
          date: postcard.postcard_date,
          watermarkSide: postcard.watermark_side,
        }}
      />
      {failed && <p role="alert" className="mt-2 text-sm">The photograph for this card is missing.</p>}
      <div className="mt-3 flex gap-3">
        <button type="button" className="btn" onClick={download} disabled={!image}>
          <Download aria-hidden="true" className="size-4" /> Download
        </button>
        <button type="button" className="btn" onClick={() => onDelete(postcard)}>
          <Trash2 aria-hidden="true" className="size-4" /> Delete
        </button>
      </div>
    </li>
  )
}

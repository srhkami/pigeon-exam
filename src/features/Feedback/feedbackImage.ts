import imageCompression from 'browser-image-compression'

export const FEEDBACK_IMAGE_TARGET_BYTES = 1024 * 1024
export const FEEDBACK_IMAGE_MAX_BYTES = 2 * 1024 * 1024
export const FEEDBACK_IMAGE_MAX_EDGE = 2000
export const FEEDBACK_IMAGE_MAX_PIXELS = 4_000_000

const JPEG = 'image/jpeg'
const PNG = 'image/png'
const WEBP = 'image/webp'

function assertStaticImage(bytes: Uint8Array, type: string) {
  if (type === 'image/gif') throw new Error('不支援動畫圖片，請改選靜態圖片。')
  const header = String.fromCharCode(...bytes.subarray(0, 12))
  const valid = (type === JPEG && header.startsWith('\xff\xd8\xff'))
    || (type === PNG && header.startsWith('\x89PNG\r\n\x1a\n'))
    || (type === WEBP && header.startsWith('RIFF') && header.slice(8) === 'WEBP')
  if (!valid) throw new Error('圖片格式不符，請重新選擇或移除圖片。')
  if (type === PNG) {
    for (let i = 8; i + 12 <= bytes.length;) {
      const length = new DataView(bytes.buffer, bytes.byteOffset + i, 4).getUint32(0)
      if (i + 12 + length > bytes.length) break
      if (String.fromCharCode(...bytes.subarray(i + 4, i + 8)) === 'acTL') {
        throw new Error('不支援動畫圖片，請改選靜態圖片。')
      }
      i += length + 12
    }
    return
  }
  if (type === WEBP && bytes.length >= 21 && String.fromCharCode(...bytes.subarray(12, 16)) === 'VP8X') {
    if ((bytes[20] & 0x02) !== 0) throw new Error('不支援動畫圖片，請改選靜態圖片。')
  }
}

export async function compressFeedbackImage(file: File): Promise<File> {
  const bytes = new Uint8Array(await (file.type === PNG ? file : file.slice(0, 21)).arrayBuffer())
  assertStaticImage(bytes, file.type)
  const compressed = await imageCompression(file, {
    maxSizeMB: FEEDBACK_IMAGE_TARGET_BYTES / (1024 * 1024),
    maxWidthOrHeight: FEEDBACK_IMAGE_MAX_EDGE,
    fileType: JPEG,
    useWebWorker: false,
  })
  if (compressed.size > FEEDBACK_IMAGE_MAX_BYTES) throw new Error('圖片壓縮後仍超過 2 MiB，請改選較小的圖片。')
  assertStaticImage(new Uint8Array(await compressed.slice(0, 3).arrayBuffer()), JPEG)
  const bitmap = await createImageBitmap(compressed)
  try {
    if (bitmap.width > FEEDBACK_IMAGE_MAX_EDGE || bitmap.height > FEEDBACK_IMAGE_MAX_EDGE || bitmap.width * bitmap.height > FEEDBACK_IMAGE_MAX_PIXELS) {
      throw new Error('圖片尺寸超過允許範圍，請改選其他圖片。')
    }
  } finally {
    bitmap.close()
  }
  return new File([compressed], 'feedback.jpg', {type: JPEG, lastModified: Date.now()})
}

export function validateFeedbackImageInput(file: File) {
  if (![JPEG, PNG, WEBP].includes(file.type)) throw new Error('請選擇 JPEG、PNG 或靜態 WebP 圖片。')
  return file
}

export function createFeedbackImagePayload(fields: Record<string, unknown>, image: File) {
  const payload = new FormData()
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== null && value !== undefined) payload.append(key, String(value))
  })
  payload.append('image', image, 'feedback.jpg')
  return payload
}
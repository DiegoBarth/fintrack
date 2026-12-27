function driveFileId(url: string): string | null {
  const patterns = [
    /\/file\/d\/([^/]+)/,
    /[?&]id=([^&]+)/,
    /googleusercontent\.com\/d\/([^/?]+)/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match?.[1]) return match[1]
  }

  return null
}

/** Turns the image value returned by the API into a URL the browser can load. */
export function cardImageSrc(image?: string): string | null {
  const value = image?.trim()
  if (!value || !/^https?:\/\//i.test(value)) return null

  const isDrive = /(?:drive|docs)\.google\.com|googleusercontent\.com/i.test(value)
  const fileId = isDrive ? driveFileId(value) : null
  if (fileId) {
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1000`
  }

  return value
}

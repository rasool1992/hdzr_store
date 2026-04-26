interface ImageOptimizationOptions {
  quality?: number
  fit?: 'crop'
}

export function getOptimizedImageUrl(
  imageUrl: string,
  width: number,
  options: ImageOptimizationOptions = {},
) {
  try {
    const url = new URL(imageUrl)

    url.searchParams.set('w', String(width))
    url.searchParams.set('q', String(options.quality ?? 80))
    url.searchParams.set('auto', 'format')

    if (options.fit) {
      url.searchParams.set('fit', options.fit)
    }

    return url.toString()
  } catch {
    return imageUrl
  }
}

export function getResponsiveImageSrcset(
  imageUrl: string,
  widths: number[],
  options: ImageOptimizationOptions = {},
) {
  return widths
    .map((width) => `${getOptimizedImageUrl(imageUrl, width, options)} ${width}w`)
    .join(', ')
}

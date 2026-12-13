export function imageSources(photo) {
  const src = photo.src || `/photos/${photo.id}-1600.webp`;
  const thumbnail = photo.thumbnail || `/photos/${photo.id}-640.webp`;
  // Do not guess widths for legacy/static assets. A single truthful candidate
  // remains usable until the exact thumbnail width is available.
  const srcSet = photo.thumbnailWidth && photo.thumbnailWidth < photo.width
    ? `${thumbnail} ${photo.thumbnailWidth}w, ${src} ${photo.width}w`
    : `${src} ${photo.width}w`;
  return {src,srcSet};
}
// A 3:2 photograph sets the reference area for each viewport. Scaling its
// width by the square root of the relative aspect ratio preserves that area.
export function seriesImageSize({width, height}) {
  const ratio = width > 0 && height > 0 ? width / height : 1.5;
  const scale = Math.sqrt(ratio / 1.5);
  const desktop = Math.min(1, 0.72 * scale);
  const mobile = Math.min(1, scale);
  return {
    style: {'--series-width': `${desktop * 100}%`, '--series-mobile-width': `${mobile * 100}%`},
    sizes: `(max-width: 700px) calc(${100 * mobile}vw - ${40 * mobile}px), ${76 * desktop}vw`,
  };
}

export function gallerySizes(index, layout=null) {
  if (layout) {
    const mobile = `calc(${100*layout.mobileSpan/6}vw - ${28*layout.mobileSpan/6+12}px)`;
    return `(max-width: 700px) ${mobile}, ${(22/3)*layout.span-2}vw`;
  }
  const column=[5,4,4,6,6,4,5,4][index%8];
  const mobileColumn=[5,4,4,5,6,4,5,4][index%8];
  const mobile=`calc(${Number((100*mobileColumn/6).toFixed(4))}vw - ${Number((28*mobileColumn/6+12).toFixed(4))}px)`;
  return `(max-width: 700px) ${mobile}, ${Number(((22/3)*column-2).toFixed(4))}vw`;
}
export const coverSizes='(max-width: 700px) calc(100vw - 48px), 54.72vw';
export const aboutSizes='(max-width: 700px) calc(80vw - 38.4px), 32.273vw';

export default function Figure({ src, alt, caption }) {
  return (
    <figure className="fig">
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

// Shows the horizontal image on laptops and the vertical one on phones.
// Uses the original files, not next/image, so animated GIFs and WebPs keep playing.
export default function AboutImage({ laptop, phone }) {
  const main = laptop || phone;
  if (!main) return null;

  return (
    <picture>
      {phone && (
        <source
          media="(max-width: 767.98px)"
          srcSet={phone.src}
          width={phone.width}
          height={phone.height}
        />
      )}
      <img
        className="about-image"
        src={main.src}
        width={main.width}
        height={main.height}
        alt={main.alt}
      />
    </picture>
  );
}

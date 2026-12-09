/** Print do app Afipe dentro de uma moldura de celular. */
export default function PhoneShot({ src, alt, className = "" }) {
  return (
    <div
      className={`rounded-[2rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.45)] overflow-hidden ${className}`}
    >
      <img src={src} alt={alt} loading="lazy" className="block w-full h-auto rounded-[1.6rem]" />
    </div>
  );
}

/* eslint-disable @next/next/no-img-element */
// Pre-sized WebP files live in public/img as <name>-<width>.webp (see scripts/optimize-images.mjs).
// Next's image optimizer is off (images.unoptimized), so responsive sizing is done with srcSet here.

const HERO = [1280, 1920];
const BIG = [800, 1440];
const MID = [640, 1080];

const TIERS: Record<string, number[]> = {
  "hero-dumbbell": HERO, "hero-pilates": HERO, "hero-rig": HERO, "hero-core": HERO, "hero-kettlebell": HERO,
  "cliff-crew": BIG, "class-stronger": BIG, "class-pilates": BIG, "class-coach": BIG, "class-gym": BIG,
  "class-hiit": BIG, "class-body": BIG, "pilates-class": BIG, plate: BIG, "rig-duo": BIG, "why-value": BIG,
};

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  pos?: string;
  eager?: boolean;
  priority?: boolean;
  className?: string;
  /** Portrait crop served to portrait phones (public/img/<name>-m.webp). */
  mobile?: boolean;
};

export default function Pic({ name, alt, sizes = "50vw", pos, eager, priority, className, mobile }: Props) {
  const widths = TIERS[name] ?? MID;
  const srcSet = widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
  const img = (
    <img
      src={`/img/${name}-${widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={["pic", mobile && "has-m", className].filter(Boolean).join(" ")}
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
  if (!mobile) return img;
  return (
    <picture>
      <source media="(max-aspect-ratio: 3/4)" srcSet={`/img/${name}-m.webp`} />
      {img}
    </picture>
  );
}

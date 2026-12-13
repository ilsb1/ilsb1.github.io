import { useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigationType } from "react-router-dom";
import { IconArrowRight, IconClose, IconExpand, IconWave } from "./icons";

// Artwork follows the printed unit numbers, not the legacy IDs in QR links.
const visuals: Record<number, { width: number; height: number; alt: string }> = {
  1: { width: 1711, height: 919, alt: "Three students recommend sights in Baku to a tourist, alongside photos of the landmarks." },
  2: { width: 1536, height: 1024, alt: "A student considers a scientist, a musician, athletes and other possible role models." },
  3: { width: 1448, height: 1086, alt: "A lecturer presents learning styles and study strategies to a class." },
  4: { width: 1536, height: 1024, alt: "Three students in a café discuss a smartwatch, a virtual reality headset and a robot." },
  5: { width: 1536, height: 1024, alt: "Mona Lisa, The Starry Night, The Scream and Girl with a Pearl Earring side by side." },
  6: { width: 1194, height: 555, alt: "Film posters for Harry Potter, The Hunger Games, The Lord of the Rings, Life of Pi and The Diary of Anne Frank." },
  7: { width: 1672, height: 941, alt: "A fashion show, shopping apps and parcels illustrate how students shop for clothes." },
  8: { width: 1672, height: 941, alt: "Students exercise on campus above pictures of a balanced meal, sleep and heart health." },
  9: { width: 1323, height: 484, alt: "Backpackers reading a map and a couple at a beach resort show two ways to travel." },
  10: { width: 1672, height: 941, alt: "A weather presenter points out forecasts for Northern Europe, Southeast Asia and South America." },
  11: { width: 1672, height: 941, alt: "Students compare industrial pollution and drought with wind power and green spaces." },
  12: { width: 1491, height: 1055, alt: "Two teachers lead classes in a city high-rise and a rural school." },
};

function imageUrl(unit: number, suffix = "") {
  const name = `unit-${String(unit).padStart(2, "0")}${suffix}`;
  return new URL(`../assets/listenings/${name}.webp`, import.meta.url).href;
}

export function UnitCard({ unit, to }: { unit: number; to: string }) {
  const thumbnail = imageUrl(unit, "-480");
  const { width, height } = visuals[unit];
  const wide = width / height > 16 / 9;
  return (
    <li>
      <Link to={to} className="unit-card">
        <span className="unit-card__preview">
          {wide && <span className="unit-card__mat" style={{ backgroundImage: `url("${thumbnail}")` }} />}
          <img src={thumbnail} loading="lazy" alt="" />
        </span>
        <span className="unit-number">Unit {unit} <IconArrowRight size={20} /></span>
      </Link>
    </li>
  );
}

export default function ListeningVisual({ unit, title }: { unit: number; title: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const navigation = useNavigationType();
  const visual = visuals[unit];
  const fullSize = imageUrl(unit);
  const medium = imageUrl(unit, "-880");

  // Opening a unit near the bottom of the gallery should start at its picture.
  useLayoutEffect(() => {
    if (navigation === "PUSH") window.scrollTo(0, 0);
  }, [navigation, unit]);

  return (
    <>
      <figure className="listening-visual">
        <img
          className="listening-visual__image"
          src={medium}
          srcSet={`${imageUrl(unit, "-480")} 480w, ${medium} 880w, ${fullSize} ${visual.width}w`}
          sizes="(max-width: 815px) min(94vw, 560px), (max-width: 1200px) 54vw, 640px"
          {...visual}
        />
        <figcaption>
          <h2><IconWave size={24} />{title}</h2>
          <button
            type="button"
            className="listening-visual__expand"
            aria-haspopup="dialog"
            onKeyDown={(event) => {
              if (event.key === " ") event.stopPropagation();
            }}
            onClick={() => viewer.current?.showModal()}
          >
            <IconExpand /> Enlarge
          </button>
        </figcaption>
      </figure>
      <dialog
        className="visual-viewer"
        ref={viewer}
        aria-label={`Unit ${unit} image`}
        onKeyDown={(event) => event.stopPropagation()}
        onClose={() => setZoomed(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        <div className="visual-viewer__tools">
          <button type="button" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? "Fit to screen" : "Zoom in"}
          </button>
          <button type="button" onClick={() => viewer.current?.close()} aria-label="Close image">
            <IconClose size={22} />
          </button>
        </div>
        <div className="visual-viewer__canvas">
          <img src={fullSize} loading="lazy" className={zoomed ? "is-zoomed" : ""} {...visual} />
        </div>
      </dialog>
    </>
  );
}

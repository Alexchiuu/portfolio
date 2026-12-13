"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryPhoto = {
  src: string;
  alt: string;
  location: string;
  /** Already formatted, e.g. "20 June 2025". */
  date: string | null;
  latitude: number | null;
  longitude: number | null;
};

export type GalleryGroup = {
  id: string;
  label: string;
  /** e.g. "June 2025" */
  period: string;
  photos: GalleryPhoto[];
};

type CameraDetails = { camera?: string; lens?: string; settings: string[] };

const THUMB_SIZES = "(min-width: 1216px) 270px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 48vw";

export default function Gallery({ groups }: { groups: GalleryGroup[] }) {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const shown = filter === "all" ? groups : groups.filter((group) => group.id === filter);
  const sequence = shown.flatMap((group) => group.photos);
  const starts = shown.map((_, i) =>
    shown.slice(0, i).reduce((count, group) => count + group.photos.length, 0),
  );
  const total = groups.reduce((count, group) => count + group.photos.length, 0);
  const count = sequence.length;

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((index) => (index === null ? index : (index + delta + count) % count));
    },
    [count],
  );

  if (total === 0) {
    return (
      <p className="container-page border-t border-black py-16 text-neutral-600">
        No photographs have been added yet.
      </p>
    );
  }

  return (
    <>
      <div className="container-page">
        <div
          role="group"
          aria-label="Filter by location"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0"
        >
          <FilterButton
            label="All"
            count={total}
            active={filter === "all"}
            onClick={() => setFilter("all")}
          />
          {groups.map((group) => (
            <FilterButton
              key={group.id}
              label={group.label}
              count={group.photos.length}
              active={filter === group.id}
              onClick={() => setFilter(group.id)}
            />
          ))}
        </div>
      </div>

      <div className="pb-8">
        {shown.map((group, gi) => (
          <section
            key={group.id}
            aria-labelledby={`${group.id}-heading`}
            className="container-page mt-12 md:mt-16"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-black pt-5">
              <h2 id={`${group.id}-heading`} className="font-serif text-3xl leading-tight">
                {group.label}
              </h2>
              <p className="label">
                {group.period && `${group.period} · `}
                {group.photos.length} {group.photos.length === 1 ? "photograph" : "photographs"}
              </p>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
              {group.photos.map((photo, pi) => {
                const index = starts[gi] + pi;
                return (
                  <li key={photo.src}>
                    <button
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setOpenIndex(index);
                      }}
                      className="group relative block aspect-square w-full overflow-hidden bg-neutral-100"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        loading={index < 4 ? "eager" : undefined}
                        sizes={THUMB_SIZES}
                        className="object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {openIndex !== null && sequence[openIndex] && (
        <Lightbox
          photo={sequence[openIndex]}
          position={openIndex + 1}
          count={count}
          onClose={close}
          onStep={step}
        />
      )}
    </>
  );
}

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex h-10 shrink-0 items-center gap-2 border border-black px-4 text-sm transition-colors ${
        active ? "bg-black text-white" : "bg-white text-black hover:bg-neutral-100"
      }`}
    >
      {label}
      <span className="font-mono text-xs opacity-60">{count}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Viewer                                                                    */
/* -------------------------------------------------------------------------- */

function Lightbox({
  photo,
  position,
  count,
  onClose,
  onStep,
}: {
  photo: GalleryPhoto;
  position: number;
  count: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [details, setDetails] = useState<Record<string, CameraDetails | null>>({});

  // Focus the dialog and stop the page behind it from scrolling.
  useEffect(() => {
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  // Keyboard: Escape closes, arrows step, Tab stays inside the dialog.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        onStep(-1);
      } else if (event.key === "ArrowRight") {
        onStep(1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onStep]);

  // Read the camera settings from the original file's EXIF data.
  useEffect(() => {
    const src = photo.src;
    let cancelled = false;
    loadCameraDetails(src).then((result) => {
      if (!cancelled) {
        setDetails((current) => (src in current ? current : { ...current, [src]: result }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [photo.src]);

  const camera = details[photo.src];
  const cameraLoaded = photo.src in details;
  const hasCoordinates = photo.latitude !== null && photo.longitude !== null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.location}, photograph ${position} of ${count}`}
      className="on-dark fixed inset-0 z-50 flex flex-col bg-black text-white"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-800 px-4 md:px-6">
        <p className="label text-neutral-400">
          {position} / {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-10 items-center gap-2 border border-neutral-700 px-3 text-sm transition-colors hover:bg-white hover:text-black"
        >
          Close <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
        }}
      >
        <p className="label absolute inset-0 flex items-center justify-center text-neutral-500">
          Loading…
        </p>
        <div className="absolute inset-3 md:inset-8">
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            loading="eager"
            sizes="(min-width: 768px) 92vw, 100vw"
            className="object-contain"
          />
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous photograph"
              className="absolute top-1/2 left-2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-neutral-700 bg-black/70 text-lg transition-colors hover:bg-white hover:text-black md:left-6"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next photograph"
              className="absolute top-1/2 right-2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center border border-neutral-700 bg-black/70 text-lg transition-colors hover:bg-white hover:text-black md:right-6"
            >
              <span aria-hidden="true">→</span>
            </button>
          </>
        )}
      </div>

      <div className="grid shrink-0 gap-3 border-t border-neutral-800 px-4 py-4 md:grid-cols-[1fr_auto] md:items-end md:px-6">
        <div>
          <p className="font-serif text-xl leading-tight md:text-2xl">{photo.location}</p>
          {photo.date && <p className="mt-1 text-sm text-neutral-400">{photo.date}</p>}
        </div>
        <div className="font-mono text-xs leading-relaxed text-neutral-400 md:text-right">
          {!cameraLoaded ? (
            <p>Reading camera data…</p>
          ) : camera ? (
            <>
              {(camera.camera || camera.lens) && (
                <p className="text-neutral-200">
                  {[camera.camera, camera.lens].filter(Boolean).join(" · ")}
                </p>
              )}
              {camera.settings.length > 0 && <p>{camera.settings.join(" · ")}</p>}
            </>
          ) : (
            <p>Camera data unavailable</p>
          )}
          {hasCoordinates && (
            <a
              href={`https://www.google.com/maps?q=${photo.latitude},${photo.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-1 inline-block text-neutral-200"
            >
              View on map ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  EXIF                                                                      */
/* -------------------------------------------------------------------------- */

const cameraCache = new Map<string, Promise<CameraDetails | null>>();

function loadCameraDetails(src: string): Promise<CameraDetails | null> {
  let pending = cameraCache.get(src);
  if (!pending) {
    pending = import("exifr")
      .then(({ default: exifr }) =>
        exifr.parse(src, {
          pick: ["Make", "Model", "LensModel", "FocalLength", "FNumber", "ExposureTime", "ISO"],
        }),
      )
      .then((data) => (data ? summarize(data) : null))
      .catch(() => null);
    cameraCache.set(src, pending);
  }
  return pending;
}

function summarize(data: Record<string, unknown>): CameraDetails {
  const make = typeof data.Make === "string" ? data.Make.trim() : "";
  const model = typeof data.Model === "string" ? data.Model.trim() : "";
  // "SONY" -> "Sony"; drop the make if the model already starts with it.
  const prettyMake =
    make && make === make.toUpperCase() ? make[0] + make.slice(1).toLowerCase() : make;
  const prettyModel =
    make && model.toUpperCase().startsWith(make.toUpperCase())
      ? model.slice(make.length).trim()
      : model;

  const settings: string[] = [];
  if (typeof data.FocalLength === "number") settings.push(`${Math.round(data.FocalLength)} mm`);
  if (typeof data.FNumber === "number") settings.push(`f/${data.FNumber}`);
  if (typeof data.ExposureTime === "number" && data.ExposureTime > 0) {
    settings.push(
      data.ExposureTime >= 1
        ? `${data.ExposureTime} s`
        : `1/${Math.round(1 / data.ExposureTime)} s`,
    );
  }
  if (typeof data.ISO === "number") settings.push(`ISO ${data.ISO}`);

  return {
    camera: [prettyMake, prettyModel].filter(Boolean).join(" ") || undefined,
    lens: typeof data.LensModel === "string" ? data.LensModel.trim() : undefined,
    settings,
  };
}

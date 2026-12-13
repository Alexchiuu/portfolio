import type { Metadata } from "next";
import library from "@/public/photography/metadata.json";
import Gallery, { type GalleryGroup, type GalleryPhoto } from "../components/Gallery";
import { PageHeader } from "../components/Section";
import { profile } from "../content";

export const metadata: Metadata = {
  title: "Photography",
  description: `Travel photographs by ${profile.name}, grouped by location.`,
};

type PhotoRecord = {
  filename: string;
  latitude: number | null;
  longitude: number | null;
  city: string;
  date: string | null;
};

/** English names for the place names stored in metadata.json. */
const PLACE_NAMES: Record<string, string> = {
  "京都市": "Kyoto",
  "大阪市": "Osaka",
  "横浜市": "Yokohama",
  "渋谷区": "Tokyo",
};

const UNPLACED = new Set(["No GPS Data", "Unknown", "Error", ""]);

/*
 * The dates in metadata.json were read from the camera clock on a machine set
 * to Taipei time, so formatting them in that zone gives back the date the
 * camera recorded.
 */
const TIME_ZONE = "Asia/Taipei";
const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: TIME_ZONE,
});
const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: TIME_ZONE,
});

function buildGroups(records: PhotoRecord[]): GalleryGroup[] {
  const byPlace = new Map<string, PhotoRecord[]>();
  for (const record of records) {
    const key = UNPLACED.has(record.city) ? "" : record.city;
    byPlace.set(key, [...(byPlace.get(key) ?? []), record]);
  }

  return [...byPlace.entries()]
    .map(([city, items]) => {
      const sorted = [...items].sort(
        (a, b) =>
          (a.date ?? "").localeCompare(b.date ?? "") || a.filename.localeCompare(b.filename),
      );
      const label = city ? (PLACE_NAMES[city] ?? city) : "Location not recorded";
      const dates = sorted.map((r) => r.date).filter((d): d is string => Boolean(d));

      let period = "";
      if (dates.length > 0) {
        const first = monthFormat.format(new Date(dates[0]));
        const last = monthFormat.format(new Date(dates[dates.length - 1]));
        period = first === last ? first : `${first} – ${last}`;
      }

      const photos: GalleryPhoto[] = sorted.map((record) => {
        const date = record.date ? dayFormat.format(new Date(record.date)) : null;
        return {
          src: `/photography/${record.filename}`,
          alt: city
            ? `Photograph taken in ${label}${date ? `, ${date}` : ""}`
            : `Photograph${date ? ` taken ${date}` : ""}`,
          location: label,
          date,
          latitude: record.latitude,
          longitude: record.longitude,
        };
      });

      return { label, period, photos, unplaced: !city, firstDate: dates[0] ?? "" };
    })
    .sort(
      (a, b) =>
        Number(a.unplaced) - Number(b.unplaced) || a.firstDate.localeCompare(b.firstDate),
    )
    .map(({ label, period, photos }, i) => ({ id: `place-${i + 1}`, label, period, photos }));
}

export default function PhotographyPage() {
  const groups = buildGroups((library.photos ?? []) as PhotoRecord[]);

  return (
    <>
      <PageHeader
        label="Photography"
        title="Photography"
        intro="Photographs from travel, grouped by location. Select an image to view it full size with its camera settings."
      />
      <Gallery groups={groups} />
    </>
  );
}

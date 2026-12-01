"use client";
import { useRef, useState } from "react";
import Image from "@/components/Img";
import type { Video } from "@/data/reviews";
import { getLenis } from "@/lib/motion";
import { CloseIcon, PlayIcon } from "../icons";

export type VideoCard = Video & { property?: string };

/** The poster comes through our image optimiser, so the browser contacts no YouTube host before a click. */
const poster = (id: string, size: "maxresdefault" | "hqdefault") => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
/** Loaded only after the click: the privacy-enhanced host, autoplay, inline on phones, no related videos from others. */
export const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;

function Poster({ v }: { v: VideoCard }) {
  // maxresdefault is missing for some videos; fall back to hqdefault
  const [src, setSrc] = useState(poster(v.youtubeId, "maxresdefault"));
  return <Image src={src} alt="" fill sizes="(min-width: 1024px) 400px, 80vw" className="object-cover" onError={() => setSrc(poster(v.youtubeId, "hqdefault"))} />;
}

/**
 * Video reviews and films (lite-embed): cards with a poster and a glass play button. A click opens a modal <dialog>
 * (the platform's focus trap and Escape; a backdrop click closes it too; focus returns to the card) and only then adds
 * the YouTube player. Closing removes the player, so playback stops. The hero holds its slide while any dialog is open.
 */
export function VideoReviews({ videos }: { videos: VideoCard[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [playing, setPlaying] = useState<VideoCard | null>(null);

  const open = (v: VideoCard, e: React.MouseEvent<HTMLButtonElement>) => {
    opener.current = e.currentTarget;
    setPlaying(v);
    getLenis()?.stop();
    dialog.current?.showModal();
  };
  const onClose = () => {
    setPlaying(null);
    getLenis()?.start();
    opener.current?.focus();
  };

  return (
    <>
      <ul className="video-row">
        {videos.map((v) => (
          <li key={v.youtubeId} className="video-card">
            <button type="button" className="video-poster" onClick={(e) => open(v, e)} aria-haspopup="dialog" aria-label={`Play ${v.kind === "Film" ? "film" : "video review"}: ${v.title}${v.property ? `, ${v.property}` : ""}`}>
              <Poster v={v} />
              <span className="video-play glass" aria-hidden="true">
                <PlayIcon />
              </span>
              {v.durationLabel && <span className="video-duration">{v.durationLabel}</span>}
            </button>
            <div className="grid gap-1">
              <p className="font-ui text-label text-fg-muted">
                {v.kind}
                {v.property && <span>, {v.property}</span>}
              </p>
              <h3 className="font-heading text-h5 text-fg-primary">{v.title}</h3>
              {v.guest && <p className="text-body-sm text-fg-secondary">{v.guest}</p>}
            </div>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label={playing ? playing.title : "Video"}
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        data-lenis-prevent
      >
        <div className="video-frame">
          {playing && (
            <iframe
              src={embedUrl(playing.youtubeId)}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
        <form method="dialog" className="video-close">
          <button className="icon-btn" aria-label="Close video">
            <CloseIcon />
          </button>
        </form>
      </dialog>
    </>
  );
}

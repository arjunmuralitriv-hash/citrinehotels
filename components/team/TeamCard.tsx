import Image from "@/components/Img";
import { initials, type TeamMember } from "@/data/team";

/** The face of a member: their photograph, or their initials on a quiet grey tile until the client sends one. */
export function TeamPortrait({ m, sizes }: { m: TeamMember; sizes: string }) {
  return m.photo ? (
    <div className="team-photo">
      <Image src={m.photo.src} alt={m.photo.alt} fill quality={85} sizes={sizes} className="object-cover" style={{ objectPosition: m.photo.position }} />
    </div>
  ) : (
    <div className="team-photo team-initials" role="img" aria-label={m.name}>
      <span aria-hidden="true">{initials(m.name)}</span>
    </div>
  );
}

/** A team card: the whole card opens the member's profile. Name, then the title only where the client has given one. */
export function TeamCard({ m, i = 0, small = false }: { m: TeamMember; i?: number; small?: boolean }) {
  return (
    <li className={small ? "team-card team-card-small" : "team-card"} style={{ "--i": i } as React.CSSProperties}>
      <a href={`/our-team/${m.slug}`} className="team-card-link">
        <TeamPortrait m={m} sizes={small ? "(min-width: 1024px) 200px, 45vw" : "(min-width: 1280px) 300px, (min-width: 768px) 46vw, 92vw"} />
        <span className="team-card-text">
          <span className={`font-display ${small ? "text-h5" : "text-h4"} text-fg-primary`}>{m.name}</span>
          {m.title && <span className="eyebrow text-fg-muted">{m.title}</span>}
          {!small && (
            <span className="team-card-more font-ui text-label text-fg-secondary">
              View profile <span aria-hidden="true">→</span>
            </span>
          )}
        </span>
      </a>
    </li>
  );
}

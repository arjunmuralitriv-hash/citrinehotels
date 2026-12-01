/**
 * The property on Google Maps (user, 2026-12-02: "Use google itself", always shown, no button). The query is the
 * property's own Google listing (Vanya: "Vanya by Citrine"), so Google's place card shows its name, rating and
 * directions. The browser loads the frame only as it nears the screen.
 */
export function StayMap({ query, name }: { query: string; name: string }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
  return (
    <div className="stay-map">
      <iframe src={src} title={`Map: ${name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  );
}

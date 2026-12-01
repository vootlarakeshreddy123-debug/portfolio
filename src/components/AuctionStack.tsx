/* Layered diagram of the platform's parts. Deliberately free of figures: it is not a screenshot. */
const layers = [
  { title: 'Data and sign in', note: 'Supabase and PostgreSQL' },
  { title: 'Auction room', note: 'Joined with an invite code' },
  { title: 'Franchise teams', note: 'Purse and squad limits' },
  { title: 'Live bidding', note: 'Timer and real-time sync' },
];

export function AuctionStack() {
  return (
    <figure className="stack">
      <div className="stack__scene" aria-hidden="true">
        <div className="stack__planes" data-stack>
          {layers.map((layer, i) => (
            <div className={`stack__plane stack__plane--${i + 1}`} key={layer.title}>
              <span className="stack__art"><i /><i /><i /></span>
              {/* Labels sit on the near edge, the part that stays visible when layers overlap. */}
              <div>
                <p>{layer.title}</p>
                <small>{layer.note}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption>
        <span className="sr-only">Layers: {layers.map((l) => `${l.title} (${l.note})`).join('; ')}. </span>
        Illustration of the platform’s parts, not a screenshot.
      </figcaption>
    </figure>
  );
}

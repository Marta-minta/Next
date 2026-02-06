import {
  BadgeCheck,
  Clock,
  Search,
  Star,
  UserRound,
} from "lucide-react";

const talents = [
  {
    name: "Ava Rivera",
    category: "Reality TV",
    rating: 4.9,
    price: 79,
    fastDelivery: true,
    imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Jordan Cole",
    category: "Athletes",
    rating: 4.8,
    price: 120,
    fastDelivery: false,
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Maya Santos",
    category: "Creators",
    rating: 5.0,
    price: 95,
    fastDelivery: true,
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Derek Wu",
    category: "Comedians",
    rating: 4.7,
    price: 60,
    fastDelivery: true,
    imageUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Nina Brooks",
    category: "Musicians",
    rating: 4.8,
    price: 110,
    fastDelivery: false,
    imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Leo Grant",
    category: "Actors",
    rating: 4.6,
    price: 140,
    fastDelivery: true,
    imageUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Samira Khan",
    category: "Influencers",
    rating: 4.9,
    price: 85,
    fastDelivery: false,
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chris Park",
    category: "Athletes",
    rating: 4.7,
    price: 105,
    fastDelivery: true,
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
  },
];

export default function CelebrityDiscoveryFeed() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur sm:p-10">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
              Celebrity Discovery
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              Browse talent ready to film
            </h2>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">
            <UserRound className="h-4 w-4" />
            Filter
          </button>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search by name, category, or price"
            className="w-full rounded-full border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-700 outline-none focus:border-purple-500"
          />
        </div>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {talents.map((talent) => (
          <article
            key={talent.name}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative">
              <img
                src={talent.imageUrl}
                alt={talent.name}
                className="h-44 w-full object-cover"
              />
              {talent.fastDelivery ? (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
                  <Clock className="h-3 w-3" />
                  Fast delivery
                </span>
              ) : null}
            </div>
            <div className="flex flex-col gap-3 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="text-base font-semibold text-slate-900">
                      {talent.name}
                    </h3>
                    <BadgeCheck className="h-4 w-4 text-blue-500" />
                  </div>
                  <p className="text-xs text-slate-500">{talent.category}</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-600">
                  <Star className="h-3.5 w-3.5 text-amber-400" />
                  {talent.rating}
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
                <span>Starting at</span>
                <span className="text-sm text-slate-900">${talent.price}</span>
              </div>
              <button className="rounded-full bg-slate-900 py-2 text-xs font-semibold text-white">
                View profile
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

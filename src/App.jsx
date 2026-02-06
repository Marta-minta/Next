import BookPersonalizedVideoForm from "./components/BookPersonalizedVideoForm";
import CelebrityDiscoveryFeed from "./components/CelebrityDiscoveryFeed";

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-white px-4 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <BookPersonalizedVideoForm />
        <CelebrityDiscoveryFeed />
      </div>
    </main>
  );
}

import { Link } from "react-router-dom";
import CafeImage from "../components/CafeImage";
import { LoadingState, ErrorState } from "../components/StateViews";
import { useApi } from "../hooks";
import { getCafeInfo } from "../api/client";

export default function HomePage() {
  const { state, retry } = useApi(getCafeInfo);

  return (
    <main className="font-body">
      <section className="max-w-5xl mx-auto px-4 pt-10 pb-6 grid gap-8 sm:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>
            The Corner Cup
          </h1>
          <p className="text-lg text-[var(--color-brown)]/80 mb-6">
            Your neighborhood cafe, since day one. Slow mornings, small-batch
            roasts, and a seat that's always warm.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="px-5 py-3 rounded-md bg-[var(--color-terracotta)] text-white font-semibold hover:opacity-90"
            >
              View the Menu
            </Link>
            <Link
              to="/location"
              className="px-5 py-3 rounded-md border border-[var(--color-brown)]/30 font-semibold hover:bg-[var(--color-brown)]/5"
            >
              Hours & Location
            </Link>
          </div>
        </div>
        <CafeImage
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
          alt="Cozy cafe interior with warm lighting"
          className="rounded-xl w-full h-64 sm:h-80 object-cover shadow-md"
        />
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        {state.status === "loading" && <LoadingState label="Loading our story" />}
        {state.status === "error" && (
          <ErrorState message="Couldn't load our story right now - please try again." onRetry={retry} />
        )}
        {state.status === "ready" && (
          <p className="text-[var(--color-brown)]/80 leading-relaxed max-w-3xl">{state.data.about}</p>
        )}
      </section>
    </main>
  );
}

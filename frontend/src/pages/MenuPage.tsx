import CafeImage from "../components/CafeImage";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { useApi } from "../hooks";
import { getMenu } from "../api/client";

export default function MenuPage() {
  const { state, retry } = useApi(getMenu);

  return (
    <main className="font-body max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8" style={{ fontFamily: "Georgia, serif" }}>
        Our Menu
      </h1>

      {state.status === "loading" && <LoadingState label="Loading the menu" />}

      {state.status === "error" && (
        <ErrorState message="Couldn't load the menu right now - please try again." onRetry={retry} />
      )}

      {state.status === "ready" && state.data.categories.length === 0 && (
        <EmptyState
          title="Menu coming soon"
          body="We're putting the finishing touches on our menu - check back soon!"
        />
      )}

      {state.status === "ready" &&
        state.data.categories.map((category) => (
          <section key={category.id} className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 border-b border-[var(--color-brown)]/15 pb-2">
              {category.name}
            </h2>
            {category.items.length === 0 ? (
              <p className="text-[var(--color-brown)]/60 italic">More items coming soon.</p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-lg overflow-hidden border border-[var(--color-brown)]/10 bg-white/60 shadow-sm flex flex-col"
                  >
                    <CafeImage
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <span className="font-semibold text-[var(--color-terracotta)]">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-sm text-[var(--color-brown)]/70 mt-1">{item.description}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        ))}
    </main>
  );
}

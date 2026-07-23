import { ErrorState, LoadingState } from "../components/StateViews";
import { useApi } from "../hooks";
import { getCafeInfo } from "../api/client";

export default function LocationPage() {
  const { state, retry } = useApi(getCafeInfo);

  return (
    <main className="font-body max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8" style={{ fontFamily: "Georgia, serif" }}>
        Location, Hours & Contact
      </h1>

      {state.status === "loading" && <LoadingState label="Loading location info" />}
      {state.status === "error" && (
        <ErrorState message="Couldn't load this info right now - please try again." onRetry={retry} />
      )}

      {state.status === "ready" && (
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold mb-2">Address</h2>
            <p className="text-[var(--color-brown)]/80">{state.data.address}</p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Reach Us</h2>
            <p>
              <a href={`tel:${state.data.phone}`} className="text-[var(--color-terracotta)] underline">
                {state.data.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${state.data.email}`} className="text-[var(--color-terracotta)] underline">
                {state.data.email}
              </a>
            </p>
            <div className="flex gap-4 mt-3">
              {Object.entries(state.data.socials).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="capitalize text-[var(--color-terracotta)] underline"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Hours</h2>
            <table className="w-full text-left border-collapse">
              <tbody>
                {state.data.hours.map((h) => (
                  <tr key={h.day} className="border-b border-[var(--color-brown)]/10">
                    <td className="py-2 pr-4 font-medium">{h.day}</td>
                    <td className="py-2 text-[var(--color-brown)]/80">
                      {h.open} - {h.close}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}

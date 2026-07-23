import CafeImage from "../components/CafeImage";

const GALLERY_IMAGES: { src: string; alt: string }[] = [
  { src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=700", alt: "Latte art in a ceramic cup" },
  { src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=700", alt: "Cafe seating area with warm light" },
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700", alt: "Pour-over coffee being brewed" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700", alt: "Fresh pastries in a display case" },
  { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=700", alt: "Cafe counter and espresso machine" },
  { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700", alt: "Cozy corner table by the window" },
];

export default function GalleryPage() {
  return (
    <main className="font-body max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2" style={{ fontFamily: "Georgia, serif" }}>
        Gallery
      </h1>
      <p className="text-[var(--color-brown)]/70 mb-8">A peek at our ambiance, interior, and food.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_IMAGES.map((img) => (
          <CafeImage
            key={img.src}
            src={img.src}
            alt={img.alt}
            className="w-full h-56 object-cover rounded-lg shadow-sm"
          />
        ))}
      </div>
    </main>
  );
}

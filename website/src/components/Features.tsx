import { Cloud, Info, Lock, MapPin, Search, Smartphone, Tag, Upload, User, type LucideIcon } from "lucide-react";

type Where = "phone" | "server" | "both";
const features: { icon: LucideIcon; title: string; where: Where; text: string }[] = [
  { icon: Search, title: "Search by description", where: "server", text: "Type what the photo looks like, for example “birthday last year”. Your words and your photos are matched with Jina CLIP v2 embeddings, and only photos from your own library are searched." },
  { icon: Tag, title: "Automatic labels", where: "phone", text: "Google ML Kit labels your gallery on the device, so you can browse by what is in your photos. You can also add and manage your own tags." },
  { icon: Lock, title: "Collections and Hidden", where: "phone", text: "Albums, your own collections and a Hidden space locked with fingerprint, face or screen lock. You choose which albums Vaku may use, and hidden photos are never added or searched." },
  { icon: MapPin, title: "Photo map", where: "phone", text: "Photos that carry a GPS position appear on a map, grouped into bubbles you can zoom into. Map tiles come from OpenStreetMap-based services." },
  { icon: Info, title: "Photo metadata", where: "phone", text: "View photo details, set a location, and remove metadata from photos when you turn that option on in Profile." },
  { icon: User, title: "Free account", where: "both", text: "Register, sign in, reset a forgotten password by email code and change your password. You can browse your gallery without an account." },
  { icon: Upload, title: "Background indexing", where: "both", text: "Photos in the albums you turn on are uploaded in the background as small copies, skipping photos already indexed. You can limit uploads to Wi-Fi." },
];

function Badge({ where }: { where: Where }) {
  const label = where === "phone" ? "On your phone" : where === "server" ? "On Vaku’s server" : "Phone and server";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-mint">
      {where !== "server" && <Smartphone size={13} aria-hidden />}
      {where !== "phone" && <Cloud size={13} aria-hidden />}
      {label}
    </span>
  );
}

export default function Features() {
  return (
    <section id="features" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[18rem_1fr] md:gap-16">
      <div className="md:sticky md:top-28 md:self-start">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">What Vaku does, and where it happens</h2>
        <p className="mt-3 text-muted">Every feature shows whether the work runs on your phone or on Vaku’s server.</p>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {features.map(({ icon: Icon, title, where, text }) => (
          <li key={title} className="flex gap-4 py-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent"><Icon size={20} aria-hidden /></span>
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-lg font-semibold">{title}</h3>
                <Badge where={where} />
              </div>
              <p className="mt-2 max-w-prose text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
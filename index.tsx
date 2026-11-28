import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Loader2, Truck, Zap, Store, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchProducts, formatPrice, type ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import hero from "@/assets/hero.jpg";
import packaging from "@/assets/packaging.jpg";

export const productsQuery = queryOptions({ queryKey: ["products"], queryFn: () => fetchProducts(20) });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wise Owl Candles — Hand-poured luxury candles" },
      { name: "description", content: "An original collection of hand-poured luxury candles, gift-boxed and delivered to your door." },
      { property: "og:title", content: "Wise Owl Candles" },
      { property: "og:description", content: "An original collection of hand-poured luxury candles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Index,
});

function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const p = product.node;
  const variant = p.variants.edges[0]?.node;
  const img = p.images.edges[0]?.node;
  const add = async () => {
    if (!variant) return;
    await addItem({ product, variantId: variant.id, variantTitle: variant.title, price: variant.price, quantity: 1, selectedOptions: variant.selectedOptions });
    toast.success(`${p.title} added to your cart`);
  };
  return (
    <article className="group flex flex-col">
      <Link to="/product/$handle" params={{ handle: p.handle }} className="block overflow-hidden bg-muted">
        {img && <img src={img.url} alt={img.altText ?? p.title} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
      </Link>
      <div className="mt-5 flex items-baseline justify-between gap-3">
        <Link to="/product/$handle" params={{ handle: p.handle }} className="font-display text-2xl hover:text-primary">{p.title}</Link>
        <span className="shrink-0 text-sm text-primary">from {formatPrice(p.priceRange.minVariantPrice)}</span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
      <Button variant="outline" className="mt-5 rounded-none uppercase tracking-[0.2em]" onClick={add} disabled={isLoading || !variant?.availableForSale}>
        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add to cart"}
      </Button>
    </article>
  );
}

const delivery = [
  { icon: Truck, title: "Standard", text: "Tracked delivery in 3–6 business days." },
  { icon: Zap, title: "Express", text: "Priority delivery in 1–2 business days." },
  { icon: Store, title: "Local pickup", text: "Collect from the studio, free of charge." },
];

function Index() {
  const { data: products } = useSuspenseQuery(productsQuery);
  return (
    <main>
      <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden">
        <img src={hero} alt="A lit Wise Owl candle in a dark study" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/70 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Hand-poured · Small batch</p>
          <h1 className="mt-6 max-w-xl font-display text-6xl leading-[1.05] md:text-8xl">Light for the <em>late hours</em>.</h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">Original scents composed for quiet evenings, poured by hand and presented in keepsake packaging.</p>
          <Button asChild size="lg" className="mt-10 rounded-none px-10 uppercase tracking-[0.2em]">
            <a href="#collection">Shop the collection</a>
          </Button>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28">
        <div className="mb-16 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">The Collection</p>
          <h2 className="mt-4 font-display text-5xl">Original scents</h2>
        </div>
        {products.length === 0 ? (
          <p className="text-center text-muted-foreground">No products found</p>
        ) : (
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.node.id} product={p} />)}
          </div>
        )}
      </section>

      <section id="packaging" className="scroll-mt-20 border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 md:grid-cols-2">
          <img src={packaging} alt="Wise Owl gift box with gold foil owl, tissue and wax seal" loading="lazy" className="aspect-square w-full object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary">The Packaging</p>
            <h2 className="mt-4 font-display text-5xl">Unboxed like a keepsake</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">Every candle arrives in a rigid forest-green box stamped with our gold-foil owl, wrapped in tissue and sealed in wax. Made to be kept, gifted or reused long after the last burn.</p>
            <ul className="mt-8 space-y-4 text-sm">
              {["Rigid gift box with gold-foil owl", "Brass lid and reusable glass vessel", "Hand-pressed wax seal and tissue wrap", "Recyclable materials throughout"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Gift className="h-4 w-4 shrink-0 text-primary" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="delivery" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28">
        <div className="mb-14 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Delivery</p>
          <h2 className="mt-4 font-display text-5xl">To your door, your way</h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">Pick your delivery option at checkout.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {delivery.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border border-border p-8 text-center">
              <Icon className="mx-auto h-6 w-6 text-primary" />
              <h3 className="mt-5 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-10 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        © Wise Owl Candles
      </footer>
    </main>
  );
}

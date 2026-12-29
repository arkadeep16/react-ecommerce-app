import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import { useEffect, useState } from "react";
const Home = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    async function fetchpProducts() {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setData(data.products);
    }

    fetchpProducts();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-white font-[Segoe_UI,Arial,Helvetica,sans-serif] text-[#252525] antialiased">
        {/* HEADER */}
        <Header />

        <main className="mx-auto max-w-[1200px] px-6">
          {/* HERO */}
          <Hero />

          <section className="py-12 sm:py-16">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-[#509e2f]">
                  Fresh picks
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[#252525] sm:text-3xl">
                  Shop our products
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                {data.length} products to explore
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.map((product) => {
              return (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-200 hover:-translate-y-1 hover:border-[#509e2f]/30 hover:shadow-lg hover:shadow-slate-200/60"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-50 p-5">
                    <img
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      src={product.thumbnail || product.images?.[0]}
                      alt={product.title}
                      loading="lazy"
                    />
                    {product.discountPercentage > 0 && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#509e2f] px-2.5 py-1 text-xs font-semibold text-white">
                        -{Math.round(product.discountPercentage)}%
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="truncate text-xs font-medium capitalize text-slate-500">
                        {product.category}
                      </span>
                      <span className="shrink-0 text-xs font-medium text-amber-500">
                        ★ {product.rating?.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="min-h-12 text-base font-semibold leading-6 text-slate-800">
                      {product.title}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-xl font-bold text-[#252525]">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.discountPercentage > 0 && (
                        <span className="text-sm text-slate-400 line-through">
                          $
                          {(
                            product.price /
                            (1 - product.discountPercentage / 100)
                          ).toFixed(2)}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#509e2f] hover:text-[#509e2f]">
                        View details
                      </button>
                      <button className="rounded-lg bg-[#509e2f] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#438526]">
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Home;

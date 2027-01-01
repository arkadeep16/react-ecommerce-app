const Hero = () => {
  return (
    <section
      className="relative mt-6 min-h-[320px] overflow-hidden rounded-2xl bg-cover bg-center sm:min-h-[380px]"
      style={{
        backgroundImage:
          "url('/main-banner-2.jpg')",
          
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      <div className="relative z-10 flex min-h-[320px] max-w-[560px] flex-col items-start justify-center px-6 py-10 sm:min-h-[380px] sm:px-12">
        <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[#a6df83]">
          Find your favorites
        </p>
        <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          Good Product, great finds.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base">
          Explore our collection and discover something you’ll love.
        </p>
        <a
          href="#products"
          className="mt-7 inline-flex items-center rounded-lg bg-[#509e2f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#438526] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Shop now
          <span aria-hidden="true" className="ml-2">→</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;

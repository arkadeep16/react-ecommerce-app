const Hero = () => {
  return (
    <>
      <section
            className="relative mt-6 h-[300px] overflow-hidden rounded-2xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1400&h=600&fit=crop')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="relative z-10 flex h-full max-w-[480px] flex-col justify-center px-6 sm:px-12">
              <div className="mb-2.5 text-[13px] font-bold uppercase tracking-[0.04em] text-[#dc582a]">
                Trending now
              </div>
              <h1 className="mb-3.5 text-2xl font-extrabold leading-tight text-white sm:text-[32px]">
                Mike&apos;s famous salad
                <br />
                with cheese
              </h1>
              <div className="text-sm font-medium text-white/85">
                By John Mike
              </div>
            </div>
          </section>
      
    </>
  );
};

export default Hero;

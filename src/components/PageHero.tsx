type PageHeroProps = {
  label?: string;
  title: string;
  description?: string;
};

export function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="bg-navy pt-28 text-white md:pt-32">
      <div className="container-site pb-14 md:pb-20">
        {label ? <p className="section-label !text-gold-soft">{label}</p> : null}
        <h1 className="font-display max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}

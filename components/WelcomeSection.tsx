interface WelcomeSectionProps {
  title?: string;
  description?: string;
}

export default function WelcomeSection({
  title = "Welcome to Payal.com",
  description = "Add your brand description here. This content can be edited from Strapi CMS.",
}: WelcomeSectionProps) {
  return (
    <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-luxury-white">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-luxury-black mb-6 leading-tight">
          {title}
        </h1>

        <div className="h-1 w-20 bg-gradient-to-r from-luxury-gold-light to-luxury-gold-dark mx-auto mb-8 rounded-full" />

        <p className="text-lg sm:text-xl text-luxury-black/80 leading-relaxed font-light">
          {description}
        </p>
      </div>
    </section>
  );
}

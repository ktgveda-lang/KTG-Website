import Image from "next/image";

interface AuthIllustrationProps {
  headline?: string;
  subtext?: string;
}

export function AuthIllustration({
  headline = "Rooted In Nature, Crafted For Balance.",
  subtext = "Classical Ayurvedic formulations and pure botanicals for mindful everyday wellness.",
}: AuthIllustrationProps) {
  return (
    <div className="relative h-52 sm:h-64 lg:h-full lg:min-h-[560px] w-full overflow-hidden bg-[#174D32]">
      <Image
        src="/images/hero-ayurveda.jpg"
        alt="KTG Veda botanical apothecary"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#113B26]/95 via-[#174D32]/40 to-transparent"
      />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10 text-white">
        <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight">
          {headline}
        </p>
        <p className="mt-2 max-w-sm text-xs sm:text-sm text-[#E9F1E5]/90 leading-relaxed">
          {subtext}
        </p>
      </div>
    </div>
  );
}

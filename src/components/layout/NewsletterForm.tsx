"use client";

export function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mt-3 flex flex-col sm:flex-row gap-2.5 max-w-md"
    >
      <input
        type="email"
        placeholder="Enter your email address"
        aria-label="Email address for newsletter"
        className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-base sm:text-sm text-white placeholder:text-white/60 outline-none focus:border-[#E9F1E5] min-h-11"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-[#F8F5E9] px-5 py-2.5 text-sm font-semibold text-[#174D32] hover:bg-white transition min-h-11 cursor-pointer"
      >
        Subscribe
      </button>
    </form>
  );
}

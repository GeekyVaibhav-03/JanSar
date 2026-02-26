import { Search } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const suggestions = [
  "Birth Certificate",
  "Death Certificate",
  "Aadhaar Services",
  "Samagra ID",
  "Marriage Certificate",
  "Income Certificate",
  "Caste Certificate",
  "Domicile Certificate",
];

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = suggestions.filter((s) =>
    s.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="gradient-hero relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container relative z-10 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium text-primary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Trusted by 140 Cr+ Citizens
          </div>

          <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            All Government Services.{" "}
            <span className="text-gradient-saffron">One Platform.</span>
          </h1>

          <p className="mb-8 text-lg text-primary-foreground/70 md:text-xl">
            Apply for certificates, track applications, and access government services from anywhere — fast, secure, and transparent.
          </p>

          {/* Search bar */}
          <div className="relative mx-auto max-w-xl">
            <div className="flex items-center overflow-hidden rounded-xl border border-primary-foreground/10 bg-primary-foreground/10 backdrop-blur-sm transition-all focus-within:border-accent focus-within:bg-primary-foreground/15">
              <Search className="ml-4 h-5 w-5 text-primary-foreground/50" />
              <input
                type="text"
                placeholder="Search services... e.g. Birth Certificate, Aadhaar"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="flex-1 bg-transparent px-3 py-4 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none"
              />
              <button className="m-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90">
                Search
              </button>
            </div>

            {showSuggestions && query && filtered.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-0 right-0 top-full mt-2 rounded-xl border border-border bg-card p-2 shadow-lg"
              >
                {filtered.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-secondary transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-primary-foreground/50">
            <span>Popular:</span>
            {["Birth Certificate", "Aadhaar", "Samagra ID"].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="rounded-full border border-primary-foreground/10 px-3 py-1 transition-colors hover:bg-primary-foreground/10"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;



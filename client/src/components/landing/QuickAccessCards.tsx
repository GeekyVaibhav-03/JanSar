import { FileText, Skull, Fingerprint, CreditCard, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  {
    icon: FileText,
    title: "Birth Certificate",
    department: "Municipal Corporation",
    time: "7-10 days",
  },
  {
    icon: Skull,
    title: "Death Certificate",
    department: "Municipal Corporation",
    time: "5-7 days",
  },
  {
    icon: Fingerprint,
    title: "Aadhaar Services",
    department: "UIDAI",
    time: "15-30 days",
  },
  {
    icon: CreditCard,
    title: "Samagra ID",
    department: "State Government",
    time: "3-5 days",
  },
];

const QuickAccessCards = () => {
  return (
    <section id="services" className="bg-secondary/50 py-16 md:py-20">
      <div className="container">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
            Quick Access Services
          </h2>
          <p className="text-muted-foreground">
            Most requested government services at your fingertips
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Link
                to="/apply"
                className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover hover:border-accent/30"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-xs text-muted-foreground">{service.department}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {service.time}
                  </span>
                  <ArrowRight className="h-4 w-4 text-accent opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccessCards;




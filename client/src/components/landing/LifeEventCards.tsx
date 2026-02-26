import { Baby, Heart, CloudRain, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const events = [
  {
    icon: Baby,
    title: "Child Birth",
    description: "Birth certificate, vaccination records, and child welfare schemes",
    color: "bg-saffron-light text-saffron-foreground",
    iconColor: "text-accent",
  },
  {
    icon: Heart,
    title: "Marriage",
    description: "Marriage certificate, name change, joint documents",
    color: "bg-secondary text-secondary-foreground",
    iconColor: "text-primary",
  },
  {
    icon: CloudRain,
    title: "Death in Family",
    description: "Death certificate, insurance claims, legal succession",
    color: "bg-secondary text-secondary-foreground",
    iconColor: "text-muted-foreground",
  },
  {
    icon: MapPin,
    title: "Moving to New City",
    description: "Address update, domicile certificate, utility transfers",
    color: "bg-saffron-light text-saffron-foreground",
    iconColor: "text-accent",
  },
];

const LifeEventCards = () => {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
            Services by Life Events
          </h2>
          <p className="text-muted-foreground">
            Find the right services based on what's happening in your life
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="group cursor-pointer rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${event.color}`}>
                <event.icon className={`h-6 w-6 ${event.iconColor}`} />
              </div>
              <h3 className="mb-1.5 text-base font-semibold text-foreground">
                {event.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifeEventCards;




import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui';
import { Marquee } from '../ui/Marquee';
import { useInView } from '../../hooks/useInView';
import { staggerContainer, scaleItemVariants } from '../ui/motion';
import { api, type Client } from '../../services/api';

const ClientLogo = ({ client }: { client: Client }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-text-light font-medium px-6">{client.name}</span>
    );
  }

  return (
    <img
      src={client.logo}
      alt={client.name}
      loading="lazy"
      className="max-h-24 w-auto object-contain opacity-70 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
      onError={() => setFailed(true)}
    />
  );
};

const ClientsSection = () => {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await api.getClients();
        setClients(data);
      } catch (err) {
        console.error('Failed to load clients:', err);
      }
    };

    fetchClients();
  }, []);

  const containerVariants = staggerContainer(0.1);

  return (
    <Section id="clients" backgroundColor="alt">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={scaleItemVariants} className="text-center mb-16 w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-primary">
            Our Clients
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-text-light text-lg max-w-6xl mx-auto px-4">
            We're proud to work with industry leaders and innovative companies
            who trust us to bring their visions to life.
          </p>
        </motion.div>

        {/* Clients Carousel */}
        <div className="relative w-full px-8">
          {/* Fade overlays for edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-background-alt to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-background-alt to-transparent z-10 pointer-events-none"></div>
          
          {/* Marquee carousel */}
          <Marquee pauseOnHover className="[--duration:20s]">
            {clients.map((client) => (
              <div
                key={client.id}
                className="flex items-center justify-center mx-6 p-4"
              >
                <ClientLogo client={client} />
              </div>
            ))}
          </Marquee>
        </div>
      </motion.div>
    </Section>
  );
};

export default ClientsSection;

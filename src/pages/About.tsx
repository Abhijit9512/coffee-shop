import { motion } from 'framer-motion';
import { Coffee, Heart, Leaf, Award, MapPin } from 'lucide-react';

const team = [
  {
    name: 'James Mitchell',
    role: 'Founder & Head Roaster',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
    bio: '15 years of coffee expertise, trained in Italy'
  },
  {
    name: 'Sarah Chen',
    role: 'Head Barista',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
    bio: 'National Barista Champion 2022'
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Sourcing Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
    bio: 'Travels the world for the finest beans'
  },
  {
    name: 'Emily Watson',
    role: 'Cafe Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
    bio: 'Creating memorable experiences since 2018'
  }
];

export default function About() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-amber-950 pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920"
            alt="Coffee beans"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-amber-950 via-amber-950/90 to-amber-950" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            {...fadeIn}
            className="text-4xl md:text-5xl font-bold text-amber-100 mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            {...fadeIn}
            transition={{ delay: 0.1 }}
            className="text-xl text-amber-300/80 max-w-3xl mx-auto"
          >
            From a small passion project to your favorite neighborhood coffee shop
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-amber-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-amber-100">
                Brewing Dreams Since 2015
              </h2>
              <p className="text-amber-300/80">
                Brew & Bean started as a dream between two coffee-obsessed friends who believed that great coffee should be accessible to everyone. What began as weekend roasting sessions in a garage has grown into a beloved community gathering spot.
              </p>
              <p className="text-amber-300/80">
                Our founder, James Mitchell, spent years traveling through coffee regions in Ethiopia, Colombia, and Guatemala, learning from master roasters and farmers. He brought back not just knowledge, but relationships that ensure we get the finest beans directly from the source.
              </p>
              <p className="text-amber-300/80">
                Today, we continue that tradition of excellence, one cup at a time. Every drink we serve carries the passion of our farmers, the skill of our roasters, and the dedication of our baristas.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
                alt="Coffee shop interior"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber-600 text-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold">9+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-amber-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeIn}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-amber-100 mb-4">Our Mission</h2>
            <p className="text-amber-300/80 max-w-2xl mx-auto">
              We're committed to more than just great coffee
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Coffee,
                title: 'Quality First',
                description: 'We never compromise on quality. Every bean is carefully selected, roasted to perfection, and brewed with precision.'
              },
              {
                icon: Heart,
                title: 'Community Focus',
                description: 'We believe coffee shops are the heart of communities. We create spaces where people connect, create, and belong.'
              },
              {
                icon: Leaf,
                title: 'Sustainability',
                description: 'From farm to cup, we prioritize sustainable practices. Fair trade, eco-friendly packaging, and zero waste initiatives.'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-amber-100 mb-3">{item.title}</h3>
                <p className="text-amber-300/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-amber-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-100 mb-4">Meet Our Team</h2>
            <p className="text-amber-300/80 max-w-2xl mx-auto">
              The passionate people behind your perfect cup
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-amber-950/50 border border-amber-800/50 rounded-2xl overflow-hidden"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-amber-100">{member.name}</h3>
                  <p className="text-amber-400 text-sm mb-2">{member.role}</p>
                  <p className="text-amber-300/60 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing */}
      <section className="py-16 bg-amber-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1524350876685-274059332603?w=600"
                alt="Coffee farm"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 space-y-6"
            >
              <h2 className="text-3xl font-bold text-amber-100">
                Ethically Sourced
              </h2>
              <p className="text-amber-300/80">
                We work directly with farmers in Ethiopia, Colombia, Brazil, and Guatemala, ensuring fair prices and sustainable farming practices.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Award className="w-8 h-8 text-amber-500" />
                  <div>
                    <h4 className="text-amber-100 font-medium">Fair Trade Certified</h4>
                    <p className="text-amber-400/70 text-sm">Ensuring farmers receive fair compensation</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Leaf className="w-8 h-8 text-amber-500" />
                  <div>
                    <h4 className="text-amber-100 font-medium">Organic Certified</h4>
                    <p className="text-amber-400/70 text-sm">100% organic beans, no pesticides</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="w-8 h-8 text-amber-500" />
                  <div>
                    <h4 className="text-amber-100 font-medium">Direct Trade</h4>
                    <p className="text-amber-400/70 text-sm">Farm to roaster, no middlemen</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

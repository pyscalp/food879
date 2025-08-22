import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, UtensilsCrossed, Users, Heart } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const AnimatedHeadline = () => {
  const line1 = "Rasa Otentik,";
  const line2 = "Kualitas Legendaris.";
  
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <motion.h1
      className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif text-white drop-shadow-lg"
      variants={sentence}
      initial="hidden"
      animate="visible"
    >
      {line1.split("").map((char, index) => (
        <motion.span key={char + "-" + index} variants={letter}>
          {char}
        </motion.span>
      ))}
      <br />
      {line2.split("").map((char, index) => (
        <motion.span key={char + "-" + index} variants={letter}>
          {char}
        </motion.span>
      ))}
    </motion.h1>
  );
};

const Home = () => {
  const services = [
    { icon: UtensilsCrossed, title: 'Sate Premium', description: 'Daging pilihan dengan bumbu meresap sempurna, dibakar di atas arang.' },
    { icon: Users, title: 'Resep Keluarga', description: 'Warisan resep otentik yang dijaga kualitasnya dari generasi ke generasi.' },
    { icon: Heart, title: 'Layanan Terbaik', description: 'Kami menyajikan setiap hidangan dengan sepenuh hati untuk kepuasan Anda.' },
  ];

  const testimonials = [
    { name: 'Andi', quote: 'Sate terenak yang pernah saya coba! Bumbunya pas, dagingnya empuk. Wajib kembali lagi!', stars: 5 },
    { name: 'Citra', quote: 'Suasananya nyaman dan pelayanannya ramah. Gule kambingnya juara!', stars: 5 },
    { name: 'Budi', quote: 'Tempat yang tepat untuk makan bersama keluarga. Semua suka!', stars: 4 },
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-24">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-dark">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 px-4">
          <AnimatedHeadline />
          <motion.p 
            className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-brand-light drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          >
            Nikmati kelezatan sate legendaris dari Cilimus, Kuningan. Dibuat dengan bahan baku terbaik dan bumbu rahasia turun-temurun.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.8 }}
            className="mt-8"
          >
            <Button to="/services">Lihat Menu Kami</Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-brand-dark">Kenapa Memilih Kami?</h2>
          <p className="mt-2 text-lg text-gray-600">Tiga pilar yang membuat kami istimewa.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-brand-accent text-brand-dark mb-4">
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-dark">{service.title}</h3>
              <p className="mt-2 text-gray-600">{service.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-brand-dark">Kata Pelanggan Kami</h2>
            <p className="mt-2 text-lg text-gray-600">Kepuasan Anda adalah kebanggaan kami.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col">
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className={i < testimonial.stars ? 'text-yellow-400 fill-current' : 'text-gray-300'} />
                  ))}
                </div>
                <p className="text-gray-600 italic flex-grow">"{testimonial.quote}"</p>
                <p className="mt-4 font-bold text-right text-brand-dark">- {testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-brand-dark text-white p-12 rounded-lg shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold font-serif">Siap Mencicipi Kelezatan Sejati?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-light">Kunjungi warung kami atau hubungi kami untuk pemesanan. Kami tunggu kedatangan Anda!</p>
          <div className="mt-8">
            <Button to="/contact">Hubungi Kami Sekarang</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
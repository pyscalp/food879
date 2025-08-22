import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Check, Globe } from 'lucide-react';
import Card from '../components/Card';

const About = () => {
  const teamMembers = [
    { name: 'Bapak H. Jaja', role: 'Pendiri & Chef Utama', image: '/images/sate-placeholder-4.svg' },
    { name: 'Ibu Hj. Nani', role: 'Manajer Operasional', image: '/images/sate-placeholder-5.svg' },
    { name: 'Asep Sunandar', role: 'Kepala Pelayan', image: '/images/sate-placeholder-6.svg' },
  ];

  const values = [
    { icon: Heart, title: 'Kualitas', description: 'Kami hanya menggunakan daging segar dan bumbu alami pilihan terbaik.' },
    { icon: Check, title: 'Otentisitas', description: 'Menjaga resep asli warisan keluarga untuk cita rasa yang tidak berubah.' },
    { icon: Globe, title: 'Keramahan', description: 'Memberikan pelayanan yang hangat dan bersahabat seperti keluarga.' },
  ];

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
        {/* Story Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h1 className="text-4xl md:text-5xl text-brand-dark mb-4">Cerita Kami</h1>
            <p className="text-lg text-gray-600 mb-4">
              Warung Sate Cilimus Kuningan berawal dari sebuah mimpi sederhana di tahun 1998: menyajikan sate dengan rasa otentik yang bisa dinikmati semua kalangan. Berbekal resep rahasia keluarga yang diwariskan turun-temurun, Bapak H. Jaja memulai usaha ini dari sebuah warung kecil di pinggir jalan Cilimus.
            </p>
            <p className="text-lg text-gray-600">
              Dengan kerja keras dan komitmen untuk tidak pernah berkompromi pada kualitas, warung kami perlahan dikenal dan dicintai. Kini, kami bangga menjadi salah satu destinasi kuliner wajib di Kuningan, tetap dengan semangat yang sama seperti saat pertama kali berdiri.
            </p>
          </div>
          <div>
            <img src="/images/sate-placeholder-1.svg" alt="Warung Sate Cilimus" className="rounded-lg shadow-xl w-full h-auto object-cover" />
          </div>
        </motion.section>

        {/* Values Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-brand-dark">Misi & Nilai Kami</h2>
            <p className="mt-2 text-lg text-gray-600">Prinsip yang menjadi landasan kami.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-t-4 border-brand-accent">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-brand-accent text-brand-dark mb-4">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark">{value.title}</h3>
                <p className="mt-2 text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-brand-dark">Tim di Balik Kelezatan</h2>
            <p className="mt-2 text-lg text-gray-600">Orang-orang yang berdedikasi untuk Anda.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <img src={member.image} alt={member.name} className="w-48 h-48 mx-auto rounded-full shadow-lg object-cover mb-4" />
                <h3 className="text-xl font-bold text-brand-dark">{member.name}</h3>
                <p className="text-brand-secondary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
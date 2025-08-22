import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Check } from 'lucide-react';

const Services = () => {
  const menuItems = [
    { name: 'Sate Ayam', price: 'Rp 25.000', description: '10 tusuk sate ayam empuk dengan bumbu kacang khas.', features: ['Daging Paha Atas', 'Bumbu Kacang Mede', 'Lontong/Nasi'] },
    { name: 'Sate Kambing', price: 'Rp 35.000', description: '10 tusuk sate kambing muda, tidak prengus, dengan bumbu kecap pedas.', features: ['Kambing Muda < 5 Bulan', 'Bumbu Kecap & Bawang', 'Lontong/Nasi'] },
    { name: 'Gule Kambing', price: 'Rp 30.000', description: 'Potongan iga dan daging kambing dalam kuah gule kaya rempah.', features: ['Rempah Komplit', 'Santan Segar', 'Disajikan Panas'] },
    { name: 'Sop Iga Sapi', price: 'Rp 32.000', description: 'Iga sapi pilihan direbus lama hingga empuk dengan kuah bening menyegarkan.', features: ['Iga Sapi Lokal', 'Kuah Kaldu Bening', 'Wortel & Kentang'] },
    { name: 'Nasi Goreng Sate', price: 'Rp 28.000', description: 'Nasi goreng spesial dengan potongan sate ayam dan telur mata sapi.', features: ['Potongan Sate Ayam', 'Acar Spesial', 'Kerupuk Udang'] },
    { name: 'Es Jeruk Murni', price: 'Rp 10.000', description: 'Perasan jeruk segar tanpa tambahan gula, murni dan menyegarkan.', features: ['Jeruk Baby Pacitan', 'Tanpa Gula', 'Es Batu Kristal'] },
  ];

  return (
    <div className="bg-brand-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl text-brand-dark"
          >
            Menu Andalan Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-gray-600"
          >
            Setiap hidangan kami siapkan dengan bahan-bahan segar dan resep otentik untuk pengalaman kuliner tak terlupakan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col border-t-4 border-brand-primary"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold font-serif text-brand-dark">{item.name}</h3>
                  <span className="text-xl font-semibold text-brand-secondary">{item.price}</span>
                </div>
                <p className="mt-2 text-gray-600">{item.description}</p>
                <ul className="mt-4 space-y-2">
                  {item.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-gray-700">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-4 text-center">
                <span className="text-sm font-semibold text-brand-primary flex items-center justify-center">
                  <UtensilsCrossed className="w-4 h-4 mr-2" /> Pilihan Favorit
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
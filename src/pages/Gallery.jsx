import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const images = [
  { id: 1, src: '/images/sate-placeholder-1.svg', alt: 'Sate Ayam disajikan di piring', category: 'Hidangan Utama' },
  { id: 2, src: '/images/sate-placeholder-2.svg', alt: 'Sate Kambing dengan bumbu kecap', category: 'Hidangan Utama' },
  { id: 3, src: '/images/sate-placeholder-3.svg', alt: 'Gule Kambing dalam mangkuk', category: 'Hidangan Utama' },
  { id: 4, src: '/images/sate-placeholder-4.svg', alt: 'Suasana warung yang nyaman', category: 'Suasana' },
  { id: 5, src: '/images/sate-placeholder-5.svg', alt: 'Proses pembakaran sate', category: 'Proses' },
  { id: 6, src: '/images/sate-placeholder-6.svg', alt: 'Minuman es jeruk segar', category: 'Minuman' },
];

const Gallery = () => {
  const [selectedId, setSelectedId] = useState(null);
  const selectedImage = images.find(img => img.id === selectedId);

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-brand-dark">Galeri Kami</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Lihat lebih dekat kelezatan hidangan dan kehangatan suasana di Warung Sate Cilimus Kuningan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <motion.div
              key={image.id}
              layoutId={image.id}
              onClick={() => setSelectedId(image.id)}
              className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <img src={image.src} alt={image.alt} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-300 flex items-end p-4">
                <p className="text-white font-semibold">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedId && selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
            >
              <motion.div
                layoutId={selectedId}
                className="relative max-w-3xl max-h-[90vh] bg-white rounded-lg shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image
              >
                <img src={selectedImage.src} alt={selectedImage.alt} className="w-full h-auto object-contain" />
                <motion.button
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 bg-white/50 rounded-full p-2 text-black hover:bg-white"
                  aria-label="Close"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <X size={24} />
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;
import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import Button from '../components/Button';

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    // In a real app, you'd send this data to a server.
    // For this demo, we'll just log it.
    if (typeof window !== 'undefined') {
        alert(`Terima kasih, ${data.name}! Pesan Anda telah kami terima.`);
        console.log(data);
    }
  };

  const inputClasses = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:border-transparent transition";
  const errorClasses = "text-red-500 text-sm mt-1";

  return (
    <div className="bg-brand-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-brand-dark">Hubungi Kami</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Ada pertanyaan, saran, atau ingin memesan? Jangan ragu untuk menghubungi kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h2 className="text-2xl font-bold text-brand-dark mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  id="name"
                  type="text"
                  {...register("name", { required: "Nama tidak boleh kosong" })}
                  className={inputClasses}
                  aria-invalid={errors.name ? "true" : "false"}
                />
                {errors.name && <p className={errorClasses} role="alert">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Alamat Email</label>
                <input
                  id="email"
                  type="email"
                  {...register("email", { 
                    required: "Email tidak boleh kosong", 
                    pattern: { value: /^\S+@\S+$/i, message: "Format email tidak valid" } 
                  })}
                  className={inputClasses}
                  aria-invalid={errors.email ? "true" : "false"}
                />
                {errors.email && <p className={errorClasses} role="alert">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="5"
                  {...register("message", { required: "Pesan tidak boleh kosong" })}
                  className={inputClasses}
                  aria-invalid={errors.message ? "true" : "false"}
                ></textarea>
                {errors.message && <p className={errorClasses} role="alert">{errors.message.message}</p>}
              </div>
              <div>
                <Button type="submit" className="w-full">Kirim Pesan</Button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">Informasi Kontak</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start"><MapPin className="w-6 h-6 mr-4 mt-1 text-brand-primary flex-shrink-0" /><span>Jl. Raya Cilimus No. 123, Kuningan, Jawa Barat, 45556</span></li>
                <li className="flex items-center"><Phone className="w-6 h-6 mr-4 text-brand-primary" /><span>+62 123 4567 890</span></li>
                <li className="flex items-center"><Mail className="w-6 h-6 mr-4 text-brand-primary" /><span>info@satecilimus.com</span></li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.595180182449!2d108.48530331477236!3d-6.81919499507119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f1d2e2d1f3d3d%3A0x3d3d3d3d3d3d3d3d!2sKuningan%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1672533112345"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Warung Sate Cilimus Kuningan"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
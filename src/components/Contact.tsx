import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import emailjs from 'emailjs-com';
import { useLang } from '../i18n';

const Contact = () => {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Caster e.target en HTMLFormElement
  const form = e.target as HTMLFormElement;
  
    emailjs.sendForm('service_a6yxvz7', 'template_fpayn5d', form, 'Hgrr4VJzDsIFoJt-Z')
      .then(() => {
        setSubmitMessage(t('Votre message a été envoyé avec succès !', 'Your message has been sent!'));
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitMessage(''), 5000);
      })
      .catch(() => {
        setSubmitMessage(t("Erreur lors de l'envoi, veuillez réessayer.", 'Sending failed, please try again.'));
      });
  
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'salhinina.pro@gmail.com',
      link: 'mailto:salhinina.pro@gmail.com'
    },
    {
      icon: <Phone size={24} />,
      title: t('Téléphone', 'Phone'),
      value: '06-58-48-22-95',
      link: 'tel:0658482295'
    },
    {
      icon: <MapPin size={24} />,
      title: t('Localisation', 'Location'),
      value: t('Paris, Île-de-France', 'Paris area, France'),
      link: null
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Contact</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t("Vous avez un projet en tête ou souhaitez discuter d'une opportunité ? N'hésitez pas à me contacter !", 'Have a project in mind or an opportunity to discuss? Feel free to get in touch!')}
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('Envoyez-moi un message', 'Send me a message')}</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">{t('Nom', 'Name')}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">{t('Sujet', 'Subject')}</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="cta-button primary-cta"
            >
              {isSubmitting ? t('Envoi en cours...', 'Sending...') : t('Envoyer le message', 'Send message')}
            </button>
            
            {submitMessage && (
              <p className="text-green-600 font-medium mt-2">{submitMessage}</p>
            )}
          </form>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('Informations de contact', 'Contact details')}</h3>
          
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="flex items-start">
                <div className="text-black-800 mr-4">

                  {info.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">{info.title}</h4>
                  {info.link ? (
                    <a 
                      href={info.link} 
                      className="text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8">
            <h4 className="section-title">{t('Langues', 'Languages')}</h4>
            <ul className="space-y-2 text-gray-600">
              <li>{t('Français : Courant', 'French: fluent')}</li>
              <li>{t('Anglais : Niveau B2', 'English: B2 level')}</li>
              <li>{t('Arabe : Langue maternelle', 'Arabic: native')}</li>
              <li>{t('Kabyle : Langue maternelle', 'Kabyle: native')}</li>
            </ul>
          </div>
          
          <div className="mt-8">
            <h4 className="section-title">{t("Centres d'intérêt", 'Interests')}</h4>
            <ul className="space-y-2 text-gray-600">
              <li>{t('Art (pratique de la peinture et du dessin)', 'Art (painting and drawing)')}</li>
              <li>{t('Tennis (1 an en club)', 'Tennis (1 year in a club)')}</li>
              <li>{t('Volley-Ball (6 ans en club)', 'Volleyball (6 years in a club)')}</li>
              <li>{t('Photographie (shooting)', 'Photography (photo shoots)')}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
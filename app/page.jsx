"use client";
import React from 'react';

export default function Page() {
  const [showCookieConsent, setShowCookieConsent] = React.useState(false);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => setShowCookieConsent(true), 1000);
    }
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);
  const [errorMessage, setErrorMessage] = React.useState('');

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      
      if (error.message.includes('Supabase client not initialized')) {
        setErrorMessage('Supabase not configured. Check environment variables.');
      } else if (error.message.includes('supabaseUrl')) {
        setErrorMessage('Missing NEXT_PUBLIC_SUPABASE_URL environment variable.');
      } else {
        setErrorMessage(error.message || 'Unknown error occurred.');
      }
      
      setTimeout(() => {
        setSubmitStatus(null);
        setErrorMessage('');
      }, 8000);
    } finally {
      setIsSubmitting(false);
    }
  };
  const [scrolled, setScrolled] = React.useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all duration-300 ${scrolled ? 'py-3 shadow-xl' : 'py-4'}`} style={{borderColor: '#334155', background: scrolled ? '#0f172aee' : '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">MyApp</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Features</a>
            <a href="#products" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Products</a>
            <a href="#faq" className="hover:opacity-70 transition-all duration-300 hover:scale-110">FAQ</a>
            <a href="#contact" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Contact</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #6366f1 0%, transparent 70%)`}}></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #ec4899 0%, transparent 70%)`}}></div>
          </div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">📣 Transform How You Sell Laptops Online with Lapp!</h1>
            <p className="text-2xl md:text-4xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed animate-slide-up">Your Ultimate Web App Solution for Seamless Laptop Sales 🚀</p>
            <div className="flex gap-6 justify-center flex-wrap animate-fade-in">
              <button className="rounded-xl px-12 py-6 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl" style={{background: '#6366f1'}}>
                Get Started →
              </button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6 animate-fade-in">
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
          <div className="text-center transform transition-all duration-300 hover:scale-110">
            <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse-slow">
              0
            </div>
            <div className="text-xl opacity-80"></div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">About Us</h2>
              <p className="text-xl opacity-90 leading-relaxed mb-6">Lapp is your cutting-edge platform designed to help you build, manage, and grow your online laptop store effortlessly. With our user-friendly interface and powerful tools, you can focus on selling while we handle the technical stuff. 🌟</p>
              
              
            </div>
            <div className="rounded-xl p-12 text-center animate-fade-in" style={{background: '#1e293b'}}>
              <div className="text-8xl mb-6 animate-pulse-slow">🚀</div>
              <h3 className="text-3xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Features</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">✅ Effortless Setup</h3>
            <p className="opacity-80 leading-relaxed">Launch your laptop store in just minutes! No coding skills? No problem. Our low-code platform ensures that anyone can get started. ⏱️</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">💻 Beautiful, Responsive Design</h3>
            <p className="opacity-80 leading-relaxed">Provide your users with a seamless shopping experience on any device, from desktops to smartphones. 📱💻</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🔒 Robust Security</h3>
            <p className="opacity-80 leading-relaxed">Protect your customers' data with enterprise-grade security solutions baked into the foundation of Lapp. 🛡️</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🚀 Lightning-Fast Performance</h3>
            <p className="opacity-80 leading-relaxed">Never lose a sale to slow load times. Lapp is optimized for speed to ensure your customers stay engaged. ⚡</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">🔍 SEO Optimized</h3>
            <p className="opacity-80 leading-relaxed">Put your laptop store in front of more customers with built-in SEO tools that drive organic traffic. 📈</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <div className="text-5xl mb-4 animate-pulse-slow">✨</div>
            <h3 className="text-2xl font-bold mb-3">📊 Advanced Analytics</h3>
            <p className="opacity-80 leading-relaxed">Track your sales, understand customer behavior, and make informed decisions with our analytics dashboard. 📊</p>
          </div>
          </div>
        </section>

        
        <section id="products" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Our Products</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up" style={{background: '#1e293b', borderTop: '4px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Product</h3>
            <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              $19/month
            </div>
            <p className="opacity-80 mb-6 text-lg">Description</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>1 customizable laptop store</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Basic analytics</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Standard themes</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Email support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-4 font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up" style={{background: '#1e293b', borderTop: '4px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Product</h3>
            <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              $49/month
            </div>
            <p className="opacity-80 mb-6 text-lg">Description</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Up to 3 customizable stores</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Advanced analytics</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Premium themes</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Priority email support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-4 font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-up" style={{background: '#1e293b', borderTop: '4px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Product</h3>
            <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Custom Pricing
            </div>
            <p className="opacity-80 mb-6 text-lg">Description</p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Unlimited stores</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Dedicated account manager</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>Custom integrations</span></li><li className="flex items-center gap-2"><span className="text-green-400 text-xl">✓</span><span>24/7 support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-4 font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">""</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#6366f1'}}>S</div>
              <div>
                <div className="font-bold text-lg">Samantha Lee</div>
                <div className="opacity-70">Owner, LaptopWorld</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">""</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#6366f1'}}>J</div>
              <div>
                <div className="font-bold text-lg">James Carter</div>
                <div className="opacity-70">Founder, TechGurus</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">""</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#6366f1'}}>P</div>
              <div>
                <div className="font-bold text-lg">Priya Patel</div>
                <div className="opacity-70">CEO, DigitalDreams</div>
              </div>
            </div>
          </div>
          </div>
        </section>
        
        <section id="faq" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#6366f1'}}> 
              <span>Do I need coding knowledge to use Lapp?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Not at all! Lapp is designed for everyone, from beginners to tech experts. Our low-code tools ensure easy setup.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#6366f1'}}> 
              <span>Can I customize my online store?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Absolutely! Lapp offers customizable themes and layouts so your store can match your brand perfectly. 🎨</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#6366f1'}}> 
              <span>Is my data secure with Lapp?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Yes, your security is our top priority. We provide enterprise-grade encryption and regular security updates. 🔒</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#6366f1'}}> 
              <span>What support options do you offer?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">We provide email support for Starter plans, priority email support for Pro, and 24/7 support with our Enterprise plan.</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#6366f1'}}> 
              <span>Can I upgrade my plan later?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Of course! You can upgrade your plan at any time to access more features and grow your business. 🚀</p>
          </details>
          <details className="rounded-xl p-6 mb-4 cursor-pointer transition-all duration-300 hover:shadow-lg group" style={{background: '#1e293b'}}>
            <summary className="font-bold text-xl list-none flex justify-between items-center" style={{color: '#6366f1'}}> 
              <span>Do you offer a free trial?</span>
              <span className="transform group-open:rotate-180 transition-transform duration-300 text-2xl">▼</span>
            </summary>
            <p className="opacity-80 leading-relaxed mt-4 text-lg">Yes! Sign up today for a 14-day free trial and experience everything Lapp has to offer risk-free. 🎉</p>
          </details>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-2xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: '#1e293b'}}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold text-lg">Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                    style={{borderColor: '#334155', focusBorderColor: '#6366f1'}} 
                    placeholder="Your name" 
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-lg">Email *</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                    style={{borderColor: '#334155'}} 
                    placeholder="your@email.com" 
                  />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold text-lg">Phone (optional)</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}} 
                  placeholder="+1 (555) 123-4567" 
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-lg">Subject (optional)</label>
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}} 
                  placeholder="How can we help?" 
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-lg">Message *</label>
                <textarea 
                  rows="5" 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}} 
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              {submitStatus === 'success' && (
                <div className="rounded-lg p-4 text-center font-semibold animate-fade-in" style={{background: '#10b981', color: 'white'}}>
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="rounded-lg p-4 text-center font-semibold animate-fade-in" style={{background: '#ef4444', color: 'white'}}>
                  ✗ {errorMessage || 'Error sending message. Please check your Supabase configuration and try again.'}
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none" 
                style={{background: '#6366f1'}}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center shadow-2xl animate-slide-up" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-2xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110" style={{background: 'white', color: '#6366f1'}}>
                Get Started Now
              </button>
              <button className="rounded-xl px-10 py-5 text-xl font-bold border-2 border-white hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6 animate-slide-up shadow-2xl" style={{background: '#1e293b', borderTop: '2px solid #6366f1'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-base opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-8 py-3 font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105" style={{background: '#6366f1'}}>
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-8 py-3 font-semibold border hover:bg-white hover:bg-opacity-10 transition-all duration-300" style={{borderColor: '#334155'}}>
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-2xl mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">MyApp</h3>
              <p className="opacity-70 text-lg">Built with AI</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Contact</h4>
              <p className="opacity-70 mb-2"></p>
              <p className="opacity-70"></p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Twitter</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p className="text-lg">© 2024 MyApp • Built with AI • Powered by Supabase</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import './styles/index.css';

function App() {
  const [language, setLanguage] = useState('zh');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟加载过程
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  const switchLanguage = (lang) => {
    setLanguage(lang);
    document.documentElement.lang = lang;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-primary mb-2">{language === 'zh' ? '正在加载...' : 'Loading...'}</h2>
          <p className="text-gray-600">{language === 'zh' ? '请稍候，我们正在为您准备精彩内容' : 'Please wait, we are preparing wonderful content for you'}</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-light via-white to-light">
        <Header language={language} switchLanguage={switchLanguage} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage language={language} />} />
            <Route path="/products" element={<ProductsPage language={language} />} />
            <Route path="/about" element={<AboutPage language={language} />} />
            <Route path="/news" element={<NewsPage language={language} />} />
            <Route path="/contact" element={<ContactPage language={language} />} />
          </Routes>
        </main>
        <Footer language={language} />
      </div>
    </Router>
  );
}

export default App;
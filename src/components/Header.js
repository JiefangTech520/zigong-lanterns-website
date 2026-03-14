import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ language, switchLanguage }) => {
  const translations = {
    zh: {
      home: '首页',
      products: '产品展示',
      about: '关于我们',
      news: '新闻资讯',
      contact: '联系我们',
      slogan: '传承非遗文化，点亮世界精彩',
    },
    en: {
      home: 'Home',
      products: 'Products',
      about: 'About Us',
      news: 'News',
      contact: 'Contact',
      slogan: 'Inheriting Intangible Cultural Heritage, Lighting up the World',
    },
  };

  const t = translations[language];

  return (
    <header className="bg-gradient-to-r from-primary to-accent text-white shadow-2xl sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300">
              <span className="text-2xl font-bold">杰</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-wide group-hover:scale-105 transition-transform duration-300">
                杰芳科技
              </h1>
              <p className="text-sm opacity-90 hidden sm:block">{t.slogan}</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-white hover:text-secondary transition-colors duration-300 font-medium relative group"
            >
              {t.home}
              <span className="absolute bottom-[-5px] left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/products"
              className="text-white hover:text-secondary transition-colors duration-300 font-medium relative group"
            >
              {t.products}
              <span className="absolute bottom-[-5px] left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/about"
              className="text-white hover:text-secondary transition-colors duration-300 font-medium relative group"
            >
              {t.about}
              <span className="absolute bottom-[-5px] left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/news"
              className="text-white hover:text-secondary transition-colors duration-300 font-medium relative group"
            >
              {t.news}
              <span className="absolute bottom-[-5px] left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              to="/contact"
              className="text-white hover:text-secondary transition-colors duration-300 font-medium relative group"
            >
              {t.contact}
              <span className="absolute bottom-[-5px] left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Language Selector */}
          <div className="language-selector">
            <button
              onClick={() => switchLanguage('zh')}
              className={`language-option ${language === 'zh' ? 'active' : ''}`}
              title="中文"
            >
              中
            </button>
            <button
              onClick={() => switchLanguage('en')}
              className={`language-option ${language === 'en' ? 'active' : ''}`}
              title="English"
            >
              En
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-primary/95 backdrop-blur-sm">
        <div className="container-custom">
          <div className="flex flex-col items-center py-3 space-y-3">
            <Link to="/" className="text-white hover:text-secondary transition-colors duration-300 font-medium">
              {t.home}
            </Link>
            <Link to="/products" className="text-white hover:text-secondary transition-colors duration-300 font-medium">
              {t.products}
            </Link>
            <Link to="/about" className="text-white hover:text-secondary transition-colors duration-300 font-medium">
              {t.about}
            </Link>
            <Link to="/news" className="text-white hover:text-secondary transition-colors duration-300 font-medium">
              {t.news}
            </Link>
            <Link to="/contact" className="text-white hover:text-secondary transition-colors duration-300 font-medium">
              {t.contact}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
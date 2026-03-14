import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ language }) => {
  const translations = {
    zh: {
      quickLinks: '快速链接',
      products: '产品展示',
      about: '关于我们',
      news: '新闻资讯',
      contact: '联系我们',
      contactInfo: '联系信息',
      address: '地址：四川省自贡市高新区',
      phone: '电话：+86 0813-5555555',
      email: '邮箱：info@jiefangtech.com',
      businessHours: '营业时间：周一至周日 9:00-18:00',
      followUs: '关注我们',
      copyright: '版权所有 © 2026 杰芳科技',
      rights: '保留所有权利',
    },
    en: {
      quickLinks: 'Quick Links',
      products: 'Products',
      about: 'About Us',
      news: 'News',
      contact: 'Contact',
      contactInfo: 'Contact Information',
      address: 'Address: High-tech Zone, Zigong City, Sichuan Province',
      phone: 'Phone: +86 0813-5555555',
      email: 'Email: info@jiefangtech.com',
      businessHours: 'Business Hours: Monday to Sunday 9:00-18:00',
      followUs: 'Follow Us',
      copyright: 'Copyright © 2026 Jiefang Technology',
      rights: 'All Rights Reserved',
    },
  };

  const t = translations[language];

  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold">杰</span>
              </div>
              <h3 className="text-xl font-bold">杰芳科技</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {language === 'zh'
                ? '专业从事自贡彩灯设计、生产、安装与销售，传承非遗文化，点亮世界精彩'
                : 'Professional in Zigong lantern design, production, installation, and sales, inheriting intangible cultural heritage, lighting up the world'}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">{t.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{t.home}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{t.products}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{t.about}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{t.news}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>{t.contact}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">{t.contactInfo}</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="text-primary mt-1">📍</span>
                <span className="text-gray-400">{t.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-primary">📞</span>
                <span className="text-gray-400">{t.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-primary">📧</span>
                <span className="text-gray-400">{t.email}</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-primary">⏰</span>
                <span className="text-gray-400">{t.businessHours}</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">{t.followUs}</h4>
            <div className="flex space-x-3">
              <a
                href="https://weixin.qq.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300"
              >
                <span className="text-white">微信</span>
              </a>
              <a
                href="https://weibo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300"
              >
                <span className="text-white">微博</span>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300"
              >
                <span className="text-white">FB</span>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300"
              >
                <span className="text-white">IG</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            {t.copyright} · {t.rights}
          </p>
          <p className="mt-2 text-sm">
            {language === 'zh'
              ? '本网站已获得自贡彩灯非遗传承人授权'
              : 'This website is authorized by Zigong lantern intangible cultural heritage inheritors'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
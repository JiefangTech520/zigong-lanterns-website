import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HomePage = ({ language }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const translations = {
    zh: {
      welcome: '欢迎来到杰芳科技',
      tagline: '传承千年非遗文化，点亮世界精彩',
      heroText:
        '自贡彩灯，中国非物质文化遗产的璀璨明珠。杰芳科技致力于将这一千年文化瑰宝通过现代科技手段发扬光大，让世界感受中国传统工艺的魅力与创新。',
      exploreButton: '探索产品',
      learnMoreButton: '了解更多',
      featuredProducts: '精选产品',
      product1: '传统彩灯',
      product1Desc: '传承千年工艺，匠心之作',
      product2: '现代创意灯',
      product2Desc: '融合科技与艺术',
      product3: '节日定制',
      product3Desc: '为您的节日增添色彩',
      aboutUs: '关于我们',
      aboutText:
        '杰芳科技成立于2010年，是一家专注于自贡彩灯研发、生产与销售的高新技术企业。我们拥有专业的设计师团队和精湛的工艺师，致力于将传统非遗文化与现代科技完美融合。',
      newsTitle: '最新资讯',
      news1: '自贡彩灯点亮2026年元宵节',
      news1Desc: '2026年元宵节，自贡彩灯再次惊艳亮相，吸引了来自世界各地的游客',
      news2: '杰芳科技获得非遗传承奖',
      news2Desc: '杰芳科技荣获"非遗文化传承与创新"大奖',
      news3: '新品发布会成功举办',
      news3Desc: '2026年度新品发布会圆满成功',
      cultureTitle: '文化传承',
      cultureText:
        '自贡彩灯历史悠久，始于唐宋，盛于明清，至今已有上千年历史。2006年，自贡彩灯被列入中国首批国家级非物质文化遗产名录。杰芳科技有幸成为这一文化瑰宝的传承者与创新者。',
    },
    en: {
      welcome: 'Welcome to Jiefang Technology',
      tagline: 'Inheriting Millennium Intangible Cultural Heritage, Lighting Up the World',
      heroText:
        'Zigong Lanterns, a shining pearl of China\'s intangible cultural heritage. Jiefang Technology is committed to carrying forward this millennial cultural treasure through modern technological means, allowing the world to experience the charm and innovation of Chinese traditional craftsmanship.',
      exploreButton: 'Explore Products',
      learnMoreButton: 'Learn More',
      featuredProducts: 'Featured Products',
      product1: 'Traditional Lanterns',
      product1Desc: 'Inheriting millennium craftsmanship, a masterpiece of ingenuity',
      product2: 'Modern Creative Lights',
      product2Desc: 'Fusing technology and art',
      product3: 'Festival Customization',
      product3Desc: 'Add color to your festivals',
      aboutUs: 'About Us',
      aboutText:
        'Founded in 2010, Jiefang Technology is a high-tech enterprise specializing in the R&D, production, and sales of Zigong Lanterns. We have a professional designer team and skilled craftsmen, dedicated to perfectly integrating traditional intangible cultural heritage with modern technology.',
      newsTitle: 'Latest News',
      news1: 'Zigong Lanterns Light Up 2026 Lantern Festival',
      news1Desc: 'At the 2026 Lantern Festival, Zigong Lanterns once again made a stunning appearance, attracting tourists from around the world',
      news2: 'Jiefang Technology Wins Intangible Heritage Inheritance Award',
      news2Desc: 'Jiefang Technology wins the "Intangible Cultural Heritage Inheritance and Innovation" Award',
      news3: 'New Product Launch Successfully Held',
      news3Desc: 'The 2026 new product launch was a complete success',
      cultureTitle: 'Cultural Inheritance',
      cultureText:
        'Zigong Lanterns have a long history, starting from the Tang and Song dynasties, flourishing in the Ming and Qing dynasties, and have a history of thousands of years. In 2006, Zigong Lanterns were included in the first batch of China\'s national intangible cultural heritage list. Jiefang Technology is honored to be the inheritor and innovator of this cultural treasure.',
    },
  };

  const t = translations[language];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-light via-white to-light flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">{language === 'zh' ? '正在加载...' : 'Loading...'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-white to-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
                {t.welcome}
              </h1>
              <p className="text-2xl sm:text-3xl text-accent font-light mb-8 italic">
                {t.tagline}
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                {t.heroText}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="btn-primary text-center">
                  {t.exploreButton}
                </Link>
                <Link to="/about" className="btn-secondary text-center">
                  {t.learnMoreButton}
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                  <img
                    src="https://images.unsplash.com/photo-1517983338329-9a8985c30813?w=800&h=600&fit=crop"
                    alt="自贡彩灯"
                    className="w-full h-auto rounded-2xl shadow-xl"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary/20 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="section-title">{t.featuredProducts}</h2>
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {[
              {
                title: t.product1,
                desc: t.product1Desc,
                image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&fit=crop',
              },
              {
                title: t.product2,
                desc: t.product2Desc,
                image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop',
              },
              {
                title: t.product3,
                desc: t.product3Desc,
                image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop',
              },
            ].map((product, index) => (
              <div key={index} className="card group">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <h3 className="text-white text-xl font-bold mb-2">{product.title}</h3>
                      <p className="text-white/90">{product.desc}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-2">{product.title}</h3>
                  <p className="text-gray-600 mb-4">{product.desc}</p>
                  <Link
                    to="/products"
                    className="text-primary font-semibold flex items-center space-x-2 group-hover:text-secondary transition-colors duration-300"
                  >
                    <span>{language === 'zh' ? '查看详情' : 'Learn More'}</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Preview */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container-custom">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="relative">
              <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                <img
                  src="https://images.unsplash.com/photo-1558655146-d09347e89920?w=800&h=600&fit=crop"
                  alt="杰芳科技工厂"
                  className="w-full h-auto rounded-2xl shadow-xl"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
            </div>
            <div>
              <h2 className="section-title">{t.aboutUs}</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t.aboutText}</p>
              <div className="space-y-4 mb-8">
                {[
                  language === 'zh' ? '专业团队' : 'Professional Team',
                  language === 'zh' ? '非遗传承' : 'Intangible Heritage Inheritance',
                  language === 'zh' ? '品质保证' : 'Quality Assurance',
                  language === 'zh' ? '全球服务' : 'Global Service',
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-primary">
                {language === 'zh' ? '了解更多' : 'Learn More'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="section-title">{t.newsTitle}</h2>
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {[
              {
                title: t.news1,
                desc: t.news1Desc,
                date: language === 'zh' ? '2026年2月25日' : 'Feb 25, 2026',
                image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop',
              },
              {
                title: t.news2,
                desc: t.news2Desc,
                date: language === 'zh' ? '2026年1月18日' : 'Jan 18, 2026',
                image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
              },
              {
                title: t.news3,
                desc: t.news3Desc,
                date: language === 'zh' ? '2025年12月15日' : 'Dec 15, 2025',
                image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop',
              },
            ].map((news, index) => (
              <div key={index} className="card group">
                <div className="relative overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {news.date}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-3 line-clamp-2">{news.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{news.desc}</p>
                  <Link
                    to="/news"
                    className="text-primary font-semibold flex items-center space-x-2 group-hover:text-secondary transition-colors duration-300"
                  >
                    <span>{language === 'zh' ? '阅读更多' : 'Read More'}</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/news" className="btn-secondary">
              {language === 'zh' ? '查看更多资讯' : 'View All News'}
            </Link>
          </div>
        </div>
      </section>

      {/* Cultural Heritage Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container-custom">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="section-title">{t.cultureTitle}</h2>
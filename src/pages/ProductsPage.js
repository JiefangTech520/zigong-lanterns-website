import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProductsPage = ({ language }) => {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const translations = {
    zh: {
      title: '产品展示',
      tagline: '传统与现代完美融合',
      filterAll: '全部',
      filterTraditional: '传统彩灯',
      filterModern: '现代创意灯',
      filterFestival: '节日定制',
      filterCustom: '定制服务',
      viewDetails: '查看详情',
      traditional1: '龙凤呈祥',
      traditional1Desc: '经典传统造型，象征吉祥如意',
      traditional2: '宫灯',
      traditional2Desc: '宫廷风格，高贵典雅',
      traditional3: '走马灯',
      traditional3Desc: '转动的画面，寓意时来运转',
      modern1: 'LED 造型灯',
      modern1Desc: '节能高效，色彩斑斓',
      modern2: '3D 立体灯',
      modern2Desc: '现代科技，视觉冲击',
      modern3: '互动投影灯',
      modern3Desc: '创意互动，趣味盎然',
      festival1: '元宵灯组',
      festival1Desc: '元宵节定制，传统氛围',
      festival2: '春节灯展',
      festival2Desc: '春节主题，红红火火',
      festival3: '中秋灯会',
      festival3Desc: '中秋节定制，团圆美满',
      custom1: '企业定制',
      custom1Desc: '企业形象，专业设计',
      custom2: '城市地标',
      custom2Desc: '城市特色，文化符号',
      custom3: '景区亮化',
      custom3Desc: '景区美化，夜游经济',
      contactButton: '联系定制',
    },
    en: {
      title: 'Products',
      tagline: 'Perfect Fusion of Tradition and Modernity',
      filterAll: 'All',
      filterTraditional: 'Traditional',
      filterModern: 'Modern Creative',
      filterFestival: 'Festival Customization',
      filterCustom: 'Custom Services',
      viewDetails: 'View Details',
      traditional1: 'Dragon and Phoenix',
      traditional1Desc: 'Classic traditional design symbolizing good luck',
      traditional2: 'Palace Lantern',
      traditional2Desc: 'Imperial style, noble and elegant',
      traditional3: 'Rotating Lantern',
      traditional3Desc: 'Rotating scenes symbolizing turning fortunes',
      modern1: 'LED Shape Lights',
      modern1Desc: 'Energy efficient, vibrant colors',
      modern2: '3D Stereo Lights',
      modern2Desc: 'Modern technology, visual impact',
      modern3: 'Interactive Projection',
      modern3Desc: 'Creative interaction, engaging experience',
      festival1: 'Lantern Festival',
      festival1Desc: 'Lantern Festival customization, traditional atmosphere',
      festival2: 'Spring Festival',
      festival2Desc: 'Spring Festival theme, vibrant colors',
      festival3: 'Mid-Autumn Festival',
      festival3Desc: 'Mid-Autumn Festival customization, family reunion',
      custom1: 'Corporate Customization',
      custom1Desc: 'Corporate image, professional design',
      custom2: 'City Landmarks',
      custom2Desc: 'City features, cultural symbols',
      custom3: 'Scenic Lighting',
      custom3Desc: 'Scenic beautification, night economy',
      contactButton: 'Contact for Customization',
    },
  };

  const t = translations[language];

  const products = [
    {
      id: 1,
      name: t.traditional1,
      description: t.traditional1Desc,
      category: 'traditional',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥2,888' : '$450',
    },
    {
      id: 2,
      name: t.traditional2,
      description: t.traditional2Desc,
      category: 'traditional',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥1,688' : '$265',
    },
    {
      id: 3,
      name: t.traditional3,
      description: t.traditional3Desc,
      category: 'traditional',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e89920?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥1,288' : '$200',
    },
    {
      id: 4,
      name: t.modern1,
      description: t.modern1Desc,
      category: 'modern',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥2,288' : '$355',
    },
    {
      id: 5,
      name: t.modern2,
      description: t.modern2Desc,
      category: 'modern',
      image: 'https://images.unsplash.com/photo-1517983338329-9a8985c30813?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥3,888' : '$600',
    },
    {
      id: 6,
      name: t.modern3,
      description: t.modern3Desc,
      category: 'modern',
      image: 'https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥4,688' : '$725',
    },
    {
      id: 7,
      name: t.festival1,
      description: t.festival1Desc,
      category: 'festival',
      image: 'https://images.unsplash.com/photo-1513595638414-6044adf9c037?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥5,888' : '$900',
    },
    {
      id: 8,
      name: t.festival2,
      description: t.festival2Desc,
      category: 'festival',
      image: 'https://images.unsplash.com/photo-1511564004692-c70810261366?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥6,888' : '$1,060',
    },
    {
      id: 9,
      name: t.festival3,
      description: t.festival3Desc,
      category: 'festival',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop',
      price: language === 'zh' ? '¥4,888' : '$750',
    },
    {
      id: 10,
      name: t.custom1,
      description: t.custom1Desc,
      category: 'custom',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e89920?w=800&h=600&fit=crop',
      price: language === 'zh' ? '根据需求定制' : 'Custom Quote',
    },
    {
      id: 11,
      name: t.custom2,
      description: t.custom2Desc,
      category: 'custom',
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop',
      price: language === 'zh' ? '根据需求定制' : 'Custom Quote',
    },
    {
      id: 12,
      name: t.custom3,
      description: t.custom3Desc,
      category: 'custom',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      price: language === 'zh' ? '根据需求定制' : 'Custom Quote',
    },
  ];

  const filteredProducts = filter === 'all' ? products : products.filter((p) => p.category === filter);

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
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-16 sm:py-24">
        <div className="container-custom">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h1 className="section-title">{t.title}</h1>
            <p className="text-xl text-gray-600 mb-8">{t.tagline}</p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-y border-gray-200">
        <div className="container-custom">
          <div className={`flex flex-wrap justify-center gap-4 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            {[
              { value: 'all', label: t.filterAll },
              { value: 'traditional', label: t.filterTraditional },
              { value: 'modern', label: t.filterModern },
              { value: 'festival', label: t.filterFestival },
              { value: 'custom', label: t.filterCustom },
            ].map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === f.value
                    ? 'bg-primary text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container-custom">
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {filteredProducts.map((product) => (
              <div key={product.id} className="card group">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary/90 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <Link
                      to={`/products/${product.id}`}
                      className="text-primary font-semibold flex items-center space-x-2 group-hover:text-secondary transition-colors duration-300"
                    >
                      <span>{t.viewDetails}</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                    <button
                      className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-primary/90 hover:scale-105"
                    >
                      {language === 'zh' ? '加入购物车' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl shadow-lg">
              <p className="text-gray-600 text-xl mb-6">
                {language === 'zh' ? '该类别下暂无产品' : 'No products available in this category'}
              </p>
              <button
                onClick={() => setFilter('all')}
                className="btn-primary"
              >
                {language === 'zh' ? '查看全部产品' : 'View All Products'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Customization Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="section-title">{t.filterCustom}</h2>
            <p className="text-lg text-gray-600 mb-12">
              {language === 'zh'
                ? '我们提供专业的定制服务，根据您的需求设计独特的彩灯产品'
                : 'We provide professional customization services to design unique lantern products according to your needs'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                language === 'zh' ? '设计咨询' : 'Design Consultation',
                language === 'zh' ? '3D 建模' : '3D Modeling',
                language === 'zh' ? '生产制作' : 'Production',
                language === 'zh' ? '安装调试' : 'Installation & Debugging',
                language === 'zh' ? '维护服务' : 'Maintenance Services',
                language === 'zh' ? '全球发货' : 'Global Shipping',
              ].map((service, index) => (
                <div key={index} className="bg-gradient-to-br from-primary/5 to-accent/5 p-6 rounded-xl border border-gray-200 transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {language === 'zh' ? ['🎨', '🖥️', '🏭', '🔧', '⚙️', '🚢
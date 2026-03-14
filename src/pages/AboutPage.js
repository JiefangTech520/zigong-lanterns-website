import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AboutPage = ({ language }) => {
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
      title: '关于我们',
      tagline: '传承非遗文化，点亮世界精彩',
      companyProfile: '公司简介',
      profileText:
        '杰芳科技成立于2010年，位于中国彩灯之乡——四川省自贡市。我们是一家专注于自贡彩灯研发、生产与销售的高新技术企业，致力于将传统非遗文化与现代科技完美融合。',
      vision: '企业愿景',
      visionText:
        '成为全球领先的彩灯文化传播者，让自贡彩灯的璀璨光芒照亮世界每一个角落。',
      mission: '企业使命',
      missionText:
        '传承千年非遗文化，创新现代彩灯艺术，为客户提供高品质的彩灯产品与服务，让世界感受中国传统工艺的魅力与创新。',
      values: '核心价值观',
      value1: '传承创新',
      value1Desc: '继承传统技艺，创新现代工艺',
      value2: '品质至上',
      value2Desc: '精益求精，追求卓越',
      value3: '客户第一',
      value3Desc: '客户满意，我们的追求',
      value4: '文化自信',
      value4Desc: '传承文化，弘扬精神',
      teamTitle: '团队介绍',
      teamText:
        '我们拥有一支专业的团队，包括非遗传承大师、资深设计师、精湛工艺师和热情的服务人员。',
      master1: '李大师',
      master1Role: '非遗传承大师',
      master1Desc: '从事彩灯制作40余年，多次获得国家级奖项',
      master2: '王设计师',
      master2Role: '首席设计师',
      master2Desc: '毕业于中央美术学院，作品多次在国际展览中获奖',
      master3: '张工艺师',
      master3Role: '工艺总监',
      master3Desc: '精通传统技艺与现代工艺融合',
      historyTitle: '发展历程',
      history1: '2010年',
      history1Desc: '杰芳科技成立',
      history2: '2013年',
      history2Desc: '获得自贡彩灯制作资质',
      history3: '2016年',
      history3Desc: '产品出口到东南亚',
      history4: '2019年',
      history4Desc: '获得国家级非遗传承证书',
      history5: '2022年',
      history5Desc: '产品出口到欧洲、美洲',
      history6: '2026年',
      history6Desc: '成为行业领先企业',
    },
    en: {
      title: 'About Us',
      tagline: 'Inheriting Intangible Cultural Heritage, Lighting up the World',
      companyProfile: 'Company Profile',
      profileText:
        'Jiefang Technology was founded in 2010 and is located in Zigong City, Sichuan Province, the hometown of Chinese lanterns. We are a high-tech enterprise specializing in the R&D, production, and sales of Zigong Lanterns, committed to perfectly integrating traditional intangible cultural heritage with modern technology.',
      vision: 'Corporate Vision',
      visionText:
        'To become a global leader in lantern culture communication, letting the brilliant light of Zigong Lanterns illuminate every corner of the world.',
      mission: 'Corporate Mission',
      missionText:
        'Inheriting millennium intangible cultural heritage, innovating modern lantern art, providing customers with high-quality lantern products and services, and letting the world feel the charm and innovation of Chinese traditional craftsmanship.',
      values: 'Core Values',
      value1: 'Inheritance & Innovation',
      value1Desc: 'Inherit traditional skills, innovate modern techniques',
      value2: 'Quality First',
      value2Desc: 'Strive for excellence, pursue perfection',
      value3: 'Customer Focus',
      value3Desc: 'Customer satisfaction is our pursuit',
      value4: 'Cultural Confidence',
      value4Desc: 'Inherit culture, promote spirit',
      teamTitle: 'Our Team',
      teamText:
        'We have a professional team including intangible heritage inheritors, senior designers, skilled craftsmen, and enthusiastic service staff.',
      master1: 'Master Li',
      master1Role: 'Intangible Heritage Inheritor',
      master1Desc: 'Over 40 years of lantern making experience, won national awards multiple times',
      master2: 'Designer Wang',
      master2Role: 'Chief Designer',
      master2Desc: 'Graduated from Central Academy of Fine Arts, works won awards in international exhibitions',
      master3: 'Craftsman Zhang',
      master3Role: 'Craft Director',
      master3Desc: 'Expert in traditional and modern craft integration',
      historyTitle: 'Development History',
      history1: '2010',
      history1Desc: 'Jiefang Technology established',
      history2: '2013',
      history2Desc: 'Obtained Zigong lantern production qualification',
      history3: '2016',
      history3Desc: 'Products exported to Southeast Asia',
      history4: '2019',
      history4Desc: 'Obtained national intangible heritage inheritance certificate',
      history5: '2022',
      history5Desc: 'Products exported to Europe and America',
      history6: '2026',
      history6Desc: 'Became industry-leading enterprise',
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
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-20 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h1 className="text-5xl sm:text-6xl font-bold text-primary mb-6">{t.title}</h1>
            <p className="text-2xl text-accent font-light italic">{t.tagline}</p>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div>
              <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                <img
                  src="https://images.unsplash.com/photo-1558655146-d09347e89920?w=800&h=600&fit=crop"
                  alt="杰芳科技工厂"
                  className="w-full h-auto rounded-2xl shadow-xl"
                />
              </div>
            </div>
            <div>
              <h2 className="section-title">{t.companyProfile}</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t.profileText}</p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-primary mt-1">🏭</span>
                  <div>
                    <h3 className="text-xl font-semibold text-dark mb-1">{language === 'zh' ? '现代化工厂' : 'Modern Factory'}</h3>
                    <p className="text-gray-600">{language === 'zh' ? '占地10000平方米，现代化生产设备' : '10,000 square meters, modern production equipment'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-primary mt-1">👥</span>
                  <div>
                    <h3 className="text-xl font-semibold text-dark mb-1">{language === 'zh' ? '专业团队' : 'Professional Team'}</h3>
                    <p className="text-gray-600">{language === 'zh' ? '100+专业人员，包括非遗传承大师' : '100+ professionals, including intangible heritage inheritors'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-primary mt-1">🌍</span>
                  <div>
                    <h3 className="text-xl font-semibold text-dark mb-1">{language === 'zh' ? '全球市场' : 'Global Market'}</h3>
                    <p className="text-gray-600">{language === 'zh' ? '产品出口到20+国家和地区' : 'Products exported to 20+ countries and regions'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container-custom">
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="card p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">{t.vision}</h3>
              <p className="text-gray-600">{t.visionText}</p>
            </div>
            <div className="card p-8">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-accent mb-4">{t.mission}</h3>
              <p className="text-gray-600">{t.missionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="section-title">{t.values}</h2>
          </div>
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {[
              { icon: '🎨', title: t.value1, desc: t.value1Desc },
              { icon: '💎', title: t.value2, desc: t.value2Desc },
              { icon: '👤', title: t.value3, desc: t.value3Desc },
              { icon: '📚', title: t.value4, desc: t.value4Desc },
            ].map((value, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container-custom">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="section-title">{t.teamTitle}</h2>
            <p className="text-lg text-gray-600 mb-12">{t.teamText}</p>
          </div>
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {[
              {
                name: t.master1,
                role: t.master1Role,
                description: t.master1Desc,
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
              },
              {
                name: t.master2,
                role: t.master2Role,
                description: t.master2Desc,
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
              },
              {
                name: t.master3,
                role: t.master3Role,
                description: t.master3Desc,
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
              },
            ].map((member, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="relative mb-6">
                  <div className="w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">{member.name}</h3>
                <p className="text-primary font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h2 className="section-title">{t.historyTitle}</h2>
          </div>
          <div className={`max-w-4xl mx-auto relative transition-all duration-1000 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 transform -translate-x-1/2"></div>
            <div className="space-y-12">
              {[
                { year: t.history1, desc: t.history1Desc },
                { year: t.history2, desc: t.history2Desc },
                { year: t.history3, desc: t.history3Desc },
                { year: t.history4, desc: t.history4Desc },
                { year: t.history5, desc: t.history5Desc },
                { year:
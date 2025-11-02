
'use client';

import { useLanguage } from '@/lib/language-context';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Bitcoin, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export function ExpertiseSection() {
  const { t } = useLanguage();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const expertiseAreas = [
    {
      icon: TrendingUp,
      title: t('expertise.forex'),
      gradient: 'from-blue-900 to-blue-800',
    },
    {
      icon: Bitcoin,
      title: t('expertise.crypto'),
      gradient: 'from-amber-500 to-amber-600',
    },
    {
      icon: BarChart3,
      title: t('expertise.stocks'),
      gradient: 'from-blue-900 to-blue-800',
    },
  ];

  return (
    <section id="expertise" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-900 to-blue-800 bg-clip-text text-transparent">
              {t('expertise.title')}
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className={`bg-gradient-to-r ${area.gradient} p-4 rounded-full w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <area.icon className="h-12 w-12 text-white mx-auto" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {area.title}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

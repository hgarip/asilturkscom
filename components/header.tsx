
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative h-10 w-20 lg:h-12 lg:w-24">
              <Image
                src="/logo_aslanturks.png"
                alt="AslanTurks Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-lg lg:text-xl font-semibold text-blue-900">
              asilturks.com
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Button
              variant="ghost"
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              {t('nav.services')}
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('expertise')}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              {t('nav.about')}
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              {t('nav.contact')}
            </Button>
            <LanguageSwitcher />
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="py-4 space-y-2">
              <Button
                variant="ghost"
                onClick={() => scrollToSection('services')}
                className="w-full text-left justify-start"
              >
                {t('nav.services')}
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection('expertise')}
                className="w-full text-left justify-start"
              >
                {t('nav.about')}
              </Button>
              <Button
                variant="ghost"
                onClick={() => scrollToSection('contact')}
                className="w-full text-left justify-start"
              >
                {t('nav.contact')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

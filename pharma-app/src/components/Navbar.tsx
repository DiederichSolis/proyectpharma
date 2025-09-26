import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cross, Menu } from 'lucide-react'
import { Button } from '@components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@components/ui/navigation-menu'
import { Sheet, SheetContent, SheetTrigger } from '@components/ui/sheet'
import { LanguageSwitcher } from '../components/language-switcher'
import { useLanguage } from '@lib/i18n/language-context'
import type { TranslationKey } from '@lib/i18n/translations'

// Define nav items with correct TranslationKey type
const navItems: Array<{ key: TranslationKey; href: string }> = [
  { key: 'home', href: '/' },
  { key: 'vision_mission', href: '/vision-mission' },
  { key: 'product_catalog', href: '/catalog' },
  { key: 'contact', href: '/contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Cross className="h-8 w-8 text-sky-600" />
          <span className="text-xl font-bold text-sky-600">PharmaCross</span>
        </Link>

        {/* Menú desktop */}
        <div className="hidden md:flex">
          <NavigationMenu>
            <NavigationMenuList>
              {navItems.map(({ key, href }) => (
                <NavigationMenuItem key={key}>
                  <Link
                    to={href}
                    className="group inline-flex h-10 items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                  >
                    {t(key)}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Controles (idioma + botones) */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button variant="outline" size="sm" className="hidden md:flex">
            {t('sign_in')}
          </Button>
          <Button size="sm" className="hidden md:flex">
            {t('request_quote')}
          </Button>

          {/* Menú móvil */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 py-6">
                <Link to="/"
                  className="flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Cross className="h-6 w-6 text-sky-600" />
                  <span className="text-lg font-semibold">PharmaCross</span>
                </Link>
                <div className="grid gap-3">
                  {navItems.map(({ key, href }) => (
                    <Link
                      key={key}
                      to={href}
                      className="text-sm font-medium hover:underline"
                      onClick={() => setIsOpen(false)}
                    >
                      {t(key)}
                    </Link>
                  ))}
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center gap-2">
                    <LanguageSwitcher />
                  </div>
                  <Button variant="outline" size="sm">
                    {t('sign_in')}
                  </Button>
                  <Button size="sm">{t('request_quote')}</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
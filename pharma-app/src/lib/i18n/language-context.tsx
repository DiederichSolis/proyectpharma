import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
  } from 'react'
  import {
    type Language,
    translations,
    type TranslationKey,
  } from './translations'
  
  type LanguageContextType = {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: TranslationKey) => string
  }
  
  const LanguageContext = createContext<LanguageContextType | undefined>(
    undefined
  )
  
  export function LanguageProvider({
    children,
  }: {
    children: ReactNode
  }) {
    const [language, setLanguage] = useState<Language>('en')
  
    // Carga preferencia al montar
    useEffect(() => {
      const saved = localStorage.getItem('language') as Language | null
      if (saved === 'en' || saved === 'es') {
        setLanguage(saved)
      }
    }, [])
  
    // Guarda preferencia
    useEffect(() => {
      localStorage.setItem('language', language)
    }, [language])
  
    const t = (key: TranslationKey): string => {
      return translations[language][key] ?? key
    }
  
    return (
      <LanguageContext.Provider
        value={{ language, setLanguage, t }}
      >
        {children}
      </LanguageContext.Provider>
    )
  }
  
  export function useLanguage() {
    const ctx = useContext(LanguageContext)
    if (!ctx) {
      throw new Error(
        'useLanguage must be used within a LanguageProvider'
      )
    }
    return ctx
  }
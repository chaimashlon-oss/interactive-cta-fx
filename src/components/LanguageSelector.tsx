import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Check, Languages, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

const LANGUAGES = [
  { name: 'Afrikaans', code: 'af', flag: '🇿🇦' },
  { name: 'Albanian', code: 'sq', flag: '🇦🇱' },
  { name: 'Amharic', code: 'am', flag: '🇪🇹' },
  { name: 'Arabic', code: 'ar', flag: '🇸🇦' },
  { name: 'Armenian', code: 'hy', flag: '🇦🇲' },
  { name: 'Azerbaijani', code: 'az', flag: '🇦🇿' },
  { name: 'Basque', code: 'eu', flag: '🇪🇸' },
  { name: 'Belarusian', code: 'be', flag: '🇧🇾' },
  { name: 'Bengali', code: 'bn', flag: '🇧🇩' },
  { name: 'Bosnian', code: 'bs', flag: '🇧🇦' },
  { name: 'Bulgarian', code: 'bg', flag: '🇧🇬' },
  { name: 'Catalan', code: 'ca', flag: '🇪🇸' },
  { name: 'Cebuano', code: 'ceb', flag: '🇵🇭' },
  { name: 'Chichewa', code: 'ny', flag: '🇲🇼' },
  { name: 'Chinese (Simplified)', code: 'zh-CN', flag: '🇨🇳' },
  { name: 'Chinese (Traditional)', code: 'zh-TW', flag: '🇹🇼' },
  { name: 'Corsican', code: 'co', flag: '🇫🇷' },
  { name: 'Croatian', code: 'hr', flag: '🇭🇷' },
  { name: 'Czech', code: 'cs', flag: '🇨🇿' },
  { name: 'Danish', code: 'da', flag: '🇩🇰' },
  { name: 'Dutch', code: 'nl', flag: '🇳🇱' },
  { name: 'English', code: 'en', flag: '🇺🇸' },
  { name: 'Esperanto', code: 'eo', flag: '🌍' },
  { name: 'Estonian', code: 'et', flag: '🇪🇪' },
  { name: 'Filipino', code: 'tl', flag: '🇵🇭' },
  { name: 'Finnish', code: 'fi', flag: '🇫🇮' },
  { name: 'French', code: 'fr', flag: '🇫🇷' },
  { name: 'Frisian', code: 'fy', flag: '🇳🇱' },
  { name: 'Galician', code: 'gl', flag: '🇪🇸' },
  { name: 'Georgian', code: 'ka', flag: '🇬🇪' },
  { name: 'German', code: 'de', flag: '🇩🇪' },
  { name: 'Greek', code: 'el', flag: '🇬🇷' },
  { name: 'Gujarati', code: 'gu', flag: '🇮🇳' },
  { name: 'Haitian Creole', code: 'ht', flag: '🇭🇹' },
  { name: 'Hausa', code: 'ha', flag: '🇳🇬' },
  { name: 'Hawaiian', code: 'haw', flag: '🇺🇸' },
  { name: 'Hebrew', code: 'iw', flag: '🇮🇱' },
  { name: 'Hindi', code: 'hi', flag: '🇮🇳' },
  { name: 'Hmong', code: 'hmn', flag: '🏳️' },
  { name: 'Hungarian', code: 'hu', flag: '🇭🇺' },
  { name: 'Icelandic', code: 'is', flag: '🇮🇸' },
  { name: 'Igbo', code: 'ig', flag: '🇳🇬' },
  { name: 'Indonesian', code: 'id', flag: '🇮🇩' },
  { name: 'Irish', code: 'ga', flag: '🇮🇪' },
  { name: 'Italian', code: 'it', flag: '🇮🇹' },
  { name: 'Japanese', code: 'ja', flag: '🇯🇵' },
  { name: 'Javanese', code: 'jw', flag: '🇮🇩' },
  { name: 'Kannada', code: 'kn', flag: '🇮🇳' },
  { name: 'Kazakh', code: 'kk', flag: '🇰🇿' },
  { name: 'Khmer', code: 'km', flag: '🇰🇭' },
  { name: 'Kinyarwanda', code: 'rw', flag: '🇷🇼' },
  { name: 'Korean', code: 'ko', flag: '🇰🇷' },
  { name: 'Kurdish (Kurmanji)', code: 'ku', flag: '🇹🇷' },
  { name: 'Kyrgyz', code: 'ky', flag: '🇰🇬' },
  { name: 'Lao', code: 'lo', flag: '🇱🇦' },
  { name: 'Latin', code: 'la', flag: '🏛️' },
  { name: 'Latvian', code: 'lv', flag: '🇱🇻' },
  { name: 'Lithuanian', code: 'lt', flag: '🇱🇹' },
  { name: 'Luxembourgish', code: 'lb', flag: '🇱🇺' },
  { name: 'Macedonian', code: 'mk', flag: '🇲🇰' },
  { name: 'Malagasy', code: 'mg', flag: '🇲🇬' },
  { name: 'Malay', code: 'ms', flag: '🇲🇾' },
  { name: 'Malayalam', code: 'ml', flag: '🇮🇳' },
  { name: 'Maltese', code: 'mt', flag: '🇲🇹' },
  { name: 'Maori', code: 'mi', flag: '🇳🇿' },
  { name: 'Marathi', code: 'mr', flag: '🇮🇳' },
  { name: 'Mongolian', code: 'mn', flag: '🇲🇳' },
  { name: 'Myanmar (Burmese)', code: 'my', flag: '🇲🇲' },
  { name: 'Nepali', code: 'ne', flag: '🇳🇵' },
  { name: 'Norwegian', code: 'no', flag: '🇳🇴' },
  { name: 'Odia (Oriya)', code: 'or', flag: '🇮🇳' },
  { name: 'Pashto', code: 'ps', flag: '🇦🇫' },
  { name: 'Persian', code: 'fa', flag: '🇮🇷' },
  { name: 'Polish', code: 'pl', flag: '🇵🇱' },
  { name: 'Portuguese', code: 'pt', flag: '🇵🇹' },
  { name: 'Punjabi', code: 'pa', flag: '🇮🇳' },
  { name: 'Romanian', code: 'ro', flag: '🇷🇴' },
  { name: 'Russian', code: 'ru', flag: '🇷🇺' },
  { name: 'Samoan', code: 'sm', flag: '🇼🇸' },
  { name: 'Scots Gaelic', code: 'gd', flag: '🇬🇧' },
  { name: 'Serbian', code: 'sr', flag: '🇷🇸' },
  { name: 'Sesotho', code: 'st', flag: '🇱🇸' },
  { name: 'Shona', code: 'sn', flag: '🇿🇼' },
  { name: 'Sindhi', code: 'sd', flag: '🇵🇰' },
  { name: 'Sinhala', code: 'si', flag: '🇱🇰' },
  { name: 'Slovak', code: 'sk', flag: '🇸🇰' },
  { name: 'Slovenian', code: 'sl', flag: '🇸🇮' },
  { name: 'Somali', code: 'so', flag: '🇸🇴' },
  { name: 'Spanish', code: 'es', flag: '🇪🇸' },
  { name: 'Sundanese', code: 'su', flag: '🇮🇩' },
  { name: 'Swahili', code: 'sw', flag: '🇰🇪' },
  { name: 'Swedish', code: 'sv', flag: '🇸🇪' },
  { name: 'Tajik', code: 'tg', flag: '🇹🇯' },
  { name: 'Tamil', code: 'ta', flag: '🇮🇳' },
  { name: 'Tatar', code: 'tt', flag: '🇷🇺' },
  { name: 'Telugu', code: 'te', flag: '🇮🇳' },
  { name: 'Thai', code: 'th', flag: '🇹🇭' },
  { name: 'Turkish', code: 'tr', flag: '🇹🇷' },
  { name: 'Turkmen', code: 'tk', flag: '🇹🇲' },
  { name: 'Ukrainian', code: 'uk', flag: '🇺🇦' },
  { name: 'Urdu', code: 'ur', flag: '🇵🇰' },
  { name: 'Uyghur', code: 'ug', flag: '🇨🇳' },
  { name: 'Uzbek', code: 'uz', flag: '🇺🇿' },
  { name: 'Vietnamese', code: 'vi', flag: '🇻🇳' },
  { name: 'Welsh', code: 'cy', flag: '🇬🇧' },
  { name: 'Xhosa', code: 'xh', flag: '🇿🇦' },
  { name: 'Yiddish', code: 'yi', flag: '🏳️' },
  { name: 'Yoruba', code: 'yo', flag: '🇳🇬' },
  { name: 'Zulu', code: 'zu', flag: '🇿🇦' },
].sort((a, b) => a.name.localeCompare(b.name));

export const LanguageSelector = () => {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('English');

  useEffect(() => {
    // Check if script is already added
    const existingScript = document.getElementById('google-translate-script');
    if (!existingScript) {
      const addScript = document.createElement('script');
      addScript.setAttribute('type', 'text/javascript');
      addScript.setAttribute('src', '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit');
      addScript.setAttribute('id', 'google-translate-script');
      document.body.appendChild(addScript);

      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      };
    }

    // Attempt to detect current language from cookie
    const detectLang = () => {
      const cookie = document.cookie.split('; ').find(row => row.startsWith('googtrans='));
      if (cookie) {
        const parts = cookie.split('=')[1].split('/');
        const langCode = parts[parts.length - 1];
        const lang = LANGUAGES.find(l => l.code === langCode);
        if (lang) {
          setCurrentLang(lang.name);
        }
      }
    };

    detectLang();
    const interval = setInterval(detectLang, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLanguageChange = (code: string, name: string) => {
    const googleSelect = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (googleSelect) {
      googleSelect.value = code;
      googleSelect.dispatchEvent(new Event('change'));
      setCurrentLang(name);
    } else {
      // Fallback: set cookie and reload if widget not ready
      document.cookie = `googtrans=/en/${code}; path=/`;
      window.location.reload();
    }
    setOpen(false);
  };

  // Grouping logic for alphabetical sections
  const groupedLanguages = LANGUAGES.reduce((acc, lang) => {
    const firstLetter = lang.name[0].toUpperCase();
    if (!acc[firstLetter]) acc[firstLetter] = [];
    acc[firstLetter].push(lang);
    return acc;
  }, {} as Record<string, typeof LANGUAGES>);

  const sortedLetters = Object.keys(groupedLanguages).sort();

  return (
    <div className="flex items-center">
      {/* Hidden widget container */}
      <div id="google_translate_element" className="fixed -top-full -left-full opacity-0 pointer-events-none" />
      
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[180px] md:w-[200px] justify-between bg-black/40 border-white/10 hover:border-primary/50 text-white hover:bg-white/5 transition-all duration-300"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <Languages className="h-4 w-4 text-primary shrink-0" />
              <span className="truncate">{currentLang}</span>
            </div>
            <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[280px] md:w-[320px] p-0 bg-zinc-950 border-white/10 text-white shadow-2xl backdrop-blur-xl">
          <Command className="bg-transparent">
            <CommandInput 
              placeholder="Search 100+ languages..." 
              className="border-none focus:ring-0 text-white placeholder:text-white/30" 
            />
            <CommandList className="max-h-none">
              <CommandEmpty className="py-6 text-center text-white/40">No language found.</CommandEmpty>
              <ScrollArea className="h-[400px] pr-4">
                {sortedLetters.map((letter) => (
                  <CommandGroup 
                    key={letter} 
                    heading={letter} 
                    className="text-primary/60 font-bold px-4 py-2"
                  >
                    <div className="grid grid-cols-1 gap-1">
                      {groupedLanguages[letter].map((lang) => (
                        <CommandItem
                          key={lang.code}
                          value={lang.name}
                          onSelect={() => handleLanguageChange(lang.code, lang.name)}
                          className="flex items-center justify-between px-2 py-2 hover:bg-white/5 rounded-md cursor-pointer transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl leading-none group-hover:scale-110 transition-transform">{lang.flag}</span>
                            <span className={cn(
                              "text-sm font-medium transition-colors",
                              currentLang === lang.name ? "text-primary" : "text-white/80 group-hover:text-white"
                            )}>
                              {lang.name}
                            </span>
                          </div>
                          {currentLang === lang.name && (
                            <Check className="h-4 w-4 text-primary animate-in fade-in zoom-in duration-300" />
                          )}
                        </CommandItem>
                      ))}
                    </div>
                  </CommandGroup>
                ))}
              </ScrollArea>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <style>{`
        /* Hide Google Translate original UI components */
        .goog-te-banner-frame.skiptranslate,
        .goog-te-gadget-icon,
        .goog-te-gadget-simple img,
        .goog-te-menu-value img,
        .goog-tooltip,
        .goog-te-balloon-frame {
          display: none !important;
        }
        
        body {
          top: 0px !important;
        }
        
        #google_translate_element {
          display: none !important;
        }

        .goog-text-highlight {
          background-color: transparent !important;
          box-shadow: none !important;
        }

        /* Responsive adjustments */
        @media (max-width: 640px) {
          .goog-te-menu-frame {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};

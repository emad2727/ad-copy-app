import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from "motion/react";
import { Upload, Image as ImageIcon, Copy, Check, Loader2, Sparkles, Globe, Share2, Facebook, Youtube, Ghost, Music2, X, Target, Layout, Type, AlignLeft, Moon, Sun, MessageCircle, ShoppingBag } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COUNTRIES = [
  { id: 'morocco', label: 'Morocco', icon: '🇲🇦', language: 'Arabic/Darija', color: '#c1272d' },
  { id: 'libya', label: 'Libya', icon: '🇱🇾', language: 'Arabic', color: '#0a0a0a' },
  { id: 'saudi', label: 'Saudi Arabia', icon: '🇸🇦', language: 'Arabic', color: '#006c35' },
  { id: 'qatar', label: 'Qatar', icon: '🇶🇦', language: 'Arabic', color: '#8d1b3d' },
  { id: 'kuwait', label: 'Kuwait', icon: '🇰🇼', language: 'Arabic', color: '#ffffff' },
  { id: 'uae', label: 'UAE', icon: '🇦🇪', language: 'Arabic', color: '#ff5252' },
];

const TikTokIcon = ({ size = 18, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
  </svg>
);

const WhatsAppIcon = ({ size = 18, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const PLATFORMS = [
  { id: 'facebook', label: 'Facebook', icon: Facebook, color: '#1877F2' },
  { id: 'tiktok', label: 'TikTok', icon: TikTokIcon, color: '#00f2ea' },
  { id: 'youtube', label: 'YouTube', icon: Youtube, color: '#FF0000' },
  { id: 'snapchat', label: 'Snapchat', icon: Ghost, color: '#FFFC00' },
];

const ANGLES = [
  { id: 'problem_solution', label: 'Problem/Solution', icon: '💡', color: '#4f46e5' },
  { id: 'benefit_driven', label: 'Benefit-Driven', icon: '🚀', color: '#4f46e5' },
  { id: 'social_proof', label: 'Social Proof', icon: '⭐', color: '#4f46e5' },
  { id: 'scarcity', label: 'Urgency/Scarcity', icon: '⏳', color: '#4f46e5' },
];

const DESTINATIONS = [
  { id: 'store', label: 'Store / Landing Page', icon: ShoppingBag, color: '#cb0868' },
  { id: 'whatsapp', label: 'WhatsApp', icon: WhatsAppIcon, color: '#25D366' },
];

export default function App() {
  const [images, setImages] = useState<string[]>([]);
  const [country, setCountry] = useState('morocco');
  const [platform, setPlatform] = useState('facebook');
  const [angle, setAngle] = useState('problem_solution');
  const [destination, setDestination] = useState('store');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedSection, setCopiedSection] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string].slice(0, 4)); // Max 4 images
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const generateAdCopy = async (overrideAngle?: string) => {
    if (images.length === 0) return;
    const currentAngle = overrideAngle || angle;
    if (overrideAngle) setAngle(overrideAngle);
    
    setLoading(true);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const imageParts = images.map(img => {
        const base64Data = img.split(',')[1];
        const mimeType = img.split(';')[0].split(':')[1];
        return { inlineData: { data: base64Data, mimeType } };
      });

      const selectedCountry = COUNTRIES.find(c => c.id === country);
      const marketingAngle = ANGLES.find(a => a.id === currentAngle);
      const selectedDestination = DESTINATIONS.find(d => d.id === destination);

      const marketInsights: Record<string, string> = {
        morocco: `
          - Market: Highly price-sensitive but values "Hmaza" (great deals).
          - Persuasion: Focus on quality vs price. Mention "التوصيل لجميع المدن المغربية".
          - Cultural Triggers: Use words like "همزة", "جودة عالية", "ثمن خيالي".
          - Trust: Emphasize "الدفع عند الاستلام" (COD) and "التأكد من السلعة قبل الدفع".
        `,
        libya: `
          - Market: Values trust and reliability above all. 
          - Persuasion: Mention delivery to ALL Libyan cities (Tripoli, Benghazi, Misrata, Sabha, etc.).
          - Cultural Triggers: Focus on solving daily problems. Use "باش تهني راسك", "حل نهائي", "جودة مضمونة".
          - Trust: Strongly emphasize "الدفع عند الاستلام" and "الاستبدال والاسترجاع".
        `,
        saudi: `
          - Market: Values convenience, speed, and high quality.
          - Persuasion: Focus on how the product improves lifestyle or saves time.
          - Cultural Triggers: Use "أفضل جودة", "توصيل سريع للمنزل", "عرض خاص لأهل المملكة".
          - Trust: Mention "ضمان ذهبي" if applicable.
        `,
        qatar: `
          - Market: High purchasing power, values luxury and premium service.
          - Persuasion: Focus on exclusivity and premium features.
          - Cultural Triggers: Use "رقي", "تميز", "جودة عالمية".
        `,
        kuwait: `
          - Market: Trend-conscious and values authentic quality.
          - Persuasion: Focus on being the "first" or "best" in the market.
          - Cultural Triggers: Use "كشخة", "أصلي", "توصيل فوري".
        `,
        uae: `
          - Market: Fast-paced, multicultural, values innovation and speed.
          - Persuasion: Focus on efficiency and modern solutions.
          - Cultural Triggers: Use "ابتكار", "توصيل خلال 24 ساعة", "أفضل سعر في الإمارات".
        `
      };

      const prompt = `
        Act as a world-class Direct Response Copywriter specializing in the ${selectedCountry?.label} market. 
        
        Target Country: ${selectedCountry?.label}
        Market Insights for ${selectedCountry?.label}:
        ${marketInsights[country] || ''}

        Marketing Platform: ${platform}
        Marketing Angle: ${marketingAngle?.label}
        Campaign Destination: ${selectedDestination?.label}
        
        Core Strategy:
        - Use the "PAS" (Problem, Agitation, Solution) framework.
        - Make the copy feel "Native" to ${selectedCountry?.label}.
        ${destination === 'store' ? `
        - Destination is a Landing Page. Focus on "Order Now". 
        - DO NOT say "Contact us" or "Message us".
        ` : `
        - Destination is WhatsApp. Focus on starting a conversation.
        `}
        
        CRITICAL: DO NOT output any analysis, USP, or thoughts. Output ONLY the ad copy fields below.
        
        Requirements for ${platform}:
        ${platform === 'facebook' ? `
        Format the output exactly like this:
        ### Primary Text
        [Write a short and punchy primary text (max 5 short lines). 
        - Use simple lines, NO long paragraphs.
        - Start with a direct hook.
        - Use 2-3 short bullet points with emojis. 
        - CRITICAL: DO NOT use the 🔥 emoji for Facebook ads.
        - Mention "الدفع عند الاستلام" and "توصيل سريع".
        - CTA: ${destination === 'store' ? 'اطلب الآن من المتجر' : 'تواصل معنا عبر الواتساب'}.]
        
        ### Headline
        [A scroll-stopping headline (max 4 words)]
        
        ### Description
        [A micro-description (max 3 words)]
        ` : platform === 'tiktok' ? `
        Format for TikTok:
        - Catchy Caption: [Short caption with hashtags. You MAY use 🔥 here.]
        - On-screen Text: [3 punchy phrases]
        - Video Script: [10-second script: Hook -> Solution -> CTA]
        ` : `
        Generate a short ad copy including a headline, body text, and call to action. You MAY use 🔥 here.
        `}
        
        Language & Dialect Rules:
        - The ad copy MUST be written in Arabic (العربية).
        - **FOR LIBYA**: Use the Libyan dialect (اللهجة الليبية) naturally. Use words like "توا", "باش", "مضايقاتك", "شن الحل", "غدوة", "ما عادش", "مسببلك", "بيش تهني بالك".
        - **FOR MOROCCO**: Use Moroccan Darija (White Darija). Use words like "دابا", "باش", "تهنى", "جودة واعرة", "توصيل فابور".
        - **FOR GULF**: Use a mix of professional Arabic and local White Dialect.
        - **TONE**: Direct and conversational.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            ...imageParts,
            { text: prompt }
          ]
        }
      });

      setResult(response.text || "Failed to generate ad copy.");
    } catch (error) {
      console.error("Error generating ad copy:", error);
      setResult("An error occurred while generating the ad copy. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setImages([]);
    setResult(null);
    setCountry('morocco');
    setPlatform('facebook');
    setAngle('problem_solution');
    setDestination('store');
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300 font-sans selection:bg-blue-100 relative overflow-hidden",
      darkMode ? "bg-[#0A0A0A] text-white" : "bg-[#F8F9FA] text-[#1A1A1A]"
    )}>
      {/* Background Neon Clouds */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ willChange: "opacity" }}
          className={cn(
            "absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[100px]",
            darkMode ? "bg-blue-600" : "bg-blue-400"
          )}
        />
        <motion.div 
          animate={{
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ willChange: "opacity" }}
          className={cn(
            "absolute top-[40%] -right-[10%] w-[50%] h-[50%] rounded-full blur-[90px]",
            darkMode ? "bg-purple-600" : "bg-purple-400"
          )}
        />
      </div>

      {/* Header */}
      <header className={cn(
        "sticky top-0 z-20 transition-colors duration-300",
        darkMode ? "bg-[#0A0A0A]/60 backdrop-blur-sm" : "bg-white/60 backdrop-blur-sm"
      )}>
        {/* Subtle Neon Cloud for Header - Extended to mix with content */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <motion.div 
            animate={{
              x: [-20, 20, -20],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            style={{ willChange: "transform" }}
            className="absolute -top-full -left-1/4 w-full h-[400%] bg-blue-500/10 blur-[80px] rounded-full"
          />
        </div>
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2 group cursor-default">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-8 h-8 relative rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg" />
              <motion.div 
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-blue-400 blur-md rounded-lg"
              />
              <Sparkles size={18} className="relative z-10" />
            </motion.div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 bg-[length:200%_auto] animate-gradient-x">
              27 AdCopy
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                "p-2 rounded-full transition-all",
                darkMode ? "bg-white/5 text-yellow-400 hover:bg-white/10" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
        {/* Bottom fade to mix with content */}
        <div className={cn(
          "absolute bottom-0 left-0 right-0 h-px",
          darkMode ? "bg-gradient-to-r from-transparent via-white/10 to-transparent" : "bg-gradient-to-r from-transparent via-gray-200 to-transparent"
        )} />
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-12 relative z-10">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Generate High-Converting Ad Copy</h2>
          <p className={cn("text-lg", darkMode ? "text-gray-400" : "text-gray-500")}>
            Upload your product image, select your target country and platform, and let AI do the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Input */}
          <div className="space-y-8">
            <section>
              <h2 className={cn("text-sm font-semibold uppercase tracking-wider mb-4 flex justify-between items-center", darkMode ? "text-gray-500" : "text-gray-400")}>
                <span>1. Upload Product Images (Max 4)</span>
                <span className="text-xs normal-case font-normal">{images.length}/4</span>
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {images.map((img, idx) => (
                  <div key={idx} className={cn(
                    "relative aspect-square rounded-2xl border overflow-hidden group",
                    darkMode ? "border-white/10" : "border-gray-200"
                  )}>
                    <img src={img} alt={`Product ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <button 
                      onClick={() => removeImage(idx)}
                      className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {images.length < 4 && (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      "aspect-square rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center gap-2 group relative overflow-hidden",
                      darkMode ? "border-white/10 hover:border-blue-500 hover:bg-white/5" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                      darkMode ? "bg-white/5 text-gray-500 group-hover:text-blue-400 group-hover:scale-110" : "bg-gray-100 text-gray-400 group-hover:text-blue-500 group-hover:scale-110"
                    )}>
                      <Upload size={20} />
                    </div>
                    <p className={cn("text-xs font-medium transition-colors", darkMode ? "text-gray-500 group-hover:text-gray-300" : "text-gray-500 group-hover:text-gray-700")}>Add Image</p>
                    
                    {/* Hover lighting effect */}
                    <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-colors pointer-events-none" />
                  </div>
                )}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                multiple
                className="hidden" 
              />
            </section>

            <div className="grid grid-cols-1 gap-8">
              <section>
                <h2 className={cn("text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2", darkMode ? "text-gray-500" : "text-gray-400")}>
                  <Target size={14} /> 2. Marketing Angle
                </h2>
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } }
                  }}
                  className="grid grid-cols-2 gap-2"
                >
                  {ANGLES.map((a) => (
                    <motion.button
                      key={a.id}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setAngle(a.id)}
                      className={cn(
                        "px-4 py-3 rounded-xl text-sm font-medium transition-all border text-left flex items-center gap-2 relative overflow-hidden group",
                        angle === a.id 
                          ? "text-white border-indigo-400/50 shadow-[0_0_20px_rgba(79,70,229,0.3)]" 
                          : darkMode ? "bg-white/5 text-gray-400 border-white/10 hover:border-indigo-500/50" : "bg-white text-gray-600 border-gray-200 hover:border-indigo-200"
                      )}
                    >
                      {angle === a.id && (
                        <motion.div 
                          layoutId="angle-bg"
                          className="absolute inset-1 rounded-lg bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.4)]"
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <motion.span 
                        animate={{ scale: angle === a.id ? 1.1 : 1 }}
                        className="text-lg relative z-10"
                      >
                        {a.icon}
                      </motion.span>
                      <motion.span 
                        animate={{ x: angle === a.id ? 2 : 0 }}
                        className="relative z-10"
                      >
                        {a.label}
                      </motion.span>
                    </motion.button>
                  ))}
                </motion.div>
              </section>

              <section>
                <h2 className={cn("text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2", darkMode ? "text-gray-500" : "text-gray-400")}>
                  <Globe size={14} /> 3. Target Country
                </h2>
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } }
                  }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                >
                  {COUNTRIES.map((c) => (
                    <motion.button
                      key={c.id}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setCountry(c.id)}
                      className={cn(
                        "px-4 py-3 rounded-xl text-sm font-medium transition-all border text-left flex items-center gap-2 relative overflow-hidden group",
                        country === c.id 
                          ? c.id === 'morocco' ? "text-white border-red-400/50 shadow-[0_0_20px_rgba(193,39,45,0.3)]"
                            : c.id === 'libya' ? "text-white border-white/20 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                            : c.id === 'saudi' ? "text-white border-green-400/50 shadow-[0_0_20px_rgba(0,108,53,0.3)]"
                            : c.id === 'qatar' ? "text-white border-red-800/50 shadow-[0_0_20px_rgba(141,27,61,0.3)]"
                            : c.id === 'kuwait' ? "text-gray-900 border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                            : "text-white border-red-400/50 shadow-[0_0_20px_rgba(255,82,82,0.3)]"
                          : darkMode ? "bg-white/5 text-gray-400 border-white/10 hover:border-blue-500/50" : "bg-white text-gray-600 border-gray-200 hover:border-blue-200"
                      )}
                    >
                      {country === c.id && (
                        <motion.div 
                          layoutId="country-bg"
                          className={cn(
                            "absolute inset-1 rounded-lg",
                            c.id === 'morocco' ? "bg-[#c1272d] shadow-[0_0_15px_rgba(193,39,45,0.4)]"
                            : c.id === 'libya' ? "bg-[#0a0a0a] shadow-[0_0_20px_rgba(255,255,255,0.15)] border border-white/10"
                            : c.id === 'saudi' ? "bg-[#006c35] shadow-[0_0_15px_rgba(0,108,53,0.4)]"
                            : c.id === 'qatar' ? "bg-[#8d1b3d] shadow-[0_0_15px_rgba(141,27,61,0.4)]"
                            : c.id === 'kuwait' ? "bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                            : "bg-[#ff5252] shadow-[0_0_15px_rgba(255,82,82,0.4)]"
                          )}
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <motion.span 
                        animate={{ scale: country === c.id ? 1.1 : 1 }}
                        className="text-lg relative z-10"
                      >
                        {c.icon}
                      </motion.span>
                      <motion.span 
                        animate={{ x: country === c.id ? 2 : 0 }}
                        className="relative z-10"
                      >
                        {c.label}
                      </motion.span>
                    </motion.button>
                  ))}
                </motion.div>
              </section>

              <section>
                <h2 className={cn("text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2", darkMode ? "text-gray-500" : "text-gray-400")}>
                  <Share2 size={14} /> 4. Marketing Platform
                </h2>
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } }
                  }}
                  className="grid grid-cols-2 gap-2"
                >
                  {PLATFORMS.map((p) => (
                    <motion.button
                      key={p.id}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setPlatform(p.id)}
                      className={cn(
                        "px-4 py-3 rounded-xl text-sm font-medium transition-all border text-left flex items-center gap-2 relative overflow-hidden group",
                        platform === p.id 
                          ? p.id === 'facebook' ? "text-white border-blue-400/50 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                            : p.id === 'tiktok' ? "text-white border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                            : p.id === 'youtube' ? "text-white border-red-400/50 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                            : "text-white border-yellow-400/50 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
                          : darkMode ? "bg-white/5 text-gray-400 border-white/10 hover:border-blue-500/50" : "bg-white text-gray-600 border-gray-200 hover:border-blue-200"
                      )}
                    >
                      {platform === p.id && (
                        <motion.div 
                          layoutId="platform-bg"
                          className={cn(
                            "absolute inset-1 rounded-lg",
                            p.id === 'facebook' ? "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                            : p.id === 'tiktok' ? "bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                            : p.id === 'youtube' ? "bg-red-600 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                            : "bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.4)]"
                          )}
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <motion.div
                        animate={{ scale: platform === p.id ? 1.1 : 1 }}
                        className="relative z-10"
                      >
                        <p.icon 
                          size={18} 
                          className={cn(
                            platform === p.id ? "text-white" : "text-gray-400",
                            platform === p.id && "drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]"
                          )} 
                        />
                      </motion.div>
                      <motion.span 
                        animate={{ x: platform === p.id ? 2 : 0 }}
                        className="relative z-10"
                      >
                        {p.label}
                      </motion.span>
                    </motion.button>
                  ))}
                </motion.div>
              </section>

              <section>
                <h2 className={cn("text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2", darkMode ? "text-gray-500" : "text-gray-400")}>
                  <Target size={14} /> 5. Campaign Destination
                </h2>
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } }
                  }}
                  className="grid grid-cols-2 gap-2"
                >
                  {DESTINATIONS.map((d) => (
                    <motion.button
                      key={d.id}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setDestination(d.id)}
                      className={cn(
                        "px-4 py-3 rounded-xl text-sm font-medium transition-all border text-left flex items-center gap-2 relative overflow-hidden group",
                        destination === d.id 
                          ? d.id === 'whatsapp'
                            ? "text-white border-green-400/50 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                            : "text-white border-[#cb0868]/50 shadow-[0_0_20px_rgba(203,8,104,0.3)]"
                          : darkMode ? "bg-white/5 text-gray-400 border-white/10 hover:border-blue-500/50" : "bg-white text-gray-600 border-gray-200 hover:border-blue-200"
                      )}
                    >
                      {destination === d.id && (
                        <motion.div 
                          layoutId="destination-bg"
                          className={cn(
                            "absolute inset-1 rounded-lg",
                            d.id === 'whatsapp' ? "bg-green-600 shadow-[0_0_15px_rgba(34,197,94,0.4)]" : "bg-[#cb0868] shadow-[0_0_15px_rgba(203,8,104,0.4)]"
                          )}
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <motion.div
                        animate={{ scale: destination === d.id ? 1.1 : 1 }}
                        className="relative z-10"
                      >
                        <d.icon 
                          size={18} 
                          className={cn(
                            destination === d.id ? "text-white" : "text-gray-400",
                            d.id === 'whatsapp' && destination === d.id && "text-green-100 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]",
                            d.id === 'store' && destination === d.id && "text-pink-100 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]"
                          )} 
                        />
                      </motion.div>
                      <motion.span 
                        animate={{ x: destination === d.id ? 2 : 0 }}
                        className="relative z-10"
                      >
                        {d.label}
                      </motion.span>
                    </motion.button>
                  ))}
                </motion.div>
              </section>
            </div>

            <div className="flex gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => generateAdCopy()}
                disabled={images.length === 0 || loading}
                className={cn(
                  "flex-1 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl relative overflow-hidden group",
                  images.length === 0 || loading 
                    ? darkMode ? "bg-white/5 text-gray-600 cursor-not-allowed" : "bg-gray-200 text-gray-400 cursor-not-allowed" 
                    : "bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1 shadow-blue-500/40 hover:shadow-blue-500/60"
                )}
              >
                {images.length > 0 && !loading && (
                  <motion.div 
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"
                  />
                )}
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} /> Generate Ad Copy
                  </>
                )}
              </motion.button>
              {images.length > 0 && !loading && (
                <button
                  onClick={resetAll}
                  className={cn(
                    "px-6 py-4 rounded-2xl font-bold transition-all shadow-sm border",
                    darkMode ? "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10" : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                  )}
                  title="Reset all"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Result */}
          <div className="relative">
            <div className="sticky top-24">
              <h2 className={cn("text-sm font-semibold uppercase tracking-wider mb-4", darkMode ? "text-gray-500" : "text-gray-400")}>Generated Result</h2>
              <div className={cn(
                "min-h-[400px] lg:min-h-[600px] rounded-3xl border shadow-sm p-6 sm:p-8 relative group transition-colors duration-300",
                darkMode ? "bg-[#141414] border-white/10" : "bg-white border-gray-200"
              )}>
                {/* Neon Cloud Background for Result Card - Optimized */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                  <motion.div 
                    animate={{
                      x: [-10, 10, -10],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    style={{ willChange: "transform" }}
                    className="absolute -top-1/4 -left-1/4 w-full h-full bg-blue-500/10 blur-[60px] rounded-full"
                  />
                </div>

                {!result && !loading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                    <div className={cn("w-20 h-20 rounded-full flex items-center justify-center mb-4", darkMode ? "bg-white/5" : "bg-gray-50")}>
                      <Sparkles size={40} className="opacity-20" />
                    </div>
                    <p className="text-lg font-medium">Your ad copy will appear here</p>
                    <p className="text-sm">Upload an image and click generate to start</p>
                  </div>
                )}

                {loading && (
                  <div className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center z-10",
                    darkMode ? "bg-[#141414]/80 backdrop-blur-sm" : "bg-white/80 backdrop-blur-sm"
                  )}>
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                    <p className={cn("font-medium", darkMode ? "text-white" : "text-gray-900")}>Crafting your copy...</p>
                  </div>
                )}

                {result && (
                  <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={{
                      visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="space-y-6 relative z-10"
                  >
                    {/* Inner glow for content */}
                    <div className="absolute -inset-4 bg-blue-500/5 blur-2xl rounded-full pointer-events-none" />
                    
                    <motion.div 
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0 }
                      }}
                      className="flex justify-between items-start relative z-10"
                    >
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-500 text-xs font-bold rounded-full uppercase tracking-wider">
                          {platform}
                        </span>
                        <span className="px-3 py-1 bg-gray-500/10 text-gray-500 text-xs font-bold rounded-full uppercase tracking-wider">
                          {country}
                        </span>
                        <span className="px-3 py-1 bg-purple-500/10 text-purple-500 text-xs font-bold rounded-full uppercase tracking-wider">
                          {angle.replace('_', ' ')}
                        </span>
                      </div>
                      <button
                        onClick={copyToClipboard}
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          darkMode ? "hover:bg-white/10 text-gray-400 hover:text-blue-500" : "hover:bg-gray-100 text-gray-500 hover:text-blue-600"
                        )}
                        title="Copy to clipboard"
                      >
                        {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                      </button>
                    </motion.div>

                    <motion.div 
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 }
                      }}
                      className="space-y-4"
                    >
                      <div className={cn("p-4 rounded-2xl border", darkMode ? "bg-white/5 border-white/5" : "bg-gray-50 border-gray-100")}>
                        <p className={cn("text-[10px] font-bold uppercase tracking-widest mb-2", darkMode ? "text-gray-500" : "text-gray-400")}>Quick Change Angle</p>
                        <div className="flex flex-wrap gap-2">
                          {ANGLES.map(a => (
                            <button
                              key={a.id}
                              onClick={() => generateAdCopy(a.id)}
                              className={cn(
                                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all border",
                                angle === a.id 
                                  ? "bg-blue-600 text-white border-blue-600" 
                                  : darkMode ? "bg-white/5 text-gray-400 border-white/10 hover:border-blue-500/50" : "bg-white text-gray-500 border-gray-200 hover:border-blue-200"
                              )}
                            >
                              {a.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className={cn(
                        "space-y-8",
                        darkMode ? "prose-invert" : "prose-blue"
                      )}>
                        {result.split('###').filter(s => s.trim() !== '').map((section, idx) => {
                          const lines = section.trim().split('\n');
                          const title = lines[0].trim();
                          const content = lines.slice(1).join('\n').trim();
                          
                          const isPrimary = title.toLowerCase().includes('primary');
                          const isHeadline = title.toLowerCase().includes('headline');
                          const isDescription = title.toLowerCase().includes('description');

                          return (
                            <div key={idx} className="group/section">
                              <div className="flex items-center justify-between mb-2">
                                <div className={cn(
                                  "flex items-center gap-2 px-3 py-1 rounded-t-xl border-t border-x w-fit text-xs font-bold uppercase tracking-widest",
                                  isPrimary ? "bg-blue-600 text-white border-blue-600" :
                                  isHeadline ? "bg-purple-600 text-white border-purple-600" :
                                  "bg-emerald-600 text-white border-emerald-600"
                                )}>
                                  {isPrimary && <AlignLeft size={12} />}
                                  {isHeadline && <Type size={12} />}
                                  {isDescription && <Layout size={12} />}
                                  {title}
                                </div>
                                <motion.button
                                  whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
                                  whileTap={{ scale: 0.95 }}
                                  transition={{ duration: 0.1 }}
                                  onClick={() => {
                                    navigator.clipboard.writeText(content);
                                    setCopiedSection(idx);
                                    setTimeout(() => setCopiedSection(null), 2000);
                                  }}
                                  className={cn(
                                    "flex items-center gap-2 px-3 py-1 rounded-t-xl border-t border-x text-xs font-bold uppercase tracking-widest transition-all",
                                    isPrimary ? "bg-blue-600 text-white border-blue-600" :
                                    isHeadline ? "bg-purple-600 text-white border-purple-600" :
                                    "bg-emerald-600 text-white border-emerald-600"
                                  )}
                                >
                                  <AnimatePresence mode="wait" initial={false}>
                                    {copiedSection === idx ? (
                                      <motion.div
                                        key="check"
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{ duration: 0.1 }}
                                        className="flex items-center gap-1"
                                      >
                                        <Check size={12} className="text-white" />
                                        <span>Copied</span>
                                      </motion.div>
                                    ) : (
                                      <motion.div
                                        key="copy"
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{ duration: 0.1 }}
                                        className="flex items-center gap-1"
                                      >
                                        <Copy size={12} />
                                        <span>Copy</span>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </motion.button>
                              </div>
                              <div className={cn(
                                "p-5 rounded-xl rounded-tl-none border shadow-sm text-right relative overflow-hidden group transition-colors duration-300",
                                darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-200"
                              )} style={{ direction: 'rtl' }}>
                                <div className={cn(
                                  "absolute top-0 right-0 w-1 h-full transition-colors",
                                  isPrimary ? "bg-blue-600/20 group-hover:bg-blue-600" :
                                  isHeadline ? "bg-purple-600/20 group-hover:bg-purple-600" :
                                  "bg-emerald-600/20 group-hover:bg-emerald-600"
                                )} />
                                <div className={cn("m-0 text-lg font-medium leading-relaxed", darkMode ? "text-gray-200" : "text-gray-800")}>
                                  <ReactMarkdown>
                                    {content}
                                  </ReactMarkdown>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {/* Decorative elements */}
                <div className={cn("absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 opacity-50 blur-3xl pointer-events-none", darkMode ? "bg-blue-900/20" : "bg-blue-50")} />
                <div className={cn("absolute bottom-0 left-0 w-32 h-32 rounded-full -ml-16 -mb-16 opacity-50 blur-3xl pointer-events-none", darkMode ? "bg-purple-900/20" : "bg-purple-50")} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className={cn("max-w-5xl mx-auto px-4 py-12 border-t mt-12 transition-colors duration-300", darkMode ? "border-white/10" : "border-gray-200")}>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-sm text-gray-500">
          <p className="font-medium tracking-wide">made by <span className="text-blue-600">imad aanzoul</span></p>
        </div>
      </footer>
    </div>
  );
}

import React, { createContext, useContext, useEffect, useState } from 'react';

// Color Palettes (RGB values)
const PALETTES: Record<string, Record<string, string>> = {
  zinc: {
    50: '250 250 250', 100: '244 244 245', 200: '228 228 231', 300: '212 212 216', 400: '161 161 170',
    500: '113 113 122', 600: '82 82 91', 700: '63 63 70', 800: '39 39 42', 900: '24 24 27', 950: '9 9 11'
  },
  slate: {
    50: '248 250 252', 100: '241 245 249', 200: '226 232 240', 300: '203 213 225', 400: '148 163 184',
    500: '100 116 139', 600: '71 85 105', 700: '51 65 85', 800: '30 41 59', 900: '15 23 42', 950: '2 6 23'
  },
  stone: {
    50: '250 250 249', 100: '245 245 244', 200: '231 229 228', 300: '214 211 209', 400: '168 162 158',
    500: '120 113 108', 600: '87 83 78', 700: '68 64 60', 800: '41 37 36', 900: '28 25 23', 950: '12 10 9'
  },
  gray: {
    50: '249 250 251', 100: '243 244 246', 200: '229 231 235', 300: '209 213 219', 400: '156 163 175',
    500: '107 114 128', 600: '75 85 99', 700: '55 65 81', 800: '31 41 55', 900: '17 24 39', 950: '3 7 18'
  },
  neutral: {
    50: '250 250 250', 100: '245 245 245', 200: '229 229 229', 300: '212 212 212', 400: '163 163 163',
    500: '115 115 115', 600: '82 82 82', 700: '64 64 64', 800: '38 38 38', 900: '23 23 23', 950: '10 10 10'
  },
};

const PRIMARY_COLORS: Record<string, Record<string, string>> = {
  blue: { 
    50: '239 246 255', 100: '219 234 254', 200: '191 219 254', 300: '147 197 253', 400: '96 165 250',
    500: '59 130 246', 600: '37 99 235', 700: '29 78 216', 800: '30 64 175', 900: '30 58 138', 950: '23 37 84'
  },
  violet: { 
    50: '245 243 255', 100: '237 233 254', 200: '221 214 254', 300: '196 181 253', 400: '167 139 250',
    500: '139 92 246', 600: '124 58 237', 700: '109 40 217', 800: '91 33 182', 900: '76 29 149', 950: '46 16 101'
  },
  emerald: { 
    50: '236 253 245', 100: '209 250 229', 200: '167 243 208', 300: '110 231 183', 400: '52 211 153',
    500: '16 185 129', 600: '5 150 105', 700: '4 120 87', 800: '6 95 70', 900: '6 78 59', 950: '2 44 34'
  },
  rose: { 
    50: '255 241 242', 100: '255 228 230', 200: '254 205 211', 300: '253 164 175', 400: '251 113 133',
    500: '244 63 94', 600: '225 29 72', 700: '190 18 60', 800: '159 18 57', 900: '136 19 55', 950: '76 5 25'
  },
  orange: { 
    50: '255 247 237', 100: '255 237 213', 200: '254 215 170', 300: '253 186 116', 400: '251 146 60',
    500: '249 115 22', 600: '234 88 12', 700: '194 65 12', 800: '154 52 18', 900: '124 45 18', 950: '67 20 7'
  },
};

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];

export type ContentWidth = 'narrow' | 'normal' | 'full';

interface ThemeContextType {
  mode: 'light' | 'dark';
  setMode: (mode: 'light' | 'dark') => void;
  baseColorLight: string;
  setBaseColorLight: (color: string) => void;
  baseColorDark: string;
  setBaseColorDark: (color: string) => void;
  isBaseLinked: boolean;
  setIsBaseLinked: (linked: boolean) => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  radius: number;
  setRadius: (radius: number) => void;
  contrast: number;
  setContrast: (contrast: number) => void;
  contentWidth: ContentWidth;
  setContentWidth: (width: ContentWidth) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<'light' | 'dark'>('dark');
  const [baseColorLight, setBaseColorLight] = useState('slate');
  const [baseColorDark, setBaseColorDark] = useState('zinc');
  const [isBaseLinked, setIsBaseLinked] = useState(false);
  
  const [primaryColor, setPrimaryColor] = useState('blue');
  const [radius, setRadius] = useState(1.0);
  const [contrast, setContrast] = useState(0); // -5 to 5 (steps)
  const [contentWidth, setContentWidth] = useState<ContentWidth>('normal');

  // Initialization
  useEffect(() => {
    const savedMode = localStorage.getItem('theme_mode') as 'light' | 'dark';
    if (savedMode) setMode(savedMode);
    
    const oldBase = localStorage.getItem('theme_base');
    const savedLight = localStorage.getItem('theme_base_light');
    const savedDark = localStorage.getItem('theme_base_dark');
    const savedLinked = localStorage.getItem('theme_base_linked');

    if (savedLight && PALETTES[savedLight]) setBaseColorLight(savedLight);
    else if (oldBase && PALETTES[oldBase]) setBaseColorLight(oldBase);

    if (savedDark && PALETTES[savedDark]) setBaseColorDark(savedDark);
    else if (oldBase && PALETTES[oldBase]) setBaseColorDark(oldBase);

    if (savedLinked !== null) setIsBaseLinked(savedLinked === 'true');

    const savedPrimary = localStorage.getItem('theme_primary');
    if (savedPrimary && PRIMARY_COLORS[savedPrimary]) setPrimaryColor(savedPrimary);

    const savedRadius = localStorage.getItem('theme_radius');
    if (savedRadius) setRadius(parseFloat(savedRadius));

    const savedContrast = localStorage.getItem('theme_contrast');
    if (savedContrast) {
      // Clamp for backward compatibility
      const val = parseInt(savedContrast, 10);
      setContrast(Math.max(-5, Math.min(5, val)));
    }

    const savedWidth = localStorage.getItem('theme_content_width') as any;
    // Map legacy values if they exist
    if (savedWidth) {
        if (savedWidth === 'standard') setContentWidth('narrow');
        else if (savedWidth === 'wide') setContentWidth('normal');
        else setContentWidth(savedWidth);
    }
  }, []);

  // Reset
  const resetTheme = () => {
    setMode('dark');
    setBaseColorLight('slate');
    setBaseColorDark('zinc');
    setIsBaseLinked(false);
    setPrimaryColor('blue');
    setRadius(1.0);
    setContrast(0);
    setContentWidth('normal');
  };

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(mode);
    localStorage.setItem('theme_mode', mode);
  }, [mode]);

  useEffect(() => {
    const root = window.document.documentElement;
    // Determine which palette to apply
    const activeBase = mode === 'light' ? baseColorLight : baseColorDark;
    const palette = PALETTES[activeBase];
    
    if (palette) {
      SHADES.forEach((shade, index) => {
        // Shift Logic:
        // contrast > 0 (Up/Lighter) -> Decrease index (e.g. 800 -> 700)
        // contrast < 0 (Down/Darker) -> Increase index (e.g. 800 -> 900)
        let targetIndex = index - contrast;

        // Clamp to valid palette range
        targetIndex = Math.max(0, Math.min(SHADES.length - 1, targetIndex));
        
        const targetShade = SHADES[targetIndex];
        const value = palette[targetShade];
        
        root.style.setProperty(`--color-base-${shade}`, value);
      });
    }
    
    localStorage.setItem('theme_base_light', baseColorLight);
    localStorage.setItem('theme_base_dark', baseColorDark);
  }, [mode, baseColorLight, baseColorDark, contrast]);

  useEffect(() => {
    localStorage.setItem('theme_base_linked', String(isBaseLinked));
  }, [isBaseLinked]);

  useEffect(() => {
    const root = window.document.documentElement;
    const colors = PRIMARY_COLORS[primaryColor];
    if (colors) {
      SHADES.forEach(shade => {
        root.style.setProperty(`--color-primary-${shade}`, colors[shade]);
      });
    }
    localStorage.setItem('theme_primary', primaryColor);
  }, [primaryColor]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.style.setProperty('--radius', `${radius}rem`);
    localStorage.setItem('theme_radius', String(radius));
  }, [radius]);

  useEffect(() => {
    localStorage.setItem('theme_contrast', String(contrast));
  }, [contrast]);

  useEffect(() => {
    localStorage.setItem('theme_content_width', contentWidth);
  }, [contentWidth]);

  return (
    <ThemeContext.Provider value={{
      mode, setMode,
      baseColorLight, setBaseColorLight,
      baseColorDark, setBaseColorDark,
      isBaseLinked, setIsBaseLinked,
      primaryColor, setPrimaryColor,
      radius, setRadius,
      contrast, setContrast,
      contentWidth, setContentWidth,
      resetTheme
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};

export const PALETTE_OPTIONS = Object.keys(PALETTES);
export const PRIMARY_OPTIONS = Object.keys(PRIMARY_COLORS);
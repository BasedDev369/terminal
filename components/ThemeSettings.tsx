import React, { useState, useEffect } from 'react';
import { X, Moon, Sun, Link as LinkIcon, Unlink, RotateCcw, Check, AlertCircle, Layout, LayoutTemplate, Maximize } from 'lucide-react';
import { useTheme, PALETTE_OPTIONS, PRIMARY_OPTIONS, ContentWidth } from '../contexts/ThemeContext';

interface ThemeSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export const ThemeSettings: React.FC<ThemeSettingsProps> = ({ isOpen, onClose, onShowToast }) => {
  const { 
    mode, setMode, 
    baseColorLight, setBaseColorLight,
    baseColorDark, setBaseColorDark,
    isBaseLinked, setIsBaseLinked,
    primaryColor, setPrimaryColor, 
    radius, setRadius,
    contrast, setContrast,
    contentWidth, setContentWidth,
    resetTheme
  } = useTheme();

  // Local state for which base color we are editing when unlinked
  const [editMode, setEditMode] = useState<'light' | 'dark'>('dark');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  
  // Snapshot for reverting changes
  const [initialState, setInitialState] = useState<any>(null);

  useEffect(() => {
    setEditMode(mode);
  }, [mode, isOpen]);

  // Capture initial state when opening
  useEffect(() => {
    if (isOpen) {
      setInitialState({
        mode,
        baseColorLight,
        baseColorDark,
        isBaseLinked,
        primaryColor,
        radius,
        contrast,
        contentWidth
      });
      setShowConfirmation(false);
      setIsSaved(false);
    }
  }, [isOpen]);

  const hasChanges = () => {
    if (!initialState) return false;
    return (
      mode !== initialState.mode ||
      baseColorLight !== initialState.baseColorLight ||
      baseColorDark !== initialState.baseColorDark ||
      isBaseLinked !== initialState.isBaseLinked ||
      primaryColor !== initialState.primaryColor ||
      radius !== initialState.radius ||
      contrast !== initialState.contrast ||
      contentWidth !== initialState.contentWidth
    );
  };

  const attemptClose = () => {
    if (hasChanges()) {
      setShowConfirmation(true);
    } else {
      onClose();
    }
  };

  const handleDiscard = () => {
    // Revert changes
    if (initialState) {
      setMode(initialState.mode);
      setBaseColorLight(initialState.baseColorLight);
      setBaseColorDark(initialState.baseColorDark);
      setIsBaseLinked(initialState.isBaseLinked);
      setPrimaryColor(initialState.primaryColor);
      setRadius(initialState.radius);
      setContrast(initialState.contrast);
      setContentWidth(initialState.contentWidth);
    }
    setShowConfirmation(false);
    onClose();
    onShowToast('Changes discarded');
  };

  const handleSave = () => {
    setInitialState(null); 
    setIsSaved(true);
    
    // Animate collapse and trigger toast together after a short delay for button feedback
    setTimeout(() => {
      onClose();
      onShowToast('Theme saved successfully');
      // Reset saved state after panel is closed (animation takes ~300ms)
      setTimeout(() => setIsSaved(false), 300);
    }, 500);
  };

  const handleBaseColorChange = (color: string) => {
    if (isBaseLinked) {
      setBaseColorLight(color);
      setBaseColorDark(color);
    } else {
      if (editMode === 'light') setBaseColorLight(color);
      else setBaseColorDark(color);
    }
  };

  const currentActiveBaseColor = isBaseLinked 
    ? (mode === 'light' ? baseColorLight : baseColorDark)
    : (editMode === 'light' ? baseColorLight : baseColorDark);

  const radiusOptions = [
    { value: 0, label: '0' },
    { value: 0.3, label: 'XS' },
    { value: 0.5, label: 'SM' },
    { value: 0.75, label: 'MD' },
    { value: 1.0, label: 'LG' },
    { value: 1.5, label: 'XL' },
    { value: 9999, label: 'Full' },
  ];

  return (
    <>
      {/* Drawer */}
      <div className={`
        fixed top-0 right-0 h-full w-80 bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 z-[70] shadow-2xl transform flex flex-col
        ${isOpen 
          ? 'translate-x-0 duration-300 ease-snappy' 
          : 'translate-x-full duration-500 ease-anticipate'
        }
      `}>
        {/* Gap Fixer: Extension to the right to cover anticipation movement gap */}
        <div className="absolute top-0 -right-20 bottom-0 w-20 bg-white dark:bg-zinc-950" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm shrink-0">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Theme</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Customize appearance</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={resetTheme}
              className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200 ease-snappy"
              title="Reset to defaults"
            >
              <RotateCcw size={16} />
            </button>
            <button onClick={attemptClose} className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200 ease-snappy">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 relative">
          
          {/* Confirmation Overlay */}
          {showConfirmation && (
            <div className="absolute inset-0 bg-white/95 dark:bg-zinc-950/95 z-20 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
               <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                 <AlertCircle className="text-red-500 dark:text-red-400" size={24} />
               </div>
               <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">Unsaved Changes</h3>
               <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                 You have unsaved theme changes. Do you want to save or discard them?
               </p>
               <div className="flex flex-col gap-3 w-full">
                 <button 
                  onClick={handleSave}
                  className="w-full py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-sm transition-colors duration-200 ease-snappy"
                 >
                   Save Changes
                 </button>
                 <button 
                  onClick={handleDiscard}
                  className="w-full py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white rounded-lg font-medium text-sm transition-colors duration-200 ease-snappy"
                 >
                   Discard Changes
                 </button>
                 <button 
                  onClick={() => setShowConfirmation(false)}
                  className="w-full py-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 font-medium text-sm transition-colors duration-200 ease-snappy"
                 >
                   Keep Editing
                 </button>
               </div>
            </div>
          )}

          {/* Mode */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-900 dark:text-white">Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setMode('light')}
                className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all duration-200 ease-snappy
                  ${mode === 'light' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 ring-2 ring-primary-500/20' 
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                `}
              >
                <Sun size={16} /> Light
              </button>
              <button 
                 onClick={() => setMode('dark')}
                 className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all duration-200 ease-snappy
                  ${mode === 'dark' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 ring-2 ring-primary-500/20' 
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                `}
              >
                <Moon size={16} /> Dark
              </button>
            </div>
          </div>

          {/* Contrast / Brightness */}
          <div className="space-y-3">
             <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-zinc-900 dark:text-white">Lightness Shift</label>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">{contrast > 0 ? `+${contrast}` : contrast}</span>
             </div>
             <input 
              type="range" 
              min="-5" 
              max="5" 
              step="1"
              value={contrast} 
              onChange={(e) => setContrast(parseInt(e.target.value))}
              className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
             />
             <div className="flex justify-between text-[10px] text-zinc-400">
               <span>Darker (Steps)</span>
               <span>Lighter (Steps)</span>
             </div>
          </div>

          {/* Content Width */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-900 dark:text-white">Content Width</label>
            <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => setContentWidth('narrow')}
                className={`flex flex-col items-center justify-center gap-1.5 px-2 py-2 rounded-lg border text-xs transition-all duration-200 ease-snappy
                  ${contentWidth === 'narrow' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 ring-1 ring-primary-500' 
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                `}
              >
                <Layout size={16} /> Narrow
              </button>
              <button 
                 onClick={() => setContentWidth('normal')}
                 className={`flex flex-col items-center justify-center gap-1.5 px-2 py-2 rounded-lg border text-xs transition-all duration-200 ease-snappy
                  ${contentWidth === 'normal' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 ring-1 ring-primary-500' 
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                `}
              >
                <LayoutTemplate size={16} /> Normal
              </button>
               <button 
                 onClick={() => setContentWidth('full')}
                 className={`flex flex-col items-center justify-center gap-1.5 px-2 py-2 rounded-lg border text-xs transition-all duration-200 ease-snappy
                  ${contentWidth === 'full' 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 ring-1 ring-primary-500' 
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                `}
              >
                <Maximize size={16} /> Full
              </button>
            </div>
          </div>

          {/* Primary Color */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-900 dark:text-white">Primary Color</label>
            <div className="grid grid-cols-3 gap-2">
              {PRIMARY_OPTIONS.map((color) => (
                <button
                  key={color}
                  onClick={() => setPrimaryColor(color)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border text-xs capitalize transition-all duration-200 ease-snappy
                    ${primaryColor === color
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400 ring-1 ring-primary-500'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                  `}
                >
                  <span className={`w-3 h-3 rounded-full bg-${color}-500`} style={{backgroundColor: `rgb(var(--color-${color === 'blue' ? 'primary' : color === primaryColor ? 'primary' : ''}-500))`}}>
                    <div className={`w-full h-full rounded-full`} style={{backgroundColor: getPreviewColor(color)}} />
                  </span>
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Base Color */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-900 dark:text-white">Base Color</label>
              <button 
                onClick={() => setIsBaseLinked(!isBaseLinked)}
                className={`flex items-center gap-1.5 text-[10px] px-2 py-1 rounded border transition-colors duration-200 ease-snappy ${
                  isBaseLinked 
                    ? 'text-primary-600 border-primary-200 bg-primary-50 dark:text-primary-400 dark:border-primary-900 dark:bg-primary-900/20'
                    : 'text-zinc-500 border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-white'
                }`}
                title={isBaseLinked ? "Unlink light/dark base colors" : "Link light/dark base colors"}
              >
                {isBaseLinked ? <LinkIcon size={12} /> : <Unlink size={12} />}
                {isBaseLinked ? 'Linked' : 'Unlinked'}
              </button>
            </div>

            {/* If Unlinked, show tabs to select which mode to edit */}
            {!isBaseLinked && (
               <div className="flex p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
                 <button 
                  onClick={() => setEditMode('light')}
                  className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all duration-200 ease-snappy ${
                    editMode === 'light' 
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                  }`}
                 >
                   Light Base
                 </button>
                 <button 
                  onClick={() => setEditMode('dark')}
                  className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all duration-200 ease-snappy ${
                    editMode === 'dark' 
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                  }`}
                 >
                   Dark Base
                 </button>
               </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {PALETTE_OPTIONS.map((color) => (
                <button
                  key={color}
                  onClick={() => handleBaseColorChange(color)}
                  className={`
                    px-3 py-2 rounded-lg border text-xs capitalize text-left transition-all duration-200 ease-snappy
                    ${currentActiveBaseColor === color
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                  `}
                >
                  {color}
                </button>
              ))}
            </div>
            {!isBaseLinked && (
               <p className="text-[10px] text-zinc-400 text-center pt-1">
                 Editing <strong>{editMode}</strong> base color. {editMode !== mode ? `Switch to ${editMode} mode to see changes.` : ''}
               </p>
            )}
          </div>

           {/* Radius */}
           <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-900 dark:text-white">Radius</label>
            <div className="grid grid-cols-4 gap-2">
              {radiusOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setRadius(option.value)}
                  className={`
                    flex items-center justify-center py-2 rounded-lg border text-xs transition-all duration-200 ease-snappy
                    ${radius === option.value
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-600 dark:text-primary-400'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'}
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shrink-0">
          <button 
            onClick={handleSave}
            disabled={isSaved}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ease-snappy shadow-lg 
            ${isSaved 
              ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
              : 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-primary-500/20'}`}
          >
            {isSaved ? <Check size={16} /> : <Check size={16} />}
            {isSaved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>
    </>
  );
};

function getPreviewColor(name: string) {
  switch(name) {
    case 'blue': return '#3b82f6';
    case 'violet': return '#8b5cf6';
    case 'emerald': return '#10b981';
    case 'rose': return '#f43f5e';
    case 'orange': return '#f97316';
    default: return '#3b82f6';
  }
}
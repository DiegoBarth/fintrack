import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Check } from 'lucide-react'

interface CustomSelectProps {
   value: string;
   onChange: (value: string) => void;
   options: string[];
   label?: string;
   id?: string;
   placeholder?: string;
}

/**
 * Custom Select with keyboard navigation and accessibility.
 * * a11y Features:
 * - Navigation with arrow keys (↑↓) and Enter
 * - Escape key to close
 * - ARIA attributes (role, aria-expanded, aria-activedescendant)
 * - Screen reader friendly
 * * WCAG 2.1: 2.1.1 (Keyboard), 4.1.2 (Name, Role, Value)
 */
export function CustomSelect({ value, onChange, options, label, id, placeholder = "Selecione" }: CustomSelectProps) {
   const [isOpen, setIsOpen] = useState(false);
   const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
   const [highlightedIndex, setHighlightedIndex] = useState(-1);

   const containerRef = useRef<HTMLDivElement>(null);
   const listboxRef = useRef<HTMLDivElement>(null);
   const optionRefs = useRef<Array<HTMLDivElement | null>>([]);
   const listboxId = id ? `${id}-listbox` : 'select-listbox';

   // Update floating menu position based on the trigger button's coordinates
   useEffect(() => {
      if (isOpen && containerRef.current) {
         const rect = containerRef.current.getBoundingClientRect();
         setCoords({
            top: rect.top,
            left: rect.left,
            width: rect.width
         });
         // Sets the highlighted index as the selected item
         const selectedIndex = options.indexOf(value);
         setHighlightedIndex(selectedIndex);
      } else {
         setHighlightedIndex(-1);
      }
   }, [isOpen, value, options]);

   // Keep the highlighted option visible while navigating with the keyboard
   useEffect(() => {
      if (!isOpen || highlightedIndex < 0) return;

      const listbox = listboxRef.current;
      const option = optionRefs.current[highlightedIndex];
      if (!listbox || !option) return;

      const listRect = listbox.getBoundingClientRect();
      const optionRect = option.getBoundingClientRect();

      if (optionRect.top < listRect.top) {
         listbox.scrollTop -= listRect.top - optionRect.top;
      } else if (optionRect.bottom > listRect.bottom) {
         listbox.scrollTop += optionRect.bottom - listRect.bottom;
      }
   }, [isOpen, highlightedIndex]);

   // Close menu when clicking outside the component
   useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
         if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
            setIsOpen(false);
         }
      }
      if (isOpen) {
         document.addEventListener("mousedown", handleClickOutside);
      }
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, [isOpen]);

   const handleSelect = (option: string) => {
      onChange(option);
      setIsOpen(false);
   };

   /**
    * Keyboard navigation for the select component.
    * * Supported keys:
    * - ↓ (ArrowDown): Moves to the next option
    * - ↑ (ArrowUp): Moves to the previous option
    * - Enter: Selects the highlighted option
    * - Escape: Closes the dropdown without selecting
    * - Tab: Closes the dropdown and moves focus
    * - Home: Moves to the first option
    * - End: Moves to the last option
    */
   const handleKeyDown = (e: React.KeyboardEvent) => {
      if (!isOpen) {
         // Opens with Enter, Space, or arrow keys
         if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
            e.preventDefault();
            setIsOpen(true);
         }
         return;
      }

      if (e.key === 'Tab') {
         setIsOpen(false);
         return;
      }

      switch (e.key) {
         case 'ArrowDown':
            e.preventDefault();
            setHighlightedIndex(prev =>
               prev < options.length - 1 ? prev + 1 : 0
            );
            break;
         case 'ArrowUp':
            e.preventDefault();
            setHighlightedIndex(prev =>
               prev > 0 ? prev - 1 : options.length - 1
            );
            break;
         case 'Home':
            e.preventDefault();
            setHighlightedIndex(0);
            break;
         case 'End':
            e.preventDefault();
            setHighlightedIndex(options.length - 1);
            break;
         case 'Enter':
            e.preventDefault();
            if (highlightedIndex >= 0 && highlightedIndex < options.length) {
               handleSelect(options[highlightedIndex]);
            }
            break;
         case 'Escape':
            e.preventDefault();
            setIsOpen(false);
            break;
      }
   };

   return (
      <div className="relative w-full" ref={containerRef}>
         <button
            type="button"
            id={id}
            onClick={() => setIsOpen(!isOpen)}
            onKeyDown={handleKeyDown}
            onBlur={() => setIsOpen(false)}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-labelledby={label ? `${id}-label` : undefined}
            aria-controls={isOpen ? listboxId : undefined}
            aria-activedescendant={isOpen && highlightedIndex >= 0 ? `${listboxId}-option-${highlightedIndex}` : undefined}
            className="flex h-11 w-full items-center justify-between rounded-xl border border-gray-300 dark:border-gray-600
               bg-white dark:bg-gray-700 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-500"
         >
            <span className={value ? "text-black dark:text-white" : "text-muted-foreground dark:text-gray-400"}>
               {value || placeholder}
            </span>
            <ChevronDown className={`h-4 w-4 opacity-50 dark:opacity-70 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
         </button>

         {isOpen && createPortal(
            <div
               style={{
                  position: 'fixed',
                  top: coords.top,
                  left: coords.left,
                  width: coords.width,
                  // Position the menu above the button (translateY -100%)
                  transform: 'translateY(-100%) translateY(-4px)',
                  zIndex: 10000
               }}
               className="overflow-hidden rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-2xl animate-in fade-in zoom-in-95"
            >
               <div
                  ref={listboxRef}
                  id={listboxId}
                  role="listbox"
                  aria-label={label || 'Opções'}
                  className="max-h-60 overflow-y-auto overscroll-contain p-1 dark:bg-gray-700 custom-scrollbar"
               >
                  {options.map((option, index) => {
                     const isSelected = value === option;
                     const isHighlighted = highlightedIndex === index;
                     return (
                        <div
                           key={option}
                           id={`${listboxId}-option-${index}`}
                           role="option"
                           aria-selected={isSelected}
                           ref={(element) => {
                              optionRefs.current[index] = element;
                           }}
                           onMouseDown={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleSelect(option);
                           }}
                           onMouseEnter={() => setHighlightedIndex(index)}
                           className={`
                              flex cursor-pointer items-center justify-between rounded-sm px-3 py-2 text-sm transition-colors
                              ${isHighlighted ? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}
                              ${isSelected ? 'font-semibold text-black dark:text-white' : 'text-gray-600 dark:text-gray-300'}
                           `}
                        >
                           <span>{option}</span>
                           {isSelected && <Check className="h-4 w-4 text-black dark:text-white" aria-hidden="true" />}
                        </div>
                     );
                  })}
               </div>
            </div>,
            document.body
         )}
      </div>
   );
}
import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import {
  Image as ImageIcon,
  Type,
  MousePointerClick,
  GripVertical,
  Trash2,
  X,
  Code,
  Sun,
  Moon,
  Wand2, // Changed from Brush for a more "magic" feel
  Palette, // Changed from Layers
  MousePointerClick as MousePointerClickIcon,
  Motorbike, // For empty state
} from 'lucide-react';

// --- Theme Context ---
const ThemeContext = createContext();

/**
 * This component injects all the necessary theme styles and scrollbar overrides
 * directly into the document head, making the component self-contained.
 */
const GlobalStyles = () => {
  return (
    <style>{`
      /* Hide scrollbars */
      ::-webkit-scrollbar {
        display: none;
      }
      .hide-scrollbar {
        -ms-overflow-style: none;  /* IE and Edge */
        scrollbar-width: none;  /* Firefox */
      }
      
      /* --- Light Theme Variables --- */
      html.light {
        --background-main: #f0f2f5; /* Light gray */
        --background-light: #ffffff;
        --background-dark: #f9fafb;
        --canvas-bg: #ffffff;
        --header-bg-light: #f9fafb;
        --header-bg-dark: #ffffff;
        --text-primary: #1f2937; /* Dark gray */
        --text-secondary: #6b7280; /* Medium gray */
        --border-light: #e5e7eb; /* Light border */
        --border-dark: #d1d5db;
        --accent: #d97706; /* Amber 600 */
        --accent-dark: #b45309; /* Amber 700 */
        --input-bg: #ffffff;
        --dots-color: #d1d5db; /* gray 300 */
      }

      /* --- Dark Theme Variables (High Contrast) --- */
      html.dark {
        --background-main: #000000; /* Pure Black */
        --background-light: #111111; /* Off-black for panels */
        --background-dark: #0a0a0a; /* Very dark */
        --canvas-bg: #111111;
        --header-bg-light: #0a0a0a;
        --header-bg-dark: #111111;
        --text-primary: #ffffff; /* Pure White */
        --text-secondary: #a0a0a0; /* Light Gray */
        --border-light: #222222; /* Dark border */
        --border-dark: #111111;
        --accent: #f59e0b; /* Amber 500 */
        --accent-dark: #d97706; /* Amber 600 */
        --input-bg: #111111;
        --dots-color: #222222; /* Subtle dark dots */
      }
      
      /* --- Applying Variables --- */
      .bg-background-main { background-color: var(--background-main); }
      .bg-background-light { background-color: var(--background-light); }
      .bg-background-dark { background-color: var(--background-dark); }
      .bg-canvas-bg { background-color: var(--canvas-bg); }
      .bg-header-bg-light { background-color: var(--header-bg-light); }
      .bg-header-bg-dark { background-color: var(--header-bg-dark); }
      .text-text-primary { color: var(--text-primary); }
      .text-text-secondary { color: var(--text-secondary); }
      .border-border-light { border-color: var(--border-light); }
      .border-border-dark { border-color: var(--border-dark); }
      .ring-accent { --tw-ring-color: var(--accent); }
      .bg-accent { background-color: var(--accent); }
      .hover\\:bg-accent-dark:hover { background-color: var(--accent-dark); }
      .text-accent { color: var(--accent); }
      .border-accent-dark { border-color: var(--accent-dark); }
      .bg-input-bg { background-color: var(--input-bg); }

      /* Dot background patterns */
      .bg-dots-light {
        background-image: radial-gradient(var(--dots-color) 1px, transparent 1px);
      }
      .dark .bg-dots-dark {
        background-image: radial-gradient(var(--dots-color) 1px, transparent 1px);
      }

      /* Keyframe animations */
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes zoom-in {
        from { transform: scale(0.95); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
      .animate-zoom-in { animation: zoom-in 0.3s ease-out forwards; }
    `}</style>
  );
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <GlobalStyles /> {/* Inject styles */}
      {children}
    </ThemeContext.Provider>
  );
};

// --- Default Component Data ---

const getDefaults = (type) => {
  const base = {
    id: Date.now() + Math.random(), // Unique ID
    type,
    style: {
      paddingTop: '10px',
      paddingBottom: '10px',
      paddingLeft: '20px',
      paddingRight: '20px',
      // Common styles for responsiveness and aesthetics
      width: '100%',
      maxWidth: '600px', // Default for email container
      boxSizing: 'border-box',
    },
  };

  switch (type) {
    case 'text':
      return {
        ...base,
        content: 'This is a text block. Click to edit.',
        style: {
          ...base.style,
          fontSize: '16px',
          color: 'var(--text-primary)',
          lineHeight: '1.5',
          textAlign: 'left',
          backgroundColor: 'transparent',
        },
      };
    case 'image':
      return {
        ...base,
        src: 'https://placehold.co/600x200/f59e0b/111111?text=Your+Image+Here',
        alt: 'Placeholder Image',
        style: {
          ...base.style,
          paddingTop: '0px',
          paddingBottom: '0px',
          paddingLeft: '0px',
          paddingRight: '0px',
          display: 'block', // Ensures image is block-level for full width
        },
      };
    case 'button':
      return {
        ...base,
        text: 'Click Me',
        href: 'https://example.com',
        style: {
          ...base.style,
          backgroundColor: '#d97706', // Amber 600
          color: '#ffffff',
          borderRadius: '5px',
          textAlign: 'center',
          paddingTop: '12px',
          paddingBottom: '12px',
          paddingLeft: '24px',
          paddingRight: '24px',
          fontSize: '16px',
          fontWeight: 'bold',
          display: 'inline-block', // For the button itself
        },
      };
    case 'divider':
      return {
        ...base,
        style: {
          ...base.style,
          paddingTop: '15px',
          paddingBottom: '15px',
          borderBottom: '1px solid #e2e8f0', // gray-200
        },
      };
    default:
      return base;
  }
};

// --- Helper Functions ---

/**
 * Converts a camelCase style object to an inline style string
 * e.g., { paddingTop: '10px' } => "padding-top: 10px;"
 */
const objectToInlineStyle = (styleObj) => {
  return Object.entries(styleObj)
    .map(([key, value]) => {
      const cssKey = key.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
      return `${cssKey}: ${value};`;
    })
    .join(' ');
};

// --- React Components ---

/**
 * Global Navbar
 */
const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const ThemeIcon = theme === 'light' ? Moon : Sun;

  return (
    <nav className={`flex items-center border-b justify-between p-4 bg-gradient-to-r ${theme === 'light' ? 'from-white via-white to-gray-300' : 'from-black via-black to-gray-900'} text-white shadow-lg relative z-10`}>
      <div className="flex items-center space-x-3">
        <Motorbike className="w-7 h-7" />
        <h1 className="text-2xl font-bold tracking-wide">Mail Template Builder</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-amber-500 hover:bg-amber-400 transition-colors duration-300 transform hover:scale-105"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Theme`}
        >
          <ThemeIcon className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

/**
 * A draggable item in the left palette
 */
const PaletteItem = ({ type, label, icon: Icon }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('componentType', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="flex flex-col items-center justify-center p-4 m-2 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg shadow-md cursor-grab active:cursor-grabbing hover:shadow-lg hover:border-accent transition-all duration-200 ease-in-out"
    >
      <Icon className="w-8 h-8 mb-2 text-accent" />
      <span className="text-sm font-medium text-text-primary">{label}</span>
    </div>
  );
};

/**
 * The main component for the right-hand editor sidebar
 */
const EditorPanel = ({ component, onUpdate, onDelete }) => {
  if (!component) {
    return (
      <div className="p-6 text-center text-text-secondary h-full flex flex-col justify-center items-center">
        <MousePointerClickIcon className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
        <p className="mt-4 text-lg font-semibold">No Component Selected</p>
        <p className="text-sm">Drag a component onto the canvas or click an existing one to start editing.</p>
      </div>
    );
  }

  const handleStyleChange = (prop, value) => {
    onUpdate(component.id, {
      ...component,
      style: { ...component.style, [prop]: value },
    });
  };

  const handleContentChange = (prop, value) => {
    onUpdate(component.id, { ...component, [prop]: value });
  };

  const renderCommonStyles = () => (
    <div className="p-4 border-t border-border-light dark:border-border-dark">
      <h4 className="text-sm font-semibold text-text-secondary mb-3">Layout & Spacing</h4>
      <div className="grid grid-cols-2 gap-2">
        <StyleInput label="Padding Top" type="text" value={component.style.paddingTop} onChange={(v) => handleStyleChange('paddingTop', v)} />
        <StyleInput label="Padding Bottom" type="text" value={component.style.paddingBottom} onChange={(v) => handleStyleChange('paddingBottom', v)} />
        <StyleInput label="Padding Left" type="text" value={component.style.paddingLeft} onChange={(v) => handleStyleChange('paddingLeft', v)} />
        <StyleInput label="Padding Right" type="text" value={component.style.paddingRight} onChange={(v) => handleStyleChange('paddingRight', v)} />
        <StyleInput label="Background Color" type="color" value={component.style.backgroundColor || (component.type === 'text' ? 'transparent' : '#ffffff')} onChange={(v) => handleStyleChange('backgroundColor', v)} />
      </div>
    </div>
  );

  const renderSpecificEditor = () => {
    switch (component.type) {
      case 'text':
        return (
          <div className="p-4">
            <h4 className="text-sm font-semibold text-text-secondary mb-2">Text Content</h4>
            <textarea
              className="w-full p-2 border border-border-light dark:border-border-dark rounded-md shadow-sm bg-input-bg text-text-primary"
              rows="4"
              value={component.content}
              onChange={(e) => handleContentChange('content', e.target.value)}
            />
            <div className="grid grid-cols-2 gap-2 mt-4">
              <StyleInput label="Font Size" type="text" value={component.style.fontSize} onChange={(v) => handleStyleChange('fontSize', v)} />
              <StyleInput label="Line Height" type="text" value={component.style.lineHeight} onChange={(v) => handleStyleChange('lineHeight', v)} />
              <StyleInput label="Text Color" type="color" value={component.style.color} onChange={(v) => handleStyleChange('color', v)} />
              <StyleInput label="Text Align" type="select" options={['left', 'center', 'right']} value={component.style.textAlign} onChange={(v) => handleStyleChange('textAlign', v)} />
            </div>
          </div>
        );
      case 'image':
        return (
          <div className="p-4">
            <StyleInput label="Image URL" type="text" value={component.src} onChange={(v) => handleContentChange('src', v)} />
            <StyleInput label="Alt Text" type="text" value={component.alt} onChange={(v) => handleContentChange('alt', v)} />
            <div className="grid grid-cols-2 gap-2 mt-4">
              <StyleInput label="Width" type="text" value={component.style.width} onChange={(v) => handleStyleChange('width', v)} />
              <StyleInput label="Max Width" type="text" value={component.style.maxWidth} onChange={(v) => handleStyleChange('maxWidth', v)} />
              <StyleInput label="Display" type="select" options={['block', 'inline-block']} value={component.style.display} onChange={(v) => handleStyleChange('display', v)} />
            </div>
          </div>
        );
      case 'button':
        return (
          <div className="p-4">
            <StyleInput label="Button Text" type="text" value={component.text} onChange={(v) => handleContentChange('text', v)} />
            <StyleInput label="Link URL (href)" type="text" value={component.href} onChange={(v) => handleContentChange('href', v)} />
            <div className="grid grid-cols-2 gap-2 mt-4">
              <StyleInput label="Bg Color" type="color" value={component.style.backgroundColor} onChange={(v) => handleStyleChange('backgroundColor', v)} />
              <StyleInput label="Text Color" type="color" value={component.style.color} onChange={(v) => handleStyleChange('color', v)} />
              <StyleInput label="Border Radius" type="text" value={component.style.borderRadius} onChange={(v) => handleStyleChange('borderRadius', v)} />
              <StyleInput label="Text Align" type="select" options={['left', 'center', 'right']} value={component.style.textAlign} onChange={(v) => handleStyleChange('textAlign', v)} />
              <StyleInput label="Font Size" type="text" value={component.style.fontSize} onChange={(v) => handleStyleChange('fontSize', v)} />
              <StyleInput label="Font Weight" type="select" options={['normal', 'bold', 'bolder', 'lighter']} value={component.style.fontWeight} onChange={(v) => handleStyleChange('fontWeight', v)} />
            </div>
          </div>
        );
      case 'divider':
        return (
          <div className="p-4">
            <h4 className="text-sm font-semibold text-text-secondary mb-2">Divider Styles</h4>
            <StyleInput label="Border Style" type="select" options={['solid', 'dashed', 'dotted']} value={component.style.borderStyle || 'solid'} onChange={(v) => handleStyleChange('borderStyle', v)} />
            <StyleInput label="Border Color" type="color" value={component.style.borderColor || '#e2e8f0'} onChange={(v) => handleStyleChange('borderColor', v)} />
            <StyleInput label="Border Width" type="text" value={component.style.borderWidth || '1px'} onChange={(v) => handleStyleChange('borderWidth', v)} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-background-light dark:bg-background-dark text-text-primary hide-scrollbar">
      <div className="p-4 border-b border-border-light dark:border-border-dark bg-header-bg-light dark:bg-header-bg-dark flex justify-between items-center shadow-sm">
        <h3 className="text-lg font-semibold text-text-primary capitalize">{component.type} Properties</h3>
        <button
          onClick={() => onDelete(component.id)}
          className="p-2 text-gray-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          title="Delete Component"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      {renderSpecificEditor()}
      {renderCommonStyles()}
    </div>
  );
};

/**
 * A helper for rendering style inputs
 */
const StyleInput = ({ label, type, value, onChange, options }) => {
  const inputClassName = "w-full p-2 border border-border-light dark:border-border-dark rounded-md shadow-sm bg-input-bg text-text-primary focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200";

  if (type === 'select') {
    return (
      <div className="mb-2">
        <label className="block text-xs font-medium text-text-secondary mb-1">{label}</label>
        <select
          className={inputClassName}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map(option => (
            <option key={option} value={option}>
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="mb-2">
      <label className="block text-xs font-medium text-text-secondary mb-1">{label}</label>
      <input
        type={type}
        className={`${inputClassName} ${type === 'color' ? 'h-10 cursor-pointer' : ''}`}
        value={value || ''} // Ensure controlled component even if value is undefined
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

/**
 * Renders the actual email component in the canvas
 */
const EmailComponent = ({ component, isSelected, onClick, isDragOverBelow, isDragOverAbove }) => {
  const styles = {
    ...component.style,
    // Ensure padding is applied to the component itself for consistent selection/drag handles
    padding: `${component.style.paddingTop} ${component.style.paddingRight} ${component.style.paddingBottom} ${component.style.paddingLeft}`,
    paddingTop: '0', // Reset individual paddings after combining
    paddingBottom: '0',
    paddingLeft: '0',
    paddingRight: '0',
  };

  const commonProps = {
    className: `relative group cursor-pointer transition-all duration-150 ease-in-out
                ${isSelected ? 'ring-2 ring-accent ring-offset-2 dark:ring-offset-background-dark' : 'hover:ring-1 hover:ring-amber-300'}
                ${isDragOverAbove ? 'border-t-4 border-dashed border-accent-dark' : ''}
                ${isDragOverBelow ? 'border-b-4 border-dashed border-accent-dark' : ''}
                p-2 my-1
                `, // Add padding here for better click/drag target
    onClick: (e) => { e.stopPropagation(); onClick(); },
    style: {
      backgroundColor: styles.backgroundColor || 'transparent', // Ensure background color is applied
    }
  };


  switch (component.type) {
    case 'text':
      return (
        <div {...commonProps}>
          <p
            dangerouslySetInnerHTML={{ __html: component.content.replace(/\n/g, '<br />') }}
            style={{
              fontSize: component.style.fontSize,
              color: component.style.color,
              lineHeight: component.style.lineHeight,
              textAlign: component.style.textAlign,
            }}
          />
        </div>
      );
    case 'image':
      return (
        <div {...commonProps}>
          <img
            src={component.src}
            alt={component.alt}
            style={{
              maxWidth: component.style.maxWidth || '100%',
              width: component.style.width || '100%',
              height: 'auto',
              display: component.style.display || 'block',
              margin: '0 auto', // Center images
            }}
          />
        </div>
      );
    case 'button':
      return (
        <div {...commonProps} style={{...commonProps.style, textAlign: component.style.textAlign || 'center'}}>
          <a
            href={component.href}
            onClick={(e) => e.preventDefault()} // Prevent navigation in editor
            style={{
              display: component.style.display || 'inline-block',
              backgroundColor: component.style.backgroundColor,
              color: component.style.color,
              paddingTop: component.style.paddingTop,
              paddingBottom: component.style.paddingBottom,
              paddingLeft: component.style.paddingLeft,
              paddingRight: component.style.paddingRight,
              borderRadius: component.style.borderRadius,
              textDecoration: 'none',
              fontSize: component.style.fontSize,
              fontWeight: component.style.fontWeight,
            }}
          >
            {component.text}
          </a>
        </div>
      );
    case 'divider':
      return (
        <div {...commonProps} style={{...commonProps.style, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{
            width: '100%',
            borderBottom: `${component.style.borderWidth || '1px'} ${component.style.borderStyle || 'solid'} ${component.style.borderColor || '#e2e8f0'}`,
          }} />
        </div>
      )
    default:
      return null;
  }
};

/**
 * The main application component
 */
export default function App() {
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [showHtmlModal, setShowHtmlModal] = useState(false);
  const [generatedHtml, setGeneratedHtml] = useState('');

  // Drag-and-drop state
  const [draggedComponentIndex, setDraggedComponentIndex] = useState(null); // Index of component being dragged from canvas
  const [dropPosition, setDropPosition] = useState(null); // null, 'above', 'below' for visual feedback
  const [dragOverIndex, setDragOverIndex] = useState(null); // Index of component being dragged over

  // Ref for the canvas to detect drops
  const canvasRef = useRef(null);

  useEffect(() => {
    // When selectedComponent (or its properties) changes, update it from the main `components` list
    if (selectedComponent) {
      const updatedSelected = components.find(c => c.id === selectedComponent.id);
      setSelectedComponent(updatedSelected || null);
    }
  }, [components, selectedComponent?.id]);

  const handleUpdateComponent = (id, updatedComponent) => {
    setComponents(prev => prev.map(c => (c.id === id ? updatedComponent : c)));
  };

  const handleDeleteComponent = (id) => {
    setComponents(prev => prev.filter(c => c.id !== id));
    setSelectedComponent(null);
  };

  // --- Drag & Drop Handlers ---

  // Fired on <PaletteItem>
  const handleDragStartPalette = (e, type) => {
    e.dataTransfer.setData('componentType', type);
    e.dataTransfer.effectAllowed = 'copy';
    setDraggedComponentIndex(null); // Ensure not to mix with canvas reorder drag
  };

  // Fired on draggable <EmailComponent> wrapper from canvas
  const handleDragStartCanvas = (e, index) => {
    e.stopPropagation();
    e.dataTransfer.effectAllowed = 'move';
    // We don't set dataTransfer as we're managing state internally for reordering
    setDraggedComponentIndex(index);
    setSelectedComponent(components[index]); // Select the dragged item
  };

  // Fired on the main canvas drop area when dragging from palette
  const handleDropOnCanvas = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const type = e.dataTransfer.getData('componentType');

    if (type && draggedComponentIndex === null) { // If it's a new component from palette
      const newComponent = getDefaults(type);
      const newComponents = [...components];

      // Insert at the dragOverIndex if dragging over an existing component, otherwise add to end
      if (dragOverIndex !== null && dropPosition !== null) {
        if (dropPosition === 'above') {
          newComponents.splice(dragOverIndex, 0, newComponent);
        } else if (dropPosition === 'below') {
          newComponents.splice(dragOverIndex + 1, 0, newComponent);
        }
      } else {
        // Fallback: add to the end if not dropped precisely over an item
        newComponents.push(newComponent);
      }
      setComponents(newComponents);
      setSelectedComponent(newComponent);
    } else if (draggedComponentIndex !== null && dragOverIndex !== null && dropPosition !== null) {
      // Reorder logic for existing components
      const newComponents = [...components];
      const [movedItem] = newComponents.splice(draggedComponentIndex, 1);

      // Adjust target index if dragging past the original position
      let targetIndex = dragOverIndex;
      if (draggedComponentIndex < dragOverIndex) {
        if (dropPosition === 'above') targetIndex = dragOverIndex -1;
        // else if dropPosition is 'below', targetIndex is correct (dragged over item moves to right)
      }

      if (dropPosition === 'below') {
        newComponents.splice(targetIndex + 1, 0, movedItem);
      } else { // 'above'
        newComponents.splice(targetIndex, 0, movedItem);
      }
      setComponents(newComponents);
    }

    // Reset drag state
    setDraggedComponentIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
  };

  // Fired as we drag over the canvas (either from palette or for reordering)
  const handleDragOverCanvas = (e) => {
    e.preventDefault(); // Allow dropping
    e.stopPropagation();
    e.dataTransfer.dropEffect = draggedComponentIndex !== null ? 'move' : 'copy';

    // Calculate drop position for visual feedback
    const targetElement = e.target.closest('.email-component-draggable-wrapper');
    if (targetElement) {
      const rect = targetElement.getBoundingClientRect();
      const y = e.clientY - rect.top; // Y position within the element
      const index = parseInt(targetElement.dataset.index);

      if (y < rect.height / 2) {
        setDropPosition('above');
        setDragOverIndex(index);
      } else {
        setDropPosition('below');
        setDragOverIndex(index);
      }
    } else {
      // If dragging over the general canvas area (not specific component)
      setDropPosition('below'); // Default to adding at the end
      setDragOverIndex(components.length - 1); // Point to the last component if any
    }
  };

  const handleDragLeaveCanvas = () => {
    // Clear drop indicators when leaving the canvas area entirely
    setDragOverIndex(null);
    setDropPosition(null);
  };

  const handleDragEndCanvas = () => {
    // Reset drag state when drag operation finishes
    setDraggedComponentIndex(null);
    setDragOverIndex(null);
    setDropPosition(null);
  };

  // --- HTML Export ---

  const generateEmailHtml = () => {
    const emailBody = components.map(comp => {
      // Remove any editor-specific styles like ring-offset-2
      const cleanStyle = { ...comp.style };
      delete cleanStyle.width; // Width will be applied to the table/td
      delete cleanStyle.maxWidth; // Handled by outer table
      delete cleanStyle.boxSizing;

      // Special handling for button padding as it's often applied to the <a> itself in email clients
      let buttonPaddingStyles = '';
      if (comp.type === 'button') {
        buttonPaddingStyles = `padding-top: ${cleanStyle.paddingTop}; padding-bottom: ${cleanStyle.paddingBottom}; padding-left: ${cleanStyle.paddingLeft}; padding-right: ${cleanStyle.paddingRight};`;
        delete cleanStyle.paddingTop;
        delete cleanStyle.paddingBottom;
        delete cleanStyle.paddingLeft;
        delete cleanStyle.paddingRight;
      }
      
      const styles = objectToInlineStyle(cleanStyle);
      
      switch (comp.type) {
        case 'text':
          return `
            <tr>
              <td style="${styles}">
                <p style="margin:0; ${objectToInlineStyle({
                  fontSize: comp.style.fontSize,
                  color: comp.style.color,
                  lineHeight: comp.style.lineHeight,
                  textAlign: comp.style.textAlign,
                  backgroundColor: comp.style.backgroundColor,
                  boxSizing: 'border-box', // Ensure box-sizing is included for consistent rendering
                })}">
                  ${comp.content.replace(/\n/g, '<br />')}
                </p>
              </td>
            </tr>
          `;
        case 'image':
          return `
            <tr>
              <td style="${styles} text-align:center;">
                <img src="${comp.src}" alt="${comp.alt}"
                     style="max-width: ${comp.style.maxWidth || '100%'}; width: ${comp.style.width || '100%'}; height: auto; display: block; margin: 0 auto;"
                     width="${parseInt(comp.style.maxWidth) || 600}" />
              </td>
            </tr>
          `;
        case 'button':
          const { backgroundColor, color, borderRadius, textAlign } = comp.style;
          
          return `
            <tr>
              <td style="${styles} text-align:${textAlign || 'center'};">
                <!--[if mso]>
                <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${comp.href}" style="height:40px;v-text-anchor:middle;width:200px;" arcsize="10%" strokecolor="${backgroundColor}" fillcolor="${backgroundColor}">
                  <w:anchorlock/>
                  <center style="color:${color};font-family:sans-serif;font-size:${comp.style.fontSize || '16px'};font-weight:${comp.style.fontWeight || 'bold'};">
                    ${comp.text}
                  </center>
                </v:roundrect>
                <![endif]--><a href="${comp.href}"
                   target="_blank"
                   style="background-color: ${backgroundColor}; border-radius: ${borderRadius}; color: ${color}; display: inline-block; font-family: sans-serif; font-size: ${comp.style.fontSize || '16px'}; font-weight: ${comp.style.fontWeight || 'bold'}; line-height: normal; text-align: center; text-decoration: none; ${buttonPaddingStyles} -webkit-text-size-adjust: none; mso-hide: all;">
                  ${comp.text}
                </a>
              </td>
            </tr>
          `;
        case 'divider':
          return `
            <tr>
              <td style="${styles}">
                <div style="border-bottom: ${comp.style.borderWidth || '1px'} ${comp.style.borderStyle || 'solid'} ${comp.style.borderColor || '#e2e8f0'}; line-height: 0; font-size: 0;">&nbsp;</div>
              </td>
            </tr>
          `;
        default:
          return '';
      }
    }).join('\n');

    const fullHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale-1.0">
        <title>Your Email</title>
        <!--[if mso]>
        <noscript>
          <xml>
            <o:OfficeDocumentSettings>
              <o:AllowPNG/>
              <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
          </xml>
        </noscript>
        <![endif]--><style>
          /* Universal styles */
          body { margin: 0 !important; padding: 0 !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; box-sizing: border-box; }
          table { border-spacing: 0; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
          table td { border-collapse: collapse; }
          img { -ms-interpolation-mode: bicubic; border: 0; height: auto; outline: none; text-decoration: none; max-width: 100%; }
          a { text-decoration: none; }
          
          /* Responsive styles */
          @media screen and (max-width: 600px) {
            .outer { width: 100% !important; max-width: 100% !important; }
            td.full-width-image img { width: 100% !important; max-width: 100% !important; }
          }
        </style>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: sans-serif; -webkit-font-smoothing: antialiased; width: 100%;" class="hide-scrollbar">
        <center style="width: 100%; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: 0 auto;">
            <!--[if mso]>
            <table align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600">
            <tr>
            <td>
            <![endif]--><table class="outer" align="center" role="presentation" style="margin: 0 auto; width: 100%; max-width: 600px; border-spacing: 0; font-family: sans-serif; color: #333; background-color: #ffffff;">
              <tbody>
                ${emailBody}
              </tbody>
            </table>
            <!--[if mso]>
            </td>
            </tr>
            </table>
            <![endif]--></div>
        </center>
      </body>
      </html>
    `;
    
    setGeneratedHtml(fullHtml);
    setShowHtmlModal(true);
  };

  return (
    <ThemeProvider>
      <div className="flex flex-col h-screen w-full bg-background-main text-text-primary font-sans transition-colors duration-300 overflow-hidden">
        <Navbar />

        <div className="flex flex-1 overflow-hidden">
          {/* Left Palette */}
          <div className="w-64 flex-shrink-0 bg-background-light dark:bg-background-dark border-r border-border-light dark:border-border-dark p-4 overflow-y-auto shadow-xl hide-scrollbar">
            <h2 className="text-xl font-bold text-text-primary text-center mb-6 flex items-center justify-center gap-2">
              <Palette className="w-6 h-6 text-accent" />
              Components
            </h2>
            <PaletteItem type="text" label="Text Block" icon={Type} />
            <PaletteItem type="image" label="Image" icon={ImageIcon} />
            <PaletteItem type="button" label="Button" icon={MousePointerClick} />
            <PaletteItem type="divider" label="Divider" icon={GripVertical} />
          </div>

          {/* Center Canvas */}
          <main
            ref={canvasRef}
            onDrop={handleDropOnCanvas}
            onDragOver={handleDragOverCanvas}
            onDragLeave={handleDragLeaveCanvas}
            onClick={() => setSelectedComponent(null)} // Deselect when clicking canvas background
            className="flex-1 overflow-y-auto p-8 lg:p-12 relative
                       bg-dots-light dark:bg-dots-dark bg-repeat bg-[length:20px_20px]
                       flex justify-center items-start pt-16 pb-16 hide-scrollbar" // Centering the content horizontally
          >
             <div className="max-w-xl mx-auto w-full bg-canvas-bg shadow-2xl rounded-lg overflow-hidden min-h-[700px] border border-gray-300 dark:border-border-dark">
              {/* This is the "email" preview area */}
              <div className="p-2 min-h-[600px]" onClick={(e) => e.stopPropagation()}>
                {components.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full min-h-[500px] text-text-secondary border-4 border-dashed border-border-light dark:border-border-dark rounded-lg m-4 p-8 bg-background-light dark:bg-background-dark">
                        <Code className="w-16 h-16 mb-4 text-gray-400 dark:text-gray-600" />
                        <p className="text-xl font-semibold mb-2">Start Building Your Email</p>
                        <p className="text-center">Drag components from the left panel here to create your layout.</p>
                    </div>
                ) : (
                    components.map((comp, index) => (
                      <div
                        key={comp.id}
                        data-index={index} // For identifying target during drag
                        draggable
                        onDragStart={(e) => handleDragStartCanvas(e, index)}
                        onDragEnd={handleDragEndCanvas}
                        className={`email-component-draggable-wrapper relative
                                    ${draggedComponentIndex === index ? 'opacity-50 border-2 border-dashed border-amber-500' : ''}`}
                      >
                        {/* Drag handle for reordering */}
                        <div
                          className="absolute -left-6 top-1/2 -translate-y-1/2 p-1
                                     text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-800 rounded-full
                                     cursor-grab opacity-0 group-hover:opacity-100 transition-opacity z-20 shadow-md"
                          title="Drag to reorder"
                          onDragStart={(e) => handleDragStartCanvas(e, index)} // Re-attach drag for handle
                        >
                          <GripVertical className="w-5 h-5" />
                        </div>
                        
                        <EmailComponent
                          component={comp}
                          isSelected={selectedComponent?.id === comp.id}
                          onClick={() => setSelectedComponent(comp)}
                          isDragOverAbove={dragOverIndex === index && dropPosition === 'above'}
                          isDragOverBelow={dragOverIndex === index && dropPosition === 'below'}
                        />
                      </div>
                    ))
                )}
              </div>
            </div>
          </main>

          {/* Right Editor Panel */}
          <aside className="w-80 flex-shrink-0 bg-background-light dark:bg-background-dark border-l border-border-light dark:border-border-dark shadow-xl flex flex-col hide-scrollbar">
            <EditorPanel
              component={selectedComponent}
              onUpdate={handleUpdateComponent}
              onDelete={handleDeleteComponent}
            />
            <div className="p-4 border-t border-border-light dark:border-border-dark mt-auto bg-header-bg-light dark:bg-header-bg-dark shadow-inner">
                {selectedComponent && (
                    <button
                        onClick={() => setSelectedComponent(null)}
                        className="w-full py-2 px-4 text-sm font-medium text-text-primary bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors mb-2"
                    >
                        Deselect Component
                    </button>
                )}
                <button
                    onClick={generateEmailHtml}
                    className="w-full py-3 px-4 text-sm font-medium text-white bg-accent hover:bg-accent-dark rounded-md transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                    <Code className="w-4 h-4" />
                    Export to HTML
                </button>
            </div>
          </aside>

          {/* HTML Export Modal */}
          {showHtmlModal && (
            <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 animate-fade-in">
              <div className="bg-background-light dark:bg-background-dark rounded-xl shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col border border-border-light dark:border-border-dark transform scale-95 animate-zoom-in">
                <div className="flex justify-between items-center p-5 border-b border-border-light dark:border-border-dark bg-header-bg-light dark:bg-header-bg-dark rounded-t-xl">
                  <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
                    <Code className="w-6 h-6 text-accent" />
                    Generated Email HTML
                  </h3>
                  <button onClick={() => setShowHtmlModal(false)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-text-secondary transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <textarea
                  readOnly
                  className="w-full flex-1 p-5 font-mono text-sm border-0 resize-none outline-none bg-input-bg text-text-primary rounded-b-xl focus:ring-0 hide-scrollbar"
                  value={generatedHtml}
                />
                <div className="p-5 border-t border-border-light dark:border-border-dark bg-header-bg-light dark:bg-header-bg-dark rounded-b-xl flex justify-end">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedHtml);
                      alert('HTML copied to clipboard!');
                    }}
                    className="py-2 px-5 bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors text-base font-medium shadow-md"
                  >
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ThemeProvider>
  );
}
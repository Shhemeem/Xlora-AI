import React, { useState, useEffect, useRef } from 'react';

// Preset Storefront & Interior Images for Quick Selection
const PRESET_BG_IMAGES = [
  {
    id: 'cafe-exterior',
    name: 'Cozy Cafe Front',
    type: 'exterior',
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    suggestedPlacements: [
      { id: 'p1', name: 'Main Fascia', x: 20, y: 15, width: 60, height: 18, rotate: 0 },
      { id: 'p2', name: 'Projecting Flag Sign', x: 8, y: 22, width: 10, height: 15, rotate: -3 }
    ]
  },
  {
    id: 'luxury-retail',
    name: 'Luxury Retail Storefront',
    type: 'exterior',
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    suggestedPlacements: [
      { id: 'p3', name: 'Over-door Acrylic Board', x: 25, y: 12, width: 50, height: 12, rotate: 0 },
      { id: 'p4', name: 'Window Vinyl Decal', x: 68, y: 38, width: 22, height: 40, rotate: 0 }
    ]
  },
  {
    id: 'office-reception',
    name: 'Modern Corporate Lobby',
    type: 'interior',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    suggestedPlacements: [
      { id: 'p5', name: 'Backdrop Wall Logo', x: 30, y: 25, width: 40, height: 25, rotate: 0 }
    ]
  },
  {
    id: 'restaurant-wall',
    name: 'Rustic Restaurant Brick Wall',
    type: 'interior',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    suggestedPlacements: [
      { id: 'p6', name: 'Neon Accent Wall', x: 35, y: 20, width: 45, height: 35, rotate: 0 }
    ]
  }
];

const SIGN_MATERIALS = [
  { id: 'acrylic', name: 'Illuminated Acrylic Box', description: 'Crisp, premium light diffusion with glossy edges.', basePrice: 240, shadow: 'rgba(0,0,0,0.1) 0px 8px 24px', texture: 'glossy' },
  { id: 'acp-metal', name: 'Brushed ACP & Metal', description: 'Heavy-duty aluminum composite with metallic sheen.', basePrice: 310, shadow: 'rgba(0,0,0,0.15) 0px 10px 30px', texture: 'matte-metal' },
  { id: 'neon', name: 'Neon Flex Tube LED', description: 'Bright vibrant retro vibes with interactive color glow.', basePrice: 190, shadow: 'rgba(99, 102, 241, 0.3) 0px 0px 25px', texture: 'glowing' },
  { id: 'wood-carved', name: 'Vintage Engraved Wood', description: 'Natural warmth with dark burned lettering highlights.', basePrice: 280, shadow: 'rgba(0,0,0,0.08) 0px 6px 15px', texture: 'woodgrain' },
  { id: 'channel-letters', name: '3D LED Channel Letters', description: 'Individual front and halo-lit letters with deep offset.', basePrice: 420, shadow: 'rgba(0,0,0,0.18) 0px 15px 35px', texture: '3d-halo' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('landing'); // landing, studio, 3d, quotes, admin
  const [businessName, setBusinessName] = useState('Aura Lounge');
  const [category, setCategory] = useState('Cafe / Restaurant');
  const [brandColor1, setBrandColor1] = useState('#4f46e5'); // Premium Indigo
  const [brandColor2, setBrandColor2] = useState('#ec4899'); // Coral Pink
  const [preferredStyle, setPreferredStyle] = useState('luxury'); 
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  
  // Studio Canvas Backgrounds
  const [selectedBg, setSelectedBg] = useState(PRESET_BG_IMAGES[0]);
  const [customBgUrl, setCustomBgUrl] = useState('');
  
  // Custom Logo Upload State & Transform parameters
  const [customLogoUrl, setCustomLogoUrl] = useState('');
  const [logoX, setLogoX] = useState(50); // % percentage inside signboard
  const [logoY, setLogoY] = useState(50); // % percentage inside signboard
  const [logoScale, setLogoScale] = useState(40); // scale multiplier
  const [logoOpacity, setLogoOpacity] = useState(100);
  const [logoRotate, setLogoRotate] = useState(0);

  // Sign text attributes
  const [signText, setSignText] = useState('Aura Lounge');
  const [signSubtext, setSignSubtext] = useState('EST. 2026');
  const [selectedMaterial, setSelectedMaterial] = useState(SIGN_MATERIALS[0]); 
  const [isNightMode, setIsNightMode] = useState(false);
  const [detectedSurfacesVisible, setDetectedSurfacesVisible] = useState(true);
  
  // Mounting Target Selection & Direct-on-Photo adjustments
  const [logoMountMode, setLogoMountMode] = useState('signboard'); // 'signboard' or 'direct'
  const [directLogoX, setDirectLogoX] = useState(50); // % of backdrop image width
  const [directLogoY, setDirectLogoY] = useState(50); // % of backdrop image height
  const [directLogoScale, setDirectLogoScale] = useState(30);
  const [directLogoRotate, setDirectLogoRotate] = useState(0);
  const [directLogoOpacity, setDirectLogoOpacity] = useState(100);
  const [directLogoSkewX, setDirectLogoSkewX] = useState(0);
  const [directLogoSkewY, setDirectLogoSkewY] = useState(0);
  const [directLogoBlend, setDirectLogoBlend] = useState('normal'); // normal, multiply, screen, overlay

  // Signboard Layout Transforms
  const [signX, setSignX] = useState(20);
  const [signY, setSignY] = useState(15);
  const [signWidth, setSignWidth] = useState(60);
  const [signHeight, setSignHeight] = useState(18);
  const [signRotate, setSignRotate] = useState(0);
  const [signPerspectiveX, setSignPerspectiveX] = useState(0); 
  const [signPerspectiveY, setSignPerspectiveY] = useState(0); 
  
  // AI Concept State
  const [isGeneratingConcept, setIsGeneratingConcept] = useState(false);
  const [aiGeneratedDesigns, setAiGeneratedDesigns] = useState([
    {
      id: 'ai-1',
      title: 'Neon Oasis Concept',
      url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80',
      description: 'Elegant dual-band neon flex sign with modern layout accents.'
    },
    {
      id: 'ai-2',
      title: 'Backlit Brushed Brass',
      url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      description: 'Premium laser-cut copper signage with warm halo LED backlight.'
    }
  ]);
  const [customAiPrompt, setCustomAiPrompt] = useState('');

  // Quotation requests
  const [quoteRequests, setQuoteRequests] = useState([
    {
      id: 'Q-9041',
      clientName: 'Sarah Jenkins',
      business: 'Aura Lounge',
      material: 'Illuminated Acrylic Box',
      dimensions: '5ft x 2ft',
      estimatedCost: 380,
      status: 'Review Pending',
      date: 'June 18, 2026',
      previewImg: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=150&q=80'
    }
  ]);

  // UI helpers
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteFormName, setQuoteFormName] = useState('');
  const [quoteFormPhone, setQuoteFormPhone] = useState('');
  const [notification, setNotification] = useState(null);
  const [previewImage, setPreviewImage] = useState(null); // Added full screen preview state

  const threeContainerRef = useRef(null);
  const rendererRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Fixes layout bugs, center-aligned issues, and implements elegant minimal white defaults
  useEffect(() => {
    const styleId = 'xlora-global-style-reset';
    let styleElement = document.getElementById(styleId);
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }
    styleElement.innerHTML = `
      body {
        margin: 0 !important;
        padding: 0 !important;
        background-color: #fafafa !important;
        color: #1e293b !important;
        font-family: 'Inter', -apple-system, sans-serif !important;
        text-align: left !important;
      }
      #root {
        max-width: 100% !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        text-align: left !important;
      }
      input[type="range"] {
        background: #e2e8f0;
        border-radius: 9999px;
        height: 6px;
        appearance: none;
      }
      input[type="range"]::-webkit-slider-thumb {
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #4f46e5;
        cursor: pointer;
        border: 2px solid #ffffff;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
    `;
    return () => {
      const el = document.getElementById(styleId);
      if (el) el.remove();
    };
  }, []);

  useEffect(() => {
    if (activeTab === '3d') {
      const loadThree = async () => {
        if (!window.THREE) {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
          script.onload = initThreeScene;
          document.head.appendChild(script);
        } else {
          initThreeScene();
        }
      };
      loadThree();
    }
    return () => {
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, [activeTab, signText, selectedMaterial, brandColor1, brandColor2, isNightMode]);

  const initThreeScene = () => {
    if (!window.THREE || !threeContainerRef.current) return;
    threeContainerRef.current.innerHTML = '';

    const width = threeContainerRef.current.clientWidth;
    const height = 500;

    const scene = new window.THREE.Scene();
    scene.background = new window.THREE.Color(isNightMode ? 0x0f172a : 0xf8fafc);

    // Camera Configuration
    const camera = new window.THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    // Renderer
    const renderer = new window.THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    threeContainerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Architectural wall mesh (Day/Night responsive)
    const wallGeo = new window.THREE.BoxGeometry(16, 10, 0.5);
    const wallMat = new window.THREE.MeshStandardMaterial({
      color: isNightMode ? 0x1e293b : 0xe2e8f0,
      roughness: 0.9,
      metalness: 0.05
    });
    const wall = new window.THREE.Mesh(wallGeo, wallMat);
    wall.position.z = -1;
    wall.receiveShadow = true;
    scene.add(wall);

    // Signboard panel geometry and physical shader assignment
    const signGeo = new window.THREE.BoxGeometry(7, 3, 0.4);
    let signMat;
    if (selectedMaterial.id === 'acp-metal') {
      signMat = new window.THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.9,
        roughness: 0.2
      });
    } else if (selectedMaterial.id === 'wood-carved') {
      signMat = new window.THREE.MeshStandardMaterial({
        color: 0x78350f,
        roughness: 0.9,
        metalness: 0.0
      });
    } else {
      signMat = new window.THREE.MeshStandardMaterial({
        color: isNightMode ? 0x1e1e24 : 0xffffff,
        roughness: 0.4,
        metalness: 0.1
      });
    }

    const signboard = new window.THREE.Mesh(signGeo, signMat);
    signboard.position.set(0, 0.5, 0.2);
    signboard.castShadow = true;
    scene.add(signboard);

    // Structural light emitters simulating real neon bulbs
    const lettersGroup = new window.THREE.Group();
    const lightColor = new window.THREE.Color(brandColor1);
    const sphereGeo = new window.THREE.SphereGeometry(0.08, 16, 16);
    const glowMat = new window.THREE.MeshBasicMaterial({ color: lightColor });
    
    // Position mappings for letters "X" and "L"
    const letterPositions = [
      [-1.5, 0.8], [-1.2, 0.5], [-0.9, 0.2], [-0.6, -0.1], [-0.3, -0.4], // Diagonal 1
      [-0.3, 0.8], [-0.6, 0.5], [-1.2, 0.2], [-1.5, -0.1], [-1.5, -0.4], // Diagonal 2
      [0.6, 0.8], [0.6, 0.5], [0.6, 0.2], [0.6, -0.1], [0.6, -0.4],      // Vert L
      [0.9, -0.4], [1.2, -0.4], [1.5, -0.4]                               // Horiz L
    ];

    letterPositions.forEach(([x, y]) => {
      const dot = new window.THREE.Mesh(sphereGeo, glowMat);
      dot.position.set(x, y + 0.5, 0.45);
      lettersGroup.add(dot);
    });
    scene.add(lettersGroup);

    // Ambient Setup
    const ambientLight = new window.THREE.AmbientLight(isNightMode ? 0x1e293b : 0xffffff, isNightMode ? 0.4 : 0.95);
    scene.add(ambientLight);

    // Physical Neon Glow Pointlight
    const neonLight = new window.THREE.PointLight(lightColor, isNightMode ? 3.0 : 0.8, 12);
    neonLight.position.set(0, 0.5, 0.8);
    scene.add(neonLight);

    // Directional overhead architectural spotlight
    const spotLamp = new window.THREE.SpotLight(0xffffff, isNightMode ? 3.0 : 1.2, 25, Math.PI / 5, 0.5, 1);
    spotLamp.position.set(0, 5, 4);
    spotLamp.target = signboard;
    spotLamp.castShadow = true;
    scene.add(spotLamp);

    // Mouse control bindings
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = () => { isDragging = true; };
    const onMouseMove = (e) => {
      const deltaMove = {
        x: e.offsetX - previousMousePosition.x,
        y: e.offsetY - previousMousePosition.y
      };

      if (isDragging) {
        signboard.rotation.y += deltaMove.x * 0.005;
        signboard.rotation.x += deltaMove.y * 0.005;
        lettersGroup.rotation.y += deltaMove.x * 0.005;
        lettersGroup.rotation.x += deltaMove.y * 0.005;
      }

      previousMousePosition = { x: e.offsetX, y: e.offsetY };
    };
    const onMouseUp = () => { isDragging = false; };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    dom.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    let angle = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      if (isNightMode) {
        angle += 0.04;
        neonLight.intensity = 2.0 + Math.sin(angle) * 0.6;
      } else {
        neonLight.intensity = 0.8;
      }
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver(() => {
      if (!threeContainerRef.current) return;
      const w = threeContainerRef.current.clientWidth;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    });
    resizeObserver.observe(threeContainerRef.current);
  };

  const handleSitePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomBgUrl(event.target.result);
        setSelectedBg({
          id: 'custom-upload',
          name: 'Uploaded Site Location',
          type: 'custom',
          url: event.target.result,
          suggestedPlacements: [
            { id: 'p-custom', name: 'Center Location Overlay', x: 25, y: 25, width: 50, height: 25, rotate: 0 }
          ]
        });
        showToast("Site location loaded successfully. Surface alignment activated!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomLogoUrl(event.target.result);
        showToast("Brand logo uploaded! You can now adjust its layout on the board.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = (url, title) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}_Mockup.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("File downloaded to your device.");
  };

  const handleGenerateAIConcept = async () => {
    setIsGeneratingConcept(true);
    showToast("XLora AI is synthesizing realistic architectural concepts...", "info");

    const apiKey = ""; 
    let apiUrl = "";
    let payload = {};
    
    // Determine the scenario based on user uploads
    const isImageToImage = !!(customLogoUrl || customBgUrl);

    try {
      if (isImageToImage) {
        // SCENARIO B: Inputs Provided. Image-to-Image using Gemini Flash Image Preview.
        apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent?key=${apiKey}`;
        
        const baseImage = customLogoUrl || customBgUrl;
        const base64Data = baseImage.split(',')[1];
        const mimeType = baseImage.substring(baseImage.indexOf(":") + 1, baseImage.indexOf(";"));
        
        const promptText = customAiPrompt || `Take this input graphic and realistically render it as a professional ${selectedMaterial.name} signage mockup for "${businessName}" (${category}). Ensure photorealistic lighting, 3D shadows, and textures blend seamlessly with natural daylight. Design style: ${preferredStyle}. Brand colors: ${brandColor1} and ${brandColor2}.`;

        payload = {
          contents: [{
            role: "user",
            parts: [
              { text: promptText },
              { inlineData: { mimeType: mimeType, data: base64Data } }
            ]
          }],
          generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
        };
      } else {
        // SCENARIO A: No Inputs. Pure Text-to-Image using Imagen 4.0.
        apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`;
        
        const promptText = customAiPrompt || `A photorealistic, highly detailed architectural photography mockup of a storefront sign for a brand named "${businessName}", targeting ${category}. The logo and text are built using ${selectedMaterial.name}. The primary brand colors are ${brandColor1} and ${brandColor2}. Style: ${preferredStyle}. Automatically generate a stunning, professional logo design incorporated into the signage. Look like a real physical installation.`;
        
        // Fix: Imagen 4 payload expects instances as a direct object, not an array of objects
        payload = { 
          instances: { prompt: promptText }, 
          parameters: { sampleCount: 1 } 
        };
      }

      // Execute request with exponential backoff for potential rate limiting
      let response;
      let retries = 0;
      let delay = 1000;
      
      while (true) {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        
        if (response.status === 429 && retries < 3) {
          retries++;
          await new Promise(r => setTimeout(r, delay));
          delay *= 2;
        } else {
          break;
        }
      }

      // Check for direct failures to parse the reason
      if (!response.ok) {
        const errorText = await response.text();
        console.error("API Rejected Request:", response.status, errorText);
        throw new Error(`API returned ${response.status} - ${errorText.substring(0, 50)}...`);
      }

      const result = await response.json();
      let imageUrl = '';

      // Parse Imagen 4.0 Predict Response
      if (!isImageToImage && result.predictions && result.predictions.length > 0 && result.predictions[0].bytesBase64Encoded) {
        imageUrl = `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
      } 
      // Parse Gemini Flash GenerateContent Response
      else if (isImageToImage && result?.candidates?.[0]?.content?.parts?.find(p => p.inlineData)) {
        const part = result.candidates[0].content.parts.find(p => p.inlineData);
        imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
      else {
        console.error("Unexpected Payload format:", result);
        throw new Error("Invalid format returned from AI engine");
      }

      const newDesign = {
        id: `ai-${Date.now()}`,
        title: `AI ${preferredStyle.toUpperCase()} Concept`,
        url: imageUrl,
        description: `Generated realistic branding mockup based on selected parameters.`
      };
      
      setAiGeneratedDesigns(prev => [newDesign, ...prev]);
      showToast("AI Render synthesized successfully.");

    } catch (err) {
      console.error("XLora Engine API Error:", err);
      showToast(`AI request failed. Generating simulation fallback.`, "error");
      
      // Safe simulation fallback if quotas hit or request fails
      setTimeout(() => {
        const fallbackDesign = {
          id: `ai-${Date.now()}`,
          title: `AI Minimalist Concept (Simulated)`,
          url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
          description: `Simulated high-contrast visual sign solution for ${businessName}.`
        };
        setAiGeneratedDesigns(prev => [fallbackDesign, ...prev]);
      }, 1500);
    } finally {
      setIsGeneratingConcept(false);
    }
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const newQuote = {
      id: `Q-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: quoteFormName || 'Verified Lead',
      business: businessName,
      material: selectedMaterial.name,
      dimensions: 'Custom Fit Workspace Scale',
      estimatedCost: selectedMaterial.basePrice + 160,
      status: 'Review Pending',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      previewImg: selectedBg.url
    };

    setQuoteRequests([newQuote, ...quoteRequests]);
    setShowQuoteModal(false);
    showToast("Quotation requested! Our production technicians are evaluating the spatial measurements.");
    setActiveTab('quotes');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Dynamic Toast System */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 p-4 rounded-xl shadow-lg bg-white border border-slate-200/80 animate-bounce max-w-sm">
          <div className={`w-2.5 h-2.5 rounded-full ${notification.type === 'error' ? 'bg-rose-500' : notification.type === 'info' ? 'bg-indigo-500' : 'bg-emerald-500'}`} />
          <p className="text-xs font-semibold text-slate-700">{notification.message}</p>
        </div>
      )}

      {/* Header Element */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
            <span className="text-lg font-black text-white">X</span>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              XLora<span className="text-indigo-600">.ai</span>
            </span>
            <p className="text-[9px] text-slate-400 font-bold tracking-widest uppercase">Branding & AI Signboard Studio</p>
          </div>
        </div>

        {/* Minimal Navigation Grid */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1 rounded-full border border-slate-200/50">
          <button
            type="button"
            onClick={() => setActiveTab('landing')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${activeTab === 'landing' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('studio')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${activeTab === 'studio' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Studio Workspace
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${activeTab === '3d' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            3D Viewer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quotes')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${activeTab === 'quotes' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Estimates
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${activeTab === 'admin' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Admin Panel
          </button>
        </nav>

        {/* Call to action element */}
        <div>
          <button 
            type="button"
            onClick={() => setActiveTab('studio')} 
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Launch Studio</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="pb-24">

        {/* Tab 1: Home Landing Page */}
        {activeTab === 'landing' && (
          <div className="space-y-24 animate-fadeIn">
            
            {/* Minimal Hero Section */}
            <section className="relative px-6 pt-16 pb-12 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-indigo-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                  <span>Spatial Computer Vision Platform</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none text-slate-900">
                  Visualize Your Brand <br />
                  <span className="text-indigo-600">Before You Build It.</span>
                </h1>
                
                <p className="text-sm text-slate-500 max-w-lg leading-relaxed mx-auto lg:mx-0">
                  Design and build retail signboards, corporate wall branding, and custom logos. Our platform scans physical backdrops and lets you align custom logos in real-time perspective.
                </p>

                {/* Minimalist interactive Input Box */}
                <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm max-w-md mx-auto lg:mx-0 flex flex-col sm:flex-row gap-2">
                  <input 
                    type="text" 
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter Brand / Company Name"
                    className="flex-1 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-xs text-slate-800 outline-none"
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      setSignText(businessName);
                      setActiveTab('studio');
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition-colors whitespace-nowrap"
                  >
                    Launch Mockup
                  </button>
                </div>

                <div className="flex justify-center lg:justify-start items-center gap-8 pt-4 border-t border-slate-100">
                  <div>
                    <span className="block text-2xl font-black text-slate-900">100%</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Physical accuracy</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-slate-900">3D CAD</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Ambient lighting</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-slate-900">Real Scale</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Offset calibrations</span>
                  </div>
                </div>
              </div>

              {/* Showcase Image Viewport */}
              <div className="flex-1 w-full max-w-lg">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <div className="relative h-72 rounded-xl overflow-hidden bg-slate-100">
                    <img 
                      src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" 
                      alt="Before facade layout"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-900/10"></div>
                    
                    {/* Visualizer card previewing logo placement */}
                    <div className="absolute top-[20%] left-[25%] w-[50%] h-[20%] bg-white border border-indigo-600/20 rounded-lg shadow-md flex flex-col justify-center items-center p-2 text-center">
                      <span className="text-xs font-black tracking-widest text-slate-800 uppercase">
                        {businessName}
                      </span>
                      <span className="text-[8px] text-indigo-600 tracking-wider font-bold uppercase mt-0.5">
                        {category}
                      </span>
                    </div>

                    <div className="absolute top-4 left-4 bg-indigo-600 text-white px-2 py-0.5 rounded text-[9px] font-bold shadow-sm">
                      XLora.ai Layout Active
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Structured Feature Matrix */}
            <section className="px-6 py-12 max-w-6xl mx-auto space-y-12">
              <div className="text-center space-y-2">
                <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase">Visual Fabrication Framework</span>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Engineered for visual branding agencies</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm space-y-3">
                  <span className="text-xs font-bold text-indigo-600 uppercase block">01 / Surface Mapping</span>
                  <h3 className="text-sm font-bold text-slate-900">Computer Vision Suggestions</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Instantly identify physical fascia boards, glass windows, panels, and flat lobby backdrops to map overlay bounds.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm space-y-3">
                  <span className="text-xs font-bold text-indigo-600 uppercase block">02 / Logo Calibration</span>
                  <h3 className="text-sm font-bold text-slate-900">Logo Alignment Controls</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Upload png icons or corporate vectors and manually calibrate scale, rotation, coordinates, and layer transparency.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm space-y-3">
                  <span className="text-xs font-bold text-indigo-600 uppercase block">03 / Realtime Materials</span>
                  <h3 className="text-sm font-bold text-slate-900">Physical Shading Panels</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Preview custom acrylic structures, metal channel letters, carved cedarwood, and brilliant glowing neon tubes.
                  </p>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* Tab 2: Studio Workspace */}
        {activeTab === 'studio' && (
          <div className="max-w-7xl mx-auto px-6 mt-8 space-y-6 animate-fadeIn">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-200/60">
              <div>
                <h1 className="text-xl font-bold text-slate-900">Branding Design Workspace</h1>
                <p className="text-xs text-slate-500">Coordinate signage structures, import custom graphics, and align spatial depth details.</p>
              </div>

              {/* Controls and Upload Access */}
              <div className="flex flex-wrap items-center gap-2">
                <button 
                  type="button"
                  onClick={() => setIsNightMode(!isNightMode)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-colors ${isNightMode ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950'}`}
                >
                  {isNightMode ? "🌙 Night Light Mode" : "☀️ Day Natural Light"}
                </button>

                {/* File Input: Site Location Photo */}
                <label className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
                  <span>Upload Site Photo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleSitePhotoUpload} />
                </label>

                {/* File Input: Custom Brand Logo */}
                <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
                  <span>Upload Brand Logo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </label>
              </div>
            </div>

            {/* 2D / Canvas Workspace Layout */}
            <div className="grid lg:grid-cols-12 gap-6">
              
              {/* Left Column Controls */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Panel 1: Identity Profile */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">1. Corporate Identity Profile</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1 font-bold">Brand Name</label>
                      <input 
                        type="text" 
                        value={businessName} 
                        onChange={(e) => {
                          setBusinessName(e.target.value);
                          setSignText(e.target.value);
                        }}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-lg px-3 py-2 text-xs text-slate-800 outline-none" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-slate-500 mb-1 font-bold">Market Category</label>
                        <select 
                          value={category} 
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none"
                        >
                          <option>Cafe / Restaurant</option>
                          <option>Corporate Office</option>
                          <option>Boutique</option>
                          <option>Clinic / Pharmacy</option>
                          <option>Logistics Shop</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-500 mb-1 font-bold">Layout Style</label>
                        <select 
                          value={preferredStyle} 
                          onChange={(e) => setPreferredStyle(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none"
                        >
                          <option value="luxury">Luxury Gold</option>
                          <option value="modern">Neon Glow</option>
                          <option value="minimal">Minimalist Metal</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-slate-500 mb-1 font-bold">Typography Language</label>
                        <select 
                          value={preferredLanguage} 
                          onChange={(e) => setPreferredLanguage(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none"
                        >
                          <option>English</option>
                          <option>Malayalam</option>
                          <option>Arabic</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-500 mb-1 font-bold">Workspace Backdrop</label>
                        <select 
                          value={selectedBg.id}
                          onChange={(e) => {
                            const found = PRESET_BG_IMAGES.find(i => i.id === e.target.value);
                            if (found) setSelectedBg(found);
                          }}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 outline-none"
                        >
                          {PRESET_BG_IMAGES.map((img) => (
                            <option key={img.id} value={img.id}>{img.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-slate-500 mb-1 font-bold">Accent Color 1</label>
                        <div className="flex gap-1.5 items-center bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                          <input 
                            type="color" 
                            value={brandColor1} 
                            onChange={(e) => setBrandColor1(e.target.value)} 
                            className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded"
                          />
                          <span className="text-[10px] font-mono text-slate-600 font-bold uppercase">{brandColor1}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-500 mb-1 font-bold">Accent Color 2</label>
                        <div className="flex gap-1.5 items-center bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                          <input 
                            type="color" 
                            value={brandColor2} 
                            onChange={(e) => setBrandColor2(e.target.value)} 
                            className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded"
                          />
                          <span className="text-[10px] font-mono text-slate-600 font-bold uppercase">{brandColor2}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Panel 2: Logo Overlays & Scale Adjustments */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">2. Custom Logo Adjustments</h3>
                  
                  <div className="space-y-3">
                    {customLogoUrl ? (
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img src={customLogoUrl} alt="Imported Logo" className="w-8 h-8 object-contain rounded bg-white p-1 border border-slate-200" />
                          <span className="text-[11px] text-slate-700 font-bold">Custom_Logo.png</span>
                        </div>
                        <button 
                          type="button"
                          onClick={() => {
                            setCustomLogoUrl('');
                            showToast("Logo removed from workspace overlay.");
                          }} 
                          className="text-xs text-rose-500 hover:text-rose-700 font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 text-center text-slate-400 space-y-2">
                        <span className="block text-xs font-bold">No custom logo active</span>
                        <p className="text-[10px]">Use the header button to load a transparent PNG logo.</p>
                      </div>
                    )}

                    {customLogoUrl && (
                      <div className="space-y-4 pt-2">
                        {/* Mounting Target Selector */}
                        <div>
                          <label className="block text-[11px] text-slate-500 mb-1.5 font-bold">Mounting Surface Target</label>
                          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-lg">
                            <button
                              type="button"
                              onClick={() => {
                                setLogoMountMode('signboard');
                                showToast("Logo mounted onto signboard backing.");
                              }}
                              className={`py-1.5 rounded-md text-[10px] font-bold transition-all ${logoMountMode === 'signboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                              On Signboard Board
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setLogoMountMode('direct');
                                showToast("Direct-on-Surface mode activated (decal/paint mockup).");
                              }}
                              className={`py-1.5 rounded-md text-[10px] font-bold transition-all ${logoMountMode === 'direct' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                              Directly on Site Photo
                            </button>
                          </div>
                        </div>

                        {/* Condition Controls: Signboard Mount vs Direct Mount */}
                        {logoMountMode === 'signboard' ? (
                          <div className="space-y-3 p-3 bg-indigo-50/30 rounded-xl border border-indigo-100">
                            <span className="block text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Signboard Board Placement Controls</span>
                            <div>
                              <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                <span>Logo Horizontal (X)</span>
                                <span>{logoX}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" 
                                value={logoX} onChange={(e) => setLogoX(Number(e.target.value))} 
                                className="w-full"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                <span>Logo Vertical (Y)</span>
                                <span>{logoY}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" 
                                value={logoY} onChange={(e) => setLogoY(Number(e.target.value))} 
                                className="w-full"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                  <span>Scale</span>
                                  <span>{logoScale}%</span>
                                </div>
                                <input 
                                  type="range" min="5" max="150" 
                                  value={logoScale} onChange={(e) => setLogoScale(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>

                              <div>
                                <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                  <span>Rotation</span>
                                  <span>{logoRotate}°</span>
                                </div>
                                <input 
                                  type="range" min="-180" max="180" 
                                  value={logoRotate} onChange={(e) => setLogoRotate(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                <span>Opacity</span>
                                <span>{logoOpacity}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" 
                                value={logoOpacity} onChange={(e) => setLogoOpacity(Number(e.target.value))} 
                                className="w-full"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3 p-3 bg-emerald-50/30 rounded-xl border border-emerald-100">
                            <span className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider font-mono">Direct-on-Site Placement Controls</span>
                            
                            <div>
                              <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                <span>Site Position X</span>
                                <span>{directLogoX}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" 
                                value={directLogoX} onChange={(e) => setDirectLogoX(Number(e.target.value))} 
                                className="w-full"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                <span>Site Position Y</span>
                                <span>{directLogoY}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" 
                                value={directLogoY} onChange={(e) => setDirectLogoY(Number(e.target.value))} 
                                className="w-full"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                  <span>Scale</span>
                                  <span>{directLogoScale}%</span>
                                </div>
                                <input 
                                  type="range" min="5" max="200" 
                                  value={directLogoScale} onChange={(e) => setDirectLogoScale(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>

                              <div>
                                <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                  <span>Rotation</span>
                                  <span>{directLogoRotate}°</span>
                                </div>
                                <input 
                                  type="range" min="-180" max="180" 
                                  value={directLogoRotate} onChange={(e) => setDirectLogoRotate(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                  <span>Skew X</span>
                                  <span>{directLogoSkewX}°</span>
                                </div>
                                <input 
                                  type="range" min="-45" max="45" 
                                  value={directLogoSkewX} onChange={(e) => setDirectLogoSkewX(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>

                              <div>
                                <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-bold">
                                  <span>Skew Y</span>
                                  <span>{directLogoSkewY}°</span>
                                </div>
                                <input 
                                  type="range" min="-45" max="45" 
                                  value={directLogoSkewY} onChange={(e) => setDirectLogoSkewY(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] text-slate-500 mb-1 font-bold">Visual Blend Mode</label>
                                <select
                                  value={directLogoBlend}
                                  onChange={(e) => setDirectLogoBlend(e.target.value)}
                                  className="w-full bg-white border border-slate-200 rounded p-1 text-[10px] text-slate-700 outline-none"
                                >
                                  <option value="normal">Normal Overlaid</option>
                                  <option value="multiply">Multiply (Painted / Tinted)</option>
                                  <option value="screen">Screen (Backlit Glow)</option>
                                  <option value="overlay">Overlay (Textured Blend)</option>
                                </select>
                              </div>

                              <div>
                                <div className="flex justify-between text-[10px] text-slate-500 mb-1 font-bold">
                                  <span>Opacity</span>
                                  <span>{directLogoOpacity}%</span>
                                </div>
                                <input 
                                  type="range" min="0" max="100" 
                                  value={directLogoOpacity} onChange={(e) => setDirectLogoOpacity(Number(e.target.value))} 
                                  className="w-full"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Panel 3: Signboard Materials */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">3. Material Fabrication specifications</h3>
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {SIGN_MATERIALS.map((material) => (
                      <div 
                        key={material.id}
                        onClick={() => setSelectedMaterial(material)}
                        className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex justify-between items-center ${selectedMaterial.id === material.id ? 'bg-indigo-50/50 border-indigo-500 shadow-sm' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'}`}
                      >
                        <div className="space-y-0.5">
                          <span className="block text-xs font-bold text-slate-800">{material.name}</span>
                          <span className="block text-[9px] text-slate-400 line-clamp-1">{material.description}</span>
                        </div>
                        <span className="text-[10px] font-mono text-indigo-600 font-black">${material.basePrice}/sqft</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Visualizer Viewport */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Live Canvas Visualizer Box */}
                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                  
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                      <span className="text-[11px] text-slate-600 font-bold uppercase tracking-wide">
                        Backdrop scene: {selectedBg.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        type="button"
                        onClick={() => setDetectedSurfacesVisible(!detectedSurfacesVisible)}
                        className={`text-[10px] px-2.5 py-1 rounded border font-bold transition-colors ${detectedSurfacesVisible ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                      >
                        Placement Guides: {detectedSurfacesVisible ? "On" : "Off"}
                      </button>
                    </div>
                  </div>

                  {/* High Quality Canvas Container */}
                  <div className="relative w-full aspect-[16/10] bg-slate-100 rounded-lg overflow-hidden border border-slate-200 select-none">
                    
                    {/* Site Backdrop Layout */}
                    <img 
                      src={selectedBg.url} 
                      alt="Signage scene"
                      className={`w-full h-full object-cover transition-all duration-500 ${isNightMode ? 'brightness-50 saturate-75 contrast-125' : 'brightness-100'}`}
                    />

                    {/* Night lighting gradient filters */}
                    {isNightMode && (
                      <div className="absolute inset-0 bg-indigo-950/20 mix-blend-multiply pointer-events-none transition-all"></div>
                    )}

                    {/* DIRECT PHYSICAL SURFACE OVERLAY (No signboard backing!) */}
                    {customLogoUrl && logoMountMode === 'direct' && (
                      <img 
                        src={customLogoUrl} 
                        alt="Direct Brand Decal"
                        className="absolute object-contain pointer-events-none transition-all"
                        style={{
                          left: `${directLogoX}%`,
                          top: `${directLogoY}%`,
                          width: `${directLogoScale}%`,
                          height: `${directLogoScale}%`,
                          opacity: directLogoOpacity / 100,
                          mixBlendMode: directLogoBlend,
                          transform: `translate(-50%, -50%) rotate(${directLogoRotate}deg) skewX(${directLogoSkewX}deg) skewY(${directLogoSkewY}deg)`,
                          filter: isNightMode && directLogoBlend === 'screen' ? 'drop-shadow(0 0 15px rgba(255,255,255,0.8))' : 'none',
                        }}
                      />
                    )}

                    {/* Pre-scanned computer vision placement highlights */}
                    {detectedSurfacesVisible && selectedBg.suggestedPlacements?.map((surf) => (
                      <div 
                        key={surf.id}
                        onClick={() => {
                          if (logoMountMode === 'direct') {
                            setDirectLogoX(surf.x + surf.width / 2);
                            setDirectLogoY(surf.y + surf.height / 2);
                            setDirectLogoScale(surf.width);
                            setDirectLogoRotate(surf.rotate);
                            showToast(`Aligned direct brand logo layout to surface: "${surf.name}"`);
                          } else {
                            setSignX(surf.x);
                            setSignY(surf.y);
                            setSignWidth(surf.width);
                            setSignHeight(surf.height);
                            setSignRotate(surf.rotate);
                            showToast(`Aligned signboard board bounds to surface: "${surf.name}"`);
                          }
                        }}
                        className="absolute cursor-pointer border-2 border-dashed border-emerald-500/80 bg-emerald-500/5 hover:bg-emerald-500/15 transition-all rounded flex items-center justify-center group"
                        style={{
                          left: `${surf.x}%`,
                          top: `${surf.y}%`,
                          width: `${surf.width}%`,
                          height: `${surf.height}%`,
                          transform: `rotate(${surf.rotate}deg)`
                        }}
                      >
                        <span className="absolute -top-5 bg-emerald-500 text-white text-[8px] font-bold px-1 py-0.5 rounded shadow opacity-80 group-hover:opacity-100 whitespace-nowrap">
                          🔍 Placement Guide: {surf.name}
                        </span>
                      </div>
                    ))}

                    {/* SPATIAL SIGNBOARD PANEL OVERLAY */}
                    <div 
                      className={`absolute p-4 flex flex-col justify-center items-center rounded-lg transition-all ${logoMountMode === 'direct' && !signText ? 'pointer-events-none opacity-0' : ''}`}
                      style={{
                        left: `${signX}%`,
                        top: `${signY}%`,
                        width: `${signWidth}%`,
                        height: `${signHeight}%`,
                        transform: `rotate(${signRotate}deg) skewX(${signPerspectiveX}deg) skewY(${signPerspectiveY}deg)`,
                        boxShadow: selectedMaterial.shadow,
                        backgroundColor: selectedMaterial.id === 'acrylic' 
                          ? 'rgba(255, 255, 255, 0.92)' 
                          : selectedMaterial.id === 'acp-metal' 
                            ? 'rgba(226, 232, 240, 0.95)' 
                            : selectedMaterial.id === 'wood-carved' 
                              ? 'rgba(120, 53, 15, 0.92)'
                              : 'transparent',
                        border: selectedMaterial.id === 'acrylic' 
                          ? '1px solid rgba(0, 0, 0, 0.08)' 
                          : selectedMaterial.id === 'acp-metal' 
                            ? '1px solid rgba(0, 0, 0, 0.15)' 
                            : selectedMaterial.id === 'wood-carved'
                              ? '1px solid #451a03'
                              : `1.5px dashed ${brandColor1}`,
                        textShadow: selectedMaterial.id === 'neon' 
                          ? `0 0 10px ${brandColor1}, 0 0 20px ${brandColor2}` 
                          : 'none',
                      }}
                    >
                      {/* Night glow ambient node layer */}
                      {isNightMode && (selectedMaterial.id === 'neon' || selectedMaterial.id === 'channel-letters' || selectedMaterial.id === 'acrylic') && (
                        <div 
                          className="absolute inset-0 rounded-lg pointer-events-none opacity-60 blur-lg scale-110"
                          style={{
                            background: `radial-gradient(circle, ${brandColor1} 0%, transparent 80%)`,
                          }}
                        />
                      )}

                      {/* Custom brand vector overlay layer (Only when mounted to signboard) */}
                      {customLogoUrl && logoMountMode === 'signboard' && (
                        <img 
                          src={customLogoUrl} 
                          alt="Custom overlaid vector"
                          className="absolute object-contain pointer-events-none transition-all"
                          style={{
                            left: `${logoX}%`,
                            top: `${logoY}%`,
                            width: `${logoScale}%`,
                            height: `${logoScale}%`,
                            opacity: logoOpacity / 100,
                            transform: `translate(-50%, -50%) rotate(${logoRotate}deg)`
                          }}
                        />
                      )}

                      {/* Manual Typography Overlays */}
                      {(!customLogoUrl || logoMountMode === 'direct') && (
                        <div className="text-center relative z-10 pointer-events-none">
                          <h2 
                            className="font-black tracking-widest break-all uppercase leading-tight text-slate-800"
                            style={{
                              color: selectedMaterial.id === 'neon' ? '#ffffff' : brandColor1,
                              fontSize: `${Math.max(12, signWidth * 0.75)}px`,
                            }}
                          >
                            {signText}
                          </h2>
                          {signSubtext && (
                            <p 
                              className="font-bold tracking-wider mt-0.5"
                              style={{
                                color: selectedMaterial.id === 'neon' ? brandColor2 : '#64748b',
                                fontSize: `${Math.max(8, signWidth * 0.35)}px`,
                              }}
                            >
                              {signSubtext}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Studio fine-tuning perspective warp controls */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4 space-y-4">
                    <span className="block text-xs font-bold text-slate-700">Perspective Calibration & Panel Scales</span>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Sign X Position</label>
                        <input type="range" min="0" max="100" value={signX} onChange={(e) => setSignX(Number(e.target.value))} className="w-full" />
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Sign Y Position</label>
                        <input type="range" min="0" max="100" value={signY} onChange={(e) => setSignY(Number(e.target.value))} className="w-full" />
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Sign Width</label>
                        <input type="range" min="10" max="90" value={signWidth} onChange={(e) => setSignWidth(Number(e.target.value))} className="w-full" />
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Sign Height</label>
                        <input type="range" min="5" max="50" value={signHeight} onChange={(e) => setSignHeight(Number(e.target.value))} className="w-full" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200/60">
                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Sign Rotation ({signRotate}°)</label>
                        <input type="range" min="-180" max="180" value={signRotate} onChange={(e) => setSignRotate(Number(e.target.value))} className="w-full" />
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Skew Horizonal X</label>
                        <input type="range" min="-30" max="30" value={signPerspectiveX} onChange={(e) => setSignPerspectiveX(Number(e.target.value))} className="w-full" />
                      </div>

                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1 font-bold">Skew Vertical Y</label>
                        <input type="range" min="-30" max="30" value={signPerspectiveY} onChange={(e) => setSignPerspectiveY(Number(e.target.value))} className="w-full" />
                      </div>
                    </div>
                  </div>

                  {/* Actions matrix bottom row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                    <button 
                      type="button"
                      onClick={() => {
                        setSignX(20); setSignY(15); setSignWidth(60); setSignHeight(18);
                        setSignRotate(0); setSignPerspectiveX(0); setSignPerspectiveY(0);
                        setLogoX(50); setLogoY(50); setLogoScale(40); setLogoRotate(0);
                        setDirectLogoX(50); setDirectLogoY(50); setDirectLogoScale(30);
                        setDirectLogoRotate(0); setDirectLogoSkewX(0); setDirectLogoSkewY(0);
                        setDirectLogoOpacity(100);
                        showToast("Workspace alignments reset.");
                      }}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all"
                    >
                      Reset Positions
                    </button>

                    <button 
                      type="button"
                      onClick={() => {
                        setQuoteFormName(businessName);
                        setShowQuoteModal(true);
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-black shadow-sm transition-all"
                    >
                      Request Physical Quote
                    </button>
                  </div>

                </div>

                {/* AI Generative Assistant */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 shadow-sm">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">AI Design Synthesizer (Imagen Powered)</h3>
                    <p className="text-xs text-slate-500">Provide direct prompt concepts to instantly generate visual physical mockup layouts.</p>
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={customAiPrompt}
                      onChange={(e) => setCustomAiPrompt(e.target.value)}
                      placeholder="e.g. Ultra high resolution minimal copper logo sign on white concrete wall"
                      className="flex-1 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-lg px-3 py-2 text-xs text-slate-800 outline-none"
                    />
                    <button 
                      type="button"
                      onClick={handleGenerateAIConcept}
                      disabled={isGeneratingConcept}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold disabled:opacity-55 whitespace-nowrap"
                    >
                      {isGeneratingConcept ? "Rendering..." : "Generate Concepts"}
                    </button>
                  </div>

                  {/* AI Generated Images Gallery strip */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {aiGeneratedDesigns.map((design) => (
                      <div key={design.id} className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2">
                        {}
                        <div className="aspect-video rounded overflow-hidden border border-slate-200 relative bg-slate-100 group">
                          <img src={design.url} alt={design.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                            <button 
                              type="button" 
                              onClick={() => setPreviewImage(design.url)} 
                              className="p-2.5 bg-white text-slate-800 hover:text-indigo-600 rounded-full shadow-lg transition-transform hover:scale-110" 
                              title="Preview Fullscreen"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                            </button>
                            <button 
                              type="button" 
                              onClick={() => handleDownload(design.url, design.title)} 
                              className="p-2.5 bg-white text-slate-800 hover:text-indigo-600 rounded-full shadow-lg transition-transform hover:scale-110" 
                              title="Download Mockup"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                            </button>
                          </div>
                        </div>
                        <span className="block text-xs font-bold text-slate-800">{design.title}</span>
                        <button 
                          type="button"
                          onClick={() => {
                            setSignText(businessName);
                            setSelectedMaterial(SIGN_MATERIALS[2]);
                            showToast("Concept template mapped to custom signboard!");
                          }}
                          className="w-full py-1 bg-white hover:bg-slate-100 text-slate-700 rounded text-[10px] font-bold border border-slate-200 transition-colors"
                        >
                          Mount Over Custom Signboard
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* Tab 3: Interactive 3D Model Scene */}
        {activeTab === '3d' && (
          <div className="max-w-6xl mx-auto px-6 mt-8 space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-slate-200/60 pb-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900">3D Studio Inspector</h1>
                <p className="text-xs text-slate-500">Left click & drag to orbit the camera view. Right click to pan physical bounds.</p>
              </div>
              <button 
                type="button"
                onClick={() => setIsNightMode(!isNightMode)}
                className="px-3.5 py-2 bg-slate-950 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all"
              >
                Toggle {isNightMode ? "☀️ Day Ambient" : "🌙 Night Halo LED"}
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              
              {/* Three.js viewport canvas */}
              <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
                <div ref={threeContainerRef} className="w-full rounded-lg overflow-hidden h-[500px] relative bg-slate-100">
                  <div className="absolute top-4 left-4 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-1 rounded">
                    🤖 WebGL Canvas Enabled
                  </div>
                </div>
              </div>

              {/* Environmental Controls */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">3D Light System parameters</h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                    <span className="block text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Active Material Setup</span>
                    <span className="block text-xs font-black text-slate-950">{selectedMaterial.name}</span>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{selectedMaterial.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs text-slate-500 font-bold">RGB Light Emitters Color Map</span>
                    <div className="flex gap-1.5">
                      <div className="w-5 h-5 rounded-full border border-slate-300" style={{ backgroundColor: brandColor1 }}></div>
                      <div className="w-5 h-5 rounded-full border border-slate-300" style={{ backgroundColor: brandColor2 }}></div>
                      <span className="text-[11px] text-slate-600 font-bold self-center">Light emission profiles mapping correctly</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/60 space-y-2">
                    <button 
                      type="button"
                      onClick={() => {
                        setSignText("AURA");
                        showToast("3D physical lettering compiled.");
                      }}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-black shadow-sm"
                    >
                      Process 3D Solid Profiles
                    </button>
                    <button 
                      type="button"
                      onClick={() => setActiveTab('studio')}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold"
                    >
                      Modify 2D Canvas Overlays
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 4: Active Quotations & Projects list */}
        {activeTab === 'quotes' && (
          <div className="max-w-4xl mx-auto px-6 mt-8 space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-slate-200/60 pb-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900">Active Technical Evaluations</h1>
                <p className="text-xs text-slate-500">Track visual proof files, structural weight approvals, and production metrics.</p>
              </div>
              <button 
                type="button"
                onClick={() => setActiveTab('studio')}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-sm"
              >
                Launch Studio
              </button>
            </div>

            {/* List of projects */}
            <div className="space-y-4">
              {quoteRequests.map((quote) => (
                <div key={quote.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-12 rounded bg-slate-100 border border-slate-200 overflow-hidden relative">
                      <img src={quote.previewImg} alt="Thumbnail" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{quote.business}</span>
                        <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded border border-slate-200 font-mono">
                          {quote.id}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 text-[11px] text-slate-400">
                        <span>Lead: {quote.clientName}</span>
                        <span>•</span>
                        <span>Spec: {quote.material}</span>
                        <span>•</span>
                        <span>{quote.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 w-full sm:w-auto">
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-amber-50 text-amber-600 border border-amber-200/60">
                      {quote.status}
                    </span>
                    <span className="text-sm font-black text-slate-950 font-mono">${quote.estimatedCost} <span className="text-[10px] text-slate-400 font-normal">Est</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Admin Panel Metrics */}
        {activeTab === 'admin' && (
          <div className="max-w-6xl mx-auto px-6 mt-8 space-y-6 animate-fadeIn">
            <div className="border-b border-slate-200 pb-4">
              <h1 className="text-xl font-bold text-slate-900">Admin KPI Dashboard</h1>
              <p className="text-xs text-slate-500">Review consumer AI renders, spatial approval pipelines, and active valuation leads.</p>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1 shadow-sm">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Active Leads</span>
                <span className="block text-2xl font-black text-slate-950">124</span>
                <span className="text-[10px] text-emerald-600 font-bold">+14% vs last week</span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1 shadow-sm">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Avg Quote turnaround</span>
                <span className="block text-2xl font-black text-slate-950">4.2 Hrs</span>
                <span className="text-[10px] text-emerald-600 font-bold">Down by 1.1 hours</span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1 shadow-sm">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Conversion rate</span>
                <span className="block text-2xl font-black text-slate-950">42.8%</span>
                <span className="text-[10px] text-indigo-600 font-bold">Design to active quote</span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1 shadow-sm">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">System AI usage</span>
                <span className="block text-2xl font-black text-slate-950">924 Renders</span>
                <span className="text-[10px] text-slate-400 font-bold">99.8% API uptime</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              
              {/* Materials Graph (Inline SVGs/HTML elements) */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Material Volume Shares</h3>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Neon Flex Tube LED</span>
                      <span className="font-bold">45% of orders</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>3D LED Channel Letters</span>
                      <span className="font-bold">30% of orders</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-slate-800 h-full rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Illuminated Acrylic Boxes</span>
                      <span className="font-bold">15% of orders</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent designs table */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Recent Design submissions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100">
                    <div>
                      <span className="font-bold block text-slate-800">Aura Cafe Facade Setup</span>
                      <span className="text-[10px] text-slate-400">Map match: Cafe Front scenery</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-600 border border-amber-200 text-[10px] font-bold">Review Pending</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold block text-slate-800">Luxe Boutique Overdoor Board</span>
                      <span className="text-[10px] text-slate-400">Map match: Storefront scenery</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] font-bold">Approved</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Structured Modal for Quotes */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm font-black text-slate-900">Request Physical Valuation</h3>
                <p className="text-[11px] text-slate-400">Our physical fabrication engineers will inspect structural wind-load parameters.</p>
              </div>
              <button 
                type="button"
                onClick={() => setShowQuoteModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleQuoteSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] text-slate-500 font-bold mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Sarah Jenkins"
                  value={quoteFormName}
                  onChange={(e) => setQuoteFormName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-500 font-bold mb-1">Contact Phone</label>
                <input 
                  type="text" 
                  required
                  placeholder="+91 9845 2211"
                  value={quoteFormPhone}
                  onChange={(e) => setQuoteFormPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 outline-none"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-[11px] space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span>Signboard Material:</span>
                  <span className="text-slate-800 font-bold">{selectedMaterial.name}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Estimate Base:</span>
                  <span className="text-slate-800 font-bold">${selectedMaterial.basePrice}/sqft</span>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowQuoteModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold"
                >
                  Submit Quote Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {}
      {previewImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 p-4 sm:p-6 backdrop-blur-md animate-fadeIn" onClick={() => setPreviewImage(null)}>
          <div className="relative max-w-5xl max-h-[90vh] w-full flex justify-center" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button"
              className="absolute -top-12 right-0 sm:-right-12 text-white/70 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full w-10 h-10 flex items-center justify-center transition-colors shadow-xl"
              onClick={() => setPreviewImage(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <img src={previewImage} alt="AI Design Preview" className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain border border-slate-700" />
            <button 
              type="button"
              onClick={() => handleDownload(previewImage, "XLora_AI_Generated_Mockup")}
              className="absolute bottom-4 right-4 sm:-right-16 sm:bottom-0 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold shadow-lg transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              <span className="hidden sm:inline">Download</span>
            </button>
          </div>
        </div>
      )}

      {/* Footer element */}
      <footer className="bg-white border-t border-slate-100 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">X</div>
            <span className="text-xs font-black text-slate-900">XLora.ai</span>
          </div>
          <p className="text-[11px] text-slate-400">© 2026 XLora Visual Solutions. Automated spatial layout vector mapping. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
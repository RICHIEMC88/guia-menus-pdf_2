import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Clock3,
  Download,
  Heart,
  MapPin,
  Search,
  ShoppingBag,
  Star,
  Settings,
  Plus,
  Trash2,
} from 'lucide-react';
import { categoriesData, citiesData, restaurantsData, Restaurant, MenuItem } from './data/menu';
import { PDFModal } from './components/PDFModal';
import { GuideModal } from './components/GuideModal';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [selectedCity, setSelectedCity] = useState('Guadalajara');
  const [showCityMenu, setShowCityMenu] = useState(false);
  const [isPDFModalOpen, setIsPDFModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  // Estados para el Módulo de Socios
  const [isPartnerMode, setIsPartnerMode] = useState(false);
  const [partnerRestaurant, setPartnerRestaurant] = useState<Restaurant | null>(null);
  const [localRestaurants, setLocalRestaurants] = useState<Restaurant[]>(restaurantsData);

  const filteredRestaurants = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    let results = localRestaurants;

    if (term) {
      results = results.filter(
        (restaurant) =>
          restaurant.city.toLowerCase().includes(term) ||
          restaurant.name.toLowerCase().includes(term) ||
          restaurant.categories.some((category) => category.toLowerCase().includes(term)) ||
          restaurant.menu.some(
            (item) =>
              item.name.toLowerCase().includes(term) ||
              item.description.toLowerCase().includes(term),
          ),
      );
    } else {
      results = results.filter((restaurant) => restaurant.city === selectedCity);
    }

    if (activeCategory !== 'All') {
      results = results.filter((restaurant) => restaurant.categories.includes(activeCategory));
    }

    return results;
  }, [activeCategory, searchTerm, selectedCity, localRestaurants]);

  const openRestaurant = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setSelectedRestaurant(null);
    setIsPDFModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Funciones del Dashboard de Socios
  const updateRestaurantInfo = (field: keyof Restaurant, value: any) => {
    if (!partnerRestaurant) return;
    const updated = { ...partnerRestaurant, [field]: value };
    setPartnerRestaurant(updated);
    
    // Sincronizar con la lista global local
    setLocalRestaurants(prev => prev.map(r => r.id === partnerRestaurant.id ? updated : r));
  };

  const updateMenuItem = (itemId: number, field: keyof MenuItem, value: any) => {
    if (!partnerRestaurant) return;
    const updatedMenu = partnerRestaurant.menu.map(item => 
      item.id === itemId ? { ...item, [field]: value } : item
    );
    const updated = { ...partnerRestaurant, menu: updatedMenu };
    setPartnerRestaurant(updated);
    setLocalRestaurants(prev => prev.map(r => r.id === partnerRestaurant.id ? updated : r));
  };

  const addMenuItem = () => {
    if (!partnerRestaurant) return;
    const newItem: MenuItem = {
      id: Date.now(),
      name: "Nuevo Platillo",
      description: "Descripción del platillo",
      price: 0,
      category: partnerRestaurant.categories[0] || "General",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80"
    };
    const updated = { ...partnerRestaurant, menu: [...partnerRestaurant.menu, newItem] };
    setPartnerRestaurant(updated);
    setLocalRestaurants(prev => prev.map(r => r.id === partnerRestaurant.id ? updated : r));
  };

  // VISTA DE SOCIO (DASHBOARD)
  if (isPartnerMode) {
    return (
      <div className="min-h-screen bg-[#0f1012] text-white p-4 sm:p-10 font-sans">
        <div className="max-w-5xl mx-auto">
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-4xl font-black tracking-tighter">Panel de <span className="text-[#06C167]">Socio</span></h1>
              <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest mt-1">Gestiona tu restaurante y genera tus PDF</p>
            </div>
            <button 
              onClick={() => { setIsPartnerMode(false); setPartnerRestaurant(null); }}
              className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition"
            >
              <ArrowLeft size={24} />
            </button>
          </header>

          {!partnerRestaurant ? (
            <div className="grid gap-6 md:grid-cols-2">
              {localRestaurants.map(r => (
                <button 
                  key={r.id} 
                  onClick={() => setPartnerRestaurant(r)}
                  className="bg-zinc-900 border border-zinc-800 p-6 rounded-[32px] text-left hover:border-[#FF441F] transition group"
                >
                  <h3 className="text-2xl font-black group-hover:text-[#FF441F]">{r.name}</h3>
                  <p className="text-zinc-500 text-sm">{r.city} • {r.categories.join(', ')}</p>
                  <div className="mt-4 flex items-center gap-2 text-[#06C167] font-black text-xs uppercase tracking-widest">
                    <Settings size={14} /> Editar Información
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Sección Info Básica */}
              <section className="bg-zinc-900 rounded-[40px] p-8 border border-zinc-800">
                <div className="flex justify-between items-center mb-8">
                   <h2 className="text-2xl font-black">Información General</h2>
                   <div className="bg-[#06C167] text-black px-4 py-1 rounded-full text-[10px] font-black uppercase">Activo</div>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-4">Nombre del Restaurante</label>
                    <input 
                      type="text" 
                      value={partnerRestaurant.name}
                      onChange={(e) => updateRestaurantInfo('name', e.target.value)}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 focus:border-[#FF441F] outline-none font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest ml-4">Ciudad</label>
                    <select 
                      value={partnerRestaurant.city}
                      onChange={(e) => updateRestaurantInfo('city', e.target.value)}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 focus:border-[#FF441F] outline-none font-bold appearance-none"
                    >
                      {citiesData.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <button 
                  onClick={() => { setSelectedRestaurant(partnerRestaurant); setIsPDFModalOpen(true); }}
                  className="mt-8 w-full bg-gradient-to-r from-[#FF441F] to-[#FF9D00] text-white py-5 rounded-[24px] font-black text-lg shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 hover:scale-[1.02] transition active:scale-95"
                >
                  <Download size={24} /> GENERAR MENÚ PDF ACTUALIZADO
                </button>
              </section>

              {/* Sección Menú */}
              <section className="space-y-6">
                <div className="flex justify-between items-end px-4">
                   <h2 className="text-3xl font-black">Tu Menú</h2>
                   <button 
                    onClick={addMenuItem}
                    className="bg-[#06C167] text-white p-3 rounded-full hover:scale-110 transition"
                   >
                     <Plus size={24} />
                   </button>
                </div>

                <div className="grid gap-4">
                  {partnerRestaurant.menu.map(item => (
                    <div key={item.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-[32px] flex flex-col md:flex-row gap-6">
                      <div className="flex-1 space-y-4">
                        <input 
                          type="text" 
                          value={item.name}
                          onChange={(e) => updateMenuItem(item.id, 'name', e.target.value)}
                          className="bg-transparent text-2xl font-black outline-none border-b border-zinc-800 focus:border-[#FF441F] w-full"
                          placeholder="Nombre del plato"
                        />
                        <textarea 
                          value={item.description}
                          onChange={(e) => updateMenuItem(item.id, 'description', e.target.value)}
                          className="bg-transparent text-zinc-400 text-sm outline-none w-full resize-none h-12"
                          placeholder="Descripción"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">$</span>
                          <input 
                            type="number" 
                            value={item.price}
                            onChange={(e) => updateMenuItem(item.id, 'price', parseFloat(e.target.value))}
                            className="bg-zinc-800 border border-zinc-700 rounded-2xl pl-8 pr-4 py-4 w-32 font-black outline-none"
                          />
                        </div>
                        <button 
                          className="p-4 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition"
                          onClick={() => {
                            const updated = { ...partnerRestaurant, menu: partnerRestaurant.menu.filter(m => m.id !== item.id) };
                            setPartnerRestaurant(updated);
                            setLocalRestaurants(prev => prev.map(r => r.id === partnerRestaurant.id ? updated : r));
                          }}
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
        
        {/* Modal de PDF persistente para Socios */}
        {selectedRestaurant && (
           <PDFModal
            isOpen={isPDFModalOpen}
            onClose={() => setIsPDFModalOpen(false)}
            items={selectedRestaurant.menu}
            restaurantName={selectedRestaurant.name}
          />
        )}
      </div>
    );
  }

  // VISTA DE USUARIO (RESTAURANTE SELECCIONADO)
  if (selectedRestaurant) {
    const categoriesInMenu = Array.from(new Set(selectedRestaurant.menu.map((item) => item.category)));

    return (
      <div className="min-h-screen bg-[#fff4ef] text-[#161616]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[32px] border border-black/10 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.14)]">
            <div className="flex items-center justify-between border-b border-black/10 bg-gradient-to-r from-[#ff441f] via-[#ff7a00] to-[#ffb000] px-5 py-4 text-white sm:px-8">
              <button
                onClick={goBack}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white shadow-sm backdrop-blur transition hover:scale-105"
              >
                <ArrowLeft size={22} />
              </button>

              <div className="text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-white/80">Restaurant View</p>
                <h1 className="text-lg font-black sm:text-xl">{selectedRestaurant.name}</h1>
              </div>

              <button
                onClick={() => setIsPDFModalOpen(true)}
                className="flex items-center gap-2 rounded-full bg-black px-4 py-3 text-sm font-black text-white shadow-lg transition hover:bg-[#202020]"
              >
                <Download size={16} />
                PDF
              </button>
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="p-5 sm:p-8">
                <div className="relative mb-6 overflow-hidden rounded-[28px]">
                  <img src={selectedRestaurant.image} alt={selectedRestaurant.name} className="h-[320px] w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="mb-3 inline-flex items-center rounded-full bg-[#06c167] px-3 py-1 text-xs font-black text-white shadow-lg">
                      {selectedRestaurant.city}
                    </div>
                    <h2 className="text-4xl font-black sm:text-5xl tracking-tighter">{selectedRestaurant.name}</h2>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-bold text-white/90">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur">
                        <Star size={14} className="fill-[#ffb000] text-[#ffb000]" />
                        {selectedRestaurant.rating}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur">
                        <Clock3 size={14} />
                        {selectedRestaurant.deliveryTime}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
                  {categoriesInMenu.map((category) => (
                    <a
                      key={category}
                      href={`#${category.replace(/\s+/g, '-').toLowerCase()}`}
                      className="whitespace-nowrap rounded-full border border-[#ff441f]/20 bg-[#fff4ef] px-4 py-2 text-sm font-black text-[#ff441f] transition hover:bg-[#ff441f] hover:text-white"
                    >
                      {category}
                    </a>
                  ))}
                </div>

                <div className="space-y-8">
                  {categoriesInMenu.map((category) => (
                    <section key={category} id={category.replace(/\s+/g, '-').toLowerCase()}>
                      <div className="mb-4 flex items-center gap-3">
                        <div className="h-9 w-2 rounded-full bg-[#06c167]" />
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#ff441f]">Sección</p>
                          <h3 className="text-2xl font-black text-[#201e1b] tracking-tight">{category}</h3>
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        {selectedRestaurant.menu
                          .filter((item) => item.category === category)
                          .map((item) => (
                            <article key={item.id} className="flex gap-4 rounded-[24px] border border-black/5 bg-[#fffdf9] p-4 shadow-sm hover:shadow-lg transition-all">
                              <div className="flex-1">
                                <h4 className="mb-2 text-lg font-black leading-tight tracking-tight">{item.name}</h4>
                                <p className="mb-3 text-sm leading-relaxed text-[#6f6a63] font-medium">{item.description}</p>
                                <span className="inline-flex rounded-full bg-gradient-to-r from-[#ff441f] to-[#ffb000] px-3 py-1 text-sm font-black text-white">
                                  ${item.price.toFixed(2)}
                                </span>
                              </div>
                              <img src={item.image} alt={item.name} className="h-28 w-28 rounded-[20px] object-cover" />
                            </article>
                          ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>

              <aside className="border-t border-black/10 bg-[#fffaf6] p-5 lg:border-l lg:border-t-0 sm:p-8">
                <div className="sticky top-6 space-y-6">
                  <div className="rounded-[28px] bg-gradient-to-br from-[#ff441f] via-[#ff7a00] to-[#ffb000] p-6 text-white shadow-xl shadow-orange-500/20">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">Quick Actions</p>
                    <h3 className="mt-3 text-3xl font-black leading-none tracking-tight">Explora<br />el menú</h3>
                    <p className="mt-3 text-sm text-white/90 font-medium">Descarga el PDF, comparte o revisa platos populares.</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <button onClick={() => setIsPDFModalOpen(true)} className="rounded-full bg-black px-4 py-2 text-sm font-black text-white transition hover:bg-[#242424]">Descargar PDF</button>
                      <button className="rounded-full border-2 border-white/40 px-4 py-2 text-sm font-bold text-white transition">Guardar</button>
                    </div>
                  </div>

                  <div className="rounded-[28px] bg-white p-5 shadow-sm border border-black/5">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff441f]">Detalles</p>
                    <div className="space-y-3 text-sm text-[#4b4640] font-bold">
                      <div className="flex items-center justify-between rounded-2xl bg-[#fff4ef] px-4 py-3"><span>Ciudad</span><span>{selectedRestaurant.city}</span></div>
                      <div className="flex items-center justify-between rounded-2xl bg-[#effbf4] px-4 py-3"><span>Tarifa DiDi</span><span className="text-[#06c167]">${selectedRestaurant.deliveryFee.toFixed(2)}</span></div>
                      <div className="flex items-center justify-between rounded-2xl bg-[#fff4ef] px-4 py-3"><span>Tiempo</span><span className="text-[#ff441f]">{selectedRestaurant.deliveryTime}</span></div>
                    </div>
                  </div>

                  <div className="rounded-[28px] bg-black p-5 text-white">
                    <p className="mb-3 text-[10px] font-black uppercase tracking-[0.3em] text-[#06c167]">Especialidades</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedRestaurant.categories.map((category) => (
                        <span key={category} className="rounded-full bg-[#06c167] px-3 py-2 text-xs font-black uppercase tracking-wide text-white">{category}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
        <PDFModal isOpen={isPDFModalOpen} onClose={() => setIsPDFModalOpen(false)} items={selectedRestaurant.menu} restaurantName={selectedRestaurant.name} />
        <GuideModal 
          isOpen={isGuideModalOpen} 
          onClose={() => setIsGuideModalOpen(false)} 
          restaurants={filteredRestaurants} 
          cityName={selectedCity} 
        />
      </div>
    );
  }

  // VISTA HOME (PAGINA PRINCIPAL)
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fff4ef] text-[#171513]">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,68,31,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(6,193,103,0.16),_transparent_34%),linear-gradient(135deg,_#fff4ef_0%,_#fffaf3_45%,_#f2fff7_100%)]" />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-[#ff441f]/10 bg-white/90 px-5 py-4 shadow-[0_20px_60px_rgba(255,68,31,0.1)] backdrop-blur-xl z-[100] relative">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff441f] to-[#ffb000] text-white shadow-lg shadow-orange-500/25">
              <ShoppingBag size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#ff441f]">Rappi + DiDi + Uber Eats</p>
              <h1 className="text-2xl font-black tracking-tight sm:text-3xl text-black">Sabor Local</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative z-[110]">
              <button
                onClick={() => setShowCityMenu((prev) => !prev)}
                className="flex items-center gap-3 rounded-full bg-black px-4 py-3.5 text-sm font-black text-white shadow-xl shadow-black/20 transition hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                <MapPin size={18} className="text-[#06c167]" />
                <span className="min-w-[80px] text-left">{selectedCity}</span>
                <ChevronDown size={16} className={`transition-transform duration-300 ${showCityMenu ? 'rotate-180' : ''}`} />
              </button>

              {showCityMenu && (
                <>
                  <div className="fixed inset-0 z-40 bg-black/5 backdrop-blur-sm" onClick={() => setShowCityMenu(false)} />
                  <div className="absolute right-0 sm:left-0 sm:right-auto z-50 mt-3 w-64 max-h-[70vh] overflow-y-auto no-scrollbar rounded-[32px] border border-black/5 bg-white p-2 shadow-[0_40px_100px_rgba(0,0,0,0.25)] animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-3 border-b border-gray-50 mb-1">
                       <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Selecciona tu ciudad</p>
                    </div>
                    {citiesData.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setSearchTerm('');
                          setActiveCategory('All');
                          setShowCityMenu(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-2xl px-5 py-4 text-left text-sm font-black transition-all mb-1 last:mb-0 ${
                          city === selectedCity 
                            ? 'bg-gradient-to-r from-[#ff441f] to-[#ffb000] text-white shadow-lg' 
                            : 'text-[#24211d] hover:bg-[#fff4ef] hover:translate-x-1'
                        }`}
                      >
                        {city}
                        {city === selectedCity && <div className="h-2 w-2 rounded-full bg-white animate-pulse" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            
            <button 
              onClick={() => setIsPartnerMode(true)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#06C167] text-white shadow-lg hover:scale-105 transition"
              title="Acceso Miembros Restauranteros"
            >
              <Settings size={20} />
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-4xl relative z-10">
          <div className="relative rounded-[40px] border border-[#ff441f]/10 bg-white p-4 shadow-[0_35px_80px_rgba(255,68,31,0.14)] sm:p-8">
            <div className="absolute right-6 top-6 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#06c167]" />
              <span className="h-3 w-3 rounded-full bg-[#ffb000]" />
              <span className="h-3 w-12 rounded-full bg-[#ff441f]" />
            </div>

            <div className="rounded-[28px] bg-gradient-to-br from-[#ff441f] to-[#ffb000] px-6 pb-8 pt-7 text-white shadow-xl shadow-orange-500/20 relative overflow-hidden mb-8">
              <div className="absolute top-0 right-0 p-4 opacity-10"><MapPin size={120} /></div>
              <div className="mb-4 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em] text-white/90 bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur">
                <span>Restaurantes en {selectedCity}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <h2 className="text-5xl font-black leading-none tracking-tight sm:text-6xl drop-shadow-sm">Sabor Local</h2>
                  <p className="mt-4 max-w-md text-sm text-white/95 font-bold leading-relaxed">Descubre, edita y descarga tu guía de comida en PDF.</p>
                </div>
                <button 
                  onClick={() => setIsGuideModalOpen(true)}
                  className="bg-black text-white px-6 py-4 rounded-[20px] font-black text-xs uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3 hover:scale-105 transition active:scale-95"
                >
                  <Download size={18} /> Descargar Guía {selectedCity}
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[26px] border border-[#ff441f]/10 bg-white p-3 shadow-[0_16px_40px_rgba(255,68,31,0.10)]">
                <div className="flex items-center gap-3 rounded-full border border-[#ff441f]/10 bg-[#fff4ef] px-4 py-4 focus-within:border-[#ff441f]/40 transition-all">
                  <Search size={22} className="text-[#ff441f]" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Busca tu antojo..."
                    className="w-full bg-transparent text-base font-black text-black outline-none placeholder:text-[#ff441f]/50"
                  />
                </div>
              </div>

              <div className="overflow-x-auto no-scrollbar">
                <div className="flex gap-2.5 pb-2 px-1">
                  <button
                    onClick={() => setActiveCategory('All')}
                    className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[10px] font-black uppercase tracking-wider transition-all shadow-sm ${
                      activeCategory === 'All' ? 'bg-black text-white scale-105' : 'bg-white text-zinc-600 border border-zinc-100 hover:bg-[#fff4ef]'
                    }`}
                  >🔥 Top</button>
                  {categoriesData.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[10px] font-black uppercase tracking-wider transition-all shadow-sm ${
                        activeCategory === category.name ? 'bg-[#ff441f] text-white scale-105' : 'bg-white text-zinc-600 border border-zinc-100 hover:bg-[#fff4ef]'
                      }`}
                    >{category.name}</button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6">
                {filteredRestaurants.length > 0 ? (
                  filteredRestaurants.map((restaurant, index) => (
                    <article
                      key={restaurant.id}
                      onClick={() => openRestaurant(restaurant)}
                      className="group cursor-pointer rounded-[35px] border border-black/5 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(255,68,31,0.12)] active:scale-95 duration-300"
                    >
                      <div className="flex flex-col sm:flex-row gap-6">
                        <div className="relative flex-shrink-0 mx-auto sm:mx-0">
                           <img src={restaurant.image} alt={restaurant.name} className={`h-36 w-36 object-cover shadow-lg ${index % 2 === 0 ? 'rounded-full ring-4 ring-[#ff441f]/10' : 'rounded-[32px] ring-4 ring-[#06c167]/10'}`} />
                        </div>

                        <div className="min-w-0 flex-1 py-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-3xl font-black leading-none tracking-tighter text-black group-hover:text-[#ff441f] transition-colors">{restaurant.name}</h3>
                              <p className="mt-2 text-xs font-black uppercase tracking-[0.2em] text-[#ff441f]">{restaurant.city} • {restaurant.deliveryTime}</p>
                            </div>
                            <button className="rounded-full bg-[#fff4ef] p-3 text-[#ff441f] transition group-hover:bg-[#ff441f] group-hover:text-white shadow-sm"><Heart size={18} className="fill-current" /></button>
                          </div>
                          <p className="mt-4 line-clamp-2 text-[15px] font-bold leading-relaxed text-zinc-500">{restaurant.menu[0]?.description || 'Los mejores sabores en tu ciudad.'}</p>
                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-[#effbf4] px-4 py-2 text-[11px] font-black uppercase tracking-wider text-[#06c167] shadow-sm border border-[#06c167]/10">Eats {restaurant.rating} ★</span>
                            <button className="ml-auto rounded-full bg-gradient-to-r from-[#ff441f] to-[#ffb000] px-6 py-2.5 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-lg transition hover:scale-105 active:scale-95">Ver Menú</button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="rounded-[40px] bg-white p-16 text-center shadow-sm border border-dashed border-[#ff441f]/20">
                    <div className="mx-auto w-20 h-20 bg-[#fff4ef] rounded-full flex items-center justify-center text-[#ff441f] mb-6"><Search size={40} /></div>
                    <h3 className="text-2xl font-black text-black">Sin resultados</h3>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      <footer className="bg-black text-white py-10 px-8 text-center mt-20">
         <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-4">Partner Dashboard</p>
         <button 
          onClick={() => setIsPartnerMode(true)}
          className="bg-zinc-900 border border-zinc-800 px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#06C167] hover:text-black transition"
         >
           Acceso para Miembros Restauranteros
         </button>
      </footer>

      <GuideModal 
        isOpen={isGuideModalOpen} 
        onClose={() => setIsGuideModalOpen(false)} 
        restaurants={filteredRestaurants} 
        cityName={selectedCity} 
      />
    </div>
  );
}

export default App;

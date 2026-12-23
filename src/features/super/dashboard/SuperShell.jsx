import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Menu, RotateCw, X } from 'lucide-react';
import LatidoLogo from '../../../components/branding/LatidoLogo';
import HardButton from '../../../components/ui/HardButton';

const MOBILE_NAV_LABELS = { negocios: 'Negocios', kits: 'Kits', alta: 'Alta', planes: 'Planes' };

export default function SuperShell({
  navItems,
  currentNav,
  view,
  profileName,
  rowsCount,
  pendingKitsCount,
  loading,
  canCreateBusiness,
  onSelectView,
  onReload,
  onSignOut,
  children
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSelect(id) {
    setMenuOpen(false);
    onSelectView(id);
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-full flex flex-col lg:flex-row bg-paper-dim">
      {/* Sidebar Escritorio / Notebook (lg+) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 shrink-0 bg-ink text-paper sticky top-0 h-[100dvh] border-r-2 border-ink select-none">
        <div className="p-5 border-b border-paper/15">
          <LatidoLogo variant="dark" fontSize={20} symWidth={34} />
          <div className="mt-3 flex items-center gap-2">
            <span className="bg-amber text-ink font-mono font-bold text-[10px] px-1.5 py-0.5 uppercase tracking-wider">
              Super Admin
            </span>
            <span className="font-mono text-xs text-paper/75 truncate">{profileName}</span>
          </div>
        </div>

        <nav className="dark-scroll flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Menú de plataforma">
          {navItems.map(item => {
            const Icon = item.icon;
            const selected = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={selected ? 'page' : undefined}
                className={`group relative w-full flex items-center justify-between gap-2 px-3.5 py-3 text-left font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors overflow-hidden ${selected
                  ? 'text-paper font-bold'
                  : 'text-paper/70 hover:text-paper hover:bg-paper/5'
                  }`}
              >
                {selected && (
                  <motion.span
                    layoutId="super-sidebar-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-paper/10 border-l-[3px] border-l-amber pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5 min-w-0 transition-transform duration-150 group-hover:translate-x-0.5">
                  <Icon
                    size={16}
                    className={`shrink-0 transition-transform duration-150 ${selected ? 'text-amber scale-105' : 'text-paper/60 group-hover:text-paper'}`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'negocios' && !loading && (
                  <span className="relative z-10 font-mono text-[10px] px-1.5 py-0.5 bg-paper/15 text-paper shrink-0">
                    {rowsCount}
                  </span>
                )}
                {item.id === 'kits' && !loading && pendingKitsCount > 0 && (
                  <span className="relative z-10 font-mono text-[10px] font-bold px-1.5 py-0.5 bg-amber text-ink shrink-0">
                    {pendingKitsCount} pend.
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-paper/15 space-y-3">
          <p className="font-mono text-[10px] text-paper/55 leading-relaxed">
            Ley 25.326: sin acceso a comentarios ni contactos de clientes finales.
          </p>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full py-2 px-3 border border-paper/25 font-mono text-[11px] uppercase tracking-wider text-paper/80 hover:text-paper hover:bg-alert-red/20 hover:border-alert-red/70 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut size={13} /> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Header Móvil y Tablet (<lg) */}
      <header className="lg:hidden bg-ink text-paper sticky top-0 z-40 border-b border-ink pt-[env(safe-area-inset-top)]">
        <div className="px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <LatidoLogo variant="dark" fontSize={17} symWidth={28} />
            <span className="bg-amber text-ink font-mono font-bold text-[9.5px] px-1.5 py-0.5 uppercase shrink-0">
              Super Admin
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onReload}
              disabled={loading}
              aria-label="Actualizar datos"
              title="Actualizar datos"
              className="p-2 border border-paper/25 text-paper hover:bg-paper/10 transition-colors cursor-pointer disabled:opacity-40"
            >
              <RotateCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(v => !v)}
              aria-expanded={menuOpen}
              aria-label="Menú"
              className="p-2 border border-paper/25 text-paper hover:bg-paper/10 transition-colors cursor-pointer shrink-0"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="overflow-hidden border-t border-paper/15 bg-ink"
            >
              <div className="px-4 pb-4 pt-2.5 space-y-2.5">
                <div className="font-mono text-xs text-paper/75">Conectado como {profileName}</div>
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); onSignOut(); }}
                  className="w-full py-2.5 px-3 border border-paper/30 hover:border-alert-red/70 hover:bg-alert-red/20 transition-colors font-mono text-xs uppercase tracking-wider text-paper flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut size={14} /> Cerrar sesión
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <nav className="bg-paper-dim text-ink border-b-[1.5px] border-line-gray px-1 sm:px-4 grid grid-cols-4 sm:flex sm:gap-1 sm:overflow-x-auto no-scrollbar overscroll-x-contain">
          {navItems.map(item => {
            const Icon = item.icon;
            const selected = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 px-1 sm:py-3 sm:px-3 font-mono font-bold text-[9.5px] sm:text-[11px] uppercase tracking-wide sm:tracking-wider flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap min-w-0 cursor-pointer transition-colors ${selected ? 'text-ink' : 'text-muted hover:text-ink'}`}
              >
                {selected && (
                  <motion.span
                    layoutId="super-mobile-tab-indicator"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-teal pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                <Icon size={14} className={selected ? 'text-teal' : 'text-muted'} />
                <span className="sm:hidden truncate max-w-full">{MOBILE_NAV_LABELS[item.id] || item.label}</span>
                <span className="hidden sm:inline">{item.label}</span>
                {item.id === 'kits' && !loading && pendingKitsCount > 0 && (
                  <span className="absolute top-1 right-1 sm:static bg-amber text-ink font-mono text-[9.5px] font-bold px-1.5 py-0.5 leading-none">
                    {pendingKitsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Contenido principal */}
      <div className="flex-1 min-w-0 flex flex-col bg-paper">
        <div className="hidden lg:flex items-center justify-between gap-4 px-8 py-4 border-b border-line-gray bg-paper-dim/50">
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight">{currentNav.label}</h1>
            <p className="font-mono text-xs text-muted mt-0.5">{currentNav.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <HardButton size="sm" variant="secondary" onClick={onReload} disabled={loading}>
              <RotateCw size={13} className={loading ? 'animate-spin' : ''} /> Actualizar
            </HardButton>
            {view !== 'alta' && (
              <HardButton size="sm" variant="teal" onClick={() => onSelectView('alta')} disabled={!canCreateBusiness}>
                + Nuevo negocio
              </HardButton>
            )}
          </div>
        </div>

        <main className="flex-1 w-full min-w-0 p-3.5 sm:p-6 lg:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}

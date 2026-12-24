import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { PROJECTS } from './constants';
import Header from './components/Header';
import AboutStatsBento from './components/AboutStatsBento';
import FilterPanel from './components/FilterPanel';
import LinkCard from './components/LinkCard';
import TermsModal from './components/TermsModal';
import PrivacyModal from './components/PrivacyModal';
import SocialShareModal from './components/SocialShareModal';
import { Project, SortBy, SortOrder } from './types';
import { parseLocalDate, slugify } from './utils/format';
import { ShieldCheck, Info, ArrowUp, Share2 } from 'lucide-react';

const PROFILE_PICTURE_URL = 'https://ugc.production.linktr.ee/89b33d54-41fc-4708-900c-83ceb1abd15e_1000393391.png?io=true&size=avatar-v3_0';
const avatarSvg = `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#09090b" /><stop offset="100%" stop-color="#06b6d4" /></linearGradient></defs><rect width="128" height="128" fill="#f4f4f5" /><text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-family="Inter, sans-serif" font-size="60" font-weight="bold" fill="url(#avatarGrad)" dy=".06em">EA</text></svg>`;
const avatarFallback = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(avatarSvg)}`;

const VALID_CATEGORIES = new Set(['All', ...PROJECTS.map(p => p.category)]);
const VALID_TAGS = new Set(PROJECTS.flatMap(p => p.tags));
const VALID_AI_TOOLS = new Set(PROJECTS.flatMap(p => p.aiTools ?? []));

const readInitialFilterState = () => {
  if (typeof window === 'undefined') {
    return {
      q: '',
      cat: 'All',
      tags: [] as string[],
      tools: [] as string[],
      sort: 'id' as SortBy,
      order: 'desc' as SortOrder,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get('cat') || 'All';
  const rawSort = params.get('sort');
  const rawOrder = params.get('order');
  const rawTags = params.get('tags');
  const rawTools = params.get('tools');

  return {
    q: (params.get('q') || '').slice(0, 120),
    cat: VALID_CATEGORIES.has(rawCat) ? rawCat : 'All',
    tags: rawTags ? rawTags.split(',').filter(t => VALID_TAGS.has(t)) : [],
    tools: rawTools ? rawTools.split(',').filter(t => VALID_AI_TOOLS.has(t)) : [],
    sort: (rawSort === 'title' || rawSort === 'id' ? rawSort : 'id') as SortBy,
    order: (rawOrder === 'asc' || rawOrder === 'desc' ? rawOrder : 'desc') as SortOrder,
  };
};

// Subsequence fuzzy matcher intended for short structured fields (title, tags, AI tools)
const fuzzyMatch = (query: string, text: string): boolean => {
  const normalizedQuery = query.toLowerCase().replace(/\s/g, '');
  if (normalizedQuery.length < 2) return false;
  const target = text.toLowerCase();
  let qIdx = 0;
  for (let i = 0; i < target.length && qIdx < normalizedQuery.length; i++) {
    if (target[i] === normalizedQuery[qIdx]) {
      qIdx++;
    }
  }
  return qIdx === normalizedQuery.length;
};

const App: React.FC = () => {
  const initial = useMemo(() => readInitialFilterState(), []);
  const [profileImgSrc, setProfileImgSrc] = useState(PROFILE_PICTURE_URL || avatarFallback);
  const [sortBy, setSortBy] = useState<SortBy | null>(initial.sort);
  const [sortOrder, setSortOrder] = useState<SortOrder>(initial.order);
  const [selectedTags, setSelectedTags] = useState<string[]>(initial.tags);
  const [searchTerm, setSearchTerm] = useState(initial.q);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(initial.q);
  const [selectedCategory, setSelectedCategory] = useState<string>(initial.cat);
  const [selectedAiTools, setSelectedAiTools] = useState<string[]>(initial.tools);
  const [isDetailedFiltersOpen, setIsDetailedFiltersOpen] = useState(
    initial.tags.length > 0 || initial.tools.length > 0
  );
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const isAnyModalOpen = isTermsOpen || isPrivacyOpen || isShareOpen;

  const handleProfileImageError = useCallback(() => {
    setProfileImgSrc(prev => (prev === avatarFallback ? prev : avatarFallback));
  }, []);

  // Debounce search input to improve performance
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 200);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchTerm]);

  // Sync active filters & sorting to the URL query string without polluting browser history
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    const trimmed = debouncedSearchTerm.trim();
    if (trimmed) params.set('q', trimmed);
    if (selectedCategory !== 'All') params.set('cat', selectedCategory);
    if (selectedTags.length > 0) params.set('tags', selectedTags.join(','));
    if (selectedAiTools.length > 0) params.set('tools', selectedAiTools.join(','));
    if (sortBy && sortBy !== 'id') params.set('sort', sortBy);
    if (sortOrder !== 'desc') params.set('order', sortOrder);

    const nextQuery = params.toString();
    const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [debouncedSearchTerm, selectedCategory, selectedTags, selectedAiTools, sortBy, sortOrder]);

  // Global "/" shortcut to jump to search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnyModalOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isEditing = tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable;

      if (e.key === '/' && !isEditing) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && target === searchInputRef.current && !searchInputRef.current?.value) {
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnyModalOpen]);

  // Monitor scroll position for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    PROJECTS.forEach(project => project.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags).sort();
  }, []);
  
  const allCategories = useMemo(() => {
    const categories = new Set<string>();
    PROJECTS.forEach(project => categories.add(project.category));
    return ['All', ...Array.from(categories).sort()];
  }, []);

  const allAiTools = useMemo(() => {
    const tools = new Set<string>();
    PROJECTS.forEach(project => {
      if (project.aiTools) {
        project.aiTools.forEach(tool => tools.add(tool));
      }
    });
    return Array.from(tools).sort();
  }, []);

  const handleTagClick = useCallback((tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  }, []);
  
  const handleClearTags = useCallback(() => {
    setSelectedTags([]);
  }, []);

  const handleAiToolClick = useCallback((tool: string) => {
    setSelectedAiTools(prev =>
      prev.includes(tool) ? prev.filter(t => t !== tool) : [...prev, tool]
    );
  }, []);
  
  const handleClearAiTools = useCallback(() => {
    setSelectedAiTools([]);
  }, []);

  const resetAllFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedTags([]);
    setSelectedAiTools([]);
  }, []);

  const handleAiEcosystemStatClick = useCallback(() => {
    setSelectedCategory('All');
    setSelectedTags([]);
    setSearchTerm('');
    setSelectedAiTools(prev => (prev.length === allAiTools.length ? [] : [...allAiTools]));
    scrollToElement('compositions-gallery-container');
  }, [allAiTools]);

  const handleToolsStatClick = useCallback(() => {
    setIsDetailedFiltersOpen(true);
    scrollToElement('filter-panel-container');
  }, []);

  const handleCategoriesStatClick = useCallback(() => {
    resetAllFilters();
    scrollToElement('compositions-gallery-container');
  }, [resetAllFilters]);

  const filteredAndSortedProjects = useMemo(() => {
    // 1. Filter by search term across title, description, category, tags, and AI tools
    const trimmedQuery = debouncedSearchTerm.trim().toLowerCase();
    let result = trimmedQuery === ''
      ? PROJECTS
      : PROJECTS.filter(project => {
          const tokens = trimmedQuery.split(/\s+/).filter(Boolean);
          const aiToolsList = project.aiTools ?? [];
          const combinedText = [
            project.title,
            project.description,
            project.category,
            ...project.tags,
            ...aiToolsList,
          ]
            .join(' ')
            .toLowerCase();

          if (tokens.every(token => combinedText.includes(token))) {
            return true;
          }

          // Fall back to subsequence fuzzy matching only on short structured fields
          if (tokens.length === 1) {
            return (
              fuzzyMatch(tokens[0], project.title) ||
              project.tags.some(tag => fuzzyMatch(tokens[0], tag)) ||
              aiToolsList.some(tool => fuzzyMatch(tokens[0], tool))
            );
          }
          return false;
        });
        
    // 2. Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(project => project.category === selectedCategory);
    }
        
    // 3. Filter by Tags
    if (selectedTags.length > 0) {
      result = result.filter(project => 
        project.tags.some(tag => selectedTags.includes(tag))
      );
    }

    // 4. Filter by AI Tools
    if (selectedAiTools.length > 0) {
      result = result.filter(project => 
        project.aiTools && project.aiTools.some(tool => selectedAiTools.includes(tool))
      );
    }

    // 5. Apply Sorting
    if (sortBy !== null) {
      result = [...result].sort((a, b) => {
        if (sortBy === 'title') {
          return a.title.localeCompare(b.title);
        }
        const dateA = parseLocalDate(a.createdAt)?.getTime() ?? 0;
        const dateB = parseLocalDate(b.createdAt)?.getTime() ?? 0;
        if (dateA !== dateB) return dateA - dateB;
        return a.id - b.id;
      });

      if (sortOrder === 'desc') {
        result.reverse();
      }
    }

    return result;
  }, [sortBy, sortOrder, selectedTags, selectedAiTools, debouncedSearchTerm, selectedCategory]);

  // Group projects by category ONLY if we are viewing 'All' and no other active tag/search filters exist
  const isBrowsingGeneralAll = selectedCategory === 'All' && selectedTags.length === 0 && selectedAiTools.length === 0 && debouncedSearchTerm === '';

  const groupedProjects = useMemo(() => {
    if (!isBrowsingGeneralAll) return null;
    return filteredAndSortedProjects.reduce((acc, project) => {
      const category = project.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(project);
      return acc;
    }, {} as Record<string, Project[]>);
  }, [filteredAndSortedProjects, isBrowsingGeneralAll]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="portfolio-app-root" className="min-h-screen bg-[#fafafa] text-zinc-900 antialiased transition-colors duration-300">
        <a href="#compositions-gallery-container" className="skip-link">
          Skip to compositions
        </a>

        {/* Decorative Grid Wallpaper overlay */}
        <div 
          className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          aria-hidden="true"
        />
        
        {/* Main Container */}
        <main id="main-content" className="relative z-10 container mx-auto px-4 py-12 max-w-7xl flex flex-col items-center">
          {/* Render Header Component */}
          <Header 
            activeProfileImage={profileImgSrc}
            onAvatarError={handleProfileImageError}
            totalCompositions={PROJECTS.length} 
            onOpenShare={() => setIsShareOpen(true)}
          />

          {/* Render Elegant Stats Bento Dashboard */}
          <AboutStatsBento
            activeProfileImage={profileImgSrc}
            onAvatarError={handleProfileImageError}
            projects={PROJECTS}
            onTotalClick={handleCategoriesStatClick}
            onAiEcosystemClick={handleAiEcosystemStatClick}
            onToolsClick={handleToolsStatClick}
            onCategoriesClick={handleCategoriesStatClick}
          />

          {/* Render Ultimate Filter panel */}
          <FilterPanel 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            allCategories={allCategories}
            selectedTags={selectedTags}
            handleTagClick={handleTagClick}
            handleClearTags={handleClearTags}
            allTags={allTags}
            selectedAiTools={selectedAiTools}
            handleAiToolClick={handleAiToolClick}
            handleClearAiTools={handleClearAiTools}
            allAiTools={allAiTools}
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            totalCompositionsCount={filteredAndSortedProjects.length}
            totalAllCompositionsCount={PROJECTS.length}
            searchInputRef={searchInputRef}
            isDetailedFiltersOpen={isDetailedFiltersOpen}
            setIsDetailedFiltersOpen={setIsDetailedFiltersOpen}
          />

          {/* Main Content Layout Container */}
          <div id="compositions-gallery-container" className="w-full max-w-5xl scroll-mt-6">
            {filteredAndSortedProjects.length > 0 ? (
              isBrowsingGeneralAll && groupedProjects ? (
                /* Custom Grouped Layout - Categorized Sections */
                <div className="space-y-16">
                  {Object.keys(groupedProjects).sort().map(category => (
                    <motion.section 
                      key={category}
                      id={`section-category-${slugify(category)}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-8"
                    >
                      {/* Visual Section dividing titles */}
                      <div className="flex items-center gap-4">
                        <h2 className="text-lg sm:text-xl font-extrabold font-display uppercase tracking-widest text-zinc-950 flex-shrink-0 flex items-center gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#06B6D4]" aria-hidden="true" />
                          {category}
                        </h2>
                        <div className="h-[2px] bg-zinc-200 w-full rounded" aria-hidden="true" />
                        <span className="text-xs font-mono font-bold text-zinc-500 bg-white px-2.5 py-1 border border-zinc-200 rounded">
                          {groupedProjects[category].length}
                        </span>
                      </div>
                    {/* Bento Grid layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {groupedProjects[category].map((project, idx) => (
                        <LinkCard 
                          key={project.id} 
                          project={project} 
                          index={idx} 
                          onTagClick={handleTagClick}
                          onAiToolClick={handleAiToolClick}
                        />
                      ))}
                    </div>
                  </motion.section>
                ))}
              </div>
            ) : (
              /* Custom Flat Grid Layout - Useful for Filtering/Search */
              <motion.div 
                id="filtered-compositions-grid"
                layout 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredAndSortedProjects.map((project, idx) => (
                    <LinkCard 
                      key={project.id} 
                      project={project} 
                      index={idx} 
                      onTagClick={handleTagClick}
                      onAiToolClick={handleAiToolClick}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )
          ) : (
            /* No Results fallback state screen */
            <motion.div 
              id="no-compositions-fallback"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 px-6 bg-white rounded-2xl border border-zinc-200 border-dashed"
            >
              <div className="mx-auto h-12 w-12 text-zinc-400 mb-4 flex items-center justify-center bg-zinc-50 rounded-full border border-zinc-100" aria-hidden="true">
                <Info className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 font-display">No compositions match your settings</h3>
              <p className="mt-1 text-sm text-zinc-500 max-w-xs mx-auto">Try resetting or broadening your filter criteria to discover more work.</p>
              <button 
                id="empty-state-reset-btn"
                type="button"
                onClick={resetAllFilters}
                className="mt-5 px-5 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs rounded-xl transition-all shadow-sm"
              >
                Reset All Filters
              </button>
            </motion.div>
          )}
        </div>

        {/* Global Professional Footer */}
        <footer id="app-footer" className="mt-24 pb-12 text-center text-zinc-400 text-xs border-t border-zinc-200 pt-12 w-full max-w-5xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-1">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-bold uppercase tracking-wider text-[10px] text-zinc-500 font-mono">
                COMPOSITION PLATFORM • VERSION 2.5
              </p>
              <p className="text-zinc-500 font-medium">&copy; {new Date().getFullYear()} Elton Arunga. Designed with luxury aesthetics & professional standards.</p>
            </div>
            
            {/* Modal legal and share buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono text-[10px] font-bold">
              <button 
                id="footer-share-btn"
                type="button"
                onClick={() => setIsShareOpen(true)} 
                className="text-zinc-700 hover:text-zinc-950 transition-colors flex items-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 rounded-md border border-zinc-200/60"
              >
                <Share2 className="w-3.5 h-3.5 text-[#0891B2]" aria-hidden="true" /> SHARE CARD
              </button>
              <button 
                id="footer-terms-btn"
                type="button"
                onClick={() => setIsTermsOpen(true)} 
                className="text-zinc-500 hover:text-zinc-950 transition-colors flex items-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 rounded-md border border-zinc-200/60"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> TERMS OF SERVICE
              </button>
              <button 
                id="footer-privacy-btn"
                type="button"
                onClick={() => setIsPrivacyOpen(true)} 
                className="text-zinc-500 hover:text-zinc-950 transition-colors flex items-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 rounded-md border border-zinc-200/60"
              >
                PRIVACY POLICY
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Back to Top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            id="back-to-top-btn"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            title="Back to Top"
            className="fixed bottom-6 right-6 z-40 w-12 h-12 flex items-center justify-center rounded-full bg-zinc-950 text-white shadow-lg hover:bg-zinc-800 hover:scale-105 active:scale-95 transition-all border border-zinc-800 hover:border-[#06B6D4]/50 focus:ring-2 focus:ring-[#06B6D4]"
          >
            <ArrowUp className="w-5 h-5 text-zinc-100" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Render Legal & Share Modals */}
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <SocialShareModal 
        isOpen={isShareOpen} 
        onClose={() => setIsShareOpen(false)} 
        totalCompositions={PROJECTS.length} 
      />
      </div>
    </MotionConfig>
  );
};

export default App;

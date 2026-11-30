import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useCallback, useMemo, useState } from 'react';

// WebP copies live in /art/web (outside public/), so Vite only bundles the ones referenced here; the PNGs in /art are the full-size sources.
// thumb (640px) fills the grid, src (max 1920px) is loaded only when an artwork is opened.
// Move static data outside component to prevent re-creation on every render
const artworks = [
    { id: 1, src: new URL('../art/web/cyberpunk-bedroom.webp', import.meta.url).href, thumb: new URL('../art/web/cyberpunk-bedroom-thumb.webp', import.meta.url).href, title: 'Cyberpunk Bedroom', category: 'Environment' },
    { id: 2, src: new URL('../art/web/assassins-creed-neon.webp', import.meta.url).href, thumb: new URL('../art/web/assassins-creed-neon-thumb.webp', import.meta.url).href, title: 'Assassin\'s Creed Neon', category: 'Wallpaper' },
    { id: 3, src: new URL('../art/web/rainbow6-neon.webp', import.meta.url).href, thumb: new URL('../art/web/rainbow6-neon-thumb.webp', import.meta.url).href, title: 'Rainbow 6 Neon', category: 'Wallpaper' },
    { id: 4, src: new URL('../art/web/skyrim-neon.webp', import.meta.url).href, thumb: new URL('../art/web/skyrim-neon-thumb.webp', import.meta.url).href, title: 'Skyrim Neon', category: 'Wallpaper' },
    { id: 5, src: new URL('../art/web/oblivion-neon.webp', import.meta.url).href, thumb: new URL('../art/web/oblivion-neon-thumb.webp', import.meta.url).href, title: 'Oblivion Neon', category: 'Wallpaper' },
    { id: 6, src: new URL('../art/web/altair.webp', import.meta.url).href, thumb: new URL('../art/web/altair-thumb.webp', import.meta.url).href, title: 'Altair', category: 'Character' },
    { id: 7, src: new URL('../art/web/altair4k.webp', import.meta.url).href, thumb: new URL('../art/web/altair4k-thumb.webp', import.meta.url).href, title: 'Altair 4K', category: 'Character' },
    { id: 8, src: new URL('../art/web/altairknives.webp', import.meta.url).href, thumb: new URL('../art/web/altairknives-thumb.webp', import.meta.url).href, title: 'Altair Knives', category: 'Character' },
    { id: 9, src: new URL('../art/web/tiefighter.webp', import.meta.url).href, thumb: new URL('../art/web/tiefighter-thumb.webp', import.meta.url).href, title: 'Tie Fighter', category: 'Model' },
    { id: 10, src: new URL('../art/web/ubercar.webp', import.meta.url).href, thumb: new URL('../art/web/ubercar-thumb.webp', import.meta.url).href, title: 'Uber Car', category: 'Model' },
    { id: 11, src: new URL('../art/web/ubercarreplica.webp', import.meta.url).href, thumb: new URL('../art/web/ubercarreplica-thumb.webp', import.meta.url).href, title: 'Uber Car Replica', category: 'Model' },
    { id: 12, src: new URL('../art/web/bonfire.webp', import.meta.url).href, thumb: new URL('../art/web/bonfire-thumb.webp', import.meta.url).href, title: 'Bonfire', category: 'Wallpaper' },
    { id: 13, src: new URL('../art/web/zelda.webp', import.meta.url).href, thumb: new URL('../art/web/zelda-thumb.webp', import.meta.url).href, title: 'Zelda', category: 'Wallpaper' },
    { id: 14, src: new URL('../art/web/tai.webp', import.meta.url).href, thumb: new URL('../art/web/tai-thumb.webp', import.meta.url).href, title: 'Tai', category: 'Model' },
    { id: 15, src: new URL('../art/web/render1-200-1080.webp', import.meta.url).href, thumb: new URL('../art/web/render1-200-1080-thumb.webp', import.meta.url).href, title: 'Swedish Stuga', category: 'Environment' },
] as const;

const categories = ['All', 'Environment', 'Wallpaper', 'Character', 'Model'] as const;

const ArtworkCard = memo(({ artwork, onClick }: { artwork: typeof artworks[number]; onClick: () => void }) => (
    <div
        onClick={onClick}
        className="group cursor-pointer relative overflow-hidden"
        style={{ willChange: 'transform' }}
    >
        {/* Neon Border Effect */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-foreground transition-all duration-300 z-20 pointer-events-none group-hover:shadow-[0_0_30px_color-mix(in_oklch,var(--foreground)_60%,transparent),inset_0_0_30px_color-mix(in_oklch,var(--foreground)_10%,transparent)]" style={{ willChange: 'border-color, box-shadow' }}></div>
        
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-foreground/50 z-10 group-hover:w-6 group-hover:h-6 transition-all duration-300"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-foreground/50 z-10 group-hover:w-6 group-hover:h-6 transition-all duration-300"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-foreground/50 z-10 group-hover:w-6 group-hover:h-6 transition-all duration-300"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-foreground/50 z-10 group-hover:w-6 group-hover:h-6 transition-all duration-300"></div>

        <div className="relative aspect-[4/3] bg-black/50">
            <img
                src={artwork.thumb}
                alt={artwork.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover:brightness-100 transition duration-300"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent z-10">
            <p className="text-foreground/80 font-mono text-xs uppercase tracking-widest mb-1">
                {artwork.category}
            </p>
            <h3 className="text-foreground font-bold text-lg">{artwork.title}</h3>
        </div>
    </div>
));

ArtworkCard.displayName = 'ArtworkCard';

const Art: React.FC = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [filter, setFilter] = useState<string>('All');

    const filteredArtworks = useMemo(
        () => filter === 'All' ? artworks : artworks.filter(art => art.category === filter),
        [filter]
    );

    const selectedArtwork = useMemo(
        () => artworks.find(art => art.id === selectedId),
        [selectedId]
    );

    const selectedIndex = useMemo(
        () => filteredArtworks.findIndex(art => art.id === selectedId),
        [filteredArtworks, selectedId]
    );

    const goToPrevious = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedIndex > 0) {
            setSelectedId(filteredArtworks[selectedIndex - 1].id);
        }
    }, [selectedIndex, filteredArtworks]);

    const goToNext = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedIndex < filteredArtworks.length - 1) {
            setSelectedId(filteredArtworks[selectedIndex + 1].id);
        }
    }, [selectedIndex, filteredArtworks]);

    return (
        <section className="py-20 relative">
            {/* Cyberpunk Header */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-16">
                <header className="mb-10">
                    <h2 className="text-4xl md:text-6xl lg:text-8xl font-thin">Blender Showcase</h2>
                </header>

                {/* Category Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-3 mt-8"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-6 py-2 border-2 transition-all duration-300 font-mono text-sm uppercase tracking-wider ${
                                filter === category
                                    ? 'border-foreground bg-foreground/20 text-foreground shadow-[0_0_15px_color-mix(in_oklch,var(--foreground)_50%,transparent)]'
                                    : 'border-foreground/30 text-foreground/70 hover:border-foreground/60 hover:text-foreground hover:shadow-[0_0_10px_color-mix(in_oklch,var(--foreground)_30%,transparent)]'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>
            </div>

            {/* Art Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArtworks.map((artwork, index) => (
                    <motion.div
                        key={artwork.id}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                        viewport={{ once: true, margin: "100px" }}
                    >
                        <ArtworkCard 
                            artwork={artwork}
                            onClick={() => setSelectedId(artwork.id)}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Modal for expanded view */}
            <AnimatePresence mode="wait">
                {selectedId && selectedArtwork && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/90 z-50"
                            onClick={() => setSelectedId(null)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-8 md:inset-16 z-50 flex items-center justify-center pointer-events-none"
                        >
                            <div className="relative max-w-6xl w-full h-full pointer-events-auto">
                                {/* Glowing Border */}
                                <div className="absolute inset-0 border-4 border-foreground shadow-[0_0_50px_color-mix(in_oklch,var(--foreground)_80%,transparent)]"></div>
                                
                                <div className="relative w-full h-full">
                                    <img
                                        src={selectedArtwork.src}
                                        alt={selectedArtwork.title}
                                        className="absolute inset-0 w-full h-full object-contain"
                                        fetchPriority="high"
                                    />
                                </div>

                                {/* Close Button */}
                                <button
                                    className="absolute -top-6 -right-6 w-16 h-16 bg-foreground border-2 border-foreground text-background font-bold text-4xl hover:scale-110 transition-transform duration-200"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedId(null);
                                    }}
                                >
                                    ×
                                </button>

                                {/* Navigation Buttons */}
                                {selectedIndex > 0 && (
                                    <button
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-foreground/90 border-2 border-foreground text-background font-bold text-3xl hover:scale-110 transition-transform duration-200 shadow-[0_0_20px_color-mix(in_oklch,var(--foreground)_50%,transparent)]"
                                        onClick={goToPrevious}
                                    >
                                        ‹
                                    </button>
                                )}
                                {selectedIndex < filteredArtworks.length - 1 && (
                                    <button
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-foreground/90 border-2 border-foreground text-background font-bold text-3xl hover:scale-110 transition-transform duration-200 shadow-[0_0_20px_color-mix(in_oklch,var(--foreground)_50%,transparent)]"
                                        onClick={goToNext}
                                    >
                                        ›
                                    </button>
                                )}

                                {/* Title Bar */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/80 border-t-2 border-foreground">
                                    <p className="text-foreground/80 font-mono text-sm uppercase tracking-widest mb-2">
                                        {selectedArtwork.category}
                                    </p>
                                    <h3 className="text-foreground font-bold text-2xl">
                                        {selectedArtwork.title}
                                    </h3>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>


        </section>
    );
};

export default Art;
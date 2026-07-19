/**
 * CanvasVerse asset catalogue. Local `image` paths are the production contract:
 * replace an image at that filename when a final AI render arrives. `fallbackImage`
 * is only used by the interface while a local render is not yet present.
 */
const ASSET_ROOT = 'public/images';

const coverFallbacks = {
  landscape: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=88',
  portrait: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1600&q=88',
  fantasy: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=88',
  anime: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1600&q=88',
  architecture: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=88',
  wildlife: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1600&q=88',
  abstract: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?auto=format&fit=crop&w=1600&q=88',
  watercolor: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=88',
  'oil-painting': 'https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?auto=format&fit=crop&w=1600&q=88',
  ink: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=88',
  sketch: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1600&q=88',
  cyberpunk: 'https://images.unsplash.com/photo-1519608487953-e999c86e7452?auto=format&fit=crop&w=1600&q=88',
  'sci-fi': 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=88',
  mythology: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=88',
  nature: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=88'
};

const artists = [
  ['Mara Voss', 'A Berlin-based image poet building quiet myths from light and memory.', 'Luminous surrealism', 'Germany'],
  ['Arjun Mehta', 'An architect-turned-artist who gives impossible cities an intimate human scale.', 'Future architecture', 'India'],
  ['Sora Minami', 'A visual storyteller collecting fleeting weather, folklore, and soft neon.', 'Anime atmospheres', 'Japan'],
  ['Elio Moreau', 'A former conservator exploring how classical paint can remember the future.', 'AI oil painting', 'France'],
  ['Nia Okafor', 'A color researcher whose maximalist compositions begin as improvised music.', 'Abstract expression', 'Nigeria'],
  ['Luca Bellini', 'A wandering observer of ancient rooms and their imagined next lives.', 'Cinematic architecture', 'Italy'],
  ['Tala Reyes', 'A naturalist and technologist translating wilderness into digital folklore.', 'Wildlife and nature', 'Philippines'],
  ['Freya Lind', 'A northern dreamer drawing mythology into the present tense.', 'Nordic fantasy', 'Sweden'],
  ['Kenji Ito', 'An ink painter studying absence, movement, and a single deliberate mark.', 'Contemporary ink', 'Japan'],
  ['Amina Rahal', 'A portrait artist finding untold histories in imagined faces.', 'Editorial portraiture', 'Morocco'],
  ['Iris Chen', 'A signal chaser who makes speculative worlds feel almost touchable.', 'Science fiction', 'Taiwan'],
  ['Mateo Silva', 'A cartographer of magical landscapes and gravity-defying places.', 'Epic fantasy', 'Brazil'],
  ['Anika Bose', 'A watercolorist reconstructing childhood memories in translucent layers.', 'Watercolor', 'India'],
  ['Theo Grant', 'A draughtsman fascinated by imperfect machines and old city rhythms.', 'Graphite sketching', 'United Kingdom'],
  ['Zuri Adeyemi', 'A visual artist connecting ancestral stories with bold digital ritual.', 'Mythic symbolism', 'Ghana'],
  ['Clara Weiss', 'A painter of weather, stillness, and the architecture of rural life.', 'Landscape oil', 'Austria'],
  ['Rin Kagawa', 'A nocturnal designer whose streets glow with small acts of tenderness.', 'Cyberpunk scenes', 'Japan'],
  ['Noah Bennett', 'A field photographer making impossible ecosystems feel convincingly alive.', 'Biomorphic worlds', 'Canada'],
  ['Yara Haddad', 'A collector of symbols, ruins, and stories that refuse to end.', 'Classical mythology', 'Lebanon'],
  ['Milo Hart', 'An experimental image-maker turning raw data into generous color.', 'Generative abstraction', 'United States']
].map(([name, biography, specialization, country], index) => ({
  id: `artist-${String(index + 1).padStart(2, '0')}`,
  name, biography, specialization, country,
  website: `https://canvasverse.example/artists/${name.toLowerCase().replaceAll(' ', '-')}`,
  instagram: `@${name.toLowerCase().replaceAll(' ', '').replaceAll('ä', 'a')}`,
  followers: `${[124, 88, 217, 156, 92, 134, 76, 181, 109, 143, 196, 73, 115, 64, 128, 101, 230, 86, 157, 119][index]}k`,
  portfolio: `${9 + (index % 8)} selected works`,
  avatar: `${ASSET_ROOT}/artists/artist-${String(index + 1).padStart(2, '0')}.jpg`,
  avatarFallback: `https://api.dicebear.com/9.x/lorelei/svg?seed=${encodeURIComponent(name)}&backgroundType=gradientLinear&radius=50`
}));

const collectionSpecs = [
  {
    slug: 'landscape', name: 'Landscape', short: 'Places that make the breath slow down.', accent: '#d49c63', model: 'OpenAI GPT Image 2', style: 'Cinematic landscape painting', colors: ['Ochre', 'Pine', 'Sky blue'],
    coverPrompt: 'A breathtaking alpine valley with rivers, waterfalls, pine forests, snow mountains, sunrise, painted in rich oil brush strokes, cinematic realism.',
    works: [['Golden Sunrise Valley', 'A peaceful valley filled with wildflowers and waterfalls at sunrise.'], ['Autumn Reflection', 'Orange maple forest reflecting into a crystal lake.'], ['Frozen Peaks', 'Snow-covered Himalayan mountains beneath the Milky Way.'], ['Hidden Waterfall', 'Dense rainforest with a secret waterfall and mist.'], ['Lavender Dreams', 'Purple lavender fields beneath dramatic evening skies.']]
  },
  {
    slug: 'portrait', name: 'Portrait', short: 'Faces with a past you can almost remember.', accent: '#ba715b', model: 'OpenAI GPT Image 2', style: 'Renaissance portraiture', colors: ['Burgundy', 'Gold', 'Ivory'],
    coverPrompt: 'Elegant renaissance portrait of a mysterious woman with dramatic lighting, painterly realism.',
    works: [['Queen of Light', 'A regal figure framed by a halo of fractured afternoon light.'], ['Silent Musician', 'A cellist pausing in a candlelit room before the first note.'], ['The Old Storyteller', 'A weathered face carries the warmth of a hundred remembered tales.'], ['Golden Eyes', 'A close portrait where amber eyes hold a strange, solar glow.'], ['Lady of Autumn', 'A poised woman wears a crown of copper leaves and late-season light.']]
  },
  {
    slug: 'fantasy', name: 'Fantasy', short: 'Kingdoms beyond the border of sleep.', accent: '#8665c9', model: 'OpenAI GPT Image 2', style: 'Epic fantasy painting', colors: ['Amethyst', 'Cloud white', 'Gold'],
    coverPrompt: 'Ancient floating kingdom above clouds, dragons, castles, waterfalls, magical forests, cinematic fantasy painting.',
    works: [['Floating Kingdom', 'An ancient citadel hovers above an endless ocean of clouds.'], ["Dragon's Throne", 'A dragon guards a volcanic throne beneath a red eclipse.'], ['Forest of Magic', 'Luminous spirits gather where the old forest becomes a cathedral.'], ['Crystal Castle', 'A palace of ice and crystal catches the first light of dawn.'], ['Moon Guardian', 'A solitary sentinel watches the moon rise over a silver valley.']]
  },
  {
    slug: 'anime', name: 'Anime', short: 'Small moments, made electric.', accent: '#ee8bb7', model: 'OpenAI GPT Image 2', style: 'Cinematic anime illustration', colors: ['Sakura pink', 'Ink blue', 'Lantern gold'],
    coverPrompt: 'Japanese cherry blossom street, glowing lanterns, anime masterpiece, vibrant colors.',
    works: [['Cherry Blossom Morning', 'A quiet school street wakes under a drifting canopy of petals.'], ['Rainy Tokyo', 'Neon signs fracture across wet pavement in the last train hour.'], ['Spirit Festival', 'Paper lanterns guide friendly spirits through a summer festival.'], ['Moon Shrine', 'A young guardian finds an old shrine glowing beneath the full moon.'], ['Sky Adventure', 'Friends sail through a bright sea of clouds aboard a patched airship.']]
  },
  {
    slug: 'architecture', name: 'Architecture', short: 'Built spaces for impossible afternoons.', accent: '#bc8d57', model: 'OpenAI GPT Image 2', style: 'Painterly architecture', colors: ['Sandstone', 'Sage', 'Warm white'],
    coverPrompt: 'Beautiful European palace at golden hour, painterly architecture.',
    works: [['Royal Palace', 'A sunlit palace opens onto gardens designed for a vanished dynasty.'], ['Ancient Library', 'Light climbs ladders and manuscripts inside a library with no end.'], ['Italian Courtyard', 'Lemon trees and worn stone meet around a fountain at noon.'], ['Glass Cathedral', 'A crystalline sanctuary reflects a sky full of quiet weather.'], ['Hidden Castle', 'A forgotten fortress emerges from mist above a green ravine.']]
  },
  {
    slug: 'wildlife', name: 'Wildlife', short: 'The wild, seen with fresh reverence.', accent: '#738c58', model: 'OpenAI GPT Image 2', style: 'Painterly wildlife', colors: ['Jungle green', 'Amber', 'Mist gray'],
    coverPrompt: 'Majestic tiger walking through misty rainforest with glowing sunlight.',
    works: [['King of the Jungle', 'A tiger moves silently through a rainforest lit by shafts of gold.'], ['Snow Leopard', 'A snow leopard rests in wind-carved Himalayan blue.'], ['Golden Eagle', 'A golden eagle breaks through mountain fog over a deep valley.'], ['Ocean Giant', 'A whale and its calf drift through a field of underwater light.'], ['Elephant Kingdom', 'Elephants cross an ancient savanna before the first monsoon rain.']]
  },
  {
    slug: 'abstract', name: 'Abstract', short: 'Color freed from the work of naming.', accent: '#e15d77', model: 'OpenAI GPT Image 2', style: 'Expressive abstract painting', colors: ['Coral', 'Cobalt', 'Tangerine'],
    coverPrompt: 'Flowing colorful paint explosions, liquid ink, expressive brush movement.',
    works: [['Color Symphony', 'A crescendo of pigment moves like music across the canvas.'], ['Liquid Dreams', 'Translucent color pools fold into each other without a horizon.'], ['Infinity', 'A continuous ribbon of blue and gold describes an impossible loop.'], ['Harmony', 'Soft forms find balance in a bright field of deliberate calm.'], ['Chaos', 'Paint erupts, collides, and discovers its own strange order.']]
  },
  {
    slug: 'watercolor', name: 'Watercolor', short: 'The beauty of letting edges wander.', accent: '#a89bd3', model: 'OpenAI GPT Image 2', style: 'Dreamy watercolor', colors: ['Lavender', 'Blush', 'Mist blue'],
    coverPrompt: 'Soft watercolor flowers, birds, mountains, dreamy pastel atmosphere.',
    works: [['Spring Garden', 'Loose petals and birdsong fill a garden after a spring shower.'], ['Blue River', 'A river winds through blue hills in transparent washes.'], ['Cherry Blossoms', 'Blossoms drift over a bridge in a soft, unhurried wind.'], ['Peaceful Cottage', 'A small cottage rests at the edge of a wildflower field.'], ['Morning Fog', 'Mountains dissolve gently into layers of pale morning fog.']]
  },
  {
    slug: 'oil-painting', name: 'Oil Painting', short: 'Old masters, new skies.', accent: '#9e744c', model: 'OpenAI GPT Image 2', style: 'Classical oil painting', colors: ['Umber', 'Wheat', 'Storm blue'],
    coverPrompt: 'Traditional oil-painted countryside village with dramatic sky.',
    works: [['Village Morning', 'A village rises slowly beneath a sky painted in pearl and peach.'], ['Old Harbor', 'Fishing boats wait in a harbor where time appears to stand still.'], ['Golden Wheat', 'Wheat bends under a low amber sun at the close of summer.'], ['Storm Over Hills', 'A dramatic front rolls over green hills and a lone stone house.'], ['Quiet Evening', 'Last light settles over a lane with a single lit window.']]
  },
  {
    slug: 'ink', name: 'Ink', short: 'A whole world in one decisive gesture.', accent: '#5a626c', model: 'OpenAI GPT Image 2', style: 'Japanese ink wash', colors: ['Sumi black', 'Rice paper', 'Slate'],
    coverPrompt: 'Japanese ink wash landscape with mountains and mist.',
    works: [['Mountain Silence', 'A lone ridge appears and disappears inside a sea of brushwork.'], ['Samurai Journey', 'A traveler crosses a rain-darkened bridge with a single lantern.'], ['Zen Forest', 'Tall pines leave quiet vertical marks against the winter mist.'], ['Black Bamboo', 'Bamboo bends in a wind expressed by one generous line.'], ['Temple Mist', 'A small temple recedes into a mountainous wash of gray.']]
  },
  {
    slug: 'sketch', name: 'Sketch', short: 'The first line still holds the most magic.', accent: '#8b8790', model: 'OpenAI GPT Image 2', style: 'Detailed graphite drawing', colors: ['Graphite', 'Paper', 'Silver'],
    coverPrompt: 'Detailed graphite drawing of an old European city.',
    works: [['Old Clock Tower', 'A tower’s worn face records another quiet city morning.'], ['Steam Engine', 'A lovingly observed locomotive breathes into a field of pencil smoke.'], ['Victorian Street', 'Shopfronts and rain puddles turn a street into a period memory.'], ['Forest Cabin', 'A small timber cabin appears among densely hatched pines.'], ['Ancient Bridge', 'A stone bridge crosses a gorge in meticulous graphite detail.']]
  },
  {
    slug: 'cyberpunk', name: 'Cyberpunk', short: 'Tomorrow, reflected in rain.', accent: '#cb4eac', model: 'OpenAI GPT Image 2', style: 'Neon cinematic sci-fi', colors: ['Neon pink', 'Electric cyan', 'Night'],
    coverPrompt: 'Neon futuristic Tokyo street with holographic billboards and rain.',
    works: [['Neon City', 'A dense vertical city glows through violet rain and moving steam.'], ['Midnight Market', 'Street cooks and androids trade stories at a midnight food market.'], ['Cyber Samurai', 'A lone protector waits beneath a flickering station sign.'], ['Sky Highway', 'Traffic streams between towers on an elevated, luminous highway.'], ['Future Skyline', 'An impossible skyline rises behind the last storm of the day.']]
  },
  {
    slug: 'sci-fi', name: 'Sci-Fi', short: 'Plausible futures with room to dream.', accent: '#5d83bd', model: 'OpenAI GPT Image 2', style: 'Science-fiction concept art', colors: ['Orbital blue', 'Chrome', 'Star white'],
    coverPrompt: 'Massive futuristic space city orbiting Earth.',
    works: [['Mars Colony', 'Dome habitats glow red against a vast Martian dust horizon.'], ['Orbital Station', 'A ring station catches sunlight high above an ocean planet.'], ['Alien Ocean', 'Bioluminescent creatures rise from an ocean beneath twin moons.'], ['Quantum Portal', 'An experimental portal bends a laboratory into impossible geometry.'], ['Galactic Capital', 'A sprawling interstellar capital wakes under several alien suns.']]
  },
  {
    slug: 'mythology', name: 'Mythology', short: 'The oldest stories, retold in light.', accent: '#ae8151', model: 'OpenAI GPT Image 2', style: 'Mythological epic painting', colors: ['Marble', 'Sun gold', 'Aegean blue'],
    coverPrompt: 'Greek gods overlooking Olympus in dramatic lighting.',
    works: [["Poseidon's Wrath", 'The sea god rises from a storm of cobalt water and lightning.'], ['Olympus', 'The gods gather above the clouds in the first light of creation.'], ['Phoenix Rising', 'A phoenix rebuilds itself from a field of slow-burning embers.'], ['Valkyrie', 'A winged rider crosses the northern sky over a silent battlefield.'], ['Guardian Griffin', 'A griffin keeps watch over a temple carved into a cliff.']]
  },
  {
    slug: 'nature', name: 'Nature', short: 'Earth, made briefly more mysterious.', accent: '#598c72', model: 'OpenAI GPT Image 2', style: 'Enchanted natural realism', colors: ['Emerald', 'Moss', 'Sunbeam'],
    coverPrompt: 'Enchanted forest with glowing mushrooms and magical deer.',
    works: [['Morning Forest', 'Sunbeams enter an old forest where every leaf feels awake.'], ['Blooming Meadow', 'A meadow turns to color beneath a sky full of migrating birds.'], ['Emerald Lake', 'Still green water reflects a world of cliffs and conifers.'], ['Desert Bloom', 'Wildflowers transform a desert basin after a rare rain.'], ['Hidden Cave', 'A cave glows from within, opening onto an underground river.']]
  }
];

function enrichCategory(spec, categoryIndex) {
  const artistOffset = (categoryIndex * 3) % artists.length;
  const artworks = spec.works.map(([title, description], artworkIndex) => {
    const artist = artists[(artistOffset + artworkIndex) % artists.length];
    const position = String(artworkIndex + 1).padStart(2, '0');
    return {
      id: `${spec.slug}-${position}`, title, description, artist: artist.name, artistId: artist.id,
      category: spec.name, categorySlug: spec.slug, style: spec.style, model: spec.model,
      prompt: `${description} ${spec.coverPrompt} ${spec.style.toLowerCase()}, museum-quality digital artwork, refined composition, richly detailed, no text, no logo, no watermark.`,
      image: `${ASSET_ROOT}/artworks/${spec.slug}/${spec.slug}-${position}.jpg`, fallbackImage: coverFallbacks[spec.slug],
      resolution: '3072 × 2048 px', dominantColors: spec.colors, estimatedGenerationTime: `${28 + categoryIndex * 2 + artworkIndex * 3}s`,
      creationDate: `2026-${String((categoryIndex % 6) + 1).padStart(2, '0')}-${String(6 + artworkIndex * 4).padStart(2, '0')}`,
      likes: 820 + categoryIndex * 97 + artworkIndex * 133, views: 5400 + categoryIndex * 613 + artworkIndex * 776, bookmarks: 120 + categoryIndex * 23 + artworkIndex * 31,
      shortStory: `${title} began as a question about what ${spec.name.toLowerCase()} can make us feel when the familiar slips just out of reach. ${artist.name} built the scene in layered passes, balancing atmosphere with a moment of stillness.`,
      tags: [spec.name, spec.style.split(' ')[0], spec.colors[0], artworkIndex % 2 ? 'Atmospheric' : 'Collector pick']
    };
  });
  return {
    id: spec.slug, name: spec.name, short: spec.short, accent: spec.accent, coverPrompt: spec.coverPrompt,
    image: `${ASSET_ROOT}/categories/${spec.slug}-cover.jpg`, fallbackImage: coverFallbacks[spec.slug], artworks
  };
}

export const categories = collectionSpecs.map(enrichCategory);
export const artworks = categories.flatMap((category) => category.artworks);
export { artists };

export const exhibitions = [
  ['dream-worlds', 'Dream Worlds', 'Five artists turn dream logic into places you can almost enter.', ['fantasy-01', 'anime-03', 'nature-05'], 'When a world refuses realism, it can tell the emotional truth more clearly.'],
  ['future-renaissance', 'Future Renaissance', 'Classical material, algorithmic imagination, and a luminous new humanism.', ['portrait-01', 'architecture-04', 'sci-fi-05'], 'A renaissance is not a style; it is a decision to look closely again.'],
  ['nature-reimagined', 'Nature Reimagined', 'Living systems, wild presences, and ecological futures in full color.', ['wildlife-01', 'landscape-04', 'nature-02'], 'Nature is not the backdrop. It is the oldest artist in the room.'],
  ['masters-of-ai', 'Masters of AI', 'A gathering of distinctive visual voices working at the frontier of generative art.', ['oil-painting-04', 'ink-01', 'abstract-05'], 'Technique is only useful when it makes room for a more personal kind of surprise.'],
  ['colors-of-imagination', 'Colors of Imagination', 'A chromatic journey from translucent hush to unapologetic joy.', ['watercolor-03', 'abstract-01', 'cyberpunk-02'], 'Color is the quickest way into a feeling and the hardest to forget.']
].map(([slug, title, description, artworkIds, curatorNote]) => ({
  id: slug, title, description, curatorNote, featuredArtworks: artworkIds,
  banner: `${ASSET_ROOT}/exhibitions/${slug}.jpg`, fallbackImage: coverFallbacks[slug === 'dream-worlds' ? 'fantasy' : slug === 'future-renaissance' ? 'portrait' : slug === 'nature-reimagined' ? 'nature' : slug === 'masters-of-ai' ? 'oil-painting' : 'abstract']
}));

/** Complete manifest of every filename the application expects in /public/images. */
export const imageAssetManifest = {
  hero: [{ filename: 'hero/hero-background.jpg', prompt: 'A magnificent grand European art museum transformed into a fantasy AI gallery, towering marble columns, enormous arched glass ceiling, floating framed paintings, golden afternoon light through stained glass, magical paint particles, premium painterly realism, 8K.' }],
  categories: categories.map(({ id, image, coverPrompt }) => ({ filename: image.replace(`${ASSET_ROOT}/`, ''), prompt: coverPrompt })),
  artworks: artworks.map(({ image, prompt }) => ({ filename: image.replace(`${ASSET_ROOT}/`, ''), prompt })),
  artists: artists.map(({ avatar, name, specialization }) => ({ filename: avatar.replace(`${ASSET_ROOT}/`, ''), prompt: `Editorial artist portrait of ${name}, a fictional AI artist specializing in ${specialization}, soft gallery light, characterful, no text.` })),
  exhibitions: exhibitions.map(({ banner, title, description }) => ({ filename: banner.replace(`${ASSET_ROOT}/`, ''), prompt: `Cinematic exhibition banner for ${title}. ${description} No text, no logo, no watermark.` })),
  collections: categories.map(({ id, image, coverPrompt }) => ({ filename: `collections/${id}-collection.jpg`, prompt: coverPrompt }))
};

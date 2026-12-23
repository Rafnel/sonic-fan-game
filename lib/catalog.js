// Server-authoritative Black Market Catalog for Sonic 2D Adventure Chao Garden.
// Prices and stat effects are enforced exclusively on the server in Neon Postgres.

export const MAX_CHAO_PER_GARDEN = 8;
export const MAX_RINGS_PER_RUN = 240; // Emerald Hill Zone max level rings + monitors

export const CATALOG = [
    // --- CHAO EGGS ---
    {
        id: 'egg_normal',
        category: 'egg',
        name: 'Normal Chao Egg',
        price: 50,
        variant: 'normal',
        description: 'Classic sky-blue spotted Chao egg. Rub or pet to hatch!'
    },
    {
        id: 'egg_twotone_blue',
        category: 'egg',
        name: 'Sky Two-Tone Egg',
        price: 90,
        variant: 'twotone_blue',
        description: 'Ocean-gradient Chao with turquoise tips and bright eyes.'
    },
    {
        id: 'egg_twotone_pink',
        category: 'egg',
        name: 'Sakura Pink Egg',
        price: 110,
        variant: 'twotone_pink',
        description: 'Rosy pastel Chao prized in the SA2B Black Market.'
    },
    {
        id: 'egg_shiny_gold',
        category: 'egg',
        name: 'Shiny Gold Egg',
        price: 200,
        variant: 'shiny_gold',
        description: 'Rare sparkling golden Chao with radiant shimmer.'
    },
    {
        id: 'egg_jewel_emerald',
        category: 'egg',
        name: 'Chaos Emerald Egg',
        price: 260,
        variant: 'jewel_emerald',
        description: 'Crystalline green Jewel Chao pulsing with Chaos energy.'
    },

    // --- FRUITS & CHAOS DRIVES ---
    {
        id: 'fruit_garden',
        category: 'fruit',
        name: 'Chao Garden Fruit',
        price: 10,
        effects: { stamina: 5, hunger: 35, happiness: 6 },
        description: 'Sweet tropical garden fruit. Restores fullness & boosts Stamina.'
    },
    {
        id: 'fruit_swim',
        category: 'fruit',
        name: 'Sea Berry (Swim)',
        price: 20,
        effects: { swim: 8, stamina: 2, hunger: 25, happiness: 5 },
        description: 'Blue watery berry. Raises Swim so your Chao splashes & glides!'
    },
    {
        id: 'fruit_fly',
        category: 'fruit',
        name: 'Cloud Plum (Fly)',
        price: 20,
        effects: { fly: 8, stamina: 2, hunger: 25, happiness: 5 },
        description: 'Fluffy purple plum. Raises Fly so your Chao flutters in the air!'
    },
    {
        id: 'fruit_run',
        category: 'fruit',
        name: 'Speed Melon (Run)',
        price: 20,
        effects: { run: 8, stamina: 2, hunger: 25, happiness: 5 },
        description: 'Crisp green melon. Raises Run so your Chao toddles & dashes!'
    },
    {
        id: 'fruit_power',
        category: 'fruit',
        name: 'Power Peach (Power)',
        price: 20,
        effects: { power: 8, stamina: 2, hunger: 25, happiness: 5 },
        description: 'Fiery red peach. Boosts Power and energy!'
    },
    {
        id: 'fruit_hero',
        category: 'fruit',
        name: 'Hero Fruit',
        price: 40,
        effects: { alignment: 22, stamina: 4, hunger: 30, happiness: 10 },
        description: 'Radiant golden fruit that guides your Chao toward Hero evolution (Halo!).'
    },
    {
        id: 'fruit_dark',
        category: 'fruit',
        name: 'Dark Fruit',
        price: 40,
        effects: { alignment: -22, stamina: 4, hunger: 30, happiness: 10 },
        description: 'Mysterious spiky berry that guides your Chao toward Dark evolution!'
    },
    {
        id: 'fruit_chaos_drive',
        category: 'fruit',
        name: 'Super Chaos Drive',
        price: 65,
        effects: { swim: 6, fly: 6, run: 6, power: 6, stamina: 6, hunger: 20, happiness: 12 },
        description: 'Pure G.U.N. Chaos Drive energy — boosts ALL 5 Chao stats at once!'
    },

    // --- WEARABLE HATS ---
    {
        id: 'hat_eggshell',
        category: 'hat',
        hatKey: 'eggshell',
        name: 'Eggshell Hat',
        price: 35,
        description: 'Classic SA2B cracked eggshell cap for your Chao to wear.'
    },
    {
        id: 'hat_cap',
        category: 'hat',
        hatKey: 'cap',
        name: 'Red Sports Cap',
        price: 45,
        description: 'Cool crimson arcade cap for speedy little Chao.'
    },
    {
        id: 'hat_bow',
        category: 'hat',
        hatKey: 'bow',
        name: 'Starlight Bow',
        price: 55,
        description: 'Cute pink ribbon bow with golden center.'
    },
    {
        id: 'hat_pumpkin',
        category: 'hat',
        hatKey: 'pumpkin',
        name: 'Pumpkin Hat',
        price: 75,
        description: 'Iconic SA2B Pumpkin Hill jack-o-lantern hat!'
    },
    {
        id: 'hat_crown',
        category: 'hat',
        hatKey: 'crown',
        name: 'Royal Crown',
        price: 140,
        description: 'Jeweled golden crown fit for a Chao Race champion.'
    },

    // --- GARDEN TOYS (Placed permanently in your Chao Garden!) ---
    {
        id: 'toy_ball',
        category: 'toy',
        toyKey: 'ball',
        name: 'Beach Ball',
        price: 40,
        description: 'Bouncy striped ball that Sonic & your Chao can kick around the garden!'
    },
    {
        id: 'toy_duck',
        category: 'toy',
        toyKey: 'duck',
        name: 'Rubber Duck',
        price: 55,
        description: 'Adorable floating ducky bobbing in the Chao Garden pond.'
    },
    {
        id: 'toy_radio',
        category: 'toy',
        toyKey: 'radio',
        name: 'Chao Boombox',
        price: 85,
        description: 'Retro radio that makes nearby Chao dance with musical notes!'
    },
    {
        id: 'toy_tv',
        category: 'toy',
        toyKey: 'tv',
        name: 'Chao Mini TV',
        price: 120,
        description: 'Classic SA2B TV! Chao gather around and watch cartoons together.'
    }
];

export const CATALOG_BY_ID = Object.fromEntries(CATALOG.map(item => [item.id, item]));

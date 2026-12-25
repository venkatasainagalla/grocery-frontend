// Suggestions for the item dropdown: section, then group, then items.
// People can still type anything that is not listed here.
export const CATALOG = {
  'Rice and flours': [
    { value: 'Rice', items: ['Basmati rice', 'Sona masoori rice', 'Ponni rice', 'Kolam rice', 'Idli rice', 'Brown rice', 'Red rice', 'Black rice', 'Jeera rice (short grain)'] },
    { value: 'Flours', items: ['Wheat flour (atta)', 'All-purpose flour (maida)', 'Rice flour', 'Corn flour', 'Maize flour (makki atta)', 'Gram flour (besan)', 'Multigrain atta', 'Ragi flour', 'Jowar flour', 'Bajra flour', 'Sattu', 'Singhara flour', 'Kuttu flour'] },
    { value: 'Rava, flakes and grains', items: ['Semolina (sooji)', 'Idli rava', 'Bansi rava', 'Broken wheat (dalia)', 'Flattened rice (poha)', 'Puffed rice (murmura)', 'Vermicelli (semiya)', 'Sago (sabudana)', 'Oats', 'Foxtail millet', 'Little millet', 'Barnyard millet', 'Quinoa'] },
  ],
  'Dals and pulses': [
    { value: 'Dals', items: ['Toor dal', 'Moong dal', 'Chana dal', 'Masoor dal', 'Urad dal', 'Urad dal (split black)', 'Moong dal (split green)', 'Roasted chana dal'] },
    { value: 'Whole pulses', items: ['Green moong (whole)', 'Black urad (whole)', 'Whole masoor', 'Chickpeas (kabuli chana)', 'Black chickpeas (kala chana)', 'Kidney beans (rajma)', 'Black-eyed peas (lobia)', 'Moth beans (matki)', 'Horse gram (kulthi)', 'Dried green peas', 'Dried white peas', 'Soya chunks'] },
  ],
  Spices: [
    { value: 'Whole spices', items: ['Cloves (laung)', 'Cinnamon (dalchini)', 'Green cardamom (elaichi)', 'Black cardamom', 'Cumin seeds (jeera)', 'Mustard seeds (rai)', 'Fenugreek seeds (methi)', 'Fennel seeds (saunf)', 'Coriander seeds', 'Black pepper (kali mirch)', 'Bay leaf (tej patta)', 'Star anise', 'Nutmeg (jaiphal)', 'Mace (javitri)', 'Carom seeds (ajwain)', 'Nigella seeds (kalonji)', 'Caraway seeds (shahi jeera)', 'Dry red chillies', 'Poppy seeds (khus khus)', 'Sesame seeds (til)', 'Stone flower (dagad phool)', 'Saffron (kesar)'] },
    { value: 'Spice powders', items: ['Turmeric powder (haldi)', 'Red chilli powder', 'Kashmiri chilli powder', 'Coriander powder', 'Cumin powder', 'Black pepper powder', 'Dry ginger powder (sonth)', 'Dry mango powder (amchur)', 'Asafoetida (hing)', 'Cardamom powder'] },
    { value: 'Masala mixes', items: ['Garam masala', 'Sambar powder', 'Rasam powder', 'Chaat masala', 'Biryani masala', 'Chana masala', 'Pav bhaji masala', 'Kitchen king masala', 'Chicken masala', 'Meat masala', 'Fish masala', 'Tea masala'] },
    { value: 'Salt, herbs and souring', items: ['Salt', 'Rock salt (sendha namak)', 'Black salt (kala namak)', 'Tamarind (imli)', 'Kokum', 'Dried fenugreek leaves (kasuri methi)'] },
  ],
  'Oils and liquids': [
    { value: 'Cooking oils', items: ['Sunflower oil', 'Groundnut oil', 'Mustard oil', 'Olive oil', 'Coconut oil', 'Sesame oil (gingelly)', 'Rice bran oil', 'Soybean oil', 'Palm oil', 'Corn oil', 'Canola oil', 'Safflower oil', 'Cottonseed oil', 'Vanaspati'] },
    { value: 'Sauces and vinegar', items: ['Vinegar', 'Soy sauce', 'Tomato ketchup', 'Red chilli sauce', 'Green chilli sauce'] },
    { value: 'Syrups and drinks', items: ['Honey', 'Coconut milk', 'Rose water', 'Rose syrup', 'Fruit juice'] },
  ],
  'Dry groceries': [
    { value: 'Sugar and sweeteners', items: ['Sugar', 'Brown sugar', 'Powdered sugar', 'Jaggery (gur)', 'Palm jaggery', 'Rock sugar (mishri)'] },
    { value: 'Nuts and dried fruit', items: ['Peanuts', 'Cashews (kaju)', 'Almonds (badam)', 'Pistachios (pista)', 'Walnuts (akhrot)', 'Raisins (kishmish)', 'Dates (khajur)', 'Dried figs (anjeer)', 'Dry coconut (copra)', 'Fox nuts (makhana)', 'Flax seeds', 'Chia seeds'] },
    { value: 'Tea, coffee and breakfast', items: ['Tea powder', 'Green tea', 'Coffee powder', 'Instant coffee', 'Malt drink', 'Corn flakes', 'Bread'] },
    { value: 'Snacks and ready to cook', items: ['Papad', 'Pickle (achar)', 'Biscuits', 'Rusk', 'Namkeen', 'Instant noodles', 'Pasta', 'Mixed fruit jam', 'Peanut butter'] },
    { value: 'Baking', items: ['Baking powder', 'Baking soda', 'Yeast', 'Cocoa powder', 'Custard powder', 'Fruit salt (eno)'] },
  ],
  Produce: [
    { value: 'Everyday vegetables', items: ['Onions', 'Tomatoes', 'Potatoes', 'Garlic', 'Ginger', 'Green chillies', 'Lemons', 'Carrots', 'Beans', 'Capsicum', 'Cauliflower', 'Cabbage', 'Green peas', 'Cucumber', 'Beetroot', 'Radish (mooli)', 'Sweet corn', 'Mushrooms'] },
    { value: 'Indian vegetables', items: ['Okra (bhindi)', 'Brinjal (baingan)', 'Bottle gourd (lauki)', 'Bitter gourd (karela)', 'Ridge gourd (turai)', 'Snake gourd', 'Ivy gourd (tindora)', 'Pumpkin (kaddu)', 'Drumstick', 'Cluster beans (gavar)', 'Raw banana', 'Raw mango', 'Yam (suran)', 'Colocasia (arbi)', 'Sweet potato'] },
    { value: 'Leaves and herbs', items: ['Coriander leaves', 'Curry leaves', 'Mint leaves (pudina)', 'Spinach (palak)', 'Fenugreek leaves (methi)', 'Amaranth leaves', 'Mustard greens (sarson)', 'Spring onions'] },
    { value: 'Fruit', items: ['Bananas', 'Apples', 'Mangoes', 'Oranges', 'Grapes', 'Pomegranate', 'Papaya', 'Guava', 'Watermelon', 'Pineapple', 'Sapota (chikoo)', 'Custard apple', 'Coconut', 'Amla'] },
  ],
  'Dairy and eggs': [
    { value: 'Milk and curd', items: ['Milk', 'Curd (dahi)', 'Buttermilk (chaas)', 'Fresh cream', 'Milk powder', 'Condensed milk'] },
    { value: 'Butter, ghee and cheese', items: ['Ghee', 'Butter', 'Paneer', 'Cheese slices', 'Cheese block', 'Khoya (mawa)'] },
    { value: 'Eggs', items: ['Eggs', 'Country eggs'] },
  ],
  'Meat and fish': [
    { value: 'Meat', items: ['Chicken', 'Boneless chicken', 'Chicken mince (keema)', 'Mutton', 'Mutton mince (keema)', 'Lamb'] },
    { value: 'Fish and seafood', items: ['Rohu', 'Catla', 'Pomfret', 'Kingfish (surmai)', 'Mackerel (bangda)', 'Sardines', 'Hilsa', 'Prawns', 'Crab', 'Squid', 'Dried fish'] },
  ],
}

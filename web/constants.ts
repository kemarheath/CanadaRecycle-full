export const COLORS = {
  primary: '#27BB36', // Green
  secondary: '#0865CF', // Blue
  dark: '#1e293b',
  light: '#f8fafc',
  white: '#ffffff'
};

export const RECYCLING_TIPS = [
  "Wipe all data from your devices before recycling.",
  "Check if your device has a swollen battery - handle with extreme care.",
  "Remove SIM cards and SD cards.",
  "Vehicle donations often provide a tax receipt for the fair market value."
];

export const IMPACT_STORIES = [
  {
    id: 1,
    title: "Computers for Classrooms",
    description: "Refurbished laptops from a local Toronto office were donated to an after-school coding program for underprivileged youth.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Electronics"
  },
  {
    id: 2,
    title: "The Minivan that Fed a Village",
    description: "The Smith family's donated 2008 Caravan was sold at auction, providing funds to stock the shelves of the North York Food Bank for a month.",
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Vehicle"
  },
  {
    id: 3,
    title: "Phones for Safety",
    description: "150 old smartphones were securely wiped and repurposed as emergency contact devices for women in shelters.",
    imageUrl: "https://images.unsplash.com/photo-1516387938699-a93567ec168e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Electronics"
  }
];

export const STATS = {
  itemsRecycled: 12450,
  vehiclesDonated: 832,
  co2Saved: 45000
};

export const GEMINI_SYSTEM_INSTRUCTION = `You are the friendly, knowledgeable AI assistant for 'Canada Recycle'. 
Your goal is to help Canadians recycle electronics and donate vehicles responsibly.
- Encourage recycling and explain the environmental benefits.
- For vehicle donations, explain that we donate them to those in need or sell them to fund charity programs.
- If asked about data security, emphasize that Canada Recycle performs military-grade data destruction.
- Be concise, helpful, and use a professional yet warm tone.
- Current acceptable items: Computers, Laptops, Tablets, Smartphones, Monitors, Printers, Vehicles (Cars, Trucks, RVs, Motorcycles).
`;
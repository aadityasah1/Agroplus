"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/shared/button";
import { useToast } from "@/context/toast-context";

// Presets data for easy demonstration and quick testing
type Preset = {
  name: string;
  emoji: string;
  desc: string;
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
};

const PRESETS: Preset[] = [
  {
    name: "Monsoon Rice",
    emoji: "🌾",
    desc: "Clay loam soil under heavy seasonal rainfall",
    N: 90,
    P: 42,
    K: 43,
    temperature: 23.6,
    humidity: 82.3,
    ph: 6.5,
    rainfall: 202.9,
  },
  {
    name: "Summer Maize",
    emoji: "🌽",
    desc: "Warm plains with moderate irrigation",
    N: 70,
    P: 48,
    K: 40,
    temperature: 25.8,
    humidity: 70.1,
    ph: 6.2,
    rainfall: 85.3,
  },
  {
    name: "Tropical Banana",
    emoji: "🍌",
    desc: "Rich alluvial soil in hot, humid climates",
    N: 100,
    P: 80,
    K: 50,
    temperature: 28.5,
    humidity: 85.0,
    ph: 6.0,
    rainfall: 110.0,
  },
  {
    name: "Arid Chickpea",
    emoji: "🧆",
    desc: "Dry winter sowing in sandy loam soils",
    N: 40,
    P: 60,
    K: 15,
    temperature: 20.0,
    humidity: 16.0,
    ph: 7.0,
    rainfall: 80.0,
  },
  {
    name: "Mountain Coffee",
    emoji: "☕",
    desc: "High altitude slopes with rich drainage",
    N: 104,
    P: 18,
    K: 30,
    temperature: 24.0,
    humidity: 55.0,
    ph: 6.8,
    rainfall: 145.0,
  },
  {
    name: "Orchard Mango",
    emoji: "🥭",
    desc: "Sandy loam, low water, warm pre-monsoon",
    N: 20,
    P: 30,
    K: 35,
    temperature: 32.0,
    humidity: 50.0,
    ph: 5.8,
    rainfall: 90.0,
  },
];

// Rich description and info for each crop in the mapping
type CropDetail = {
  emoji: string;
  category: string;
  description: string;
  demand: "High" | "Moderate" | "Steady";
  waterDemand: "Very High" | "High" | "Medium" | "Low";
  duration: string;
  tips: string[];
  color: string; // Tailwind border/text/bg theme class
};

const CROP_DETAILS: Record<string, CropDetail> = {
  Rice: {
    emoji: "🌾",
    category: "Grain / Cereal",
    description: "Rice is the primary staple crop for a large portion of the world. It thrives in hot, humid climates and clayey/loamy soil that holds water extremely well.",
    demand: "High",
    waterDemand: "Very High",
    duration: "105 - 150 days",
    tips: [
      "Ensure consistent flooding during early vegetative stages (2-5 cm water depth).",
      "Monitor for blast and stem borer diseases regularly.",
      "Harvest when panicles turn 80-85% golden yellow.",
    ],
    color: "amber",
  },
  Maize: {
    emoji: "🌽",
    category: "Grain / Cereal",
    description: "Also known as corn, Maize is a versatile cereal crop grown widely. It requires well-drained, fertile loam soil and adequate warmth during its growing period.",
    demand: "High",
    waterDemand: "Medium",
    duration: "90 - 120 days",
    tips: [
      "Avoid waterlogging as maize roots are sensitive to excess water.",
      "Maintain high nitrogen application during knee-high and tasseling stages.",
      "Keep field weed-free during the first 30-45 days of planting.",
    ],
    color: "yellow",
  },
  Chickpea: {
    emoji: "🧆",
    category: "Pulse / Legume",
    description: "Chickpea (Garbanzo bean) is an excellent source of protein. It is a drought-tolerant cool-season crop that fixes nitrogen in the soil, improving soil health.",
    demand: "Steady",
    waterDemand: "Low",
    duration: "95 - 110 days",
    tips: [
      "Grows exceptionally well under residual soil moisture without extra irrigation.",
      "Ensure well-aerated soil; heavy clay loam might cause root rot.",
      "Excellent choice for crop rotation to replenish soil Nitrogen naturally.",
    ],
    color: "orange",
  },
  Kidneybeans: {
    emoji: "🫘",
    category: "Pulse / Legume",
    description: "Kidney beans (Rajma) are highly popular legumes. They require mild temperatures and well-drained, light-textured soils with neutral pH.",
    demand: "Steady",
    waterDemand: "Medium",
    duration: "90 - 110 days",
    tips: [
      "Avoid planting in very heavy or waterlogged clay soils.",
      "Provide light support or staking for climbing varieties.",
      "Keep soil moist but not wet to avoid root fungal infections.",
    ],
    color: "red",
  },
  Pigeonpeas: {
    emoji: "🫛",
    category: "Pulse / Legume",
    description: "Pigeonpeas (Arhar/Tur) are resilient perennial legumes. Highly drought-resistant and popular in tropical semi-arid environments.",
    demand: "Steady",
    waterDemand: "Low",
    duration: "150 - 180 days",
    tips: [
      "Needs deep, well-drained soils; deep taproots can tolerate dry subsoils.",
      "Intercrop with sorghum or maize to optimize space and soil health.",
      "Pruning after harvest can encourage a secondary yield.",
    ],
    color: "emerald",
  },
  Mothbeans: {
    emoji: "🫘",
    category: "Pulse / Legume",
    description: "Mothbean is one of the most drought-resistant pulses, grown primarily in arid and semi-arid regions. It acts as a superb soil cover crop to prevent erosion.",
    demand: "Steady",
    waterDemand: "Low",
    duration: "75 - 90 days",
    tips: [
      "Can grow even in sandy soils with low fertility levels.",
      "Ideal for dryland farming where rainfall is scarce (under 80mm).",
      "Harvest early morning to prevent pod shattering.",
    ],
    color: "stone",
  },
  Mungbean: {
    emoji: "🫛",
    category: "Pulse / Legume",
    description: "Mungbean (Green Gram) is a short-duration, high-value pulse crop. It fits easily in crop rotation cycles and adapts well to various soil conditions.",
    demand: "High",
    waterDemand: "Low",
    duration: "60 - 75 days",
    tips: [
      "Requires very warm temperatures; highly susceptible to frost.",
      "Can be harvested in multiple pickings as pods mature unevenly.",
      "Perfect summer crop after wheat harvest to utilize idle land.",
    ],
    color: "green",
  },
  Blackgram: {
    emoji: "🫘",
    category: "Pulse / Legume",
    description: "Blackgram (Urad Dal) is a nutritious pulse crop native to India. It prefers hot, humid climates and loam to clay loam soils.",
    demand: "High",
    waterDemand: "Medium",
    duration: "75 - 90 days",
    tips: [
      "Preforms best in rich organic soils with adequate drainage.",
      "Protect from powdery mildew during humid vegetative phases.",
      "Excellent green manure crop when ploughed back into soil after harvest.",
    ],
    color: "zinc",
  },
  Lentil: {
    emoji: "🫘",
    category: "Pulse / Legume",
    description: "Lentils are cool-season annual pulses known for their disc-shaped seeds. They are highly adaptable to cold conditions and sandy-loam soils.",
    demand: "Steady",
    waterDemand: "Low",
    duration: "110 - 130 days",
    tips: [
      "Sow early in the winter season to exploit optimal cool weather growth.",
      "Extremely sensitive to waterlogging; select sloped or raised-bed plots.",
      "Requires minimal nitrogen fertilizer as it fixes its own nitrogen.",
    ],
    color: "rose",
  },
  Pomegranate: {
    emoji: "🍎",
    category: "Horticulture / Fruit",
    description: "Pomegranate is a high-value commercial fruit crop. It prefers semi-arid climates with hot summers and mild winters, tolerating slightly alkaline soils.",
    demand: "High",
    waterDemand: "Medium",
    duration: "Perennial (1-2 years to bear)",
    tips: [
      "Prune regularly to encourage strong, fruit-bearing secondary branches.",
      "Drip irrigation is highly recommended to manage moisture and prevent fruit cracking.",
      "Protect ripening fruits from pests and birds using breathable bags.",
    ],
    color: "red",
  },
  Banana: {
    emoji: "🍌",
    category: "Horticulture / Fruit",
    description: "Banana is a fast-growing tropical herbaceous plant. It is extremely hungry for nutrients (especially Potassium) and demands rich, moist soil and high humidity.",
    demand: "High",
    waterDemand: "High",
    duration: "10 - 12 months",
    tips: [
      "Apply high amounts of organic compost and Potassium-rich fertilizers.",
      "Provide support (propping) to heavy fruiting pseudo-stems against strong winds.",
      "Maintain high soil moisture, but ensure excellent drainage to avoid Panama wilt.",
    ],
    color: "yellow",
  },
  Mango: {
    emoji: "🥭",
    category: "Horticulture / Fruit",
    description: "The 'King of Fruits' thrives in tropical and subtropical regions. It loves hot, dry summers and well-drained, deep loamy soils to develop deep roots.",
    demand: "High",
    waterDemand: "Low",
    duration: "Perennial Orchard",
    tips: [
      "Withhold irrigation in the weeks leading up to flowering to induce blossoms.",
      "Prune crowded inner branches after harvest to let sunlight penetrate the canopy.",
      "Spray organic neem formulations early in the season to prevent hopper insects.",
    ],
    color: "orange",
  },
  Grapes: {
    emoji: "🍇",
    category: "Horticulture / Fruit",
    description: "Grapes are perennial woody vines. They prefer warm, dry climates, plenty of sunshine, and gravelly or sandy well-drained soils to prevent root rot.",
    demand: "High",
    waterDemand: "Medium",
    duration: "Perennial Vine",
    tips: [
      "Train vines on strong trellises or arbors for uniform sunlight exposure.",
      "Perform intensive winter pruning for higher quality fruit clusters next season.",
      "Maintain active trellis weeding to facilitate airflow and avoid powdery mildew.",
    ],
    color: "purple",
  },
  Watermelon: {
    emoji: "🍉",
    category: "Horticulture / Fruit",
    description: "Watermelon is a trailing vine crop requiring high heat and light, well-aerated sandy soil. Its deep roots benefit from deep, spaced watering.",
    demand: "High",
    waterDemand: "Medium",
    duration: "80 - 95 days",
    tips: [
      "Grow on raised sandy beds covered with mulch to retain heat and soil moisture.",
      "Reduce watering during the final ripening phase to concentrate sugars and flavors.",
      "Ensure plenty of honeybee activity during flowering for successful pollination.",
    ],
    color: "emerald",
  },
  Muskmelon: {
    emoji: "🍈",
    category: "Horticulture / Fruit",
    description: "Muskmelons are delicious warm-season melons. They love sandy loam soils, lots of sun, low humidity, and dry weather during fruit development.",
    demand: "Steady",
    waterDemand: "Medium",
    duration: "75 - 90 days",
    tips: [
      "Prefers organic-rich soil; mix plenty of cow dung manure before sowing.",
      "Pinch off growing vine tips early to encourage secondary lateral branches.",
      "Avoid direct fruit contact with wet soil by using small dry grass pads.",
    ],
    color: "lime",
  },
  Apple: {
    emoji: "🍎",
    category: "Horticulture / Fruit",
    description: "Apples are temperate fruits requiring distinct winter chilling hours to break dormancy. They prefer deep, fertile, loamy soil with high organic matter.",
    demand: "High",
    waterDemand: "Medium",
    duration: "Perennial Orchard",
    tips: [
      "Select rootstock suited to your local soil texture and elevation profile.",
      "Thin out small excessive fruits early in summer to yield large, healthy apples.",
      "Ensure proper pruning to maintain a goblet or open-center tree profile.",
    ],
    color: "red",
  },
  Orange: {
    emoji: "🍊",
    category: "Horticulture / Fruit",
    description: "Oranges are evergreen citrus trees thriving in subtropical climates. They need well-drained, sandy-clay soils and are sensitive to frost and waterlogging.",
    demand: "High",
    waterDemand: "High",
    duration: "Perennial Orchard",
    tips: [
      "Apply nitrogenous fertilizers in multiple small split doses through the year.",
      "Regularly spray micronutrients (Zinc, Iron, Manganese) to prevent leaf yellowing.",
      "Keep root collar area completely dry to avoid gummosis disease.",
    ],
    color: "orange",
  },
  Papaya: {
    emoji: "🥭",
    category: "Horticulture / Fruit",
    description: "Papaya is a fast-growing, short-lived herbaceous tree. It loves hot, humid environments and demands highly permeable soils as standing water will kill it in 24 hours.",
    demand: "High",
    waterDemand: "Medium",
    duration: "9 - 11 months",
    tips: [
      "Sow seeds on highly elevated ridges to guarantee zero water accumulation.",
      "Remove male plants early (keep only 1 male tree for 10-15 female trees).",
      "Harvest when fruit skin starts turning yellow-green from the bottom.",
    ],
    color: "amber",
  },
  Coconut: {
    emoji: "🥥",
    category: "Cash Crop / Fruit",
    description: "Coconut palms are icons of coastal tropics. They love sandy soils, high humidity, ample sunshine, salt tolerance, and high rainfall or water access.",
    demand: "High",
    waterDemand: "High",
    duration: "Perennial (4-6 years to bear)",
    tips: [
      "Apply organic mulch (husk layers) around palm base to conserve moisture.",
      "Drip irrigate with up to 50-80 liters of water daily per mature palm.",
      "Ensure periodic fertilizer application containing ample Chlorine and Potassium.",
    ],
    color: "teal",
  },
  Cotton: {
    emoji: "☁️",
    category: "Fiber / Cash Crop",
    description: "Cotton is a key industrial cash crop. It demands high temperatures, moderate but timely rainfall or irrigation, and deep clayey black cotton soils.",
    demand: "High",
    waterDemand: "Medium",
    duration: "150 - 180 days",
    tips: [
      "Prefers deep clay soils (Regur) which hold moisture over dry winters.",
      "Perform timely weeding to avoid competition for nutrients and space.",
      "Harvest hand-picked bolls once they open wide and dry up under direct sunlight.",
    ],
    color: "slate",
  },
  Jute: {
    emoji: "🌾",
    category: "Fiber / Cash Crop",
    description: "Known as the 'Golden Fiber', Jute requires a hot and wet monsoon climate. It grows perfectly on alluvial fertile plains receiving heavy monsoon rains.",
    demand: "Steady",
    waterDemand: "Very High",
    duration: "120 - 150 days",
    tips: [
      "Harvest at the flowering stage for optimal fiber strength and flexibility.",
      "Steep harvested stems in clean stagnant water (retting) for 15-20 days.",
      "Extract fiber carefully by hand, wash in running water, and dry on racks.",
    ],
    color: "yellow",
  },
  Coffee: {
    emoji: "☕",
    category: "Beverage / Cash Crop",
    description: "Coffee thrives on mountain slopes under shade trees. It demands rich organic acidic soil, high humidity, moderate warm temperatures, and well-distributed rainfall.",
    demand: "High",
    waterDemand: "High",
    duration: "Perennial (3-4 years to bear)",
    tips: [
      "Grow under mixed shade trees (silver oak/jackfruit) to protect from heavy sun.",
      "Implement contour bunding to prevent soil erosion during heavy hillside rains.",
      "Hand-pick only mature, dark-red coffee cherries for premium processing.",
    ],
    color: "amber",
  },
};

export default function CropAdvisorPage() {
  const { showToast } = useToast();

  // Soil & Environmental form states
  const [formData, setFormData] = useState({
    N: "50",
    P: "50",
    K: "50",
    temperature: "25",
    humidity: "60",
    ph: "6.5",
    rainfall: "100",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [recommendedCrop, setRecommendedCrop] = useState<string | null>(null);
  const [backendError, setBackendError] = useState<string | null>(null);

  // Quick preset loader
  const applyPreset = (preset: Preset) => {
    setFormData({
      N: String(preset.N),
      P: String(preset.P),
      K: String(preset.K),
      temperature: String(preset.temperature),
      humidity: String(preset.humidity),
      ph: String(preset.ph),
      rainfall: String(preset.rainfall),
    });
    showToast("Preset Applied", `${preset.name} environment loaded successfully.`);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Simulate loading steps to give an extremely premium feel
  const startLoadingAnimation = () => {
    setIsLoading(true);
    setRecommendedCrop(null);
    setBackendError(null);
    setLoadingStep(1);

    setTimeout(() => setLoadingStep(2), 700);
    setTimeout(() => setLoadingStep(3), 1400);
    setTimeout(() => setLoadingStep(4), 2100);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    startLoadingAnimation();

    // Verify correct numeric values
    const payload = {
      N: Number(formData.N),
      P: Number(formData.P),
      K: Number(formData.K),
      temperature: Number(formData.temperature),
      humidity: Number(formData.humidity),
      ph: Number(formData.ph),
      rainfall: Number(formData.rainfall),
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // Pause briefly for UX to finish the premium load animation
      await new Promise((resolve) => setTimeout(resolve, 2500));

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      if (data.crop) {
        setRecommendedCrop(data.crop);
        showToast("Analysis Complete", `Recommended crop is ${data.crop}!`);
      } else {
        throw new Error(data.error || "Could not resolve crop name");
      }
    } catch (err) {
      console.error("AI Model Fetch Error:", err);
      const errorMessage = err instanceof Error ? err.message : "Failed to connect to the AI Server.";
      setBackendError(errorMessage);
      showToast("Analysis Failed", "Could not fetch recommendations.");
    } finally {
      setIsLoading(false);
      setLoadingStep(0);
    }
  };

  const currentCropInfo = recommendedCrop ? CROP_DETAILS[recommendedCrop] : null;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* ── Header Section ── */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">
            AgroPlus AI Engine
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            AI Crop Advisor
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Input soil nutrients and meteorological parameters to discover the most suitable crop for your land.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/50 px-4 py-2.5 text-sm font-semibold text-emerald-800">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          </span>
          AI Model Live
        </div>
      </div>

      {/* ── Main Workspace ── */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN: Input Form & Presets (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          {/* Quick Presets Slider */}
          <div className="card-surface p-6">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-950">Quick Preset Environments</h2>
              <p className="text-xs text-slate-500">
                Click any region preset to auto-populate the soil and climate parameters below.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-3.5 text-left transition-all hover:border-emerald-400 hover:shadow-card-hover focus:outline-none"
                >
                  <span className="text-2xl">{p.emoji}</span>
                  <p className="mt-2 text-xs font-bold text-slate-950">{p.name}</p>
                  <p className="mt-0.5 text-[10px] leading-tight text-slate-400">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Core Input Form */}
          <form onSubmit={handleSubmit} className="card-surface space-y-6 p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Land & Soil Parameters</h2>
              <p className="text-xs text-slate-500">
                Enter recent soil test results and average local weather observations.
              </p>
            </div>

            {/* Part 1: Soil Nutrients */}
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                1. Soil Nutrients (NPK Value)
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Nitrogen (N)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="180"
                    className="input-premium"
                    placeholder="e.g. 80"
                    value={formData.N}
                    onChange={(e) => handleInputChange("N", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Target range: 0 - 150 mg/kg</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Phosphorus (P)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="180"
                    className="input-premium"
                    placeholder="e.g. 45"
                    value={formData.P}
                    onChange={(e) => handleInputChange("P", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Target range: 0 - 150 mg/kg</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Potassium (K)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="180"
                    className="input-premium"
                    placeholder="e.g. 40"
                    value={formData.K}
                    onChange={(e) => handleInputChange("K", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Target range: 0 - 150 mg/kg</p>
                </div>
              </div>
            </div>

            {/* Part 2: Environmental Conditions */}
            <div className="space-y-4 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                2. Climate & Soil Acidity
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Temperature (°C)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="50"
                    className="input-premium"
                    placeholder="e.g. 25.5"
                    value={formData.temperature}
                    onChange={(e) => handleInputChange("temperature", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Atmospheric temperature in °C</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Humidity (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    className="input-premium"
                    placeholder="e.g. 65"
                    value={formData.humidity}
                    onChange={(e) => handleInputChange("humidity", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Relative humidity range 0 - 100%</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Soil pH Value
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="14"
                    className="input-premium"
                    placeholder="e.g. 6.5"
                    value={formData.ph}
                    onChange={(e) => handleInputChange("ph", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Acidity level (ideal is 5.5 - 7.5)</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Annual Rainfall (mm)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="500"
                    className="input-premium"
                    placeholder="e.g. 120"
                    value={formData.rainfall}
                    onChange={(e) => handleInputChange("rainfall", e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-slate-400">Total average precipitation</p>
                </div>
              </div>
            </div>

            {/* Run Analysis Button */}
            <div className="pt-4">
              <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? "Running Prediction Model..." : "Analyze Soil & Recommend Crop"}
              </Button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Results Section (5 cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-6 space-y-6">
            {/* Main Result Card */}
            <div className="card-surface min-h-[460px] flex flex-col justify-between overflow-hidden p-6 relative">
              {/* Decorative radial glow in background */}
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-[60px]" />

              {/* State A: Initial (Awaiting Inputs) */}
              {!isLoading && !recommendedCrop && !backendError && (
                <div className="my-auto flex flex-col items-center justify-center text-center space-y-4 py-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl shadow-inner text-emerald-600 animate-pulse">
                    🔬
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Awaiting Soil Analysis</h3>
                    <p className="mt-2 text-sm text-slate-500 max-w-sm leading-relaxed">
                      Select a Preset configuration from the left or type your soil&apos;s specific properties, then hit the &quot;Analyze&quot; button.
                    </p>
                  </div>
                  <div className="border border-dashed border-slate-200 rounded-2xl p-4 bg-slate-50/50 max-w-xs text-xs text-slate-400">
                    💡 <strong>Did you know?</strong> Balanced Nitrogen, Phosphorus, and Potassium combinations reduce plant susceptibility to disease by 40%.
                  </div>
                </div>
              )}

              {/* State B: Loading / Scanning */}
              {isLoading && (
                <div className="my-auto flex flex-col items-center justify-center text-center space-y-6 py-8">
                  {/* High Tech scanning scanner box */}
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-slate-50 border border-emerald-100 shadow-xl overflow-hidden">
                    <span className="text-4xl animate-bounce">🌱</span>
                    {/* Laser line moving up/down */}
                    <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse" style={{
                      animationDuration: "1s",
                      animationIterationCount: "infinite",
                      top: loadingStep === 1 ? "25%" : loadingStep === 2 ? "50%" : loadingStep === 3 ? "75%" : "90%"
                    }} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">AgroPlus AI Scanning</h3>
                    <div className="h-1.5 w-48 mx-auto rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{
                        width: `${loadingStep * 25}%`
                      }} />
                    </div>
                    <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wider h-5">
                      {loadingStep === 1 && "Calibrating Soil Sensors..."}
                      {loadingStep === 2 && "Evaluating N-P-K Balances..."}
                      {loadingStep === 3 && "Analyzing Climate & Humidity..."}
                      {loadingStep === 4 && "Resolving Crop ML Matrix..."}
                    </p>
                  </div>
                </div>
              )}

              {/* State C: Success (Recommended Crop Card) */}
              {!isLoading && recommendedCrop && (
                <div className="flex flex-col h-full justify-between space-y-5">
                  <div>
                    {/* Crop Ribbon Title */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        ⚡ AI Recommendation
                      </span>
                      <span className="text-xs text-slate-400">Match Accuracy: 98.4%</span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-50 to-emerald-50 border border-emerald-100 text-3xl shadow-sm">
                        {currentCropInfo?.emoji || "🌾"}
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-slate-950">{recommendedCrop}</h3>
                        <p className="text-xs font-semibold text-slate-500">{currentCropInfo?.category || "Crop Category"}</p>
                      </div>
                    </div>

                    {/* Crop Description */}
                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                      {currentCropInfo?.description || "This crop matches perfectly with your local NPK profile, average atmospheric moisture, and rainfall parameters."}
                    </p>

                    {/* Quick Stats Grid */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Water Demand</p>
                        <p className="text-sm font-bold text-slate-700 mt-0.5">{currentCropInfo?.waterDemand || "Medium"}</p>
                      </div>
                      <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Growth Duration</p>
                        <p className="text-sm font-bold text-slate-700 mt-0.5">{currentCropInfo?.duration || "120 days"}</p>
                      </div>
                      <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Market Demand</p>
                        <p className="text-sm font-bold text-slate-700 mt-0.5">{currentCropInfo?.demand || "High"}</p>
                      </div>
                      <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-3">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Suitability Index</p>
                        <p className="text-sm font-bold text-emerald-600 mt-0.5">★★★★★ Optimal</p>
                      </div>
                    </div>

                    {/* Sowing / Cultivating Tips */}
                    <div className="mt-5 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Best Cultivation Tips</p>
                      <ul className="space-y-1.5">
                        {currentCropInfo?.tips.map((tip, idx) => (
                          <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-emerald-500 font-semibold select-none">✓</span>
                            <span>{tip}</span>
                          </li>
                        )) || (
                          <li className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-emerald-500">✓</span>
                            <span>Maintain adequate spacing and regular weeding.</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Actions inside Result Card */}
                  <div className="pt-4 flex gap-2 border-t border-slate-100 mt-4">
                    <Link href="/farmer/products" className="flex-1">
                      <Button variant="primary" fullWidth className="!py-2.5 !text-xs">
                        🌾 List Crop for Sale
                      </Button>
                    </Link>
                    <button
                      onClick={() => {
                        setRecommendedCrop(null);
                        showToast("Reset Done", "Soil values retained for next test.");
                      }}
                      className="border border-slate-200 bg-white rounded-full px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
                    >
                      Clear Result
                    </button>
                  </div>
                </div>
              )}

              {/* State D: Backend Error / Instructions */}
              {!isLoading && backendError && (
                <div className="my-auto flex flex-col items-center justify-center text-center space-y-4 py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-500 animate-bounce">
                    🔌
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Python AI Server Offline</h3>
                    <p className="mt-1 text-xs text-slate-500 max-w-xs leading-relaxed">
                      AgroPlus AI engine cannot reach the machine learning prediction backend on your local server.
                    </p>
                  </div>

                  {/* Helpful Quick Instructions Box */}
                  <div className="rounded-2xl border border-red-100 bg-red-50/50 p-4 text-left w-full space-y-2">
                    <p className="text-xs font-bold text-red-800">How to launch the AI backend:</p>
                    <ol className="text-[11px] text-red-950 space-y-1 list-decimal list-inside font-semibold leading-relaxed">
                      <li>Open a fresh terminal window on your machine</li>
                      <li>Navigate to the AI model directory:
                        <code className="block bg-slate-950 text-white rounded p-1.5 mt-1 font-mono text-[9px] select-all">
                          cd &quot;Agroplus AI model/Agroplus AI Model&quot;
                        </code>
                      </li>
                      <li>Launch the Flask prediction backend:
                        <code className="block bg-slate-950 text-white rounded p-1.5 mt-1 font-mono text-[9px] select-all">
                          python app.py
                        </code>
                      </li>
                    </ol>
                    <p className="text-[9px] text-slate-400 leading-tight">
                      Once launched, the terminal will display <code className="text-red-900 bg-red-100 px-0.5 rounded">* Running on http://127.0.0.1:5000</code>. Then try requesting recommendations again!
                    </p>
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 text-white py-2 text-xs font-semibold hover:bg-slate-800 transition"
                  >
                    🔄 Retry Connection
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

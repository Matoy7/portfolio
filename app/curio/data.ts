import { IMG } from "./assets";

/** Curio demo catalogue — names, prices and images from the Curio designs. */
export type Skill = "Fine Motor" | "STEM" | "Logic" | "Creativity" | "Focus" | "Problem Solving";
export type Age = "2-4" | "5-6" | "7-8" | "9-10";
export const SKILLS: Skill[] = ["Fine Motor", "STEM", "Logic", "Creativity", "Focus", "Problem Solving"];
export const AGES: Age[] = ["2-4", "5-6", "7-8", "9-10"];
export const AGE_NAMES: Record<Age, string> = { "2-4": "Early Explorers", "5-6": "Curious Learners", "7-8": "Young Innovators", "9-10": "Advanced Thinkers" };
export const BRANDS = ["Curio Labs", "Wooden Story", "MiniMakers", "BrightMinds"] as const;
export const PRICE_RANGES: { label: string; min: number; max: number }[] = [
  { label: "Under $20", min: 0, max: 20 },
  { label: "$20 – $40", min: 20, max: 40 },
  { label: "$40 and up", min: 40, max: 9999 },
];

export type Product = {
  id: string;
  name: string;
  fullName?: string;
  image: string;
  gallery?: string[];
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  rentable: boolean;
  rentPrice: number;
  skills: Skill[];
  ages: Age[];
  brand: (typeof BRANDS)[number];
  expert: boolean;
  blurb?: string;
};

export const PRODUCTS: Product[] = [
  { id: "wooden-rocket", name: "Wooden Rocket", fullName: "Wooden Rocket - Building Set", image: IMG.prodWoodenRocket, gallery: [IMG.rocketMain, IMG.rocketThumb0, IMG.rocketThumb1, IMG.rocketThumb2, IMG.rocketThumb3], price: 19.99, oldPrice: 29.99, rating: 4.5, reviews: 122, rentable: true, rentPrice: 5, skills: ["Fine Motor", "Creativity"], ages: ["2-4", "5-6"], brand: "Wooden Story", expert: true,
    blurb: "A thoughtfully designed wooden rocket stacking toy that encourages cognitive development through imaginative play. Help in problem-solving, spatial reasoning, and fine motor skills" },
  { id: "balance-stones", name: "Balance Stones", fullName: "Montessori Balance Stones", image: IMG.prodBalanceStones, price: 39.99, oldPrice: 44.99, rating: 4.5, reviews: 221, rentable: true, rentPrice: 6, skills: ["Focus", "Fine Motor"], ages: ["2-4", "5-6"], brand: "Curio Labs", expert: true },
  { id: "balancing-bird", name: "Balancing Bird", image: IMG.prodBalancingBird, price: 29.99, oldPrice: 34.99, rating: 4.5, reviews: 6, rentable: true, rentPrice: 5, skills: ["Focus", "Logic"], ages: ["2-4", "5-6"], brand: "Wooden Story", expert: false },
  { id: "microscope-lab", name: "Microscope Science Lab", image: IMG.prodMicroscope, price: 69.99, oldPrice: 79.99, rating: 4.5, reviews: 32, rentable: true, rentPrice: 9, skills: ["STEM"], ages: ["7-8", "9-10"], brand: "BrightMinds", expert: true },
  { id: "construction-vehicle", name: "Construction Vehicle (with Robotic Arm)", image: IMG.prodConstructionVehicle, price: 59.99, oldPrice: 77.99, rating: 4.5, reviews: 43, rentable: true, rentPrice: 8, skills: ["STEM", "Problem Solving"], ages: ["5-6", "7-8"], brand: "MiniMakers", expert: false },
  { id: "solar-system", name: "Solar System Exploration Board", image: IMG.prodSolarSystem, price: 29.99, oldPrice: 34.99, rating: 4.5, reviews: 23, rentable: true, rentPrice: 5, skills: ["STEM", "Fine Motor"], ages: ["5-6", "7-8"], brand: "Curio Labs", expert: true },
  { id: "peg-pattern", name: "Peg Pattern Board", image: IMG.prodPegPattern, price: 9.99, oldPrice: 11.75, rating: 4.5, reviews: 57, rentable: true, rentPrice: 3, skills: ["Logic", "Focus"], ages: ["2-4", "5-6"], brand: "Wooden Story", expert: false },
  { id: "robot-builder", name: "Robot Builder Set", fullName: "Smart Build Robot Kit", image: IMG.prodRobotBuilder, price: 59.99, oldPrice: 71.99, rating: 4.5, reviews: 67, rentable: true, rentPrice: 8, skills: ["STEM", "Problem Solving"], ages: ["7-8", "9-10"], brand: "MiniMakers", expert: true },
  { id: "magnetic-cubes", name: "Magnetic Cubes", fullName: "Magnetic Blocks", image: IMG.prodMagneticCubes, price: 19.99, oldPrice: 23.49, rating: 4.5, reviews: 43, rentable: true, rentPrice: 4, skills: ["Creativity", "Fine Motor"], ages: ["2-4", "5-6"], brand: "BrightMinds", expert: false },
  { id: "kaleidoscope", name: "Wooden Kaleidoscope", image: IMG.prodKaleidoscope, price: 29.99, oldPrice: 35.99, rating: 4.5, reviews: 12, rentable: true, rentPrice: 5, skills: ["Creativity", "STEM"], ages: ["5-6", "7-8"], brand: "Wooden Story", expert: false },
  { id: "shape-sorting", name: "Shape Sorting Puzzle", fullName: "Wooden Shape Board", image: IMG.prodShapeSorting, price: 29.99, oldPrice: 35.69, rating: 4.5, reviews: 23, rentable: true, rentPrice: 5, skills: ["Logic", "Problem Solving"], ages: ["2-4"], brand: "Curio Labs", expert: true },
  { id: "articulated-robot", name: "Articulated Robot", image: IMG.prodArticulatedRobot, price: 39.99, oldPrice: 45.49, rating: 4.5, reviews: 56, rentable: true, rentPrice: 6, skills: ["Creativity", "Problem Solving"], ages: ["5-6", "7-8", "9-10"], brand: "Wooden Story", expert: false },
  { id: "gears-board", name: "Wooden Gears Board", image: IMG.prodGearsBoard, price: 9.99, oldPrice: 11.99, rating: 4.5, reviews: 221, rentable: true, rentPrice: 3, skills: ["Problem Solving", "Fine Motor"], ages: ["2-4", "5-6"], brand: "Curio Labs", expert: false },
  { id: "anatomy-puzzle", name: "Animal Anatomy Puzzle", image: IMG.prodAnatomyPuzzle, price: 9.99, oldPrice: 11.99, rating: 4.5, reviews: 221, rentable: true, rentPrice: 3, skills: ["STEM", "Logic"], ages: ["5-6", "7-8"], brand: "BrightMinds", expert: false },
];
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;
export const discount = (p: Product) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
export const money = (n: number) => `$${n.toFixed(2)}`;

export const POPULAR = ["magnetic-cubes", "shape-sorting", "robot-builder", "balance-stones"];
export const RECOMMENDED = ["solar-system", "gears-board", "microscope-lab", "anatomy-puzzle"];
export const COMPLETE_SET = ["robot-builder", "balance-stones", "microscope-lab"];

export const SKILL_IMG: Record<Skill, string> = {
  "Problem Solving": IMG.skillProblemSolving,
  Focus: IMG.skillFocus,
  Creativity: IMG.skillCreativity,
  Logic: IMG.skillLogic,
  STEM: IMG.skillStem,
  "Fine Motor": IMG.skillFineMotor,
};
export const AGE_IMG: Record<Age, string> = { "2-4": IMG.age24, "5-6": IMG.age56, "7-8": IMG.age78, "9-10": IMG.age910 };

export type Review = { name: string; title: string; text: string; stars: number };
export const REVIEWS: Review[] = [
  { name: "Jessica M.", title: "Super fun and engaging set alike!", text: "My 4-year-old absolutely loves these blocks. The variety of shapes keeps him engaged for hours, and I can see him thinking through different building ideas. Great quality and perfect for learning through play.", stars: 5 },
  { name: "David K.", title: "Great quality, wish there were more pieces", text: "The blocks are well-made and sturdy, but 120 pieces go quickly. My kids want to build bigger structures and run out of pieces. I ended up buying a second set. Other than that, fantastic product!", stars: 4 },
  { name: "Sarah L.", title: "Educational and fun!", text: "As a preschool teacher, I appreciate how this set encourages problem-solving. The design quality is a little basic, but it's still a great educational toy.", stars: 4 },
  { name: "Noa B.", title: "Perfect for renting first", text: "We rented it for a month to see if our son would stay interested — he did, so we bought it. The rental program made the decision easy.", stars: 5 },
  { name: "Michael R.", title: "Beautifully made", text: "Smooth wood, bright non-toxic colours and a sturdy box. It feels like it will last for years.", stars: 5 },
];

export const TESTIMONIAL = "The rental program saved us so much money! We tried three different building sets before finding the one our daughter absolutely loves";

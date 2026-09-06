export type DessertDifficulty = "آسان" | "متوسط" | "سخت";

export interface Dessert {
    id: string;
    slug: string;
    title: string;
    description: string;
    image: string;
    category: string;
    prepTime: number;
    cookTime: number;
    servings: number;
    difficulty: DessertDifficulty;
    ingredients: string[];
    instructions: string[];
}
export type Ingredient = {
    name: string;
    amount: string;
};

export type Dessert = {
    id: string;
    slug: string;
    title: string;
    description: string;
    image: string;
    category: string;
    prepTime: number;
    cookTime: number;
    servings: number;
    difficulty: "آسان" | "متوسط" | "سخت";
    ingredients: Ingredient[];
    instructions: string[];
};
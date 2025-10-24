export interface Book {
    id: number;
    title: string;
    imagePath: string;
    description: string;
    price: number;
    rating: number;
    isFavorite?: boolean;
} 
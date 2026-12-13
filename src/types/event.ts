export type CategoryType = "Fitness" | "Yoga" | "Cardio" | "Combat" | "Strength" | "Dance" | "Flexibility";

export type SportStatus = "DRAFT" | "PUBLISHED" | "CANCELLED" ;

export interface Event {
    id: number;
    title: string;
    category: CategoryType | null;
    description: string;
    time: number;
    price: number;
    status: SportStatus;
    coach: number;
}

export interface creatSport {
    title: string;
    category?: CategoryType;
    description: string;
    time: number;
    price: number;
    status: SportStatus;
    coach: number
}

export type updateSport = Partial<creatSport>;

export interface SportFilter {
    title?: string;
    category?: string;
    description?: string;
    time?: string;
    maxPrice?: string;
}
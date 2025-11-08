
export type Category = {
    name: string;
    discount?: string;
    image: string;
    imageHint: string;
};

export type PromoBanner = {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    imageHint: string;
    cta: string;
    bgColorClass: string;
};

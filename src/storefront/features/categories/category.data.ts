import type { StorefrontCategory } from './category.types'

const categoryImages = {
  bestSellers:
    'https://images.unsplash.com/photo-1757262798620-c2cc40cfb440?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  newArrivals:
    'https://images.unsplash.com/photo-1769063238167-d00e112147c0?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  offers:
    'https://images.unsplash.com/photo-1758957701419-2c6e266f7988?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  homeEssentials:
    'https://images.unsplash.com/photo-1745426431524-20bcfc35021b?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  livingRoom:
    'https://images.unsplash.com/photo-1759722667693-6c56f6243528?auto=format&fit=crop&fm=jpg&q=80&w=1200',
  lighting:
    'https://images.unsplash.com/photo-1519474801396-a2cdbfe1cffd?auto=format&fit=crop&fm=jpg&q=80&w=1200',
} as const

export const storefrontCategories: StorefrontCategory[] = [
  {
    id: 'cat-1',
    name: 'الأكثر مبيعًا',
    nameEn: 'Best Sellers',
    slug: 'best-sellers',
    description: 'منتجات يختارها الزبائن كثيرًا وتساعدك على البدء من الخيارات الموثوقة.',
    descriptionEn: 'Products customers choose often, a reliable starting point for browsing.',
    imageUrl: categoryImages.bestSellers,
    icon: '★',
    productsCount: 24,
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'cat-2',
    name: 'منتجات جديدة',
    nameEn: 'New Arrivals',
    slug: 'new',
    description: 'إضافات حديثة للمتجر، مرتبة لتسهيل اكتشاف الجديد بدون ازدحام.',
    descriptionEn: 'Recent additions to the store, organized so new items are easy to discover.',
    imageUrl: categoryImages.newArrivals,
    icon: '✦',
    productsCount: 18,
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'cat-3',
    name: 'العروض',
    nameEn: 'Offers',
    slug: 'offers',
    description: 'اختيارات بسعر أفضل أو قيمة أعلى، مناسبة لمن يريد قرارًا سريعًا.',
    descriptionEn: 'Better-value picks for shoppers who want a faster buying decision.',
    imageUrl: categoryImages.offers,
    icon: '%',
    productsCount: 12,
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'cat-4',
    name: 'احتياجات المنزل',
    nameEn: 'Home Essentials',
    slug: 'home-essentials',
    description: 'منتجات عملية للاستخدام اليومي، واضحة ومباشرة لكل بيت.',
    descriptionEn: 'Practical everyday products for a clearer, easier home setup.',
    imageUrl: categoryImages.homeEssentials,
    icon: '⌂',
    productsCount: 31,
    status: 'active',
    isFeatured: true,
  },
  {
    id: 'cat-5',
    name: 'غرفة المعيشة',
    nameEn: 'Living Room',
    slug: 'living-room',
    description: 'قطع أساسية للجلوس والتنظيم وإضافة لمسة مريحة للمساحة.',
    descriptionEn: 'Core pieces for seating, organizing, and making the space feel comfortable.',
    imageUrl: categoryImages.livingRoom,
    icon: '▣',
    productsCount: 16,
    status: 'active',
  },
  {
    id: 'cat-6',
    name: 'الإضاءة',
    nameEn: 'Lighting',
    slug: 'lighting',
    description: 'مصابيح وإكسسوارات إضاءة تجعل اختيار الجو المناسب أسهل.',
    descriptionEn: 'Lamps and lighting accessories that make the right mood easier to choose.',
    imageUrl: categoryImages.lighting,
    icon: '◐',
    productsCount: 9,
    status: 'active',
  },
]

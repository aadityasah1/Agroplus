export type Category = "Fruits" | "Vegetables" | "Grains" | "Dairy" | "Spices";

export type Unit = "kg" | "g" | "litre" | "unit" | "pack";

export type UserRole = "buyer" | "farmer";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  popularity: number;
  unit: Unit;
  quantityLabel: string;
  stock: number;
  shortDescription: string;
  description: string;
  organic: boolean;
  cityAvailability: string[];
  farmer: {
    id: string;
    name: string;
    location: string;
    farmName: string;
  };
  tags: string[];
  image: {
    accent: string;
    glow: string;
    label: string;
    src?: string;
    storagePath?: string;
  };
  createdAt?: string;
  updatedAt?: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type OrderStatus = "Pending" | "Accepted" | "Rejected" | "Shipped" | "Delivered";

export type Order = {
  id: string;
  buyerId: string;
  farmerId: string;
  placedAt: string;
  status: OrderStatus;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  total: number;
  addressLabel: string;
  customerName: string;
  deliveryAddress: {
    line1: string;
    city: string;
    state: string;
    pinCode: string;
  };
  paymentMode?: string;
};

export type FarmerAccount = {
  id: string;
  role: "farmer";
  email: string;
  name: string;
  phone: string;
  address: string;
  farmLocation: string;
  farmName: string;
  memberSince: string;
  farmType: string;
};

export type BuyerAccount = {
  id: string;
  role: "buyer";
  email: string;
  name: string;
  phone: string;
  membership: string;
  addresses: Address[];
};

export type Address = {
  id: string;
  label: string;
  line1: string;
  city: string;
  state: string;
  pinCode: string;
};

export type AuthSession = {
  role: UserRole;
  email: string;
  userId: string;
};

export type AuthUser = BuyerAccount | FarmerAccount;

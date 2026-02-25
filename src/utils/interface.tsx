export interface IProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
  seller: string;      // Optional seller
  oldPrice?: number;   // Optional old price
  discount?: number;   // Optional discount percentage
  whatsappLink?: string; // Optional
  isFeatured?: boolean; // Optional
  createdAt?: Date;    // Optional
  updatedAt?: Date;    // Optional
}
  
  export interface IPayment extends Document {
    _id?: string | number; // Make optional
    name?: string; // Make optional
    price?: number; // Make optional
    quantity?: number; // Make optional
    totalAmount?: number; // Make optional
    sessionId: string; // Keep as required
    createdAt?: Date;
    updatedAt?: Date;
  }


  export interface CheckoutSuccessPayload {
    sessionId: string;
  }


  // export interface IProduct {
  //   _id: string;
  //   name: string;
  //   description: string;
  //   price: number;
  //   quantity: number;
  //   category: string;
  //   images: string[];
  //   isFeatured?: boolean;
  //   createdAt?: string;
  //   updatedAt?: string;
  // }
  
  export interface ICoupon {
    _id: string;
    code: string;
    discountPercentage: number;
    expiryDate: string;
    createdAt?: string;
    updatedAt?: string;
  }
  
  // export interface IPayment {
  //   _id: string;
  //   userId: string;
  //   amount: number;
  //   status: "pending" | "completed" | "failed";
  //   method: "credit_card" | "paypal" | "bank_transfer";
  //   transactionId?: string;
  //   createdAt?: string;
  //   updatedAt?: string;
  // }
  
  export interface ICreateProductBody {
    name: string;
    description: string;
    price: number;
    quantity: number;
    category: string;
    images: string[];
  }
  
  export interface IAnalyticsData {
    totalSales: number;
    totalRevenue: number;
    totalOrders: number;
    totalUsers: number;
    users: number; // Add this property
    products: number; // Add this property
    bestSellingProducts: IProduct[];
  }
  
  export interface IDailySalesData {
    date: string;
    totalSales: number;
  }

  export interface IOrderItem {
    product: string; // product _id
    name: string;
    price: number;
    quantity: number;
    image: string;
  }
  // src/utils/interface.ts
export interface IUserInfo {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface IOrderItem {
  _id?: string;
  name: string;
  productId: string;
  quantity: number;
  price: number;
  image: string;
}

export interface IShippingAddress {
  address: string;
  state: string;
  accountName: string;
}

export interface IOrder {
  _id: string;
  user: IUserInfo | string;
  username?: string;
  phoneNumber?: string;
  orderItems: IOrderItem[];
  totalAmount: number;
  paymentStatus: "Pending" | "Approved" | "Failed";
  orderStatus: "Pending" | "Approved" | "Declined" | "Cancelled" | "Delivered" | "Shipped";
  shippingAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IOrders {
  _id: string;
  user: any;
  username?: string;
  phoneNumber?: string;
  orderItems: {
    name: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  orderStatus: string;
  paymentStatus: string;
  shippingAddress?: string | IShippingAddress;
  createdAt: string;
}

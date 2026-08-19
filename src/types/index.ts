export interface Category {
  id: string;
  name: string;
  displayOrder: number;
  children: Category[];
  productCount: number;
  hasProducts: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  displayOrder: number;
  isAdHoc: boolean;
}

export interface ProductsResponse {
  data: Product[];
  page: number;
  limit: number;
  items: number;
  totalPages: number;
  totalItems: number;
  isLastPage: boolean;
  isFirstPage: boolean;
  product_id?: string;
}

export interface RelatedParty {
  role: "ACCOWNER" | "OWNER" | "CUSTOMER" | string;
  id: string;
  name: string;
  referredType: "account" | "customer" | string;
}

export interface CustomerDetail {
  firstname: string;
  lastname: string;
  idNumber: string;
  gdprConsent: boolean;
}

export interface CustomerEmail {
  emailAddress: string;
  displayOrder: number;
}

export interface CustomerPhone {
  phoneNumber: string;
  contactType: "MOBILE_NO" | string;
  displayOrder: number;
}

export interface CustomerAddress {
  addressId: number;
  streetNo: string;
  country: string;
  oneLineAddress: string;
  addressType: "POSTAL" | string;
  streetName: string;
  suburb: string;
  city: string;
  stateOrProvince: string;
  postCode: string;
}

export interface MvnxSearchContactResponse {
  relatedParty: RelatedParty[];
  detail: CustomerDetail;
  personType: string;
  email: CustomerEmail[];
  phone: CustomerPhone[];
  address: CustomerAddress[];
  id: string;
}
export interface mvnxSearchContactResponse {
  data: MvnxSearchContactResponse[];
  page: number;
  limit: number;
  items: number;
  totalItems: number;
  isLastPage: boolean;
  isFirstPage: boolean;
}

export interface CustomerResponse {
  contact: {
    role: string;
    id: string;
    name: string;
    referredType: string;
  };
  account: {
    id: string;
    name: string;
    referredType: string;
  }[];
  status: string;
  isResidential: boolean;
  detail: {
    title: string;
    firstname: string;
    lastname: string;
    requireSecurityQuestions: boolean;
  };
  address: {
    addressId: number;
    streetNo: string;
    country: string;
    oneLineAddress: string;
    streetName: string;
    suburb: string;
    city: string;
    stateOrProvince: string;
    postCode: string;
  }[];
  creditProfile: unknown[];
  importance: string;
  id: string;
  name: string;
}

export interface BundleParams {
  email: string | null;
  partner_id: string | null;
  serial_number_id: string | null;
  stock_lot_id: string | null;
  delivery: string | null;
  stock: string | null;
  simType: string | null;
  imsi: string | null;
  registrationType: string | null;
  title: string | null;
  firstName: string | null;
  lastName: string | null;
  nationality: string | null;
  saId: string | null;
  phone: string | null;
  streetNumber: string | null;
  streetName: string | null;
  suburb: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  customerId: string | null;
  customerName: string | null;
  customerEmail: string | null;
  customerPhone: string | null;
  product: string | null;
  price: string | null;
  productName: string | null;
  stateName: string | null;
  countryName: string | null;
}

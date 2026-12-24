import { IPlan } from "@/types/types";
import { ISubscription, IInvoice, ICreatorSettings } from "@/types/billing";
import { 
  CreateSubscriptionResponse 
} from "@/types/subscription.interface";
import { mockPlans, mockSubscription } from "@/data/mock";

export const fetchPlans = async (): Promise<IPlan[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockPlans;
};

export const fetchSubscription = async (): Promise<ISubscription | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockSubscription;
};

export const fetchInvoices = async (): Promise<IInvoice[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [
    {
      _id: "inv-1",
      invoiceNumber: "INV-001",
      createdAt: new Date().toISOString(),
      amount: 999,
      currency: "INR",
      status: "paid",
      pdfUrl: "#",
    }
  ];
};

export const downloadInvoice = async (invoiceId: string): Promise<Blob> => {
  void invoiceId;
  await new Promise((resolve) => setTimeout(resolve, 300));
  return new Blob(["Mock Invoice PDF"], { type: "application/pdf" });
};

export const fetchCreatorSettings = async (): Promise<ICreatorSettings> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return {
    storeName: "Revozel Demo Store",
    storeSlug: "revozel-demo",
    kycStatus: "Verified",
    userName: "Demo User",
  };
};

export const updateCreatorSettings = async (
  payload: ICreatorSettings
): Promise<ICreatorSettings> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return payload;
};


export const cancelSubscription = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
};



export const createSubscription = async (
  planId: string
): Promise<CreateSubscriptionResponse> => {
  void planId;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    subscriptionId: "sub-new",
    clientSecret: "secret",
    paymentId: "pay-1",
  } as unknown as CreateSubscriptionResponse;
};

export const switchSubscription = async (
  newPlanId: string
): Promise<CreateSubscriptionResponse> => {
  void newPlanId;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    subscriptionId: "sub-switched",
    clientSecret: "secret",
    paymentId: "pay-2",
  } as unknown as CreateSubscriptionResponse;
};

export const verifySubscriptionPayment = async (
  subscriptionId: string
): Promise<{ message: string; subscription: ISubscription }> => {
  void subscriptionId;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    message: "Payment verified",
    subscription: mockSubscription,
  };
};

export const checkoutPlan = async (
  planId: string,
  billingCycle: "monthly" | "yearly"
) => {
  void planId;
  void billingCycle;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { url: "https://example.com/checkout" };
};

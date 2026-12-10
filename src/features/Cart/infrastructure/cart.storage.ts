import { createStore } from "@commons/utils/storage";

export const cartIdStore = createStore<string>("cake-shop.cart-id", "local");

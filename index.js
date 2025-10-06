import createItem from './services/item.js';
import * as cartService from './services/cart.js';

const cart = [];
const myWishList = [];

console.log("Bem-vindo ao carrinho de compras!");

const item1 = await createItem("Camisa Vitoria", 250, 1);
const item2 = await createItem("Caneca Vitoria", 50, 2);



await cartService.addToCart(cart, item1);
await cartService.addToCart(cart, item2);

await cartService.removeFromCart(cart, item2);

await cartService.calculateTotal(cart);

await cartService.displayCart(cart);
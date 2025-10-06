async function addToCart(userCart, item) {
    userCart.push(item);
    
}

async function deleteFromCart(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

async function removeFromCart(userCart, item) {
    const indexFound = userCart.findIndex((product) => product.name === item.name);

    if (indexFound == -1) {
        console.log("Item não encontrado no carrinho.");
        return;
    }

    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    if (userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1);
        return;
    }    
}

async function displayCart(userCart) {
    console.log("YOUR CART:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | R$ ${item.subtotal()}`);
    });
}

async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`TOTAL DO CARRINHO: R$ ${result}`);
}

export {
    addToCart,
    calculateTotal,
    deleteFromCart,
    removeFromCart,
    displayCart
}
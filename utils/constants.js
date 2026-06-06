module.exports = {
  TAGS: {
    SMOKE: '@smoke',
    REGRESSION: '@regression',
    E2E: '@e2e',
    AUTH: '@auth',
    CART: '@cart',
    CHECKOUT: '@checkout',
  },

  ROUTES: {
    ROOT: '/',
    INVENTORY: '/inventory.html',
    PRODUCT_DETAIL: '/inventory-item.html',
    CART: '/cart.html',
    CHECKOUT_STEP_ONE: '/checkout-step-one.html',
    CHECKOUT_STEP_TWO: '/checkout-step-two.html',
    CHECKOUT_COMPLETE: '/checkout-complete.html',
  },

  MESSAGES: {
    LOGIN_ERROR: 'Epic sadface: Username and password do not match any user in this service',
    LOCKED_OUT_ERROR: 'Epic sadface: Sorry, this user has been locked out.',
    CHECKOUT_COMPLETE: 'Thank you for your order!',
    REQUIRED_FIELD_ERROR: 'Error: First Name is required',
  },

  SORT_OPTIONS: {
    NAME_A_TO_Z: 'az',
    NAME_Z_TO_A: 'za',
    PRICE_LOW_TO_HIGH: 'lohi',
    PRICE_HIGH_TO_LOW: 'hilo',
  },
};

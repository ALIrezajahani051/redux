import {
  createEntityAdapter,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";

const productsAdaptor = createEntityAdapter({
  selectId: (product) => product.id,
});

export const products = createSlice({
  name: "products",

  initialState: productsAdaptor.getInitialState({
    loading: null,
    erorr: null,
  }),

  reducers: {
    addProduct: productsAdaptor.addOne,
    updateProduct: productsAdaptor.updateOne,
    addPriceAll: (state, action) => {
      const updatedProducts = Object.entries(state.entities).map(
        ([id, product]) => ({
          id,
          changes: { price: product.price + action.payload.amount },
        })
      );

      productsAdaptor.updateMany(state, updatedProducts);
    },

    removeProducts: (state, action) => {
      productsAdaptor.removeMany(state, action.payload.ids);
    },
  },
});

const productsSelectorasDict = (state) => state.products.entities;

const producsSelector = createSelector([productsSelectorasDict], (products) => {
  //   return Object.entries(products).map(([id, prod]) => prod);
  return Object.values(products);
});



const producsWithDiscountSelector = createSelector(
  [productsSelectorasDict, (state, amount) => amount],
  (products, amount) => {
    //   return Object.entries(products).map(([id, prod]) => prod);
    return Object.values(products).filter((prod) => prod.discount > amount);
  }
);

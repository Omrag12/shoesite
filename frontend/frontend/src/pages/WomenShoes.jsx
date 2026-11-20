
import CategoryShoes from "./CategoryShoes";
import women2 from "../assets/shoes/women2.png";

const WomenShoes = ({ addToCart, wishlist, toggleWishlist }) => {
  return (
    <CategoryShoes
      category="women"
      title="Women's Shoes"
      banner={women2}
      addToCart={addToCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
    />
  );
};

export default WomenShoes;

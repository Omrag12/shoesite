
import CategoryShoes from "./CategoryShoes";
import men from "../assets/shoes/men.png";

const MenShoes = ({ addToCart, wishlist, toggleWishlist }) => {
  return (
    <CategoryShoes
      category="men"
      title="Men's Shoes"
      banner={men}
      addToCart={addToCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
    />
  );
};

export default MenShoes;

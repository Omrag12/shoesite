
import CategoryShoes from "./CategoryShoes";
import kids_trend from "../assets/shoes/kids_trend.png";

const KidShoes = ({ addToCart, wishlist, toggleWishlist }) => {
  return (
    <CategoryShoes
      category="kids"
      title="Kid's Shoes"
      banner={kids_trend}
      addToCart={addToCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
    />
  );
};

export default KidShoes;

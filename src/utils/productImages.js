
import bag from "../assets/images/bag.jpg";
import camera from "../assets/images/camera.jpg";
import headphones from "../assets/images/headphones.jpg";
import laptop from "../assets/images/laptop.jpg";
import phone from "../assets/images/phone.jpg";
import shoes from "../assets/images/shoes.jpg";
import watch from "../assets/images/watch.jpg";

const productImages = {
  1: shoes,
  2: laptop,
  3: phone,
  4: headphones,
  5: watch,
  6: shoes,
  7: camera,
  8: bag,
  9: phone,
  10: phone,
  11: headphones,
  12: camera
};

export function getProductImage(product) {
  if (!product) {
    return phone;
  }

  return productImages[Number(product.id)] || phone;
}

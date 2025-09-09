import gamePadCover from "/public/6ZEeWmqH9cS37oJjcqtJy1wio.jpg";
import product2 from "/public/xbiHeFVsvZXuJkr6gD9G8l4BVlQ.jpg";
import product3 from "/public/aEuYQFP9V2vEAqGAemUiUo69Uc.jpg";
import product4 from "/public/DKUPStf71s3Z11LvdJwf9YKY3NY.jpg";
import product5 from "/public/EFxcYveZp0Wwusii7P0jbzhTw.jpg";
import product6 from "/public/Eg8u27Mfu42nThZj8svky8rirGg.jpg";
import product7 from "/public/rQ4tOKchLyy1BZxu8zTSHFXLJBQ.jpg";
import product8 from "/public/sBxBuc29BsFggE7GrXzvNhJq8A.jpg";
import product9 from "/public/tyFWqgL9xH5xG4fAVpplbu5vjNE.jpg";
import product10 from "/public/V3XCdkAddFfoGqKelmUcT44NUPo.jpg";
import product11 from "/public/XU6DGRvG0p3HIg3UwQqeJcTTcUU.jpg";
import product12 from "/public/G26NR3vaDPniJpjcXXAMXPfd3Lw.jpg";

import { ProductCardProps } from "@/components/molecules/ProductCard/ProductCard";

export let hotDeals: ProductCardProps[] = [
  {
    title: "smart watch pro",
    cover: product2,
    price: 50.99,
    sellType: "hot",
    category: "watches",
    description: "Description 1",
  },
  {
    title: "game pad",
    cover: gamePadCover,
    price: 1000,
    sellType: "hot",
    category: "Accessories",
    description: "Description 1",
  },
  {
    title: "gaming keyboard",
    cover: product12,
    price: 19.99,
    sellType: "hot",
    category: "Keyboard",
    description: "Description 1",
  },
];

export let discounts: ProductCardProps[] = [
  {
    title: "analog-watch",
    cover: product5,
    price: 96,
    discounted: 86,
    sellType: "discounted",
    category: "accessories",
    description: "Description 1",
  },
  {
    title: "smart watch",
    cover: product4,
    price: 800,
    discounted: 700,
    sellType: "discounted",
    category: "Accessories",
    description: "Description 1",
  },
  {
    title: "speaker pro",
    cover: product11,
    price: 19.99,
    discounted: 16.99,
    sellType: "discounted",
    category: "Speaker",
    description: "Description 1",
  },
];

export let arrivals: ProductCardProps[] = [
  {
    title: "Desk Cooling Fan",
    cover: product8,
    price: 60,
    discounted: 40,
    sellType: "new",
    category: "accessories",
    description: "Description 1",
  },
  {
    title: "laptop stand",
    cover: product9,
    price: 75,
    discounted: 70,
    sellType: "new",
    category: "Accessories",
    description: "Description 1",
  },
  {
    title: "DSLR Camera",
    cover: product10,
    price: 19.99,
    discounted: 16.99,
    sellType: "new",
    category: "Photography",
    description: "Description 1",
  },
];

export let blackFriday: ProductCardProps[] = [
  {
    title: "2TE SSD Drive",
    cover: product6,
    price: 96,
    discounted: 89,
    sellType: "black friday",
    category: "storage",
    description: "Description 1",
  },
  {
    title: "Flash-drive pro",
    cover: product7,
    price: 46,
    discounted: 40,
    sellType: "black friday",
    category: "storage",
    description: "Description 1",
  },
  {
    title: "Phone Stand",
    cover: product3,
    price: 11,
    discounted: 10,
    sellType: "black friday",
    category: "mobile",
    description: "Description 1",
  },
];

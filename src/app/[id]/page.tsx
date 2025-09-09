import {
  arrivals,
  blackFriday,
  discounts,
  hotDeals,
} from "@/data/products.data";

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = params;
  let productName = id.split("%20").join(" ");
  let products = [...hotDeals, ...arrivals, ...blackFriday, ...discounts];
  let productData = products.find((e) => e.title == productName);

  return (
    <main className="h-full">
      <h1>hi, the id is {productName}</h1>
      <h2>{productData?.price}</h2>
    </main>
  );
}

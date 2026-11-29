import ProductTable from "../components/ProductTable";
import sampleProducts from "../data/sample";

export default function ProductPage() {
  return (
    <main className="container">
      <div className="toolbar">
        <h1>Sản phẩm</h1>

        <button type="button" className="add-button" data-testid="add-button">
          Thêm sản phẩm
        </button>
      </div>

      <ProductTable products={sampleProducts} />
    </main>
  );
}

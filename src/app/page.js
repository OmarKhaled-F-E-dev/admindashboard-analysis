import getAllProductsServese from "@/serveses/getAllProductsServese";

import Navbar from "@/components/Navbar";
import AdminDashboard from "@/components/AdminDashboard";
import "../styles/general.css";

export default async function AdminDashboardPage() {
  // Fetch all products
  const productsData = await getAllProductsServese();
  // const productsData = "";

  return (
    <main>
      <Navbar />
      <AdminDashboard initialProducts={productsData?.products || []} />
    </main>
  );
}

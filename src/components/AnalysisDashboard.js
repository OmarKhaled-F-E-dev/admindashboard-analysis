"use client";
import { useState, useEffect } from "react";
import "../styles/AnalysisDashboard.css";
import analysisServese from "@/serveses/analysisServese";

// StatCard component for individual statistics
function StatCard({ title, value, icon, color }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`stat-card ${color} animate`}
      style={{ opacity: 1, transform: "translateY(0)" }}
    >
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}

export default function AnalysisDashboard() {
  const [analytics, setAnalytics] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch analysis data on component mount
  useEffect(() => {
    fetchAnalysisData();
  }, []);

  const fetchAnalysisData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Direct call to the analysis service
      const response = await analysisServese();
      console.log("Analysis data received:", response);

      if (response && typeof response === "object") {
        setAnalytics(response);
      } else {
        console.error("Invalid analysis data format:", response);
        setError("Failed to fetch analytics data: Invalid format");
      }
    } catch (err) {
      console.error("Error fetching analytics:", err);
      setError(
        "Failed to fetch analytics data: " + (err.message || "Unknown error")
      );
    } finally {
      setIsLoading(false);
    }
  };

  const formatAnalyticsForDisplay = () => {
    // Ensure we have valid data to display
    if (!analytics || typeof analytics !== "object") {
      console.warn("Invalid analytics data format for display");
      return {
        numOfProductsInTheStock: "0",
        numOfSaledProducts: "0",
        totalPriceOfAllProductsInTheStock: "$0.00",
        totalPriceOfSaledProducts: "$0.00",
        theMostSaledProduct: "None",
      };
    }

    // Format the data for display
    return {
      numOfProductsInTheStock:
        analytics.numOfProductsInTheStock !== undefined
          ? analytics.numOfProductsInTheStock.toString()
          : "0",
      numOfSaledProducts:
        analytics.numOfSaledProducts !== undefined
          ? analytics.numOfSaledProducts.toString()
          : "0",
      totalPriceOfAllProductsInTheStock:
        analytics.totalPriceOfAllProductsInTheStock !== undefined
          ? `$${parseFloat(analytics.totalPriceOfAllProductsInTheStock).toFixed(
              2
            )}`
          : "$0.00",
      totalPriceOfSaledProducts:
        analytics.totalPriceOfSaledProducts !== undefined
          ? `$${parseFloat(analytics.totalPriceOfSaledProducts).toFixed(2)}`
          : "$0.00",
      theMostSaledProduct:
        analytics.theMostSaledProduct?.product_name || "None",
    };
  };

  const storeAnalytics = formatAnalyticsForDisplay();

  if (isLoading) {
    return (
      <div className="analysis-dashboard loading">
        Loading analytics data...
      </div>
    );
  }

  if (error) {
    return <div className="analysis-dashboard error">{error}</div>;
  }

  return (
    <div className="analysis-dashboard">
      <h2>Store Analytics</h2>

      {/* Debug information to verify data
      <div className="debug-info" style={{ marginBottom: '20px', padding: '10px', background: '#f5f5f5', borderRadius: '5px' }}>
        <p><strong>Debug Info:</strong> Data loaded successfully</p>
      </div> */}

      <div className="stats-grid">
        {/* Directly render cards with inline styles to ensure visibility */}
        <div
          className="stat-card blue"
          style={{ opacity: 1, transform: "none" }}
        >
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Products in Stock</h3>
            <p className="stat-value">
              {storeAnalytics.numOfProductsInTheStock}
            </p>
          </div>
        </div>

        <div
          className="stat-card green"
          style={{ opacity: 1, transform: "none" }}
        >
          <div className="stat-icon">🛒</div>
          <div className="stat-content">
            <h3>Sold Products</h3>
            <p className="stat-value">{storeAnalytics.numOfSaledProducts}</p>
          </div>
        </div>

        <div
          className="stat-card purple"
          style={{ opacity: 1, transform: "none" }}
        >
          <div className="stat-icon">🏷️</div>
          <div className="stat-content">
            <h3>Stock Value</h3>
            <p className="stat-value">
              {storeAnalytics.totalPriceOfAllProductsInTheStock}
            </p>
          </div>
        </div>

        <div
          className="stat-card orange"
          style={{ opacity: 1, transform: "none" }}
        >
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-value">
              {storeAnalytics.totalPriceOfSaledProducts}
            </p>
          </div>
        </div>

        <div
          className="stat-card teal"
          style={{ opacity: 1, transform: "none" }}
        >
          <div className="stat-icon">🏆</div>
          <div className="stat-content">
            <h3>Top Selling Product</h3>
            <p className="stat-value">{storeAnalytics.theMostSaledProduct}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

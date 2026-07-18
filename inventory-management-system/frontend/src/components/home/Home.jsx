import React from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../common/Navbar";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* Hero / single session */}
      <div
        className="py-4"
        style={{
          background:
            "radial-gradient(1200px circle at 10% 10%, rgba(255, 193, 7, 0.18) 0%, rgba(13, 110, 253, 0.06) 38%, transparent 70%), linear-gradient(135deg, #ffffff 0%, #f7fbff 100%)",
        }}
      >
        <div className="container">
          <div className="row g-4 align-items-stretch">
            {/* Left: session card */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 18 }}>
                <div className="card-body p-4 p-md-5">
                  <div className="d-flex flex-column gap-3">
                    <div>
                      <span className="text-uppercase fw-semibold" style={{ color: "#f59e0b" }}>
                        Welcome to Inventory
                      </span>
                      <h1 className="mt-2 mb-2" style={{ letterSpacing: "-0.02em" }}>
                        Manage products with a clean, modern dashboard
                      </h1>
                      <p className="text-muted mb-0" style={{ maxWidth: 620 }}>
                        Scan your inventory, update quantities, and keep low-stock items visible.
                        This page mirrors the same “Products section” visual style—soft shadows,
                        crisp typography, and card-based layout.
                      </p>
                    </div>

                    {/* KPI strip (fits as part of the single session */}
                    <div className="row g-3">
                      <div className="col-6 col-md-3">
                        <div
                          className="p-3 rounded-3"
                          style={{ background: "rgba(13,110,253,0.06)", border: "1px solid rgba(13,110,253,0.12)" }}
                        >
                          <div className="text-muted small">Low Stock</div>
                          <div className="fw-bold" style={{ color: "#0d6efd" }}>
                            Smart
                          </div>
                        </div>
                      </div>
                      <div className="col-6 col-md-3">
                        <div
                          className="p-3 rounded-3"
                          style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.18)" }}
                        >
                          <div className="text-muted small">Reorder Level</div>
                          <div className="fw-bold" style={{ color: "#f59e0b" }}>
                            Built-in
                          </div>
                        </div>
                      </div>
                      <div className="col-6 col-md-3">
                        <div
                          className="p-3 rounded-3"
                          style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.18)" }}
                        >
                          <div className="text-muted small">Inventory Status</div>
                          <div className="fw-bold" style={{ color: "#10b981" }}>
                            Highlighted
                          </div>
                        </div>
                      </div>
                      <div className="col-6 col-md-3">
                        <div
                          className="p-3 rounded-3"
                          style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.18)" }}
                        >
                          <div className="text-muted small">Actions</div>
                          <div className="fw-bold" style={{ color: "#6366f1" }}>
                            Select / Delete
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex flex-column flex-sm-row gap-2 mt-1">
                      <button
                        className="btn btn-primary btn-lg"
                        onClick={() => navigate("/dashboard")}
                      >
                        Go to Products
                      </button>
                      <button
                        className="btn btn-outline-secondary btn-lg"
                        onClick={() => navigate("/login")}
                      >
                        Sign in
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: products-style preview card (still part of the single session) */}
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 18 }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h4 className="mb-0">Quick Products Preview</h4>
                    <span className="badge text-bg-light border" style={{ color: "#6c757d" }}>
                      UI preview
                    </span>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-bordered align-middle mb-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                      <thead className="table-light">
                        <tr>
                          <th>Name</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Wireless Keyboard</td>
                          <td>
                            <span className="badge rounded-pill text-bg-warning">Low Stock</span>
                          </td>
                        </tr>
                        <tr>
                          <td>HD Monitor 24”</td>
                          <td>
                            <span className="badge rounded-pill text-bg-success">In Stock</span>
                          </td>
                        </tr>
                        <tr>
                          <td>USB-C Hub</td>
                          <td>
                            <span className="badge rounded-pill text-bg-success">In Stock</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-3 p-3 rounded-3" style={{ background: "rgba(13,110,253,0.06)" }}>
                    <div className="small text-muted">Tip</div>
                    <div className="fw-semibold" style={{ color: "#0d6efd" }}>
                      Use the Products page to select an item, edit details, and manage quantity.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;


"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart, HOUSE_CONFIG } from "../context/CartContext";
import {
  computeKarmaStats,
  computeEvolutionState,
  computeEnvironmentalImpact,
} from "../lib/karma";
import OverviewTab from "../components/account/OverviewTab";
import KarmaWalletTab from "../components/account/KarmaWalletTab";
import EvolutionJourneyTab from "../components/account/EvolutionJourneyTab";
import {
  MyHouseTab,
  HouseMembershipTab,
  MyOrdersTab,
  AccountInfoTab,
  AddressesTab,
  PaymentMethodsTab,
  SettingsTab,
} from "../components/account/AccountSubTabs";

const NAV_TABS = [
  { id: "overview", label: "OVERVIEW" },
  { id: "orders", label: "MY ORDERS" },
  { id: "karma", label: "KARMA WALLET" },
  { id: "evolution", label: "EVOLUTION JOURNEY" },
  { id: "house", label: "MY HOUSE" },
  { id: "membership", label: "HOUSE MEMBERSHIP" },
  { id: "info", label: "ACCOUNT INFORMATION" },
  { id: "addresses", label: "ADDRESSES" },
  { id: "payments", label: "PAYMENT METHODS" },
  { id: "settings", label: "SETTINGS" },
];

function LogoutIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isHouseSubscribed } = useCart();

  const initialTabParam = searchParams.get("tab");
  const validIds = NAV_TABS.map((t) => t.id);
  const [activeTab, setActiveTab] = useState(
    validIds.includes(initialTabParam) ? initialTabParam : "overview"
  );

  const [houseKey, setHouseKey] = useState("DATURA");
  const [customer, setCustomer] = useState(null);
  const [karmaData, setKarmaData] = useState(() => {
    const emptyStats = computeKarmaStats([]);
    return {
      source: "loading",
      stats: emptyStats,
      evolution: computeEvolutionState(emptyStats.lifetimeKarma),
      environmental: computeEnvironmentalImpact(emptyStats.lifetimeKarma),
      transactions: [],
    };
  });

  useEffect(() => {
    const param = searchParams.get("tab");
    if (param && validIds.includes(param)) {
      setActiveTab(param);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const savedHouse = window.localStorage.getItem("userHouse");
      if (savedHouse && HOUSE_CONFIG[savedHouse.toUpperCase()]) {
        setHouseKey(savedHouse.toUpperCase());
      }
      const savedEmail = window.localStorage.getItem("userEmail");
      if (savedEmail) {
        fetch(`/api/account/customer?email=${encodeURIComponent(savedEmail)}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data && data.customer) {
              setCustomer(data.customer);
              if (data.customer.house && HOUSE_CONFIG[data.customer.house.toUpperCase()]) {
                setHouseKey(data.customer.house.toUpperCase());
              }
              return fetch(`/api/account/karma?customerId=${encodeURIComponent(data.customer.id)}`);
            }
            return fetch("/api/account/karma");
          })
          .then((r) => (r && r.ok ? r.json() : null))
          .then((kData) => {
            if (kData && kData.stats) setKarmaData(kData);
          })
          .catch(() => {});
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    fetch("/api/account/karma")
      .then((r) => (r.ok ? r.json() : null))
      .then((kData) => {
        if (kData && kData.stats) setKarmaData(kData);
      })
      .catch(() => {});
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tabId);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore URL update errors
    }
  };

  const handleLogout = () => {
    try {
      window.localStorage.removeItem("userEmail");
      window.localStorage.removeItem("userHouse");
      window.localStorage.removeItem("hack_session");
    } catch {
      // Ignore storage access errors
    }
    setCustomer(null);
    router.push("/login");
  };

  const houseCfg = HOUSE_CONFIG[houseKey] || HOUSE_CONFIG.DATURA;
  const isHouseMember = isHouseSubscribed(houseKey);
  const displayName =
    [customer?.firstName, customer?.lastName].filter(Boolean).join(" ").trim() ||
    customer?.email?.split("@")[0] ||
    "Guest Traveller";
  const firstName = customer?.firstName || displayName.split(" ")[0] || "Traveller";
  const currentLvl = karmaData.evolution?.currentLevel;
  const levelLabel = currentLvl
    ? `LEVEL ${String(currentLvl.level).padStart(2, "0")} // ${houseKey}`
    : `INITIATE // ${houseKey}`;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f1ebdd", color: "#171719" }}>
      <Navbar />

      <main style={{ flex: 1, display: "flex", width: "100%" }} className="acc-shell">
        <style>{`
          .acc-shell {
            display: grid;
            grid-template-columns: 256px minmax(0, 1fr);
            min-height: calc(100vh - 76px);
          }
          .acc-sidebar {
            background: #e6dfce;
            border-right: 1px solid #c9c1b0;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 24px 16px;
          }
          .acc-mobile-tabs {
            display: none;
          }
          .acc-content {
            padding: clamp(24px, 4vw, 44px) clamp(20px, 4vw, 48px);
            max-width: 1120px;
            width: 100%;
          }
          @media (max-width: 900px) {
            .acc-shell {
              grid-template-columns: 1fr;
            }
            .acc-sidebar {
              display: none;
            }
            .acc-mobile-tabs {
              display: flex;
              overflow-x: auto;
              gap: 8px;
              padding: 12px 16px;
              background: #e6dfce;
              border-bottom: 1px solid #c9c1b0;
              -webkit-overflow-scrolling: touch;
            }
            .acc-content {
              padding: 20px 16px 40px;
            }
          }
        `}</style>

        {/* Desktop Left Sidebar (#E6DFCE) */}
        <aside className="acc-sidebar" aria-label="Account navigation">
          <div>
            {/* Member Mini-Card */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingBottom: "20px",
                marginBottom: "18px",
                borderBottom: "1px solid rgba(23,23,25,0.12)",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  flexShrink: 0,
                  background: "#ffffff",
                  border: `1px solid ${houseCfg.color}`,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={houseCfg.poster}
                  alt={houseCfg.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    color: "#6e6a64",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {levelLabel}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "13.5px",
                    fontWeight: 700,
                    color: "#171719",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {displayName}
                </div>
              </div>
            </div>

            {/* Primary Navigation List */}
            <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      textAlign: "left",
                      padding: "10px 12px",
                      background: isActive ? "#171719" : "transparent",
                      color: isActive ? "#f1ebdd" : "#3f3d3a",
                      border: "none",
                      fontFamily: "var(--font-sans)",
                      fontSize: "10.5px",
                      fontWeight: 700,
                      letterSpacing: "1.1px",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "background 0.15s ease, color 0.15s ease",
                    }}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "6px",
                          height: "6px",
                          background: "#eac52b",
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Logout Action */}
          <div style={{ paddingTop: "20px", borderTop: "1px solid rgba(23,23,25,0.12)", marginTop: "24px" }}>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                width: "100%",
                padding: "8px 12px",
                background: "transparent",
                border: "none",
                color: "#4e4a44",
                fontFamily: "var(--font-sans)",
                fontSize: "10.5px",
                fontWeight: 700,
                letterSpacing: "1.1px",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              <LogoutIcon />
              <span>LOGOUT</span>
            </button>
          </div>
        </aside>

        {/* Mobile Horizontal Navigation Strip */}
        <div className="acc-mobile-tabs" role="tablist" aria-label="Account sections">
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                style={{
                  flexShrink: 0,
                  padding: "8px 12px",
                  background: isActive ? "#171719" : "#f1ebdd",
                  color: isActive ? "#f1ebdd" : "#171719",
                  border: `1px solid ${isActive ? "#171719" : "#c9c1b0"}`,
                  fontFamily: "var(--font-sans)",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {tab.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleLogout}
            style={{
              flexShrink: 0,
              padding: "8px 12px",
              background: "transparent",
              color: "#3f3d3a",
              border: "1px solid #c9c1b0",
              fontFamily: "var(--font-sans)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "1px",
              textTransform: "uppercase",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            LOGOUT
          </button>
        </div>

        {/* Active Tab Main Workspace */}
        <section className="acc-content">
          {!customer && karmaData.source !== "loading" && activeTab === "overview" && (
            <div
              style={{
                background: "#e6dfce",
                border: "1px solid #c9c1b0",
                borderLeft: `4px solid ${houseCfg.color}`,
                padding: "12px 16px",
                marginBottom: "20px",
                fontSize: "12px",
                lineHeight: "18px",
                color: "#3f3d3a",
              }}
            >
              Viewing an unauthenticated session. Karma balances shown reflect the live server ledger (empty until a customer account is connected via{" "}
              <a href="/login" style={{ color: "#171719", fontWeight: 700, textDecoration: "underline" }}>
                Login
              </a>
              ).
            </div>
          )}

          {activeTab === "overview" && (
            <OverviewTab
              customerName={firstName}
              houseKey={houseKey}
              isHouseMember={isHouseMember}
              stats={karmaData.stats}
              evolution={karmaData.evolution}
              environmental={karmaData.environmental}
              transactions={karmaData.transactions}
              onNavigate={handleTabChange}
            />
          )}

          {activeTab === "orders" && <MyOrdersTab />}

          {activeTab === "karma" && (
            <KarmaWalletTab
              stats={karmaData.stats}
              environmental={karmaData.environmental}
              transactions={karmaData.transactions}
            />
          )}

          {activeTab === "evolution" && (
            <EvolutionJourneyTab stats={karmaData.stats} evolution={karmaData.evolution} />
          )}

          {activeTab === "house" && <MyHouseTab houseKey={houseKey} />}

          {activeTab === "membership" && <HouseMembershipTab houseKey={houseKey} />}

          {activeTab === "info" && <AccountInfoTab customer={customer} />}

          {activeTab === "addresses" && <AddressesTab customer={customer} />}

          {activeTab === "payments" && <PaymentMethodsTab />}

          {activeTab === "settings" && <SettingsTab onLogout={handleLogout} />}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "100vh", background: "#f1ebdd", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "1.4px", color: "#85817b" }}>
          LOADING ACCOUNT...
        </div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}

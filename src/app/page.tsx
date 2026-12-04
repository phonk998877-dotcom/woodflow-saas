"use client";

import { useState } from "react";

type Order = {
  id: string;
  customer: string;
  product: string;
  due: string;
  status: "In production" | "Materials" | "Ready";
  progress: number;
  amount: string;
};

const initialOrders: Order[] = [
  { id: "WF-0248", customer: "Olivia Rhye", product: "Oak kitchen cabinets", due: "Dec 12, 2026", status: "In production", progress: 68, amount: "$4,850" },
  { id: "WF-0247", customer: "Phoenix Baker", product: "Walnut dining table", due: "Dec 14, 2026", status: "Materials", progress: 24, amount: "$2,400" },
  { id: "WF-0246", customer: "Lana Steiner", product: "Minimal wardrobe", due: "Dec 09, 2026", status: "Ready", progress: 100, amount: "$3,200" },
  { id: "WF-0245", customer: "Demi Wilkinson", product: "Floating TV unit", due: "Dec 18, 2026", status: "In production", progress: 45, amount: "$1,650" }
];

const navItems = [
  { label: "Overview", icon: "◫" },
  { label: "Projects", icon: "▤" },
  { label: "Customers", icon: "♙" },
  { label: "Materials", icon: "▧" },
  { label: "Calculator", icon: "⌗" },
  { label: "Finance", icon: "↗" }
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [orders, setOrders] = useState(initialOrders);
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");

  function addProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!customer.trim() || !product.trim()) return;
    const nextNumber = 249 + orders.length - initialOrders.length;
    setOrders([{ id: `WF-0${nextNumber}`, customer, product, due: "To be scheduled", status: "Materials", progress: 0, amount: "—" }, ...orders]);
    setCustomer("");
    setProduct("");
    setShowForm(false);
    setActive("Projects");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("Overview")}>
          <span className="brand-mark">W</span>
          <span>woodflow<span className="brand-period">.</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switch">
          <div className="workspace-avatar">S</div>
          <div className="workspace-copy"><strong>Studio North</strong><span>Free workspace</span></div>
          <span className="chevron">⌄</span>
        </div>
        <div className="nav-label">MENU</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.label} className={active === item.label ? "nav-item active" : "nav-item"} onClick={() => setActive(item.label)}>
              <span className="nav-icon">{item.icon}</span><span>{item.label}</span>
              {item.label === "Projects" && <span className="nav-count">{orders.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">✳</div>
            <strong>Make room to grow</strong>
            <p>Unlock more projects and smarter workshop insights.</p>
            <button onClick={() => alert("Plans will be available after the MVP validation.")}>Explore plans <span>↗</span></button>
          </div>
          <button className="nav-item settings-item" onClick={() => setActive("Settings")}><span className="nav-icon">⚙</span>Settings</button>
          <div className="profile">
            <div className="profile-avatar">SN</div>
            <div className="profile-copy"><strong>Studio North</strong><span>Owner account</span></div>
            <span className="more">•••</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{active}</strong></div>
          <div className="top-actions">
            <span className="today-label">Friday, December 4, 2026</span>
            <button className="icon-button" aria-label="Notifications">♧<i /></button>
            <div className="top-avatar">SN</div>
          </div>
        </header>

        <div className="content">
          {active === "Overview" ? (
            <>
              <div className="page-heading">
                <div><div className="eyebrow">YOUR WORKSHOP AT A GLANCE</div><h1>Good morning, Studio North <span className="wave">✳</span></h1><p>Here’s what’s happening in your workshop today.</p></div>
                <button className="primary-button" onClick={() => setShowForm(true)}><span>＋</span> New project</button>
              </div>

              <div className="stats-grid">
                <article className="stat-card"><div className="stat-top"><span>Active projects</span><span className="stat-icon lavender">▤</span></div><div className="stat-value">12</div><div className="stat-foot"><span className="trend">↗ 2</span><span>vs. last month</span></div></article>
                <article className="stat-card"><div className="stat-top"><span>Due this week</span><span className="stat-icon peach">◷</span></div><div className="stat-value">4</div><div className="stat-foot"><span className="neutral">On track</span><span>across all projects</span></div></article>
                <article className="stat-card"><div className="stat-top"><span>Monthly revenue</span><span className="stat-icon mint">$</span></div><div className="stat-value">$18,420</div><div className="stat-foot"><span className="trend">↗ 12.8%</span><span>vs. last month</span></div></article>
                <article className="stat-card"><div className="stat-top"><span>Pending quotes</span><span className="stat-icon blue">⌁</span></div><div className="stat-value">6</div><div className="stat-foot"><span className="neutral">Needs attention</span><span>awaiting approval</span></div></article>
              </div>

              <div className="section-row"><div><h2>Recent projects</h2><p>Keep an eye on work moving through your shop.</p></div><button className="text-button" onClick={() => setActive("Projects")}>View all projects <span>→</span></button></div>

              <div className="table-card">
                <div className="table-toolbar"><div className="table-title">Project pipeline <span className="table-total">{orders.length} projects</span></div><button className="filter-button" onClick={() => setActive("Projects")}>All projects <span>⌄</span></button></div>
                <div className="table-wrap"><table><thead><tr><th>PROJECT</th><th>CUSTOMER</th><th>DUE DATE</th><th>STATUS</th><th>PROGRESS</th><th>VALUE</th></tr></thead><tbody>
                  {orders.slice(0, 5).map((order) => <tr key={order.id}><td><div className="project-cell"><span className="project-dot">{order.product.startsWith("Oak") ? "O" : order.product.startsWith("Walnut") ? "W" : order.product.startsWith("Minimal") ? "M" : "F"}</span><span><strong>{order.product}</strong><small>{order.id}</small></span></div></td><td>{order.customer}</td><td>{order.due}</td><td><span className={`status status-${order.status === "Ready" ? "ready" : order.status === "Materials" ? "materials" : "production"}`}><i />{order.status}</span></td><td><div className="progress-cell"><div className="progress-track"><span style={{ width: `${order.progress}%` }} /></div><small>{order.progress}%</small></div></td><td className="amount">{order.amount}</td></tr>)}
                </tbody></table></div>
                <div className="table-footer"><span>Showing {Math.min(orders.length, 5)} of {orders.length} projects</span><button onClick={() => setActive("Projects")}>See project list →</button></div>
              </div>

              <div className="bottom-grid">
                <article className="insight-card"><div className="insight-heading"><div><span className="eyebrow">WORKSHOP INSIGHT</span><h3>Materials to keep in stock</h3></div><span className="insight-symbol">✳</span></div><p>Based on your current project pipeline, these materials may need a restock soon.</p><div className="material-line"><span className="material-swatch oak" /><span className="material-name">Natural oak board</span><strong>3 sheets</strong><span className="low-stock">Low stock</span></div><div className="material-line"><span className="material-swatch walnut" /><span className="material-name">Walnut veneer</span><strong>2 rolls</strong><span className="low-stock">Low stock</span></div><button className="text-button" onClick={() => setActive("Materials")}>Manage inventory →</button></article>
                <article className="quote-card"><div className="quote-top"><span className="eyebrow">QUICK TIP</span><span className="quote-spark">✦</span></div><h3>A little planning goes a long way.</h3><p>Track material costs as you go to get a clearer picture of each project’s profit margin.</p><button onClick={() => setActive("Calculator")}>Open cost calculator <span>→</span></button></article>
              </div>
              <footer className="footer-note">Made for makers, by makers. <span>WoodFlow · Preview build 0.1.0</span></footer>
            </>
          ) : (
            <div className="placeholder-page">
              <div className="eyebrow">WOODFLOW WORKSPACE</div><h1>{active}</h1>
              <p>{active === "Projects" ? "Your custom furniture jobs, from first quote to final delivery." : active === "Customers" ? "Keep customer details and project history in one place." : active === "Materials" ? "Track boards, finishes and hardware used across your projects." : active === "Calculator" ? "Estimate material usage, labor and project pricing." : active === "Finance" ? "Understand revenue, expenses and project profitability." : "Manage your workshop preferences and workspace details."}</p>
              {active === "Projects" ? <><button className="primary-button" onClick={() => setShowForm(true)}>＋ New project</button><div className="simple-list">{orders.map(o => <div key={o.id}><strong>{o.product}</strong><span>{o.customer} · {o.id}</span><em>{o.status}</em></div>)}</div></> : <div className="coming-card"><span>✳</span><h2>Coming in the next build</h2><p>This section is planned for the WoodFlow MVP. We’re building it step by step.</p></div>}
            </div>
          )}
        </div>
      </section>

      {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><form className="project-modal" onSubmit={addProject} onClick={e => e.stopPropagation()}><button type="button" className="modal-close" onClick={() => setShowForm(false)}>×</button><div className="eyebrow">PROJECT DETAILS</div><h2>Create a project</h2><p>Add a new custom furniture order to your pipeline.</p><label>Customer name<input value={customer} onChange={e => setCustomer(e.target.value)} placeholder="e.g. Alex Morgan" required /></label><label>Project name<input value={product} onChange={e => setProduct(e.target.value)} placeholder="e.g. Custom oak bookshelf" required /></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button" type="submit">Create project</button></div></form></div>}
    </main>
  );
}

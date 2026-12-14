import { useMemo, useState } from 'react';
import './AdminDashboard.css';
import { Link } from 'react-router';

const initialOrders = [
    { id: 'MC-1048', customer: 'Arjun K', item: 'Porsche 911 GT3 RS', date: '30 Nov 2026', amount: 2499, status: 'Processing' },
    { id: 'MC-1047', customer: 'Nihal P', item: 'Nissan Skyline R34', date: '30 Nov 2026', amount: 1899, status: 'Shipped' },
    { id: 'MC-1046', customer: 'Adithya S', item: 'Classic Garage Diorama', date: '29 Nov 2026', amount: 3299, status: 'Delivered' },
    { id: 'MC-1045', customer: 'Faris M', item: 'Mercedes-Benz 300 SL', date: '29 Nov 2026', amount: 1499, status: 'Pending' },
    { id: 'MC-1044', customer: 'Rohan T', item: 'Toyota Supra MK4', date: '28 Nov 2026', amount: 2199, status: 'Cancelled' },
];

const initialProducts = [
    { id: 'PR-001', name: 'Porsche 911 GT3 RS', brand: 'Mini GT', category: 'Diecast', scale: '1:64', stock: 18, price: 2499, status: 'Active' },
    { id: 'PR-002', name: 'Nissan Skyline R34', brand: 'Hot Wheels', category: 'Diecast', scale: '1:64', stock: 3, price: 1899, status: 'Active' },
    { id: 'PR-003', name: 'Classic Garage Diorama', brand: 'Moon Cast', category: 'Diorama', scale: '1:64', stock: 0, price: 3299, status: 'Out of stock' },
    { id: 'PR-004', name: 'Mercedes-Benz 300 SL', brand: 'Maisto', category: 'Diecast', scale: '1:18', stock: 12, price: 1499, status: 'Active' },
    { id: 'PR-005', name: 'Toyota Supra MK4', brand: 'Greenlight', category: 'Diecast', scale: '1:43', stock: 7, price: 2199, status: 'Active' },
];

const navGroups = [
    {
        label: 'OVERVIEW', items: [
            { name: 'Dashboard', icon: '/images/icons/icons8-dashboard-100.png' },
            { name: 'Analytics', icon: '/images/icons/icons8-combo-chart-100.png' }
        ]
    },
    {
        label: 'STORE MANAGEMENT', items: [
            { name: 'Products', icon: '/images/icons/product van.png' },
            { name: 'Orders', icon: '/images/icons/icons8-receipt-approved-100.png' },
            { name: 'Inventory', icon: '/images/icons/icons8-sheets-100.png' },
            { name: 'Categories & Brands', icon: '/images/icons/icons8-tags-100.png' }
        ]
    },
    {
        label: 'PEOPLE', items: [
            { name: 'Customers', icon: '/images/icons/icons8-customers-100.png' },
            { name: 'Sellers', icon: '/images/icons/seller.png' },
            { name: 'Reviews', icon: '/images/icons/icons8-star-100.png' }
        ]
    },
    {
        label: 'GROWTH', items: [
            { name: 'Coupons & Offers', icon: '/images/icons/promo-code.png' },
            { name: 'Website Content', icon: '/images/icons/icons8-wallpaper-100.png' },
            { name: 'Reports', icon: '/images/icons/icons8-reports-100.png' }
        ]
    },
];

function Icon({ name, size = 18 }) {
    const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
    const paths = {
        grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
        chart: <><path d="M3 3v18h18" /><path d="m7 14 4-4 3 3 6-7" /></>,
        box: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="M3 8v9l9 5 9-5V8M12 13v9" /></>,
        bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
        layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
        tag: <><path d="M20 13 11 22l-9-9V2h11l7 7a3 3 0 0 1 0 4Z" /><circle cx="7" cy="7" r="1" /></>,
        users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
        store: <><path d="M3 10h18l-1.5-6h-15L3 10Z" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
        star: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></>,
        ticket: <><path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3v4Z" /><path d="M13 4v2m0 4v2m0 4v2" /></>,
        image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
        file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8m-8 4h8" /></>,
        search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
        bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
        chevron: <path d="m9 18 6-6-6-6" />,
        plus: <><path d="M12 5v14M5 12h14" /></>,
        download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
        menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
        settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4L5.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1L9 7.3h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" /></>,
        logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
        arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
        close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    };
    return <svg {...common}>{paths[name] || paths.grid}</svg>;
}

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`;

export function AdminDashboard() {
    const [active, setActive] = useState('Dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [orders, setOrders] = useState(initialOrders);
    const [products, setProducts] = useState(initialProducts);
    const [period, setPeriod] = useState('Last 7 days');
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', brand: '', category: 'Diecast', scale: '1:64', stock: 1, price: 0 });
    const [toast, setToast] = useState('');

    const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
    const filteredProducts = useMemo(() => products.filter((p) => `${p.name} ${p.brand} ${p.category} ${p.id}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
    const filteredOrders = useMemo(() => orders.filter((o) => `${o.id} ${o.customer} ${o.item} ${o.status}`.toLowerCase().includes(query.toLowerCase())), [orders, query]);

    const addProduct = (event) => {
        event.preventDefault();
        if (!newProduct.name.trim()) return;
        const product = { ...newProduct, id: `PR-${String(products.length + 1).padStart(3, '0')}`, stock: Number(newProduct.stock), price: Number(newProduct.price), status: Number(newProduct.stock) > 0 ? 'Active' : 'Out of stock' };
        setProducts((current) => [product, ...current]);
        setNewProduct({ name: '', brand: '', category: 'Diecast', scale: '1:64', stock: 1, price: 0 });
        setShowAddProduct(false);
        notify('Product added to the demo inventory.');
    };

    const updateOrderStatus = (id, status) => {
        setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
        notify(`${id} marked as ${status.toLowerCase()}.`);
    };

    const pageTitle = active === 'Dashboard' ? 'Dashboard overview' : active;
    const pageSubtitle = active === 'Dashboard' ? 'Here’s what’s happening in your garage today.' : `Manage your Moon Cast ${active.toLowerCase()} from one place.`;

    return (
        <div className="mc-admin">
            {sidebarOpen && <button className="mc-admin-scrim" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
            <aside className={`admin-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
                <div className="admin-brand-logo-div">
                    <Link to="/" className="admin-brand-logo">
                        <img src="/images/icons/moon-cast-brand-logo.png" />
                    </Link>
                    <button className="admin-mobile-close" onClick={() => setSidebarOpen(false)}>
                        <img src="/images/icons/icons8-multiply-96.png" />
                    </button>
                </div>
                <div className="admin-store-chip"><span className="admin-live-dot" /> Store status <b>Online</b></div>
                <nav className="admin-nav" aria-label="Admin navigation">
                    {navGroups.map((group) => (
                        <div className="mc-nav-group" key={group.label}>
                            <p>{group.label}</p>
                            {group.items.map((item) => (
                                <button key={item.name}
                                    className={`mc-nav-link ${active === item.name ? 'active' : ''}`}
                                    onClick={() => {
                                        setActive(item.name);
                                        setSidebarOpen(false);
                                        setQuery('');
                                    }}
                                >
                                    <img src={item.icon} alt={item.name} />
                                    <span>{item.name}</span>
                                    {active === item.name && <i />}
                                </button>
                            ))}
                        </div>
                    ))}
                </nav>
                <div className="admin-sidebar-bottom">
                    <div className="mc-admin-profile">
                        <div className="mc-avatar">MC</div>
                        <div><b>Moon Cast Admin</b><small>Super administrator</small></div>
                        <button aria-label="Log out" onClick={() => notify('Connect this action to your admin logout API.')}>
                            <img className="mc-logout" src="/images/icons/icons8-log-out-100.png" alt="Logout" />
                        </button>
                    </div>
                </div>
            </aside>

            <main className="mc-main">
                <header className="mc-topbar">
                    <button className="admin-menu-button" onClick={() => setSidebarOpen(true)}>
                        <Icon name="menu" />
                    </button>
                    <div className="mc-breadcrumb">
                        Moon Cast <Icon name="chevron" size={14} /> <span>Admin</span>
                    </div>
                    <div className="mc-top-actions">
                        <label className="mc-global-search">
                            <img src="/images/icons/icons8-search-10.png" />
                            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products or orders..." />
                        </label>
                        <button className="mc-icon-button mc-notification" onClick={() =>
                            notify('You’re all caught up!')}>
                            <img src="/images/icons/icons8-notification-100.png" /> <i />
                        </button>
                        <div className="mc-top-avatar">MC</div>
                    </div>
                </header>

                <div className="mc-content">
                    <div className="mc-page-heading">
                        <div>
                            <div className="mc-eyebrow">MONDAY, 30 NOVEMBER 2026 <span>•</span> STORE CONTROL</div>
                            <h1>{pageTitle}</h1><p>{pageSubtitle}</p>
                        </div>
                        <div className="mc-heading-actions">
                            <button className="mc-button mc-button-outline" onClick={() => notify('Connect report export to your backend.')}>
                                <img src="/images/icons/icons8-so-arrow-bracket-right-reverse-100.png" alt="" /> Export
                            </button>
                            <button className="mc-button mc-button-primary" onClick={() => { setActive('Products'); setShowAddProduct(true); }}>
                                <img src="/images/icons/icons8-plus-symbol-100.png" alt="" /> Add product
                            </button>
                        </div>
                    </div>

                    {active === 'Dashboard' || active === 'Analytics' || active === 'Reports' ? <>
                        <section className="mc-stat-grid">
                            <StatCard label="Total revenue" value="₹1,84,650" change="12.8%" note="vs. previous month" icon="/images/icons/icons8-combo-chart-100.png" tone="green" />
                            <StatCard label="Total orders" value="248" change="8.4%" note="vs. previous month" icon="/images/icons/icons8-paper-bag-100.png" tone="blue" />
                            <StatCard label="Active products" value={String(products.length + 343)} change="6 new" note="this month" icon="/images/icons/product van.png" tone="gold" />
                            <StatCard label="Customers" value="1,286" change="18.2%" note="vs. previous month" icon="/images/icons/icons8-customers-100.png" tone="violet" />
                        </section>

                        <section className="mc-dashboard-grid">
                            <div className="mc-panel mc-sales-panel">
                                <div className="mc-panel-heading"><div><h2>Sales overview</h2><p>Revenue performance across your store</p></div><select value={period} onChange={(e) => setPeriod(e.target.value)}><option>Last 7 days</option><option>Last 30 days</option><option>Last 12 months</option></select></div>
                                <div className="mc-chart-summary"><strong>₹42,890</strong><span><b>↗ 12.8%</b> compared to last period</span></div>
                                <div className="mc-chart"><div className="mc-chart-y"><span>₹12k</span><span>₹9k</span><span>₹6k</span><span>₹3k</span><span>₹0</span></div><div className="mc-chart-plot"><div className="mc-chart-gridlines"><i /><i /><i /><i /><i /></div><div className="mc-bars">{(period === 'Last 7 days' ? [['Mon', 42], ['Tue', 68], ['Wed', 52], ['Thu', 82], ['Fri', 61], ['Sat', 95], ['Sun', 73]] : period === 'Last 30 days' ? [['W1', 48], ['W2', 72], ['W3', 60], ['W4', 91]] : [['Jan', 35], ['Feb', 48], ['Mar', 43], ['Apr', 68], ['May', 59], ['Jun', 78], ['Jul', 65], ['Aug', 91], ['Sep', 72], ['Oct', 84], ['Nov', 96], ['Dec', 76]]).map(([day, height], index) => <div className="mc-bar-column" key={day}><div className={`mc-bar ${index === 5 && period === 'Last 7 days' ? 'highlight' : ''}`} style={{ height: `${height}%` }}><span>{day === 'Sat' ? '₹8,420' : ''}</span></div><small>{day}</small></div>)}</div></div></div>
                            </div>
                            <div className="mc-panel mc-category-panel"><div className="mc-panel-heading"><div><h2>Category split</h2><p>Product catalogue distribution</p></div><button className="mc-more-button" onClick={() => setActive('Categories & Brands')}>•••</button></div><div className="mc-donut-wrap"><div className="mc-donut"><div><strong>348</strong><small>Products</small></div></div></div><div className="mc-legend"><span><i className="legend-one" /> Diecast <b>62%</b></span><span><i className="legend-two" /> Diorama <b>24%</b></span><span><i className="legend-three" /> Accessories <b>14%</b></span></div></div>
                        </section>

                        <section className="mc-lower-grid">
                            <div className="mc-panel mc-table-panel"><PanelHeading title="Recent orders" subtitle="Keep track of your latest customer orders" action="View all" onAction={() => setActive('Orders')} /><OrdersTable orders={orders.slice(0, 4)} onStatus={updateOrderStatus} compact /></div>
                            <div className="mc-panel mc-stock-panel"><PanelHeading title="Stock alerts" subtitle="Products that need your attention" action="View inventory" onAction={() => setActive('Inventory')} />{products.filter((p) => p.stock <= 5).length ? products.filter((p) => p.stock <= 5).map((p) => <div className="mc-stock-row" key={p.id}><div className="mc-product-thumb">{p.category === 'Diorama' ? '▧' : '◈'}</div><div className="mc-stock-info"><b>{p.name}</b><small>{p.brand} · {p.scale}</small></div><span className={`mc-stock-count ${p.stock === 0 ? 'zero' : ''}`}>{p.stock === 0 ? 'Sold out' : `${p.stock} left`}</span></div>) : <EmptyState text="All products are sufficiently stocked." />}</div>
                        </section>
                    </> : null}

                    {active === 'Products' || active === 'Inventory' ? <section className="mc-panel mc-full-panel"><div className="mc-panel-heading"><div><h2>{active === 'Products' ? 'Product catalogue' : 'Inventory overview'}</h2><p>{active === 'Products' ? 'Manage your diecast collection and store listings.' : 'Monitor stock levels and availability.'}</p></div><button className="mc-button mc-button-primary" onClick={() => setShowAddProduct(true)}><Icon name="plus" size={16} /> Add product</button></div><div className="mc-table-toolbar"><span>{filteredProducts.length} products found</span><select aria-label="Filter category"><option>All categories</option><option>Diecast</option><option>Diorama</option></select></div><ProductsTable products={filteredProducts} onDelete={(id) => { setProducts((current) => current.filter((p) => p.id !== id)); notify('Product removed from demo inventory.'); }} /></section> : null}

                    {active === 'Orders' ? <section className="mc-panel mc-full-panel"><PanelHeading title="Order management" subtitle="Review purchases and update fulfilment status" /><div className="mc-table-toolbar"><span>{filteredOrders.length} orders found</span><select aria-label="Filter orders"><option>All statuses</option><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></div><OrdersTable orders={filteredOrders} onStatus={updateOrderStatus} /></section> : null}

                    {['Customers', 'Sellers', 'Reviews', 'Coupons & Offers', 'Website Content', 'Categories & Brands', 'Settings'].includes(active) ? <PlaceholderSection section={active} notify={notify} /> : null}

                    <footer className="mc-footer"><span>© 2026 Moon Cast · Admin Studio</span><span>Built for collectors, by collectors <b>✦</b></span></footer>
                </div>
            </main>

            {showAddProduct && <div className="mc-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowAddProduct(false); }}><form className="mc-modal" onSubmit={addProduct}><div className="mc-modal-heading"><div><span className="mc-eyebrow">CATALOGUE</span><h2>Add a product</h2><p>Add a new item to your demo inventory.</p></div><button type="button" className="mc-icon-button" onClick={() => setShowAddProduct(false)} aria-label="Close"><Icon name="close" /></button></div><label>Product name<input required value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="e.g. Lamborghini Aventador" /></label><div className="mc-form-row"><label>Brand<input value={newProduct.brand} onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })} placeholder="e.g. Mini GT" /></label><label>Category<select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}><option>Diecast</option><option>Diorama</option><option>Accessories</option></select></label></div><div className="mc-form-row"><label>Scale<select value={newProduct.scale} onChange={(e) => setNewProduct({ ...newProduct, scale: e.target.value })}>{['1:64', '1:43', '1:32', '1:24', '1:18', '1:12'].map((scale) => <option key={scale}>{scale}</option>)}</select></label><label>Stock quantity<input type="number" min="0" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} /></label></div><label>Selling price (₹)<input type="number" min="0" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} /></label><div className="mc-modal-actions"><button type="button" className="mc-button mc-button-outline" onClick={() => setShowAddProduct(false)}>Cancel</button><button type="submit" className="mc-button mc-button-primary">Save product</button></div></form></div>}
            {toast && <div className="mc-toast"><span>✓</span>{toast}</div>}
        </div>
    );
}

function StatCard({ label, value, change, note, icon, tone }) {
    return <div className="mc-stat-card">
        <div className={`mc-stat-icon ${tone}`}>
            <img src={icon} alt="" />
        </div>
        <span className="mc-stat-label">{label}</span><strong>{value}</strong>
        <div className="mc-stat-foot"><b>{change}</b><span>{note}</span></div>
        <div className="mc-stat-spark"><i /><i /><i /><i /><i /><i /><i /></div>
    </div>;
}

function PanelHeading({ title, subtitle, action, onAction }) {
    return <div className="mc-panel-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action && <button className="mc-text-action" onClick={onAction}>{action}<Icon name="chevron" size={14} /></button>}</div>;
}

function StatusBadge({ status }) {
    const cls = status.toLowerCase().replaceAll(' ', '-');
    return <span className={`mc-status ${cls}`}><i />{status}</span>;
}

function OrdersTable({ orders, onStatus, compact = false }) {
    if (!orders.length) return <EmptyState text="No orders match your search." />;
    return <div className="mc-table-scroll"><table className="mc-table"><thead><tr><th>ORDER ID</th><th>CUSTOMER</th><th>ITEM</th><th>AMOUNT</th><th>STATUS</th>{!compact && <th>UPDATE</th>}</tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><b className="mc-order-id">{order.id}</b><small>{order.date}</small></td><td>{order.customer}</td><td className="mc-item-cell">{order.item}</td><td><b>{money(order.amount)}</b></td><td><StatusBadge status={order.status} /></td>{!compact && <td><select className="mc-status-select" value={order.status} onChange={(e) => onStatus(order.id, e.target.value)} aria-label={`Update ${order.id} status`}>{['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}</select></td>}</tr>)}</tbody></table></div>;
}

function ProductsTable({ products, onDelete }) {
    if (!products.length) return <EmptyState text="No products match your search." />;
    return <div className="mc-table-scroll"><table className="mc-table"><thead><tr><th>PRODUCT</th><th>BRAND</th><th>CATEGORY</th><th>SCALE</th><th>STOCK</th><th>PRICE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{products.map((p) => <tr key={p.id}><td><div className="mc-product-cell"><div className="mc-product-thumb">{p.category === 'Diorama' ? '▧' : '◈'}</div><div><b>{p.name}</b><small>{p.id}</small></div></div></td><td>{p.brand || '—'}</td><td>{p.category}</td><td>{p.scale}</td><td><b className={p.stock <= 5 ? 'mc-low-stock' : ''}>{p.stock}</b></td><td><b>{money(p.price)}</b></td><td><StatusBadge status={p.status} /></td><td><button className="mc-row-action" onClick={() => onDelete(p.id)} title="Remove demo product">•••</button></td></tr>)}</tbody></table></div>;
}

function EmptyState({ text }) { return <div className="mc-empty-state"><span>✦</span><p>{text}</p></div>; }

function PlaceholderSection({ section, notify }) {
    const descriptions = {
        Customers: ['Customer directory', 'View customer profiles, account activity and purchase history.'],
        Sellers: ['Seller marketplace', 'Review seller applications, manage accounts and monitor seller performance.'],
        Reviews: ['Customer reviews', 'Moderate product feedback and keep the Moon Cast community helpful.'],
        'Coupons & Offers': ['Promotions & coupons', 'Create discount codes and manage seasonal campaigns.'],
        'Website Content': ['Storefront content', 'Manage homepage banners, featured collections and promotional sections.'],
        'Categories & Brands': ['Catalogue structure', 'Organise product categories, brands and scale options.'],
        Settings: ['Admin settings', 'Manage store preferences, access controls and notifications.'],
    };
    const [title, subtitle] = descriptions[section] || ['Management', 'Manage your store.'];
    return <section className="mc-panel mc-coming-panel"><div className="mc-coming-icon"><Icon name="layers" size={25} /></div><span className="mc-eyebrow">MOON CAST MANAGEMENT</span><h2>{title}</h2><p>{subtitle}</p><div className="mc-coming-note"><span>✦</span><div><b>Section ready for backend integration</b><small>This dashboard starter includes the layout and navigation. Connect this section to your existing MERN API to manage live records.</small></div></div><button className="mc-button mc-button-primary" onClick={() => notify(`${section} is a UI placeholder. Connect its API to enable live management.`)}>Got it</button></section>;
}

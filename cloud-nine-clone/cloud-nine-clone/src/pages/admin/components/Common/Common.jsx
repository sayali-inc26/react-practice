import { Search, ChevronLeft, ChevronRight, Download, Plus } from "lucide-react";
import "./Common.css";

export function PageHeader({ title, description, children }) {
    return (
        <div className="page-head">
            <div>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <div className="head-actions">{children}</div>
        </div>
    );
}

export function ActionButton({ children, type = "light", onClick }) {
    return (
        <button type="button" className={`action-btn ${type}`} onClick={onClick}>
            {children}
        </button>
    );
}

export function Status({ value }) {
    const active = value?.toLowerCase() === "active";
    return (
        <span className={`status ${active ? "status-active" : "status-pending"}`}>
            <span /> {value}
        </span>
    );
}

export function SearchBar({ value, onChange, placeholder = "Search..." }) {
    return (
        <label className="search-box">
            <Search size={18} />
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </label>
    );
}

export function Pagination({ page, pages, onChange, start, end, total, itemName }) {
    return (
        <div className="pagination">
            <span>Showing {start}–{end} of {total} {itemName}</span>
            <div>
                <button disabled={page === 1} onClick={() => onChange(page - 1)}>
                    <ChevronLeft size={18} />
                </button>
                <span>Page {page} of {pages}</span>
                <button disabled={page === pages} onClick={() => onChange(page + 1)}>
                    <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}

export function ExportButton({ onClick }) {
    return <ActionButton onClick={onClick}><Download size={17} /> Export</ActionButton>;
}

export function AddButton({ children = "Add", onClick }) {
    return <button type="submit" className="action-btn primary" onClick={onClick}><Plus size={17} /> {children}</button>;
}

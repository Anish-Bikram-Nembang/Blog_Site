import LedgerEntry from "./LedgerEntry";

export default function Ledger() {
    return (
        <div className="flex flex-col items-center py-2">
            {Array.from({ length: 5 }, () => (
                <LedgerEntry />
            ))}
        </div>
    );
}

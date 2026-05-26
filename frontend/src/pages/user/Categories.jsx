import { useEffect, useMemo, useState } from "react";
import { getExpenses } from "../../services/ExpenseService";
import { formatCurrency } from "../../utils/formatters";

export default function Categories() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    getExpenses().then(setExpenses);
  }, []);

  const categories = useMemo(() => {
    const grouped = expenses.reduce((acc, item) => {
      const key = item.paymentMethod || "Other";
      if (!acc[key]) acc[key] = { count: 0, total: 0 };
      acc[key].count += 1;
      acc[key].total += Number(item.rs || 0);
      return acc;
    }, {});

    return Object.entries(grouped).sort((a, b) => b[1].total - a[1].total);
  }, [expenses]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>
        <p className="text-sm text-gray-500">Grouped by payment method for now.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {categories.length ? (
          categories.map(([name, data]) => (
            <div key={name} className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-semibold text-gray-900">{name}</p>
              <p className="mt-2 text-2xl font-semibold">{formatCurrency(data.total)}</p>
              <p className="text-sm text-gray-500">{data.count} transactions</p>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white p-5 text-gray-500">
            No categories yet.
          </div>
        )}
      </div>
    </div>
  );
}

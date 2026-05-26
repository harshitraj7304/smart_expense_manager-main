import { useEffect, useMemo, useState } from "react";
import { getExpenses } from "../../services/ExpenseService";
import { formatCurrency } from "../../utils/formatters";

export default function Reports() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getExpenses()
      .then(setExpenses)
      .finally(() => setLoading(false));
  }, []);

  const report = useMemo(() => {
    const total = expenses.reduce((sum, item) => sum + Number(item.rs || 0), 0);
    const byMethod = expenses.reduce((acc, item) => {
      const key = item.paymentMethod || "Other";
      acc[key] = (acc[key] || 0) + Number(item.rs || 0);
      return acc;
    }, {});

    return {
      total,
      count: expenses.length,
      average: expenses.length ? total / expenses.length : 0,
      byMethod: Object.entries(byMethod).sort((a, b) => b[1] - a[1]),
    };
  }, [expenses]);

  if (loading) {
    return <div className="rounded-xl border bg-white p-6">Loading reports...</div>;
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500">Summary of your visible expenses.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ReportCard label="Total Spend" value={formatCurrency(report.total)} />
        <ReportCard label="Transactions" value={report.count} />
        <ReportCard label="Average Spend" value={formatCurrency(report.average)} />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="font-semibold mb-4">Payment Method Breakdown</h2>
        {report.byMethod.length ? (
          <div className="space-y-3">
            {report.byMethod.map(([method, amount]) => (
              <div key={method} className="flex items-center justify-between border-b pb-2 last:border-0">
                <span className="text-gray-700">{method}</span>
                <span className="font-medium">{formatCurrency(amount)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No expenses yet.</p>
        )}
      </div>
    </div>
  );
}

function ReportCard({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}

import { useState } from "react";

const plans = [
  { id: 1, price: 199, data: "1.5GB/day", validity: "28 days" },
  { id: 2, price: 299, data: "2GB/day", validity: "28 days" },
  { id: 3, price: 399, data: "3GB/day", validity: "56 days" },
];

function Recharge() {
  const [selected, setSelected] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleRecharge = (plan) => {
    setSelected(plan);
    setTimeout(() => setSuccess(true), 500);
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-center">Recharge Plans</h2>

      <div className="space-y-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <p className="text-lg font-medium">₹{plan.price}</p>
            <p className="text-gray-600">{plan.data} • {plan.validity}</p>
            <button
              onClick={() => handleRecharge(plan)}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Recharge Now
            </button>
          </div>
        ))}
      </div>

      {success && selected && (
        <div className="mt-6 p-4 bg-green-100 text-green-700 rounded text-center">
          ✅ Recharge of ₹{selected.price} successful!
        </div>
      )}
    </div>
  );
}

export default Recharge;

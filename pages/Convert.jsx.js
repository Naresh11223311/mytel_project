import { useState } from "react";

function Convert() {
  const [message, setMessage] = useState("");

  const handleConvert = (type) => {
    if (type === "prepaidToPostpaid") {
      setMessage("✅ Your Prepaid plan has been converted to Postpaid successfully!");
    } else {
      setMessage("✅ Your Postpaid plan has been converted to Prepaid successfully!");
    }
  };

  return (
    <div className="text-center mt-10">
      <h2 className="text-2xl font-semibold mb-6">Convert Your Plan</h2>

      <div className="flex justify-center gap-6">
        <button
          onClick={() => handleConvert("prepaidToPostpaid")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Prepaid ➜ Postpaid
        </button>

        <button
          onClick={() => handleConvert("postpaidToPrepaid")}
          className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
        >
          Postpaid ➜ Prepaid
        </button>
      </div>

      {message && (
        <div className="mt-6 p-4 bg-blue-100 text-blue-700 rounded max-w-md mx-auto">
          {message}
        </div>
      )}
    </div>
  );
}

export default Convert;

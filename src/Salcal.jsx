import React, { useState } from "react";

const Salcal = () => {
  const [basicSalary, setBasicSalary] = useState("");
  const [hra, setHra] = useState("");
  const [da, setDa] = useState("");
  const [tax, setTax] = useState("");
  const [netSalary, setNetSalary] = useState("");

  const handleCalculate = (e) => {
    e.preventDefault();

    const basic = parseFloat(basicSalary) || 0;
    const hraVal = parseFloat(hra) || 0;
    const daVal = parseFloat(da) || 0;
    const taxVal = parseFloat(tax) || 0;

    const calculatedNetSalary = basic + hraVal + daVal - taxVal;

    setNetSalary(calculatedNetSalary.toFixed(2));
  };

  return (
    <div className="container py-5">
      <div
        className="card shadow-lg border-0 rounded-4 mx-auto"
        style={{ maxWidth: "600px" }}
      >
        <div className="card-header bg-primary text-white text-center rounded-top-4">
          <h3 className="mb-0">💰 Salary Calculator</h3>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleCalculate}>

            <div className="mb-3">
              <label className="form-label fw-bold">
                Basic Salary
              </label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter Basic Salary"
                value={basicSalary}
                onChange={(e) => setBasicSalary(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">HRA</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter HRA"
                value={hra}
                onChange={(e) => setHra(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">DA</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter DA"
                value={da}
                onChange={(e) => setDa(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Tax</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter Tax"
                value={tax}
                onChange={(e) => setTax(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">
                Net Salary
              </label>
              <input
                type="text"
                className="form-control bg-light fw-bold text-success"
                placeholder="Net Salary"
                value={netSalary}
                readOnly
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 fw-bold py-2"
            >
              Calculate Salary
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Salcal;
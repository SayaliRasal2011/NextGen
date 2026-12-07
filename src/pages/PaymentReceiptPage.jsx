
import React, { useEffect, useState } from "react";
import {
  Plus, Search, Printer, Download, Edit, Trash2,
  X, Save, ReceiptText, CalendarDays, IndianRupee
} from "lucide-react";
import { API_BASE_URL } from "../config/api";

const emptyForm = {
  receiptDate: new Date().toISOString().slice(0, 10),
  receivedFrom: "",
  contactNumber: "",
  address: "",
  amount: "",
  amountWords: "",
  paymentMode: "Cash",
  transactionNumber: "",
  description: "",
  authorizedBy: ""
};

export default function PaymentReceiptPage() {
  const [receipts, setReceipts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = {
    "Content-Type": "application/json"
  };

  const loadReceipts = async () => {
    try {
      setLoading(true);
      const response = await fetch(
  `${API_BASE_URL}/api/payment-receipts`
);

const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Unable to load receipts");

      setReceipts(Array.isArray(data) ? data : data.receipts || []);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReceipts();
  }, []);

  const updateField = (key, value) => {
    setForm(previous => ({ ...previous, [key]: value }));
  };

  const saveReceipt = async (event) => {
    event.preventDefault();

    if (!form.receivedFrom.trim()) {
      alert("Please enter customer name.");
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/payment-receipts/${editingId}`
        : `${API_BASE_URL}/api/payment-receipts`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount)
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save receipt");
      }

      alert(editingId ? "Receipt updated successfully." : "Receipt saved successfully.");
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      loadReceipts();
    } catch (error) {
      alert(error.message);
    }
  };

  const editReceipt = (receipt) => {
    setForm({
      receiptDate: receipt.receiptDate?.slice(0, 10) || "",
      receivedFrom: receipt.receivedFrom || "",
      contactNumber: receipt.contactNumber || "",
      address: receipt.address || "",
      amount: receipt.amount || "",
      amountWords: receipt.amountWords || "",
      paymentMode: receipt.paymentMode || "Cash",
      transactionNumber: receipt.transactionNumber || "",
      description: receipt.description || "",
      authorizedBy: receipt.authorizedBy || ""
    });

    setEditingId(receipt._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteReceipt = async (id) => {
    if (!window.confirm("Are you sure you want to delete this receipt?")) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/payment-receipts/${id}`,
        { method: "DELETE" }
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Delete failed");

      loadReceipts();
    } catch (error) {
      alert(error.message);
    }
  };

  const printReceipt = (receipt) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the receipt.");
      return;
    }

    const date = new Date(receipt.receiptDate).toLocaleDateString("en-IN");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Receipt ${receipt.receiptNumber || ""}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 35px; color: #222; }
          .receipt { max-width: 750px; margin: auto; border: 2px solid #a87950; padding: 30px; }
          h1 { text-align: center; margin-bottom: 5px; }
          .subtitle { text-align: center; color: #777; margin-bottom: 30px; }
          .top { display: flex; justify-content: space-between; border-bottom: 1px solid #ccc; padding-bottom: 15px; }
          table { width: 100%; border-collapse: collapse; margin-top: 25px; }
          td { border: 1px solid #ccc; padding: 12px; }
          td:first-child { width: 35%; font-weight: bold; background: #f7f3ed; }
          .amount { font-size: 23px; font-weight: bold; }
          .signature { margin-top: 70px; text-align: right; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="receipt">
          <h1>PAYMENT RECEIPT</h1>
          <div class="subtitle">Payment Acknowledgement</div>
          <div class="top">
            <div><b>Receipt No:</b> ${receipt.receiptNumber || ""}</div>
            <div><b>Date:</b> ${date}</div>
          </div>
          <table>
            <tr><td>Received From</td><td>${receipt.receivedFrom || ""}</td></tr>
            <tr><td>Contact Number</td><td>${receipt.contactNumber || ""}</td></tr>
            <tr><td>Address</td><td>${receipt.address || ""}</td></tr>
            <tr><td>Amount Received</td><td class="amount">₹ ${Number(receipt.amount || 0).toLocaleString("en-IN")}</td></tr>
            <tr><td>Amount in Words</td><td>${receipt.amountWords || ""}</td></tr>
            <tr><td>Payment Mode</td><td>${receipt.paymentMode || ""}</td></tr>
            <tr><td>Transaction / Cheque No.</td><td>${receipt.transactionNumber || "-"}</td></tr>
            <tr><td>Description</td><td>${receipt.description || ""}</td></tr>
          </table>
          <div class="signature">
            <b>${receipt.authorizedBy || ""}</b><br/>
            Authorized Signature
          </div>
        </div>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  const downloadPDF = (receipt) => {
    // Uses the browser's built-in Save as PDF option.
    printReceipt(receipt);
  };

  const filteredReceipts = receipts.filter(receipt =>
    [
      receipt.receiptNumber,
      receipt.receivedFrom,
      receipt.contactNumber
    ].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const inputClass =
    "w-full border border-[#e5ded4] rounded-lg px-3 py-2.5 outline-none focus:border-[#a87950] bg-white text-sm";

  const labelClass = "block text-xs font-bold text-[#55584f] mb-1.5";

  return (
    <div className="min-h-screen bg-[#f5f3ef] p-4 md:p-7">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div>
            <p className="text-xs font-bold tracking-[2px] text-[#a87950]">
              PAYMENT MANAGEMENT
            </p>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#252d27] mt-2">
              Payment Receipts
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Create and manage independent payment receipts.
            </p>
          </div>

          <button
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm(!showForm);
            }}
            className="flex items-center gap-2 bg-[#a87950] hover:bg-[#8d6848] text-white px-5 py-3 rounded-xl font-bold text-sm"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close Form" : "Create Receipt"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={saveReceipt}
            className="bg-white border border-[#e9e4dc] rounded-2xl p-5 md:p-7 mb-7 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-6">
              <ReceiptText className="text-[#a87950]" />
              <h2 className="font-extrabold text-lg text-[#252d27]">
                {editingId ? "Edit Payment Receipt" : "New Payment Receipt"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className={labelClass}>Receipt Date *</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.receiptDate}
                  onChange={e => updateField("receiptDate", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Received From / Customer Name *</label>
                <input
                  className={inputClass}
                  value={form.receivedFrom}
                  onChange={e => updateField("receivedFrom", e.target.value)}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Contact Number</label>
                <input
                  className={inputClass}
                  value={form.contactNumber}
                  onChange={e => updateField("contactNumber", e.target.value)}
                  placeholder="Enter contact number"
                />
              </div>

              <div>
                <label className={labelClass}>Amount Received (₹) *</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  className={inputClass}
                  value={form.amount}
                  onChange={e => updateField("amount", e.target.value)}
                  placeholder="Enter amount"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Amount in Words</label>
                <input
                  className={inputClass}
                  value={form.amountWords}
                  onChange={e => updateField("amountWords", e.target.value)}
                  placeholder="Amount in words"
                />
              </div>

              <div>
                <label className={labelClass}>Payment Mode *</label>
                <select
                  className={inputClass}
                  value={form.paymentMode}
                  onChange={e => updateField("paymentMode", e.target.value)}
                >
                  <option>Cash</option>
                  <option>UPI</option>
                  <option>Bank Transfer</option>
                  <option>Cheque</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Transaction / Cheque Number</label>
                <input
                  className={inputClass}
                  value={form.transactionNumber}
                  onChange={e => updateField("transactionNumber", e.target.value)}
                  placeholder="Enter transaction number"
                />
              </div>

              <div>
                <label className={labelClass}>Authorized Signature / Name</label>
                <input
                  className={inputClass}
                  value={form.authorizedBy}
                  onChange={e => updateField("authorizedBy", e.target.value)}
                  placeholder="Authorized person"
                />
              </div>

              <div className="md:col-span-2 lg:col-span-3">
                <label className={labelClass}>Address</label>
                <textarea
                  className={inputClass}
                  rows="2"
                  value={form.address}
                  onChange={e => updateField("address", e.target.value)}
                  placeholder="Enter customer address"
                />
              </div>

              <div className="md:col-span-2 lg:col-span-3">
                <label className={labelClass}>Payment Description</label>
                <textarea
                  className={inputClass}
                  rows="3"
                  value={form.description}
                  onChange={e => updateField("description", e.target.value)}
                  placeholder="Enter payment details or description"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 mt-7">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 text-sm font-bold"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#252d27] text-white text-sm font-bold"
              >
                <Save size={17} />
                {editingId ? "Update Receipt" : "Save Receipt"}
              </button>
            </div>
          </form>
        )}

        <div className="bg-white border border-[#e9e4dc] rounded-2xl p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-extrabold text-lg text-[#252d27]">
                Receipt History
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                All independently saved payment receipts
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search size={17} className="absolute left-3 top-3 text-gray-400" />
              <input
                className={`${inputClass} pl-10`}
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search receipt or customer..."
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead>
                <tr className="bg-[#f7f4ef] text-[#55584f] text-left">
                  <th className="p-3">Receipt No.</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Received From</th>
                  <th className="p-3">Payment Mode</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="p-8 text-center">Loading receipts...</td></tr>
                ) : filteredReceipts.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-10 text-center text-gray-400">
                      No payment receipts found.
                    </td>
                  </tr>
                ) : filteredReceipts.map(receipt => (
                  <tr key={receipt._id} className="border-b border-[#eee9e1]">
                    <td className="p-3 font-bold text-[#a87950]">
                      {receipt.receiptNumber}
                    </td>
                    <td className="p-3">
                      {receipt.receiptDate
                        ? new Date(receipt.receiptDate).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                    <td className="p-3 font-semibold">{receipt.receivedFrom}</td>
                    <td className="p-3">{receipt.paymentMode}</td>
                    <td className="p-3 text-right font-extrabold">
                      ₹ {Number(receipt.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="p-3">
                      <div className="flex justify-center gap-2">
                        <button
                          title="Edit"
                          onClick={() => editReceipt(receipt)}
                          className="p-2 rounded-lg bg-blue-50 text-blue-600"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          title="Print"
                          onClick={() => printReceipt(receipt)}
                          className="p-2 rounded-lg bg-amber-50 text-amber-700"
                        >
                          <Printer size={16} />
                        </button>
                        <button
                          title="Download PDF"
                          onClick={() => downloadPDF(receipt)}
                          className="p-2 rounded-lg bg-green-50 text-green-700"
                        >
                          <Download size={16} />
                        </button>
                        <button
                          title="Delete"
                          onClick={() => deleteReceipt(receipt._id)}
                          className="p-2 rounded-lg bg-red-50 text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

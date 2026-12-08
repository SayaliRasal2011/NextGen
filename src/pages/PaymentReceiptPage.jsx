
import React, { useEffect, useState } from "react";
import {
  Plus, Search, Printer, Download, Edit, Trash2,
  X, Save, ReceiptText
} from "lucide-react";
import { API_BASE_URL } from "../config/api";

const emptyForm = {
  receiptDate: new Date().toISOString().slice(0, 10),
  receivedFrom: "",
  contactNumber: "",
  address: "",
  amountReceived: "",
  amountInWords: "",
  paymentMode: "Cash",
  transactionNumber: "",
  paymentDescription: "",
  authorizedSignature: ""
};

export default function PaymentReceiptPage() {
  const [receipts, setReceipts] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = {
    "Content-Type": "application/json"
  };

  // LOAD ALL RECEIPTS
  const loadReceipts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/api/payment-receipts`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load receipts");
      }

      setReceipts(
        Array.isArray(data) ? data : data.receipts || []
      );
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReceipts();
  }, []);

  // UPDATE FORM FIELDS
  const updateField = (key, value) => {
    setForm(previous => ({
      ...previous,
      [key]: value
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  // SAVE / UPDATE RECEIPT
  const saveReceipt = async (event) => {
    event.preventDefault();

    if (!form.receivedFrom.trim()) {
      alert("Please enter customer name.");
      return;
    }

    const amount = Number(form.amountReceived);

    if (
      String(form.amountReceived).trim() === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      alert("Please enter a valid amount.");
      return;
    }

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/payment-receipts/${editingId}`
        : `${API_BASE_URL}/api/payment-receipts`;

      const payload = {
        receiptDate: form.receiptDate,
        receivedFrom: form.receivedFrom.trim(),
        contactNumber: form.contactNumber,
        address: form.address,
        amountReceived: amount,
        amountInWords: form.amountInWords,
        paymentMode: form.paymentMode,
        transactionNumber: form.transactionNumber,
        paymentDescription: form.paymentDescription,
        authorizedSignature: form.authorizedSignature
      };

      console.log("Payment Receipt Payload:", payload);

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to save receipt"
        );
      }

      alert(
        editingId
          ? "Receipt updated successfully."
          : "Receipt saved successfully."
      );

      resetForm();
      await loadReceipts();

    } catch (error) {
      alert(error.message);
    }
  };

  // EDIT RECEIPT
  const editReceipt = (receipt) => {
    setForm({
      receiptDate: receipt.receiptDate
        ? new Date(receipt.receiptDate).toISOString().slice(0, 10)
        : "",
      receivedFrom: receipt.receivedFrom || "",
      contactNumber: receipt.contactNumber || "",
      address: receipt.address || "",
      amountReceived: receipt.amountReceived ?? "",
      amountInWords: receipt.amountInWords || "",
      paymentMode: receipt.paymentMode || "Cash",
      transactionNumber: receipt.transactionNumber || "",
      paymentDescription: receipt.paymentDescription || "",
      authorizedSignature: receipt.authorizedSignature || ""
    });

    setEditingId(receipt._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE RECEIPT
  const deleteReceipt = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this receipt?"
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/payment-receipts/${id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      alert("Receipt deleted successfully.");
      await loadReceipts();

    } catch (error) {
      alert(error.message);
    }
  };

  // PRINT RECEIPT - SHREYA CONSTRUCTION DESIGN
  const printReceipt = (receipt) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the receipt.");
      return;
    }

    const logoUrl = `${window.location.origin}/logo.png`;

    const formatDate = (value) => {
      if (!value) return "-";

      return new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
    };

    const safe = (value) =>
      String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]);

    const amount = Number(receipt.amountReceived || 0).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    );

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Receipt - ${safe(receipt.receiptNumber)}</title>

        <style>
          * {
            box-sizing: border-box;
          }

          @page {
            size: A4 landscape;
            margin: 8mm;
          }

          html,
          body {
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
            color: #17191D;
            background: #ffffff;
          }

          .receipt {
            width: 281mm;
            height: 194mm;
            min-height: 194mm;
            position: relative;
            overflow: hidden;
            border: 1px solid #9A5838;
            background: #ffffff;
            display: flex;
            flex-direction: column;
          }

          /* COMPANY HEADER */

          .header {
            min-height: 42mm;
            padding: 10px 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            background: #17191D;
            border-bottom: 4px solid #D6B36A;
            position: relative;
            overflow: hidden;
          }

          .header::after {
            content: "";
            position: absolute;
            right: -30px;
            top: -65px;
            width: 310px;
            height: 190px;
            background: #9A5838;
            opacity: 0.45;
            transform: skewX(-35deg);
            z-index: 0;
          }

          .header::before {
            content: "";
            position: absolute;
            right: 85px;
            top: -65px;
            width: 65px;
            height: 190px;
            background: #D6B36A;
            opacity: 0.35;
            transform: skewX(-35deg);
            z-index: 0;
          }

          .brand {
            display: flex;
            align-items: center;
            gap: 18px;
            position: relative;
            z-index: 2;
          }

          .company-logo {
            width: 105px;
            height: 90px;
            object-fit: contain;
            border-radius: 6px;
            background: #17191D;
          }

          .company-name {
            font-size: 27px;
            line-height: 1.1;
            font-weight: 900;
            letter-spacing: 1.5px;
            color: #D6B36A;
          }

          .company-subtitle {
            margin-top: 6px;
            font-size: 14px;
            color: #F4EBDD;
            font-style: italic;
          }

          .header-right {
            width: 255px;
            padding: 10px 12px;
            color: #F4EBDD;
            position: relative;
            z-index: 2;
            text-align: right;
            font-size: 12px;
            line-height: 1.8;
          }

          .header-right strong {
            color: #D6B36A;
            font-size: 15px;
            letter-spacing: 1px;
          }

          /* RECEIPT TITLE */

          .title-row {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 13px 22px 10px;
          }

          .title-line {
            flex: 1;
            height: 2px;
            background: #9A5838;
          }

          .receipt-title {
            background: #17191D;
            color: #D6B36A;
            border: 2px solid #D6B36A;
            padding: 9px 42px;
            border-radius: 9px;
            font-size: 27px;
            font-weight: 900;
            letter-spacing: 2px;
            text-align: center;
            white-space: nowrap;
          }

          /* RECEIPT NUMBER AND DATE */

          .meta {
            display: flex;
            gap: 15px;
            margin: 8px 24px 12px;
            font-size: 15px;
            align-items: center;
            color: #17191D;
          }

          .meta-item {
            display: flex;
            gap: 5px;
            align-items: center;
          }

          .meta-label {
            font-weight: 800;
            color: #9A5838;
            min-width: auto;
          }

          .meta-value {
            font-weight: 600;
          }

          /* DETAILS TABLE */

          .details {
            width: calc(100% - 48px);
            margin: 0 24px;
            border-collapse: collapse;
            font-size: 14px;
            position: relative;
            z-index: 1;
          }

          .details td {
            border: 1px solid #B69A73;
            padding: 8px 11px;
            height: 32px;
          }

          .details td:first-child {
            width: 28%;
            font-weight: 700;
            color: #17191D;
            background: #F4EBDD;
          }

          .details td:last-child {
            width: 72%;
            color: #252525;
          }

          /* AMOUNT HIGHLIGHT */

          .amount-row td {
            background: #E9D7AE !important;
            color: #17191D !important;
            font-weight: 800;
            padding-top: 11px;
            padding-bottom: 11px;
          }

          .amount-value {
            font-size: 23px;
            font-weight: 900;
            color: #17191D;
          }

          .amount-words {
            font-size: 13px;
            font-weight: 600;
            margin-left: 18px;
          }

          /* MESSAGE */

          .message {
            margin: 13px 24px 8px;
            font-size: 13px;
            line-height: 1.6;
            color: #38332C;
          }

          /* SIGNATURE */

          .signature-area {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin: 12px 24px 15px;
            min-height: 48px;
          }

          .thanks {
            font-size: 18px;
            font-weight: 800;
            color: #9A5838;
          }

          .signature {
            width: 230px;
            text-align: center;
            color: #9A5838;
          }

          .signature-name {
            min-height: 23px;
            font-size: 14px;
            font-weight: 700;
            margin-bottom: 3px;
          }

          .signature-line {
            border-top: 1px solid #9A5838;
            padding-top: 5px;
            font-size: 12px;
            color: #222222;
          }

          /* FOOTER */

          .footer {
            min-height: 28mm;
            margin-top: auto;
            padding: 12px 24px;
            background: #17191D;
            color: #F4EBDD;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            position: relative;
            overflow: hidden;
            border-top: 4px solid #D6B36A;
          }

          .footer::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 4px;
            background: #9A5838;
          }

          .footer-left {
            font-size: 12px;
            line-height: 1.6;
            max-width: 42%;
          }

          .footer-left strong {
            color: #D6B36A;
            font-size: 14px;
          }

          .footer-middle {
            font-size: 12px;
            text-align: center;
            border-left: 1px solid #D6B36A;
            border-right: 1px solid #D6B36A;
            padding: 5px 18px;
          }

          .footer-right {
            font-size: 17px;
            font-style: italic;
            font-weight: 700;
            text-align: right;
            color: #D6B36A;
          }

          /* PRINT SETTINGS */

          @media print {
            html,
            body {
              width: 100%;
              height: 100%;
              margin: 0;
              padding: 0;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            .receipt {
              width: 281mm;
              height: 194mm;
              min-height: 194mm;
              page-break-inside: avoid;
              break-inside: avoid;
            }

            .header,
            .footer,
            .receipt-title,
            .amount-row td {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
          }
        </style>
      </head>

      <body>
        <div class="receipt">

          <!-- COMPANY HEADER -->
          <div class="header">

            <div class="brand">
              <img
                class="company-logo"
                src="${safe(logoUrl)}"
                alt="Shreya Construction Logo"
              />

              <div>
                <div class="company-name">
                  SHREYA CONSTRUCTION
                </div>

                <div class="company-subtitle">
                  We Value Your Investment
                </div>
              </div>
            </div>

            <div class="header-right">
              <strong>PAYMENT ACKNOWLEDGEMENT</strong>
              <br />
              Official Payment Receipt
              <br />
              Thank you for your payment
            </div>

          </div>

          <!-- RECEIPT TITLE -->
          <div class="title-row">
            <div class="title-line"></div>

            <div class="receipt-title">
              PAYMENT RECEIPT
            </div>

            <div class="title-line"></div>
          </div>

          <!-- RECEIPT NUMBER AND DATE -->
          <div class="meta">

            <div class="meta-item">
              <span class="meta-label">Receipt No. -</span>

              <span class="meta-value">
                ${safe(receipt.receiptNumber || "-")}
              </span>
            </div>

            <div class="meta-item">
              <span class="meta-label">Date -</span>

              <span class="meta-value">
                ${safe(formatDate(receipt.receiptDate))}
              </span>
            </div>

          </div>

          <!-- PAYMENT DETAILS -->
          <table class="details">

            <tr>
              <td>Customer Name</td>
              <td>${safe(receipt.receivedFrom || "-")}</td>
            </tr>

            <tr>
              <td>Contact Number</td>
              <td>${safe(receipt.contactNumber || "-")}</td>
            </tr>

            <tr>
              <td>Address</td>
              <td>${safe(receipt.address || "-")}</td>
            </tr>

            <tr>
              <td>Payment Description</td>
              <td>${safe(receipt.paymentDescription || "-")}</td>
            </tr>

            <tr class="amount-row">
              <td>Amount Received</td>
              <td>
                <span class="amount-value">₹ ${amount} /-</span>

                <span class="amount-words">
                  (${safe(receipt.amountInWords || "Amount in words not provided")})
                </span>
              </td>
            </tr>

            <tr>
              <td>Payment Mode</td>
              <td>${safe(receipt.paymentMode || "-")}</td>
            </tr>

            <tr>
              <td>Transaction Ref. No.</td>
              <td>${safe(receipt.transactionNumber || "-")}</td>
            </tr>

            <tr>
              <td>Payment Date</td>
              <td>${safe(formatDate(receipt.receiptDate))}</td>
            </tr>

          </table>

          <!-- MESSAGE -->
          <div class="message">
            We sincerely appreciate your payment and continued support.
            <br />
            For any further assistance, please feel free to contact us.
          </div>

          <!-- SIGNATURE -->
          <div class="signature-area">

            <div class="thanks">
              Thank you for choosing SHREYA CONSTRUCTION.
            </div>

            <div class="signature">

              <div class="signature-name">
                ${safe(receipt.authorizedSignature || "")}
              </div>

              <div class="signature-line">
                Authorized Signatory
              </div>

            </div>

          </div>

          <!-- FOOTER -->
          <div class="footer">

            <div class="footer-left">
              <strong>SHREYA CONSTRUCTION</strong>
              <br />
              We Value Your Investment
              <br />
              Payment Receipt
            </div>

            <div class="footer-middle">
              CONSTRUCTION &nbsp; | &nbsp; MANAGEMENT
            </div>

            <div class="footer-right">
              Thank you for your trust...
            </div>

          </div>

        </div>

        <script>
          window.onload = function () {
            const logo = document.querySelector(".company-logo");

            const printWhenReady = function () {
              setTimeout(function () {
                window.print();
              }, 500);
            };

            if (logo && !logo.complete) {
              logo.onload = printWhenReady;
              logo.onerror = printWhenReady;
            } else {
              printWhenReady();
            }
          };
        </script>

      </body>
      </html>
    `);

    printWindow.document.close();
  };

  // DOWNLOAD PDF USING PRINT DIALOG
  const downloadPDF = (receipt) => {
    printReceipt(receipt);
  };

  // SEARCH RECEIPTS
  const filteredReceipts = receipts.filter(receipt =>
    [
      receipt.receiptNumber,
      receipt.receivedFrom,
      receipt.contactNumber
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // FORM STYLING
  const inputClass =
    "w-full border border-[#D6B36A]/50 rounded-lg px-3 py-2.5 outline-none focus:border-[#9A5838] focus:ring-2 focus:ring-[#D6B36A]/20 bg-white text-[#17191D] text-sm";

  const labelClass =
    "block text-xs font-bold text-[#17191D] mb-1.5";

  return (
    <div className="min-h-screen bg-[#F4EBDD] p-4 md:p-7">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-7">

          <div>
            <p className="text-xs font-bold tracking-[2px] text-[#9A5838]">
              PAYMENT MANAGEMENT
            </p>

            <h1 className="text-2xl md:text-3xl font-extrabold text-[#17191D] mt-2">
              Payment Receipts
            </h1>

            <p className="text-sm text-[#6D6255] mt-1">
              Create and manage independent payment receipts.
            </p>
          </div>

          <button
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setForm({ ...emptyForm });
                setEditingId(null);
                setShowForm(true);
              }
            }}
            className="flex items-center gap-2 bg-[#17191D] hover:bg-[#9A5838] text-[#D6B36A] border border-[#D6B36A] px-5 py-3 rounded-xl font-bold text-sm transition"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close Form" : "Create Receipt"}
          </button>

        </div>

        {/* RECEIPT FORM */}
        {showForm && (
          <form
            onSubmit={saveReceipt}
            className="bg-white border border-[#D6B36A]/50 rounded-2xl p-5 md:p-7 mb-7 shadow-sm"
          >

            <div className="flex items-center gap-2 mb-6">
              <ReceiptText className="text-[#9A5838]" />

              <h2 className="font-extrabold text-lg text-[#17191D]">
                {editingId
                  ? "Edit Payment Receipt"
                  : "New Payment Receipt"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

              {/* RECEIPT DATE */}
              <div>
                <label className={labelClass}>
                  Receipt Date *
                </label>

                <input
                  type="date"
                  className={inputClass}
                  value={form.receiptDate}
                  onChange={e =>
                    updateField("receiptDate", e.target.value)
                  }
                  required
                />
              </div>

              {/* CUSTOMER NAME */}
              <div>
                <label className={labelClass}>
                  Received From / Customer Name *
                </label>

                <input
                  className={inputClass}
                  value={form.receivedFrom}
                  onChange={e =>
                    updateField("receivedFrom", e.target.value)
                  }
                  placeholder="Enter customer name"
                  required
                />
              </div>

              {/* CONTACT */}
              <div>
                <label className={labelClass}>
                  Contact Number
                </label>

                <input
                  type="tel"
                  className={inputClass}
                  value={form.contactNumber}
                  onChange={e =>
                    updateField("contactNumber", e.target.value)
                  }
                  placeholder="Enter contact number"
                />
              </div>

              {/* AMOUNT */}
              <div>
                <label className={labelClass}>
                  Amount Received (₹) *
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  className={inputClass}
                  value={form.amountReceived}
                  onChange={e =>
                    updateField("amountReceived", e.target.value)
                  }
                  placeholder="Enter amount"
                  required
                />
              </div>

              {/* AMOUNT WORDS */}
              <div>
                <label className={labelClass}>
                  Amount in Words
                </label>

                <input
                  className={inputClass}
                  value={form.amountInWords}
                  onChange={e =>
                    updateField("amountInWords", e.target.value)
                  }
                  placeholder="Amount in words"
                />
              </div>

              {/* PAYMENT MODE */}
              <div>
                <label className={labelClass}>
                  Payment Mode *
                </label>

                <select
                  className={inputClass}
                  value={form.paymentMode}
                  onChange={e =>
                    updateField("paymentMode", e.target.value)
                  }
                >
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                </select>
              </div>

              {/* TRANSACTION NUMBER */}
              <div>
                <label className={labelClass}>
                  Transaction / Cheque Number
                </label>

                <input
                  className={inputClass}
                  value={form.transactionNumber}
                  onChange={e =>
                    updateField("transactionNumber", e.target.value)
                  }
                  placeholder="Enter transaction number"
                />
              </div>

              {/* AUTHORIZED SIGNATURE */}
              <div>
                <label className={labelClass}>
                  Authorized Signature / Name
                </label>

                <input
                  className={inputClass}
                  value={form.authorizedSignature}
                  onChange={e =>
                    updateField("authorizedSignature", e.target.value)
                  }
                  placeholder="Authorized person"
                />
              </div>

              {/* ADDRESS */}
              <div className="md:col-span-2 lg:col-span-3">
                <label className={labelClass}>
                  Address
                </label>

                <textarea
                  className={inputClass}
                  rows="2"
                  value={form.address}
                  onChange={e =>
                    updateField("address", e.target.value)
                  }
                  placeholder="Enter customer address"
                />
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2 lg:col-span-3">
                <label className={labelClass}>
                  Payment Description
                </label>

                <textarea
                  className={inputClass}
                  rows="3"
                  value={form.paymentDescription}
                  onChange={e =>
                    updateField("paymentDescription", e.target.value)
                  }
                  placeholder="Enter payment details or description"
                />
              </div>

            </div>

            {/* FORM BUTTONS */}
            <div className="flex flex-wrap justify-end gap-3 mt-7">

              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-lg border border-[#9A5838]/50 text-[#6D6255] hover:bg-[#F4EBDD] text-sm font-bold transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#17191D] hover:bg-[#9A5838] border border-[#D6B36A] text-[#D6B36A] text-sm font-bold transition"
              >
                <Save size={17} />

                {editingId
                  ? "Update Receipt"
                  : "Save Receipt"}
              </button>

            </div>

          </form>
        )}

        {/* RECEIPT HISTORY */}
        <div className="bg-white border border-[#D6B36A]/50 rounded-2xl p-5 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">

            <div>
              <h2 className="font-extrabold text-lg text-[#17191D]">
                Receipt History
              </h2>

              <p className="text-xs text-[#6D6255] mt-1">
                All independently saved payment receipts
              </p>
            </div>

            {/* SEARCH */}
            <div className="relative w-full md:w-72">

              <Search
                size={17}
                className="absolute left-3 top-3 text-[#9A5838]"
              />

              <input
                className={`${inputClass} pl-10`}
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search receipt or customer..."
              />

            </div>

          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-sm">

              <thead>
                <tr className="bg-[#17191D] text-[#D6B36A] text-left">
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
                  <tr>
                    <td
                      colSpan="6"
                      className="p-8 text-center text-[#6D6255]"
                    >
                      Loading receipts...
                    </td>
                  </tr>
                ) : filteredReceipts.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="p-10 text-center text-[#9A8D7D]"
                    >
                      No payment receipts found.
                    </td>
                  </tr>
                ) : (
                  filteredReceipts.map(receipt => (

                    <tr
                      key={receipt._id}
                      className="border-b border-[#E9DDC8] hover:bg-[#F4EBDD]/60"
                    >

                      <td className="p-3 font-bold text-[#9A5838]">
                        {receipt.receiptNumber}
                      </td>

                      <td className="p-3 text-[#38332C]">
                        {receipt.receiptDate
                          ? new Date(receipt.receiptDate).toLocaleDateString("en-IN")
                          : "-"}
                      </td>

                      <td className="p-3 font-semibold text-[#17191D]">
                        {receipt.receivedFrom}
                      </td>

                      <td className="p-3 text-[#38332C]">
                        {receipt.paymentMode}
                      </td>

                      <td className="p-3 text-right font-extrabold text-[#17191D]">
                        ₹ {Number(receipt.amountReceived || 0).toLocaleString("en-IN")}
                      </td>

                      <td className="p-3">

                        <div className="flex justify-center gap-2">

                          <button
                            type="button"
                            title="Edit"
                            onClick={() => editReceipt(receipt)}
                            className="p-2 rounded-lg bg-[#F4EBDD] text-[#9A5838] hover:bg-[#E9D7AE]"
                          >
                            <Edit size={16} />
                          </button>

                          <button
                            type="button"
                            title="Print"
                            onClick={() => printReceipt(receipt)}
                            className="p-2 rounded-lg bg-[#E9D7AE] text-[#17191D] hover:bg-[#D6B36A]"
                          >
                            <Printer size={16} />
                          </button>

                          <button
                            type="button"
                            title="Download PDF"
                            onClick={() => downloadPDF(receipt)}
                            className="p-2 rounded-lg bg-[#F4EBDD] text-[#9A5838] hover:bg-[#E9D7AE]"
                          >
                            <Download size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            onClick={() => deleteReceipt(receipt._id)}
                            className="p-2 rounded-lg bg-[#FCE8E5] text-[#A52A2A] hover:bg-[#F5D0C9]"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
}

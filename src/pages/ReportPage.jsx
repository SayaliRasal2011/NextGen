import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  FileText,
  Package,
  IndianRupee,
  CalendarDays,
  X,
  RefreshCw
} from 'lucide-react';

import { API_BASE_URL } from '../config/api';

import './ReportPage.css';

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatCurrency = value =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(Number(value) || 0);

export default function ReportPage() {
  const [reports, setReports] = useState([]);
  const [selectedReportId, setSelectedReportId] = useState('');

  const [title, setTitle] = useState('');
  const [showRecordForm, setShowRecordForm] = useState(false);

  const [form, setForm] = useState({
    date: today(),
    vendor: '',
    description: '',
    amount: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const selectedReport = reports.find(
    report => report._id === selectedReportId
  ) || null;

  const grandTotal = useMemo(() => {
    return reports.reduce((total, report) => {
      return total + (report.records || []).reduce(
        (sum, record) => sum + Number(record.amount || 0),
        0
      );
    }, 0);
  }, [reports]);

  const selectedTotal = useMemo(() => {
    return (selectedReport?.records || []).reduce(
      (total, record) => total + Number(record.amount || 0),
      0
    );
  }, [selectedReport]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError('');

     const response = await fetch(`${API_BASE_URL}/api/reports`);

const responseText = await response.text();

let data;

try {
  data = JSON.parse(responseText);
} catch {
  throw new Error(
    `Backend returned HTML instead of JSON. Status: ${response.status}. Check Render deployment and API route.`
  );
}

if (!response.ok) {
  throw new Error(data.message || 'Unable to load reports.');
}

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load reports.');
      }

      const list = Array.isArray(data) ? data : [];
      setReports(list);

      setSelectedReportId(currentId => {
        if (list.some(item => item._id === currentId)) {
          return currentId;
        }
        return list[0]?._id || '';
      });
    } catch (err) {
      console.error('Fetch reports error:', err);
      setError(err.message || 'Unable to load reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleAddTitle = async event => {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      alert('Please enter a material title.');
      return;
    }

    try {
      setSaving(true);
      setError('');

      const response = await fetch(`${API_BASE_URL}/api/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: cleanTitle })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add material.');
      }

      setReports(previous => [data, ...previous]);
      setSelectedReportId(data._id);
      setTitle('');
    } catch (err) {
      alert(err.message || 'Unable to add material.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddRecord = async event => {
    event.preventDefault();

    if (!selectedReport) {
      alert('Please select a material first.');
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `${API_BASE_URL}/api/reports/${selectedReport._id}/records`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...form,
            amount: Number(form.amount)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save record.');
      }

      setReports(previous =>
        previous.map(item =>
          item._id === data._id ? data : item
        )
      );

      setForm({
        date: today(),
        vendor: '',
        description: '',
        amount: ''
      });

      setShowRecordForm(false);
    } catch (err) {
      alert(err.message || 'Unable to save record.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRecord = async recordId => {
    if (!window.confirm('Are you sure you want to delete this record?')) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/reports/${selectedReport._id}/records/${recordId}`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete record.');
      }

      setReports(previous =>
        previous.map(item =>
          item._id === data.report._id ? data.report : item
        )
      );
    } catch (err) {
      alert(err.message || 'Unable to delete record.');
    }
  };

  const handleDeleteMaterial = async report => {
    if (!window.confirm(
      `Delete "${report.title}" and all its records? This cannot be undone.`
    )) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/reports/${report._id}`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete material.');
      }

      const remaining = reports.filter(
        item => item._id !== report._id
      );

      setReports(remaining);
      setSelectedReportId(remaining[0]?._id || '');
      setShowRecordForm(false);
    } catch (err) {
      alert(err.message || 'Unable to delete material.');
    }
  };

  return (
    <div className="report-page">

      <div className="report-header">
        <div>
          <span className="report-eyebrow">MATERIAL TRACKING</span>
          <h1>Material Reports</h1>
          <p>Manage material-wise expenses and payment records.</p>
        </div>

        <button
          type="button"
          className="report-refresh-btn"
          onClick={fetchReports}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="report-error">
          {error}
        </div>
      )}

      <div className="report-summary-grid">
        <div className="report-summary-card">
          <div className="report-summary-icon">
            <Package size={21} />
          </div>
          <div>
            <span>Total Materials</span>
            <strong>{reports.length}</strong>
          </div>
        </div>

        <div className="report-summary-card report-grand-card">
          <div className="report-summary-icon">
            <IndianRupee size={21} />
          </div>
          <div>
            <span>Grand Total</span>
            <strong>{formatCurrency(grandTotal)}</strong>
          </div>
        </div>
      </div>

      <div className="report-add-material">
        <div>
          <h2>Add Material Title</h2>
          <p>For example: Steel, Cement, Sand or Bricks</p>
        </div>

        <form onSubmit={handleAddTitle}>
          <input
            type="text"
            value={title}
            onChange={event => setTitle(event.target.value)}
            placeholder="Enter material title (e.g. Steel)"
            maxLength={80}
          />

          <button type="submit" disabled={saving}>
            <Plus size={17} />
            {saving ? 'Adding...' : 'Add Material'}
          </button>
        </form>
      </div>

      <div className="report-workspace">

        <aside className="report-material-list">
          <div className="report-list-heading">
            <h2>Materials</h2>
            <span>{reports.length}</span>
          </div>

          {loading ? (
            <p className="report-empty">Loading materials...</p>
          ) : reports.length === 0 ? (
            <p className="report-empty">
              No materials added yet.
            </p>
          ) : (
            reports.map(report => {
              const total = (report.records || []).reduce(
                (sum, item) => sum + Number(item.amount || 0),
                0
              );

              return (
                <button
                  type="button"
                  key={report._id}
                  className={`report-material-item ${
                    selectedReportId === report._id ? 'active' : ''
                  }`}
                  onClick={() => {
                    setSelectedReportId(report._id);
                    setShowRecordForm(false);
                  }}
                >
                  <span className="report-material-icon">
                    <Package size={18} />
                  </span>

                  <span className="report-material-info">
                    <strong>{report.title}</strong>
                    <small>
                      {(report.records || []).length} records
                    </small>
                  </span>

                  <strong className="report-material-total">
                    {formatCurrency(total)}
                  </strong>
                </button>
              );
            })
          )}
        </aside>

        <section className="report-details">

          {!selectedReport ? (
            <div className="report-no-selection">
              <Package size={38} />
              <h2>Select a material</h2>
              <p>Add a material title above to start recording expenses.</p>
            </div>
          ) : (
            <>
              <div className="report-details-header">
                <div>
                  <span className="report-eyebrow">MATERIAL REPORT</span>
                  <h2>{selectedReport.title}</h2>
                  <p>
                    {(selectedReport.records || []).length} total records
                  </p>
                </div>

                <div className="report-details-actions">
                  <button
                    type="button"
                    className="report-delete-material"
                    onClick={() => handleDeleteMaterial(selectedReport)}
                    title="Delete material"
                  >
                    <Trash2 size={16} />
                  </button>

                  <button
                    type="button"
                    className="report-add-record-btn"
                    onClick={() => setShowRecordForm(true)}
                  >
                    <Plus size={17} />
                    Add Record
                  </button>
                </div>
              </div>

              <div className="report-selected-total">
                <div>
                  <span>Total {selectedReport.title} Amount</span>
                  <strong>{formatCurrency(selectedTotal)}</strong>
                </div>
                <IndianRupee size={27} />
              </div>

              {showRecordForm && (
                <form
                  className="report-record-form"
                  onSubmit={handleAddRecord}
                >
                  <div className="report-form-heading">
                    <div>
                      <h3>Add {selectedReport.title} Record</h3>
                      <p>Enter the expense details below.</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowRecordForm(false)}
                      className="report-close-btn"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="report-form-grid">
                    <label>
                      Date
                      <input
                        type="date"
                        value={form.date}
                        onChange={event =>
                          setForm({ ...form, date: event.target.value })
                        }
                        required
                      />
                    </label>

                    <label>
                      Vendor
                      <input
                        type="text"
                        placeholder="Vendor name"
                        value={form.vendor}
                        onChange={event =>
                          setForm({ ...form, vendor: event.target.value })
                        }
                      />
                    </label>

                    <label className="report-form-full">
                      Description
                      <input
                        type="text"
                        placeholder="Enter description (optional)"
                        value={form.description}
                        onChange={event =>
                          setForm({ ...form, description: event.target.value })
                        }
                      />
                    </label>

                    <label>
                      Amount (₹)
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="Enter amount"
                        value={form.amount}
                        onChange={event =>
                          setForm({ ...form, amount: event.target.value })
                        }
                        required
                      />
                    </label>
                  </div>

                  <div className="report-form-buttons">
                    <button
                      type="button"
                      className="report-cancel-btn"
                      onClick={() => setShowRecordForm(false)}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="report-save-btn"
                      disabled={saving}
                    >
                      <Plus size={16} />
                      {saving ? 'Saving...' : 'Save Record'}
                    </button>
                  </div>
                </form>
              )}

              <div className="report-table-heading">
                <div>
                  <h3>Record History</h3>
                  <p>All entries for {selectedReport.title}</p>
                </div>
              </div>

              <div className="report-table-wrap">
                <table className="report-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Vendor</th>
                      <th>Description</th>
                      <th>Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {(selectedReport.records || []).length === 0 ? (
                      <tr>
                        <td colSpan="5" className="report-table-empty">
                          <FileText size={25} />
                          <span>No records added for this material.</span>
                        </td>
                      </tr>
                    ) : (
                      [...selectedReport.records]
                        .sort((a, b) =>
                          String(b.date || '').localeCompare(String(a.date || ''))
                        )
                        .map(record => (
                          <tr key={record._id}>
                            <td>
                              <span className="report-date-cell">
                                <CalendarDays size={14} />
                                {record.date || '-'}
                              </span>
                            </td>
                            <td>{record.vendor || '-'}</td>
                            <td>{record.description || '-'}</td>
                            <td className="report-amount-cell">
                              {formatCurrency(record.amount)}
                            </td>
                            <td>
                              <button
                                type="button"
                                className="report-delete-record"
                                onClick={() => handleDeleteRecord(record._id)}
                                title="Delete record"
                              >
                                <Trash2 size={15} />
                              </button>
                            </td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="report-total-footer">
                <span>Total {selectedReport.title}</span>
                <strong>{formatCurrency(selectedTotal)}</strong>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Plus, Trash2, FileText, IndianRupee, CalendarDays,
  RefreshCw, X, Save, Pencil, Wallet, Building2,
  CreditCard, History, ChevronDown
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';
import './ReportPage.css';

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2
}).format(Number(value) || 0);

// Supports the common field names used by existing project records.
const getProjectId = project => String(project?._id ?? project?.id ?? project?.projectId ?? '');
const getProjectName = project => String(
  project?.name ??
  project?.projectName ??
  project?.title ??
  project?.projectTitle ??
  project?.project_name ??
  ''
).trim();

const emptyPayment = () => ({
  date: today(),
  paidTo: '',
  description: '',
  amount: ''
});

const readJson = async response => {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Server returned an invalid response (${response.status}). Check the backend URL and server logs.`);
  }
};

export default function ReportPage() {
  const [projects, setProjects] = useState([]);
  const [reports, setReports] = useState([]);
  const [projectId, setProjectId] = useState('');
  const [workTitle, setWorkTitle] = useState('');
  const [workBudget, setWorkBudget] = useState('');
  const [payment, setPayment] = useState(emptyPayment);
  const [selectedReportId, setSelectedReportId] = useState('');
  const [showWorkForm, setShowWorkForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState('');
  const [editingWork, setEditingWork] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const selectedProject = projects.find(project => getProjectId(project) === projectId) || null;

  const projectReports = useMemo(
    () => reports.filter(report => String(report.projectId) === String(projectId)),
    [reports, projectId]
  );

  const selectedReport = projectReports.find(report => String(report._id) === String(selectedReportId)) || null;

  const projectBudget = projectReports.reduce((sum, report) => sum + Number(report.totalBudget || 0), 0);
  const projectPaid = projectReports.reduce((sum, report) => sum + Number(report.totalPaid ?? (report.records || []).reduce((s, r) => s + Number(r.amount || 0), 0)), 0);
  const projectRemaining = projectBudget - projectPaid;

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const [projectResponse, reportResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/api/projects`),
        fetch(`${API_BASE_URL}/api/reports`)
      ]);

      const [projectData, reportData] = await Promise.all([
        readJson(projectResponse),
        readJson(reportResponse)
      ]);

      if (!projectResponse.ok) throw new Error(projectData.message || 'Unable to load projects.');
      if (!reportResponse.ok) throw new Error(reportData.message || 'Unable to load work budgets.');

      // Accept either a direct array or an object containing the array.
      const projectList = Array.isArray(projectData)
        ? projectData
        : (projectData.projects || projectData.data || []);
      const reportList = Array.isArray(reportData)
        ? reportData
        : (reportData.reports || reportData.data || []);

      setProjects(projectList);
      setReports(reportList);

      setProjectId(current => {
        if (projectList.some(project => getProjectId(project) === String(current))) return current;
        return getProjectId(projectList[0]);
      });
    } catch (err) {
      setError(err.message || 'Unable to load data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!projectReports.some(item => String(item._id) === String(selectedReportId))) {
      setSelectedReportId(projectReports[0]?._id || '');
    }
  }, [projectId, reports]); // eslint-disable-line react-hooks/exhaustive-deps

  const resetWorkForm = () => {
    setWorkTitle('');
    setWorkBudget('');
    setEditingWork(false);
    setShowWorkForm(false);
  };

  const resetPaymentForm = () => {
    setPayment(emptyPayment());
    setEditingPaymentId('');
    setShowPaymentForm(false);
  };

  const saveWork = async event => {
    event.preventDefault();
    setError('');

    const projectName = getProjectName(selectedProject);
    if (!selectedProject || !getProjectId(selectedProject) || !projectName) {
      setError('The selected project is missing its project ID or project name. Check the existing Project Handling project fields.');
      return;
    }
    if (!workTitle.trim()) {
      setError('Please enter the work name.');
      return;
    }
    const budget = Number(workBudget);
    if (workBudget === '' || !Number.isFinite(budget) || budget <= 0) {
      setError('Please enter a valid budget greater than zero.');
      return;
    }

    try {
      setSaving(true);
      const url = editingWork
        ? `${API_BASE_URL}/api/reports/${selectedReportId}`
        : `${API_BASE_URL}/api/reports`;

      const response = await fetch(url, {
        method: editingWork ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: getProjectId(selectedProject),
          projectName,
          title: workTitle.trim(),
          totalBudget: budget
        })
      });

      const data = await readJson(response);
      if (!response.ok) throw new Error(data.message || 'Unable to save work budget.');

      setReports(previous => editingWork
        ? previous.map(item => item._id === data._id ? data : item)
        : [data, ...previous]
      );
      setSelectedReportId(data._id);
      resetWorkForm();
    } catch (err) {
      setError(err.message || 'Unable to save work budget.');
    } finally {
      setSaving(false);
    }
  };

  const startEditWork = () => {
    if (!selectedReport) return;
    setWorkTitle(selectedReport.title || '');
    setWorkBudget(String(selectedReport.totalBudget ?? ''));
    setEditingWork(true);
    setShowWorkForm(true);
    setShowPaymentForm(false);
  };

  const savePayment = async event => {
    event.preventDefault();
    setError('');

    if (!selectedReport) {
      setError('Please select a work item first.');
      return;
    }

    const amount = Number(payment.amount);
    if (payment.amount === '' || !Number.isFinite(amount) || amount <= 0) {
      setError('Please enter a valid payment amount.');
      return;
    }

    try {
      setSaving(true);
      const url = editingPaymentId
        ? `${API_BASE_URL}/api/reports/${selectedReport._id}/records/${editingPaymentId}`
        : `${API_BASE_URL}/api/reports/${selectedReport._id}/records`;

      const response = await fetch(url, {
        method: editingPaymentId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payment, amount })
      });

      const data = await readJson(response);
      if (!response.ok) throw new Error(data.message || 'Unable to save payment.');

      const updated = data.report || data;
      setReports(previous => previous.map(item => item._id === updated._id ? updated : item));
      resetPaymentForm();
    } catch (err) {
      setError(err.message || 'Unable to save payment.');
    } finally {
      setSaving(false);
    }
  };

  const startEditPayment = record => {
    setPayment({
      date: record.date || today(),
      paidTo: record.paidTo || '',
      description: record.description || '',
      amount: String(record.amount ?? '')
    });
    setEditingPaymentId(record._id);
    setShowPaymentForm(true);
    setShowWorkForm(false);
  };

  const deletePayment = async recordId => {
    if (!window.confirm('Delete this payment record?')) return;
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/${selectedReport._id}/records/${recordId}`, {
        method: 'DELETE'
      });
      const data = await readJson(response);
      if (!response.ok) throw new Error(data.message || 'Unable to delete payment.');
      setReports(previous => previous.map(item => item._id === data.report._id ? data.report : item));
    } catch (err) {
      setError(err.message || 'Unable to delete payment.');
    }
  };

  const deleteWork = async () => {
    if (!selectedReport) return;
    if (!window.confirm(`Delete ${selectedReport.title} and all its payment records?`)) return;
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/reports/${selectedReport._id}`, { method: 'DELETE' });
      const data = await readJson(response);
      if (!response.ok) throw new Error(data.message || 'Unable to delete work item.');
      setReports(previous => previous.filter(item => item._id !== selectedReport._id));
      setSelectedReportId('');
      resetPaymentForm();
      resetWorkForm();
    } catch (err) {
      setError(err.message || 'Unable to delete work item.');
    }
  };

  const inputClass = 'w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';
  const labelClass = 'mb-1.5 block text-xs font-bold text-slate-600';

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-7">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[2px] text-blue-600">PROJECT FINANCIAL TRACKING</p>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">Work Budget & Payments</h1>
            <p className="mt-1 text-sm text-slate-500">Track work budgets, labour payments and remaining balances project-wise.</p>
          </div>
          <button type="button" onClick={loadData} disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-100 disabled:opacity-60">
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {error && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>
            <button type="button" onClick={() => setError('')} aria-label="Close error"><X size={16} /></button>
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading projects and budgets...</div>
        ) : (
          <>
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className={labelClass}>Select Existing Project</label>
              <div className="relative max-w-xl">
                <Building2 className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <select className={`${inputClass} pl-10 pr-10`} value={projectId}
                  onChange={event => {
                    setProjectId(event.target.value);
                    setSelectedReportId('');
                    resetWorkForm();
                    resetPaymentForm();
                  }}>
                  <option value="">Select project</option>
                  {projects.map((project, index) => {
                    const id = getProjectId(project);
                    const name = getProjectName(project);
                    return id ? <option key={id || index} value={id}>
                      {name || `Project ${index + 1}`} {project.location ? `— ${project.location}` : ''}
                    </option> : null;
                  })}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3.5 text-slate-400" size={17} />
              </div>
              {projects.length === 0 && <p className="mt-2 text-xs text-amber-700">No projects found. Add a project first in Project Handling.</p>}
              {projects.length > 0 && !projects.some(project => getProjectId(project) && getProjectName(project)) && (
                <p className="mt-2 text-xs text-amber-700">Projects loaded, but their ID/name fields were not recognized. Check the Project Handling response structure.</p>
              )}
            </section>

            {selectedProject && (
              <>
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold text-slate-500">WORK ITEMS</span><FileText className="text-blue-600" size={21} /></div>
                    <strong className="text-2xl text-slate-900">{projectReports.length}</strong>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold text-slate-500">TOTAL BUDGET</span><Wallet className="text-blue-600" size={21} /></div>
                    <strong className="text-xl text-slate-900">{money(projectBudget)}</strong>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold text-slate-500">TOTAL PAID</span><CreditCard className="text-amber-600" size={21} /></div>
                    <strong className="text-xl text-amber-700">{money(projectPaid)}</strong>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold text-slate-500">BALANCE</span><IndianRupee className="text-emerald-600" size={21} /></div>
                    <strong className="text-xl text-emerald-700">{money(projectRemaining)}</strong>
                  </div>
                </div>

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">{getProjectName(selectedProject) || 'Selected Project'}</h2>
                    <p className="text-xs text-slate-500">{selectedProject.location || 'Project budget overview'}</p>
                  </div>
                  <button type="button" onClick={() => {
                    resetPaymentForm();
                    setEditingWork(false);
                    setWorkTitle('');
                    setWorkBudget('');
                    setShowWorkForm(true);
                  }} className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-800">
                    <Plus size={17} /> Add Work & Budget
                  </button>
                </div>

                {showWorkForm && (
                  <form onSubmit={saveWork} className="mb-6 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="font-extrabold text-slate-900">{editingWork ? 'Edit Work Budget' : 'Add New Work Budget'}</h3>
                      <button type="button" onClick={resetWorkForm}><X size={19} className="text-slate-500" /></button>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label><span className={labelClass}>Work Name *</span>
                        <input className={inputClass} value={workTitle} onChange={event => setWorkTitle(event.target.value)}
                          placeholder="Example: Centering, POP, Brickwork" required />
                      </label>
                      <label><span className={labelClass}>Total Work Budget (₹) *</span>
                        <input className={inputClass} type="number" min="0.01" step="0.01" value={workBudget}
                          onChange={event => setWorkBudget(event.target.value)} placeholder="Enter total budget" required />
                      </label>
                    </div>
                    <div className="mt-5 flex justify-end gap-3">
                      <button type="button" onClick={resetWorkForm} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600">Cancel</button>
                      <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60">
                        <Save size={16} /> {saving ? 'Saving...' : editingWork ? 'Update Work' : 'Save Work'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
                  <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-extrabold text-slate-900">Work Items</h3>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{projectReports.length}</span>
                    </div>
                    {projectReports.length === 0 ? (
                      <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-400">No work budgets added for this project.</p>
                    ) : (
                      <div className="space-y-2">
                        {projectReports.map(report => (
                          <button type="button" key={report._id} onClick={() => {
                            setSelectedReportId(report._id);
                            resetPaymentForm();
                            resetWorkForm();
                          }} className={`w-full rounded-xl border p-3 text-left transition ${selectedReportId === report._id ? 'border-blue-300 bg-blue-50' : 'border-slate-100 bg-white hover:bg-slate-50'}`}>
                            <strong className="block text-sm text-slate-800">{report.title}</strong>
                            <span className="mt-1 block text-xs text-slate-500">Paid: {money(report.totalPaid)}</span>
                            <span className="mt-1 block text-xs font-bold text-emerald-700">Balance: {money(report.remainingBudget)}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </aside>

                  <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    {!selectedReport ? (
                      <div className="py-14 text-center text-slate-400">
                        <FileText size={36} className="mx-auto mb-3" />
                        <h3 className="font-bold text-slate-700">Select a work item</h3>
                        <p className="mt-1 text-sm">Choose a work item to view its payment history.</p>
                      </div>
                    ) : (
                      <>
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold tracking-wider text-blue-600">WORK PAYMENT DETAILS</p>
                            <h2 className="mt-1 text-xl font-extrabold text-slate-900">{selectedReport.title}</h2>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button type="button" onClick={startEditWork} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700"><Pencil size={14} /> Edit Budget</button>
                            <button type="button" onClick={deleteWork} className="rounded-lg border border-red-100 p-2 text-red-600"><Trash2 size={16} /></button>
                            <button type="button" onClick={() => {
                              setPayment(emptyPayment());
                              setEditingPaymentId('');
                              setShowPaymentForm(true);
                              setShowWorkForm(false);
                            }} className="flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-bold text-white"><Plus size={15} /> Add Payment</button>
                          </div>
                        </div>

                        <div className="mb-6 grid gap-3 sm:grid-cols-3">
                          <div className="rounded-xl bg-blue-50 p-4"><span className="text-xs font-bold text-blue-700">TOTAL BUDGET</span><strong className="mt-1 block text-lg text-blue-900">{money(selectedReport.totalBudget)}</strong></div>
                          <div className="rounded-xl bg-amber-50 p-4"><span className="text-xs font-bold text-amber-700">TOTAL PAID</span><strong className="mt-1 block text-lg text-amber-900">{money(selectedReport.totalPaid)}</strong></div>
                          <div className="rounded-xl bg-emerald-50 p-4"><span className="text-xs font-bold text-emerald-700">REMAINING</span><strong className="mt-1 block text-lg text-emerald-900">{money(selectedReport.remainingBudget)}</strong></div>
                        </div>

                        <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-blue-600" style={{ width: `${Math.min(100, Number(selectedReport.totalBudget) > 0 ? (Number(selectedReport.totalPaid) / Number(selectedReport.totalBudget)) * 100 : 0)}%` }} />
                        </div>

                        {showPaymentForm && (
                          <form onSubmit={savePayment} className="mb-6 rounded-xl border border-blue-100 bg-slate-50 p-4">
                            <div className="mb-4 flex items-center justify-between">
                              <h3 className="font-extrabold text-slate-800">{editingPaymentId ? 'Edit Payment' : 'Record New Payment'}</h3>
                              <button type="button" onClick={resetPaymentForm}><X size={18} /></button>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <label><span className={labelClass}>Payment Date *</span>
                                <input className={inputClass} type="date" value={payment.date} onChange={event => setPayment({ ...payment, date: event.target.value })} required />
                              </label>
                              <label><span className={labelClass}>Amount Paid (₹) *</span>
                                <input className={inputClass} type="number" min="0.01" step="0.01" value={payment.amount} onChange={event => setPayment({ ...payment, amount: event.target.value })} placeholder="Enter amount" required />
                              </label>
                              <label><span className={labelClass}>Paid To</span>
                                <input className={inputClass} value={payment.paidTo} onChange={event => setPayment({ ...payment, paidTo: event.target.value })} placeholder="Engineer / Labour / Contractor" />
                              </label>
                              <label><span className={labelClass}>Payment Description</span>
                                <input className={inputClass} value={payment.description} onChange={event => setPayment({ ...payment, description: event.target.value })} placeholder="Weekly labour payment, etc." />
                              </label>
                            </div>
                            <div className="mt-4 flex justify-end gap-2">
                              <button type="button" onClick={resetPaymentForm} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600">Cancel</button>
                              <button type="submit" disabled={saving} className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"><Save size={16} /> {saving ? 'Saving...' : editingPaymentId ? 'Update Payment' : 'Save Payment'}</button>
                            </div>
                          </form>
                        )}

                        <div className="mb-4 flex items-center gap-2"><History size={18} className="text-blue-600" /><h3 className="font-extrabold text-slate-900">Payment History</h3></div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[650px] text-sm">
                            <thead><tr className="bg-slate-50 text-left text-xs text-slate-500">
                              <th className="p-3">Date</th><th className="p-3">Paid To</th><th className="p-3">Description</th><th className="p-3 text-right">Amount</th><th className="p-3 text-center">Actions</th>
                            </tr></thead>
                            <tbody>
                              {[...(selectedReport.records || [])].sort((a, b) => String(b.date).localeCompare(String(a.date))).map(record => (
                                <tr key={record._id} className="border-b border-slate-100">
                                  <td className="whitespace-nowrap p-3"><span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-slate-400" />{record.date || '-'}</span></td>
                                  <td className="p-3">{record.paidTo || '-'}</td><td className="p-3">{record.description || '-'}</td>
                                  <td className="p-3 text-right font-extrabold text-slate-800">{money(record.amount)}</td>
                                  <td className="p-3"><div className="flex justify-center gap-2">
                                    <button type="button" onClick={() => startEditPayment(record)} className="rounded-lg bg-blue-50 p-2 text-blue-700" title="Edit payment"><Pencil size={14} /></button>
                                    <button type="button" onClick={() => deletePayment(record._id)} className="rounded-lg bg-red-50 p-2 text-red-600" title="Delete payment"><Trash2 size={14} /></button>
                                  </div></td>
                                </tr>
                              ))}
                              {(selectedReport.records || []).length === 0 && <tr><td colSpan="5" className="p-10 text-center text-slate-400">No payments recorded for this work yet.</td></tr>}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                  </section>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Plus, Trash2, FileText, IndianRupee, CalendarDays, RefreshCw, X,
  Save, Pencil, Wallet, Building2, CreditCard, History, ChevronDown,
  Search, CircleCheck, AlertCircle, ClipboardList, UserRound, ArrowUpRight,
  ReceiptText, Landmark
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';
import './ReportPage.css';

const ACCENT = '#A45E30';

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2
}).format(Number(value) || 0);

const getProjectId = project => String(
  project?._id ?? project?.id ?? project?.projectId ?? project?.project_id ?? ''
);

const getProjectName = project => String(
  project?.name ??
  project?.projectName ??
  project?.title ??
  project?.projectTitle ??
  project?.project_name ??
  project?.project_name ??
  ''
).trim();

const emptyPayment = () => ({
  date: today(),
  paidTo: '',
  description: '',
  amount: ''
});

const unwrapList = (payload, keys) => {
  if (Array.isArray(payload)) return payload;
  for (const key of keys) {
    if (Array.isArray(payload?.[key])) return payload[key];
  }
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

const unwrapReport = payload => payload?.report || payload?.data?.report || payload?.data || payload;

const normalizeReport = report => {
  const records = Array.isArray(report?.records) ? report.records : [];
  const totalBudget = Number(report?.totalBudget) || 0;
  const totalPaid = report?.totalPaid != null
    ? Number(report.totalPaid) || 0
    : records.reduce((sum, record) => sum + (Number(record.amount) || 0), 0);

  return {
    ...report,
    records,
    totalBudget,
    totalPaid,
    remainingBudget: report?.remainingBudget != null
      ? Number(report.remainingBudget)
      : totalBudget - totalPaid
  };
};

const readResponse = async response => {
  const raw = await response.text();
  let data = {};
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error(
        `The server returned an invalid response (HTTP ${response.status}). ` +
        'Check that the API URL points to your Express backend and not the frontend website.'
      );
    }
  }
  if (!response.ok) {
    throw Object.assign(new Error(data?.message || data?.error || `Request failed with HTTP ${response.status}`), {
      status: response.status,
      response: data
    });
  }
  return data;
};

const dateLabel = value => {
  if (!value) return '-';
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const getErrorMessage = error => {
  if (error?.message === 'Failed to fetch') {
    return 'Cannot connect to the backend. Check API_BASE_URL, backend status and CORS settings.';
  }
  return error?.message || 'Something went wrong. Please try again.';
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
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [debugError, setDebugError] = useState(null);
  const [searchWork, setSearchWork] = useState('');

  const selectedProject = projects.find(project => getProjectId(project) === projectId) || null;

  const projectReports = useMemo(
    () => reports
      .filter(report => String(report.projectId) === String(projectId))
      .map(normalizeReport),
    [reports, projectId]
  );

  const visibleReports = useMemo(() => {
    const query = searchWork.trim().toLowerCase();
    if (!query) return projectReports;
    return projectReports.filter(report => String(report.title || '').toLowerCase().includes(query));
  }, [projectReports, searchWork]);

  const selectedReport = projectReports.find(report => String(report._id) === String(selectedReportId)) || null;

  const projectBudget = projectReports.reduce((sum, report) => sum + report.totalBudget, 0);
  const projectPaid = projectReports.reduce((sum, report) => sum + report.totalPaid, 0);
  const projectRemaining = projectBudget - projectPaid;
  const paymentProgress = selectedReport?.totalBudget > 0
    ? Math.min(100, (selectedReport.totalPaid / selectedReport.totalBudget) * 100)
    : 0;

  const showDebugError = (stage, errorValue, details = {}) => {
    const info = {
      stage,
      message: getErrorMessage(errorValue),
      status: errorValue?.status || details?.status || null,
      response: errorValue?.response || details?.response || null,
      details,
      time: new Date().toLocaleString()
    };
    console.error('WORK BUDGET ERROR:', info);
    setDebugError(info);
    setError(info.message);
  };

  const clearError = () => {
    setError('');
    setDebugError(null);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    clearError();

    try {
      const projectUrl = `${API_BASE_URL}/api/projects`;
      const reportUrl = `${API_BASE_URL}/api/reports`;

      const [projectResponse, reportResponse] = await Promise.all([
        fetch(projectUrl),
        fetch(reportUrl)
      ]);

      const [projectData, reportData] = await Promise.all([
        readResponse(projectResponse),
        readResponse(reportResponse)
      ]);

      const projectList = unwrapList(projectData, ['projects', 'data']);
      const reportList = unwrapList(reportData, ['reports', 'data']).map(normalizeReport);

      setProjects(projectList);
      setReports(reportList);

      setProjectId(current => {
        if (current && projectList.some(project => getProjectId(project) === current)) return current;
        return getProjectId(projectList[0]);
      });
    } catch (err) {
      showDebugError('LOAD PROJECTS / WORK BUDGETS', err, {
        apiBaseUrl: API_BASE_URL,
        projectEndpoint: `${API_BASE_URL}/api/projects`,
        reportEndpoint: `${API_BASE_URL}/api/reports`,
        note: 'If this is deployed, inspect the backend service logs. If local, inspect the terminal running Express.'
      });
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

  const openNewWorkForm = () => {
    clearError();
    resetPaymentForm();
    setWorkTitle('');
    setWorkBudget('');
    setEditingWork(false);
    setShowWorkForm(true);
  };

  const saveWork = async event => {
    event.preventDefault();
    clearError();

    const projectName = getProjectName(selectedProject);
    const selectedId = getProjectId(selectedProject);
    const budget = Number(workBudget);

    if (!selectedProject || !selectedId || !projectName) {
      setError('Please select a valid project. The project must have an ID and a project name.');
      return;
    }
    if (!workTitle.trim()) {
      setError('Enter a name for this work item, for example Centering or POP.');
      return;
    }
    if (workBudget === '' || !Number.isFinite(budget) || budget <= 0) {
      setError('Enter a budget greater than ₹0.');
      return;
    }

    const url = editingWork
      ? `${API_BASE_URL}/api/reports/${selectedReportId}`
      : `${API_BASE_URL}/api/reports`;

    const sentData = {
      projectId: selectedId,
      projectName,
      title: workTitle.trim(),
      totalBudget: budget
    };

    try {
      setSaving(true);
      const response = await fetch(url, {
        method: editingWork ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sentData)
      });
      const payload = await readResponse(response);
      const saved = normalizeReport(unwrapReport(payload));

      if (!saved?._id) {
        throw new Error('The API response did not include the saved work item ID. Check the POST/PUT response in your backend route.');
      }

      setReports(previous => editingWork
        ? previous.map(item => String(item._id) === String(saved._id) ? saved : item)
        : [saved, ...previous]
      );
      setSelectedReportId(String(saved._id));
      resetWorkForm();
      clearError();
    } catch (err) {
      showDebugError(editingWork ? 'UPDATE WORK BUDGET' : 'CREATE WORK BUDGET', err, {
        url,
        method: editingWork ? 'PUT' : 'POST',
        sentData
      });
    } finally {
      setSaving(false);
    }
  };

  const startEditWork = () => {
    if (!selectedReport) return;
    clearError();
    setWorkTitle(selectedReport.title || '');
    setWorkBudget(String(selectedReport.totalBudget ?? ''));
    setEditingWork(true);
    setShowWorkForm(true);
    setShowPaymentForm(false);
  };

  const savePayment = async event => {
    event.preventDefault();
    clearError();

    if (!selectedReport?._id) {
      setError('Select a work item before recording a payment.');
      return;
    }

    const amount = Number(payment.amount);
    if (payment.amount === '' || !Number.isFinite(amount) || amount <= 0) {
      setError('Enter a payment amount greater than ₹0.');
      return;
    }
    if (!payment.date) {
      setError('Select the payment date.');
      return;
    }

    const url = editingPaymentId
      ? `${API_BASE_URL}/api/reports/${selectedReport._id}/records/${editingPaymentId}`
      : `${API_BASE_URL}/api/reports/${selectedReport._id}/records`;

    const sentData = { ...payment, amount };

    try {
      setSaving(true);
      const response = await fetch(url, {
        method: editingPaymentId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sentData)
      });
      const payload = await readResponse(response);
      const updated = normalizeReport(unwrapReport(payload));

      if (!updated?._id) {
        throw new Error('The API response did not include the updated work item. Check your payment route response.');
      }

      setReports(previous => previous.map(item =>
        String(item._id) === String(updated._id) ? updated : item
      ));
      resetPaymentForm();
      clearError();
    } catch (err) {
      showDebugError(editingPaymentId ? 'UPDATE PAYMENT' : 'ADD PAYMENT', err, {
        url,
        method: editingPaymentId ? 'PUT' : 'POST',
        workId: selectedReport._id,
        sentData
      });
    } finally {
      setSaving(false);
    }
  };

  const startEditPayment = record => {
    clearError();
    setPayment({
      date: record.date || today(),
      paidTo: record.paidTo || '',
      description: record.description || '',
      amount: String(record.amount ?? '')
    });
    setEditingPaymentId(String(record._id));
    setShowPaymentForm(true);
    setShowWorkForm(false);
  };

  const deletePayment = async recordId => {
    if (!selectedReport?._id) return;
    if (!window.confirm('Delete this payment entry? This action cannot be undone.')) return;

    clearError();
    const url = `${API_BASE_URL}/api/reports/${selectedReport._id}/records/${recordId}`;

    try {
      setDeleting(true);
      const response = await fetch(url, { method: 'DELETE' });
      const payload = await readResponse(response);
      const updated = normalizeReport(unwrapReport(payload));

      if (!updated?._id) {
        throw new Error('The API did not return the updated work item after deleting the payment.');
      }

      setReports(previous => previous.map(item =>
        String(item._id) === String(updated._id) ? updated : item
      ));
    } catch (err) {
      showDebugError('DELETE PAYMENT', err, { url, method: 'DELETE', recordId });
    } finally {
      setDeleting(false);
    }
  };

  const deleteWork = async () => {
    if (!selectedReport?._id) return;
    if (!window.confirm(`Delete "${selectedReport.title}" and all its payment entries?`)) return;

    clearError();
    const deletedId = String(selectedReport._id);
    const url = `${API_BASE_URL}/api/reports/${deletedId}`;

    try {
      setDeleting(true);
      const response = await fetch(url, { method: 'DELETE' });
      await readResponse(response);

      setReports(previous => previous.filter(item => String(item._id) !== deletedId));
      setSelectedReportId('');
      resetPaymentForm();
      resetWorkForm();
    } catch (err) {
      showDebugError('DELETE WORK ITEM', err, { url, method: 'DELETE', workId: deletedId });
    } finally {
      setDeleting(false);
    }
  };

  const inputClass = 'w-full rounded-xl border border-[#E7D8CC] bg-white px-3.5 py-3 text-sm text-[#34251E] outline-none transition placeholder:text-[#A99A90] focus:border-[#A45E30] focus:ring-4 focus:ring-[#A45E30]/10';
  const labelClass = 'mb-1.5 block text-xs font-bold tracking-wide text-[#6E5546]';
  const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-xl bg-[#A45E30] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#874923] focus:outline-none focus:ring-4 focus:ring-[#A45E30]/20 disabled:cursor-not-allowed disabled:opacity-50';
  const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7D8CC] bg-white px-4 py-3 text-sm font-bold text-[#684631] transition hover:bg-[#FBF4EE] disabled:opacity-50';

  return (
    <div className="min-h-screen bg-[#F8F5F1] p-3 text-[#34251E] sm:p-5 lg:p-7">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#F1E2D6] px-3 py-1.5 text-[11px] font-extrabold tracking-[1.5px] text-[#874923]">
              <Landmark size={14} /> PROJECT FINANCE
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[#34251E] sm:text-3xl">Work Budget & Payments</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#8B7769]">
              Manage each project's work budget, record payments and see exactly how much is left.
            </p>
          </div>
          <button type="button" onClick={loadData} disabled={loading} className={secondaryButton}>
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Refreshing...' : 'Refresh data'}
          </button>
        </header>

        {/* Error details */}
        {debugError && (
          <section className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-red-800">
                <AlertCircle size={18} /> {debugError.stage}
              </div>
              <div className="flex gap-2">
                <button type="button" className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-700"
                  onClick={() => navigator.clipboard?.writeText(JSON.stringify(debugError, null, 2)).catch(() => {})}>
                  Copy error details
                </button>
                <button type="button" aria-label="Close error" onClick={() => setDebugError(null)} className="rounded-lg p-1.5 text-red-700 hover:bg-red-100"><X size={17} /></button>
              </div>
            </div>
            <p className="mt-2 text-sm font-bold text-red-800">{debugError.message}</p>
            <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-white p-3 text-xs text-red-900">
              {JSON.stringify({ status: debugError.status, response: debugError.response, ...debugError.details }, null, 2)}
            </pre>
            <p className="mt-2 text-xs text-red-700">Copy these details and share them to identify the exact backend or database issue.</p>
          </section>
        )}
        {error && !debugError && (
          <div className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
            <AlertCircle size={17} className="mt-0.5 shrink-0" /> <span>{error}</span>
            <button type="button" onClick={() => setError('')} className="ml-auto"><X size={16} /></button>
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-[#EADFD6] bg-white p-12 text-center shadow-sm">
            <RefreshCw size={26} className="mx-auto animate-spin text-[#A45E30]" />
            <p className="mt-3 text-sm font-semibold text-[#806B5D]">Loading your projects and budgets...</p>
          </div>
        ) : (
          <>
            {/* Project selection */}
            <section className="mb-5 rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[#4A3428]">
                <Building2 size={17} className="text-[#A45E30]" /> Choose a project
              </div>
              <div className="relative max-w-2xl">
                <select
                  className={`${inputClass} appearance-none pr-10`}
                  value={projectId}
                  onChange={event => {
                    setProjectId(event.target.value);
                    setSelectedReportId('');
                    setSearchWork('');
                    resetWorkForm();
                    resetPaymentForm();
                    clearError();
                  }}
                >
                  <option value="">Select a project to view its budget</option>
                  {projects.map((project, index) => {
                    const id = getProjectId(project);
                    const name = getProjectName(project);
                    return id ? (
                      <option key={id || index} value={id}>
                        {name || `Project ${index + 1}`} {project.location ? `— ${project.location}` : ''}
                      </option>
                    ) : null;
                  })}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#A45E30]" />
              </div>
              {projects.length === 0 && (
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#FBF4EE] p-3 text-xs text-[#805638]">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  No projects were returned by Project Handling. Add a project there, then refresh this page.
                </div>
              )}
              {projects.length > 0 && !projects.some(project => getProjectId(project) && getProjectName(project)) && (
                <p className="mt-2 text-xs text-amber-700">Projects loaded, but their ID/name fields could not be recognized. Check the `/api/projects` response.</p>
              )}
            </section>

            {!selectedProject && projects.length > 0 && (
              <div className="rounded-2xl border border-dashed border-[#DCC8B8] bg-white px-5 py-12 text-center">
                <Building2 size={34} className="mx-auto text-[#B78A6C]" />
                <h2 className="mt-3 font-extrabold text-[#4A3428]">Select a project to get started</h2>
                <p className="mt-1 text-sm text-[#907C6E]">Your work items, budgets and payment history will appear here.</p>
              </div>
            )}

            {selectedProject && (
              <>
                {/* Project summary */}
                <section className="mb-5">
                  <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-extrabold tracking-[1.5px] text-[#A45E30]">PROJECT OVERVIEW</p>
                      <h2 className="mt-1 text-xl font-black text-[#34251E] sm:text-2xl">{getProjectName(selectedProject)}</h2>
                      {selectedProject.location && <p className="mt-1 text-xs text-[#907C6E]">{selectedProject.location}</p>}
                    </div>
                    <button type="button" onClick={openNewWorkForm} className={primaryButton}>
                      <Plus size={17} /> Add work item
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#907C6E]">WORK ITEMS</span>
                        <span className="rounded-xl bg-[#F7EDE5] p-2 text-[#A45E30]"><ClipboardList size={19} /></span>
                      </div>
                      <p className="mt-3 text-2xl font-black text-[#34251E]">{projectReports.length}</p>
                      <p className="mt-1 text-xs text-[#A18D80]">Budgets under this project</p>
                    </div>
                    <div className="rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#907C6E]">TOTAL BUDGET</span>
                        <span className="rounded-xl bg-[#F7EDE5] p-2 text-[#A45E30]"><Wallet size={19} /></span>
                      </div>
                      <p className="mt-3 text-xl font-black text-[#34251E]">{money(projectBudget)}</p>
                      <p className="mt-1 text-xs text-[#A18D80]">Allocated for all work items</p>
                    </div>
                    <div className="rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#907C6E]">TOTAL PAID</span>
                        <span className="rounded-xl bg-[#F7EDE5] p-2 text-[#A45E30]"><CreditCard size={19} /></span>
                      </div>
                      <p className="mt-3 text-xl font-black text-[#A45E30]">{money(projectPaid)}</p>
                      <p className="mt-1 text-xs text-[#A18D80]">Payments recorded so far</p>
                    </div>
                    <div className="rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#907C6E]">BALANCE LEFT</span>
                        <span className="rounded-xl bg-[#EEF4EC] p-2 text-[#55734D]"><IndianRupee size={19} /></span>
                      </div>
                      <p className={`mt-3 text-xl font-black ${projectRemaining < 0 ? 'text-red-600' : 'text-[#55734D]'}`}>{money(projectRemaining)}</p>
                      <p className="mt-1 text-xs text-[#A18D80]">Budget minus total payments</p>
                    </div>
                  </div>
                </section>

                {/* Work form */}
                {showWorkForm && (
                  <form onSubmit={saveWork} className="mb-5 rounded-2xl border border-[#DCC2AE] bg-white p-4 shadow-sm sm:p-5">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-extrabold tracking-wider text-[#A45E30]">{editingWork ? 'EDIT WORK ITEM' : 'NEW WORK ITEM'}</p>
                        <h3 className="mt-1 text-lg font-black text-[#34251E]">{editingWork ? 'Update work budget' : 'Add a work budget'}</h3>
                        <p className="mt-1 text-xs text-[#907C6E]">Example: Centering, POP, Brickwork, Plumbing or Electrical.</p>
                      </div>
                      <button type="button" onClick={resetWorkForm} className="rounded-lg p-2 text-[#907C6E] hover:bg-[#FBF4EE]"><X size={19} /></button>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <label>
                        <span className={labelClass}>Work name <span className="text-red-500">*</span></span>
                        <input className={inputClass} value={workTitle} onChange={event => setWorkTitle(event.target.value)} placeholder="e.g. Centering" required />
                      </label>
                      <label>
                        <span className={labelClass}>Total budget (₹) <span className="text-red-500">*</span></span>
                        <input className={inputClass} type="number" min="0.01" step="0.01" value={workBudget} onChange={event => setWorkBudget(event.target.value)} placeholder="e.g. 80000" required />
                      </label>
                    </div>
                    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                      <button type="button" onClick={resetWorkForm} className={secondaryButton}>Cancel</button>
                      <button type="submit" disabled={saving} className={primaryButton}><Save size={16} />{saving ? 'Saving...' : editingWork ? 'Update budget' : 'Save work item'}</button>
                    </div>
                  </form>
                )}

                {/* Main work and payments layout */}
                <div className="grid items-start gap-5 lg:grid-cols-[310px_minmax(0,1fr)]">
                  <aside className="rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-black text-[#34251E]">Work items</h3>
                        <p className="mt-0.5 text-xs text-[#A18D80]">Choose one to see payments</p>
                      </div>
                      <span className="rounded-full bg-[#F7EDE5] px-3 py-1 text-xs font-extrabold text-[#A45E30]">{projectReports.length}</span>
                    </div>
                    {projectReports.length > 0 && (
                      <div className="relative mb-3">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A18D80]" />
                        <input className={`${inputClass} py-2.5 pl-9 text-xs`} value={searchWork} onChange={event => setSearchWork(event.target.value)} placeholder="Search work items..." />
                      </div>
                    )}
                    {projectReports.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-[#E4D4C8] bg-[#FCF9F6] px-4 py-8 text-center">
                        <FileText size={28} className="mx-auto text-[#C5A58F]" />
                        <p className="mt-2 text-sm font-bold text-[#6E5546]">No work items yet</p>
                        <p className="mt-1 text-xs leading-5 text-[#A18D80]">Add your first work item and set its budget.</p>
                        <button type="button" onClick={openNewWorkForm} className="mt-4 text-xs font-extrabold text-[#A45E30] hover:underline"><Plus size={14} className="mr-1 inline" />Add work item</button>
                      </div>
                    ) : visibleReports.length === 0 ? (
                      <p className="rounded-xl bg-[#FCF9F6] p-4 text-center text-xs text-[#907C6E]">No work item matches your search.</p>
                    ) : (
                      <div className="space-y-2">
                        {visibleReports.map(report => {
                          const active = String(selectedReportId) === String(report._id);
                          const paidPercent = report.totalBudget > 0 ? Math.min(100, (report.totalPaid / report.totalBudget) * 100) : 0;
                          return (
                            <button type="button" key={report._id} onClick={() => {
                              setSelectedReportId(String(report._id));
                              resetPaymentForm();
                              resetWorkForm();
                              clearError();
                            }} className={`w-full rounded-xl border p-3.5 text-left transition ${active ? 'border-[#C58A63] bg-[#FBF2EB] shadow-sm' : 'border-[#F0E7E0] bg-white hover:border-[#D9BBA5] hover:bg-[#FCF9F6]'}`}>
                              <div className="flex items-start justify-between gap-2">
                                <strong className="text-sm font-extrabold text-[#4A3428]">{report.title}</strong>
                                {active && <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#A45E30]" />}
                              </div>
                              <div className="mt-2 flex justify-between gap-2 text-[11px] text-[#907C6E]">
                                <span>Budget {money(report.totalBudget)}</span>
                                <span>{Math.round(paidPercent)}% paid</span>
                              </div>
                              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EFE6DF]">
                                <div className="h-full rounded-full bg-[#A45E30]" style={{ width: `${paidPercent}%` }} />
                              </div>
                              <div className="mt-2 flex justify-between gap-2 text-[11px]">
                                <span className="text-[#907C6E]">Paid: {money(report.totalPaid)}</span>
                                <span className={`font-extrabold ${report.remainingBudget < 0 ? 'text-red-600' : 'text-[#55734D]'}`}>Left: {money(report.remainingBudget)}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </aside>

                  {/* Selected work details */}
                  <section className="min-w-0 rounded-2xl border border-[#EADFD6] bg-white p-4 shadow-sm sm:p-5">
                    {!selectedReport ? (
                      <div className="py-12 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7EDE5] text-[#A45E30]"><ReceiptText size={27} /></div>
                        <h3 className="mt-4 font-black text-[#4A3428]">Select a work item</h3>
                        <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-[#907C6E]">Choose a work item from the left to view its budget, balance and payment history.</p>
                      </div>
                    ) : (
                      <>
                        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="text-[11px] font-extrabold tracking-[1.5px] text-[#A45E30]">WORK DETAILS</p>
                            <h2 className="mt-1 text-xl font-black text-[#34251E]">{selectedReport.title}</h2>
                            <p className="mt-1 text-xs text-[#A18D80]">{selectedReport.records.length} payment {selectedReport.records.length === 1 ? 'entry' : 'entries'} recorded</p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button type="button" onClick={startEditWork} className={secondaryButton}><Pencil size={14} />Edit budget</button>
                            <button type="button" onClick={deleteWork} disabled={deleting} aria-label="Delete work item" title="Delete work item" className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-white px-3 py-2.5 text-red-600 transition hover:bg-red-50 disabled:opacity-50"><Trash2 size={16} /></button>
                            <button type="button" onClick={() => {
                              clearError();
                              setPayment(emptyPayment());
                              setEditingPaymentId('');
                              setShowPaymentForm(true);
                              setShowWorkForm(false);
                            }} className={primaryButton}><Plus size={16} />Add payment</button>
                          </div>
                        </div>

                        {/* Work-level figures */}
                        <div className="grid gap-3 sm:grid-cols-3">
                          <div className="rounded-xl bg-[#FBF4EE] p-4">
                            <span className="text-[11px] font-extrabold tracking-wide text-[#8B6248]">WORK BUDGET</span>
                            <strong className="mt-1.5 block text-lg font-black text-[#4A3428]">{money(selectedReport.totalBudget)}</strong>
                          </div>
                          <div className="rounded-xl bg-[#F8EEE7] p-4">
                            <span className="text-[11px] font-extrabold tracking-wide text-[#A45E30]">TOTAL PAID</span>
                            <strong className="mt-1.5 block text-lg font-black text-[#A45E30]">{money(selectedReport.totalPaid)}</strong>
                          </div>
                          <div className="rounded-xl bg-[#EEF4EC] p-4">
                            <span className="text-[11px] font-extrabold tracking-wide text-[#55734D]">BALANCE LEFT</span>
                            <strong className={`mt-1.5 block text-lg font-black ${selectedReport.remainingBudget < 0 ? 'text-red-600' : 'text-[#55734D]'}`}>{money(selectedReport.remainingBudget)}</strong>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="mb-1.5 flex justify-between text-[11px] font-bold text-[#907C6E]">
                            <span>Budget used</span><span>{paymentProgress.toFixed(1)}%</span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-[#EFE6DF]">
                            <div className="h-full rounded-full bg-[#A45E30] transition-all" style={{ width: `${paymentProgress}%` }} />
                          </div>
                          {selectedReport.totalPaid > selectedReport.totalBudget && (
                            <p className="mt-2 text-xs font-semibold text-red-600">Payments exceed this work item's budget.</p>
                          )}
                        </div>

                        {/* Payment form */}
                        {showPaymentForm && (
                          <form onSubmit={savePayment} className="mt-6 rounded-2xl border border-[#DCC2AE] bg-[#FCF9F6] p-4 sm:p-5">
                            <div className="mb-4 flex items-start justify-between gap-3">
                              <div>
                                <p className="text-[11px] font-extrabold tracking-wider text-[#A45E30]">{editingPaymentId ? 'EDIT PAYMENT' : 'NEW PAYMENT'}</p>
                                <h3 className="mt-1 font-black text-[#4A3428]">{editingPaymentId ? 'Update payment details' : 'Record a payment'}</h3>
                              </div>
                              <button type="button" onClick={resetPaymentForm} className="rounded-lg p-1.5 text-[#907C6E] hover:bg-[#F2E6DC]"><X size={18} /></button>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                              <label>
                                <span className={labelClass}>Payment date <span className="text-red-500">*</span></span>
                                <input className={inputClass} type="date" value={payment.date} onChange={event => setPayment({ ...payment, date: event.target.value })} required />
                              </label>
                              <label>
                                <span className={labelClass}>Amount paid (₹) <span className="text-red-500">*</span></span>
                                <input className={inputClass} type="number" min="0.01" step="0.01" value={payment.amount} onChange={event => setPayment({ ...payment, amount: event.target.value })} placeholder="Enter amount" required />
                              </label>
                              <label>
                                <span className={labelClass}>Paid to</span>
                                <div className="relative">
                                  <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A18D80]" />
                                  <input className={`${inputClass} pl-9`} value={payment.paidTo} onChange={event => setPayment({ ...payment, paidTo: event.target.value })} placeholder="Name of person / contractor" />
                                </div>
                              </label>
                              <label>
                                <span className={labelClass}>Payment description</span>
                                <input className={inputClass} value={payment.description} onChange={event => setPayment({ ...payment, description: event.target.value })} placeholder="e.g. Advance, weekly labour payment" />
                              </label>
                            </div>
                            <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                              <button type="button" onClick={resetPaymentForm} className={secondaryButton}>Cancel</button>
                              <button type="submit" disabled={saving} className={primaryButton}><Save size={16} />{saving ? 'Saving...' : editingPaymentId ? 'Update payment' : 'Save payment'}</button>
                            </div>
                          </form>
                        )}

                        {/* Payment history */}
                        <div className="mt-7">
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="rounded-lg bg-[#F7EDE5] p-2 text-[#A45E30]"><History size={17} /></span>
                              <div>
                                <h3 className="font-black text-[#34251E]">Payment history</h3>
                                <p className="text-[11px] text-[#A18D80]">All payments recorded for this work</p>
                              </div>
                            </div>
                            <span className="rounded-full bg-[#F7EDE5] px-3 py-1 text-xs font-extrabold text-[#A45E30]">{selectedReport.records.length} entries</span>
                          </div>

                          {selectedReport.records.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-[#E4D4C8] bg-[#FCF9F6] px-4 py-9 text-center">
                              <CalendarDays size={27} className="mx-auto text-[#C5A58F]" />
                              <p className="mt-2 text-sm font-bold text-[#6E5546]">No payments recorded yet</p>
                              <p className="mt-1 text-xs text-[#A18D80]">When you make a payment, add it here to update the remaining balance.</p>
                              <button type="button" onClick={() => {
                                setPayment(emptyPayment());
                                setEditingPaymentId('');
                                setShowPaymentForm(true);
                              }} className="mt-4 text-xs font-extrabold text-[#A45E30] hover:underline"><Plus size={14} className="mr-1 inline" />Record first payment</button>
                            </div>
                          ) : (
                            <div className="overflow-x-auto rounded-xl border border-[#EFE6DF]">
                              <table className="w-full min-w-[650px] text-sm">
                                <thead>
                                  <tr className="bg-[#FBF4EE] text-left text-[11px] font-extrabold uppercase tracking-wide text-[#80634F]">
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Paid to</th>
                                    <th className="p-3">Description</th>
                                    <th className="p-3 text-right">Amount</th>
                                    <th className="p-3 text-center">Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {[...selectedReport.records]
                                    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
                                    .map(record => (
                                      <tr key={record._id} className="border-t border-[#F0E7E0] transition hover:bg-[#FFFCF9]">
                                        <td className="whitespace-nowrap p-3 text-xs font-semibold text-[#6E5546]">{dateLabel(record.date)}</td>
                                        <td className="p-3 text-sm text-[#4A3428]">{record.paidTo || '-'}</td>
                                        <td className="p-3 text-sm text-[#806F63]">{record.description || '-'}</td>
                                        <td className="whitespace-nowrap p-3 text-right font-extrabold text-[#A45E30]">{money(record.amount)}</td>
                                        <td className="p-3">
                                          <div className="flex justify-center gap-1.5">
                                            <button type="button" onClick={() => startEditPayment(record)} title="Edit payment" aria-label="Edit payment" className="rounded-lg bg-[#F7EDE5] p-2 text-[#A45E30] hover:bg-[#F0DFD2]"><Pencil size={14} /></button>
                                            <button type="button" onClick={() => deletePayment(record._id)} disabled={deleting} title="Delete payment" aria-label="Delete payment" className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"><Trash2 size={14} /></button>
                                          </div>
                                        </td>
                                      </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                  <tr className="border-t border-[#EADFD6] bg-[#FCF9F6]">
                                    <td colSpan="3" className="p-3 text-right text-xs font-extrabold text-[#6E5546]">TOTAL PAID</td>
                                    <td className="p-3 text-right font-black text-[#A45E30]">{money(selectedReport.totalPaid)}</td>
                                    <td />
                                  </tr>
                                </tfoot>
                              </table>
                            </div>
                          )}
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

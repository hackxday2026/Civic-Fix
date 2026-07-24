import { useEffect, useState } from "react";
import { getIssues, updateIssue, subscribeToIssues } from "../data/issuesStore";

const STATUS_OPTIONS = ["Reported", "In Progress", "Solved"];

const statusStyles = {
  Reported: "bg-yellow-100 text-yellow-800",
  "In Progress": "bg-blue-100 text-blue-800",
  Solved: "bg-green-100 text-green-800",
};

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function IssueRow({ issue, onSave }) {
  const [status, setStatus] = useState(issue.status);
  const [note, setNote] = useState(issue.adminNote || "");
  const [resolutionPhoto, setResolutionPhoto] = useState(issue.resolutionPhoto);
  const [saving, setSaving] = useState(false);

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    setResolutionPhoto(dataUrl);
  };

  const handleSave = () => {
    setSaving(true);
    onSave(issue.id, { status, adminNote: note, resolutionPhoto });
    setTimeout(() => setSaving(false), 300);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col md:flex-row gap-5">
      {/* Citizen-submitted photo */}
      <div className="md:w-40 flex-shrink-0">
        <p className="text-xs font-semibold text-slate-500 mb-1">Reported Photo</p>
        {issue.photo ? (
          <img
            src={issue.photo}
            alt={issue.title}
            className="w-full h-32 object-cover rounded-lg border border-slate-200"
          />
        ) : (
          <div className="w-full h-32 flex items-center justify-center bg-slate-100 rounded-lg text-slate-400 text-xs">
            No photo
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-bold text-lg text-slate-900">{issue.title}</h3>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[issue.status]}`}
          >
            {issue.status}
          </span>
        </div>
        <p className="text-sm text-slate-600 mt-1">{issue.description}</p>
        <p className="text-xs text-slate-400 mt-2">
          {issue.category} • {issue.location} • Reported{" "}
          {new Date(issue.reportedAt).toLocaleString()}
        </p>

        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Update Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Current / Resolution Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="w-full text-xs"
            />
          </div>
        </div>

        {resolutionPhoto && (
          <img
            src={resolutionPhoto}
            alt="Current status"
            className="mt-3 w-32 h-24 object-cover rounded-lg border border-slate-200"
          />
        )}

        <div className="mt-4">
          <label className="block text-xs font-semibold text-slate-500 mb-1">
            Note to Citizen (optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            placeholder="e.g. Pothole filled and road resurfaced on 24 July."
          />
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 active:scale-95 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Update"}
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState("All");

  const refresh = () => setIssues(getIssues());

  useEffect(() => {
    refresh();
    const unsubscribe = subscribeToIssues(refresh);
    return unsubscribe;
  }, []);

  const handleSave = (id, updates) => {
    updateIssue(id, updates);
    refresh();
  };

  const counts = {
    All: issues.length,
    Reported: issues.filter((i) => i.status === "Reported").length,
    "In Progress": issues.filter((i) => i.status === "In Progress").length,
    Solved: issues.filter((i) => i.status === "Solved").length,
  };

  const filteredIssues =
    filter === "All" ? issues : issues.filter((i) => i.status === filter);

  return (
    <div className="max-w-5xl mx-auto px-gutter py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Admin Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {Object.entries(counts).map(([label, count]) => (
          <button
            key={label}
            onClick={() => setFilter(label)}
            className={`text-left rounded-xl p-4 border transition-all ${
              filter === label
                ? "border-blue-600 bg-blue-50"
                : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-xs font-semibold text-slate-500">{label}</p>
            <p className="text-2xl font-bold text-slate-900">{count}</p>
          </button>
        ))}
      </div>

      {/* Issues list */}
      <div className="flex flex-col gap-4">
        {filteredIssues.length === 0 ? (
          <p className="text-slate-500 text-center py-10">
            No issues in this category.
          </p>
        ) : (
          filteredIssues.map((issue) => (
            <IssueRow key={issue.id} issue={issue} onSave={handleSave} />
          ))
        )}
      </div>
    </div>
  );
}
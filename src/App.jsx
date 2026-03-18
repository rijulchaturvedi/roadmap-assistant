import { useState, useEffect, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from "recharts";
import { Camera, FileText, Video, MessageSquare, Star, TrendingUp, Users, Zap, ChevronRight, CheckCircle, Clock, AlertTriangle, ArrowUp, ArrowDown, Search, Filter, Play, BarChart2, Settings, Upload, Brain, Target, Layers, Activity, Eye, ThumbsUp, ThumbsDown, Sparkles, GitBranch, Calendar, Hash } from "lucide-react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const MOCK_TOUCHPOINTS = [
  { id: 1, type: "text", source: "Support Ticket", content: "ERPNext invoice module crashes when generating PDF for multi-currency transactions. This happens every time we try to send invoices to international clients.", sentiment: "negative", timestamp: "2024-11-15", customer: "Acme Corp", priority: "high" },
  { id: 2, type: "text", source: "Feature Request", content: "Need ability to customize the print format with drag-and-drop. Current system requires Jinja knowledge which our team doesn't have.", sentiment: "neutral", timestamp: "2024-11-14", customer: "TechFlow Inc", priority: "medium" },
  { id: 3, type: "video", source: "User Interview", content: "Customer demonstrated confusion navigating between Selling and Stock modules. Spent 4 minutes looking for delivery note creation.", sentiment: "negative", timestamp: "2024-11-13", customer: "Global Logistics", priority: "high" },
  { id: 4, type: "image", source: "Screenshot Report", content: "Dashboard widget showing incorrect stock valuation. Numbers don't match with Stock Ledger report totals.", sentiment: "negative", timestamp: "2024-11-12", customer: "RetailMax", priority: "critical" },
  { id: 5, type: "text", source: "NPS Survey", content: "Love the HR module! The leave management system is intuitive. Would be great to have a mobile app for approvals though.", sentiment: "positive", timestamp: "2024-11-11", customer: "PeopleFirst HR", priority: "low" },
  { id: 6, type: "text", source: "Community Forum", content: "Workflow builder is powerful but the learning curve is steep. Took us 2 weeks to set up basic approval flows. Documentation could be clearer.", sentiment: "neutral", timestamp: "2024-11-10", customer: "BuildCo", priority: "medium" },
  { id: 7, type: "video", source: "Usability Test", content: "3 out of 5 participants failed to find the 'Amend' button on submitted documents. Current placement in the menu dropdown is not discoverable.", sentiment: "negative", timestamp: "2024-11-09", customer: "Research Group", priority: "high" },
  { id: 8, type: "text", source: "Sales Call Note", content: "Prospect interested but concerned about lack of built-in project billing. They need time tracking tied directly to sales invoices.", sentiment: "neutral", timestamp: "2024-11-08", customer: "ConsultPro", priority: "medium" },
  { id: 9, type: "image", source: "Bug Report", content: "Print preview renders differently in Chrome vs Firefox. Table borders missing in Firefox, alignment issues in Safari.", sentiment: "negative", timestamp: "2024-11-07", customer: "DesignHub", priority: "high" },
  { id: 10, type: "text", source: "Feature Request", content: "Need real-time collaboration on documents like Google Docs. Multiple team members editing a quotation simultaneously.", sentiment: "neutral", timestamp: "2024-11-06", customer: "TeamSync", priority: "medium" },
  { id: 11, type: "text", source: "Support Ticket", content: "API rate limiting is too aggressive. Our integration with Shopify keeps getting throttled during peak sales.", sentiment: "negative", timestamp: "2024-11-05", customer: "ShopEasy", priority: "critical" },
  { id: 12, type: "text", source: "NPS Survey", content: "The reporting module needs more visualization options. Currently we export to Excel for charts which defeats the purpose.", sentiment: "neutral", timestamp: "2024-11-04", customer: "DataDriven LLC", priority: "medium" },
];

const MOCK_FEATURES = [
  { id: 1, name: "Multi-Currency PDF Fix", category: "Bug Fix", impact: 94, effort: 3, confidence: 97, reach: 2400, rice: 95, status: "in_progress", sprint: "Sprint 24", mentions: 847, trend: "up", tags: ["invoicing", "i18n", "pdf"] },
  { id: 2, name: "Drag-and-Drop Print Format Builder", category: "Feature", impact: 87, effort: 8, confidence: 82, reach: 5200, rice: 78, status: "planned", sprint: "Sprint 26", mentions: 623, trend: "up", tags: ["ux", "print", "no-code"] },
  { id: 3, name: "Cross-Module Navigation Redesign", category: "UX Improvement", impact: 91, effort: 13, confidence: 75, reach: 18000, rice: 72, status: "planned", sprint: "Sprint 27", mentions: 1205, trend: "up", tags: ["navigation", "ux", "modules"] },
  { id: 4, name: "Stock Valuation Dashboard Fix", category: "Bug Fix", impact: 96, effort: 2, confidence: 99, reach: 3100, rice: 98, status: "in_progress", sprint: "Sprint 24", mentions: 412, trend: "stable", tags: ["stock", "dashboard", "reporting"] },
  { id: 5, name: "Mobile Approval App", category: "Feature", impact: 79, effort: 21, confidence: 68, reach: 8400, rice: 52, status: "backlog", sprint: "Unscheduled", mentions: 1891, trend: "up", tags: ["mobile", "hr", "approvals"] },
  { id: 6, name: "Workflow Builder Documentation Overhaul", category: "Documentation", impact: 65, effort: 5, confidence: 90, reach: 6700, rice: 70, status: "planned", sprint: "Sprint 25", mentions: 534, trend: "stable", tags: ["docs", "workflow", "onboarding"] },
  { id: 7, name: "Document Amend Button Redesign", category: "UX Improvement", impact: 83, effort: 3, confidence: 91, reach: 15000, rice: 88, status: "in_progress", sprint: "Sprint 24", mentions: 289, trend: "up", tags: ["ux", "documents", "discoverability"] },
  { id: 8, name: "Project Billing Integration", category: "Feature", impact: 76, effort: 13, confidence: 72, reach: 4200, rice: 55, status: "backlog", sprint: "Unscheduled", mentions: 378, trend: "up", tags: ["projects", "billing", "time-tracking"] },
  { id: 9, name: "Cross-Browser Print Consistency", category: "Bug Fix", impact: 71, effort: 5, confidence: 85, reach: 9800, rice: 69, status: "planned", sprint: "Sprint 25", mentions: 267, trend: "stable", tags: ["print", "browser", "css"] },
  { id: 10, name: "Real-Time Document Collaboration", category: "Feature", impact: 88, effort: 34, confidence: 55, reach: 12000, rice: 42, status: "backlog", sprint: "Unscheduled", mentions: 2103, trend: "up", tags: ["collaboration", "real-time", "documents"] },
  { id: 11, name: "API Rate Limit Optimization", category: "Infrastructure", impact: 92, effort: 8, confidence: 88, reach: 3800, rice: 82, status: "in_progress", sprint: "Sprint 24", mentions: 156, trend: "up", tags: ["api", "performance", "integrations"] },
  { id: 12, name: "Advanced Reporting Visualizations", category: "Feature", impact: 74, effort: 13, confidence: 70, reach: 7500, rice: 56, status: "backlog", sprint: "Unscheduled", mentions: 892, trend: "stable", tags: ["reporting", "charts", "analytics"] },
];

const SENTIMENT_DATA = [
  { name: "Positive", value: 28, color: "10B981" },
  { name: "Neutral", value: 42, color: "6366F1" },
  { name: "Negative", value: 30, color: "EF4444" },
];

const TREND_DATA = [
  { week: "W1", features: 12, bugs: 8, ux: 5 },
  { week: "W2", features: 18, bugs: 6, ux: 9 },
  { week: "W3", features: 15, bugs: 11, ux: 7 },
  { week: "W4", features: 22, bugs: 9, ux: 12 },
  { week: "W5", features: 28, bugs: 7, ux: 15 },
  { week: "W6", features: 31, bugs: 5, ux: 18 },
];

const CATEGORY_DISTRIBUTION = [
  { category: "Feature", count: 5 },
  { category: "Bug Fix", count: 3 },
  { category: "UX", count: 2 },
  { category: "Infra", count: 1 },
  { category: "Docs", count: 1 },
];

const CONFIDENCE_RADAR = [
  { metric: "User Impact", A: 91 },
  { metric: "Technical Feasibility", A: 78 },
  { metric: "Revenue Potential", A: 84 },
  { metric: "Strategic Alignment", A: 88 },
  { metric: "Customer Demand", A: 92 },
  { metric: "Competitive Edge", A: 73 },
];

// ─── TYPING ANIMATION HOOK ───────────────────────────────────────────────────

function useTypingAnimation(text, speed = 20, startDelay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value, change, color }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `#${color}15` }}>
          <Icon size={20} style={{ color: `#${color}` }} />
        </div>
        {change && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${change > 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
            {change > 0 ? "+" : ""}{change}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function AIProcessingPanel({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);

  const stages = [
    { label: "Ingesting customer touchpoints...", detail: "Processing 50,247 data points across text, video, and image channels" },
    { label: "Running GPT-4 feature extraction...", detail: "Analyzing semantic patterns and clustering related feedback" },
    { label: "Gemini Vision analyzing screenshots & recordings...", detail: "Extracting UI pain points from 3,847 visual artifacts" },
    { label: "Computing RICE prioritization scores...", detail: "Weighing reach, impact, confidence, and effort across 12 features" },
    { label: "Generating roadmap recommendations...", detail: "Cross-referencing with strategic goals and resource constraints" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          onComplete?.();
          return 100;
        }
        const newP = p + 0.8;
        const newStage = Math.min(Math.floor(newP / 20), stages.length - 1);
        setStage(newStage);
        return newP;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 to-indigo-950 rounded-2xl p-8 text-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <Brain size={24} className="text-indigo-400" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
        </div>
        <h3 className="text-lg font-semibold">AI Analysis Engine</h3>
        <span className="ml-auto text-sm text-indigo-300 font-mono">{Math.round(progress)}%</span>
      </div>

      <div className="w-full bg-gray-800 rounded-full h-2 mb-6 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #6366F1, #8B5CF6, #A78BFA)" }} />
      </div>

      <div className="space-y-3">
        {stages.map((s, i) => (
          <div key={i} className={`flex items-start gap-3 transition-opacity duration-500 ${i <= stage ? "opacity-100" : "opacity-30"}`}>
            <div className="mt-0.5">
              {i < stage ? (
                <CheckCircle size={18} className="text-emerald-400" />
              ) : i === stage ? (
                <div className="w-[18px] h-[18px] border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Clock size={18} className="text-gray-600" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium">{s.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {progress >= 100 && (
        <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-emerald-400" />
            <span className="text-sm font-medium text-emerald-300">Analysis Complete — 92% extraction accuracy achieved</span>
          </div>
        </div>
      )}
    </div>
  );
}

function TouchpointCard({ tp }) {
  const typeIcon = { text: FileText, video: Video, image: Camera }[tp.type];
  const TypeIcon = typeIcon || MessageSquare;
  const sentimentColor = { positive: "10B981", negative: "EF4444", neutral: "6366F1" }[tp.sentiment];
  const priorityStyle = {
    critical: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
    high: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
    medium: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    low: { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200" },
  }[tp.priority];

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 hover:border-indigo-200 transition-colors cursor-pointer" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `#${sentimentColor}12` }}>
          <TypeIcon size={16} style={{ color: `#${sentimentColor}` }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900">{tp.source}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityStyle.bg} ${priorityStyle.text} ${priorityStyle.border}`}>
              {tp.priority}
            </span>
          </div>
          <span className="text-xs text-gray-400">{tp.customer} · {tp.timestamp}</span>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{tp.content}</p>
    </div>
  );
}

function FeatureRow({ feature, rank }) {
  const statusColors = {
    in_progress: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
    planned: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
    backlog: { bg: "bg-gray-50", text: "text-gray-600", dot: "bg-gray-400" },
  };
  const sc = statusColors[feature.status];

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-indigo-200 transition-all cursor-pointer group" style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">
        #{rank}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-gray-900 text-sm">{feature.name}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${sc.bg} ${sc.text} flex items-center gap-1`}>
            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
            {feature.status.replace("_", " ")}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><Users size={12} />{feature.reach.toLocaleString()} users</span>
          <span className="flex items-center gap-1"><MessageSquare size={12} />{feature.mentions} mentions</span>
          <span className="flex items-center gap-1"><Calendar size={12} />{feature.sprint}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">Impact</div>
          <div className="flex items-center gap-1">
            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${feature.impact}%`, backgroundColor: feature.impact > 85 ? "#10B981" : feature.impact > 70 ? "#F59E0B" : "#6366F1" }} />
            </div>
            <span className="text-xs font-mono text-gray-600 w-7">{feature.impact}</span>
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">Effort</div>
          <span className="text-sm font-mono text-gray-700">{feature.effort}d</span>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">RICE</div>
          <span className={`text-lg font-bold ${feature.rice >= 80 ? "text-emerald-600" : feature.rice >= 60 ? "text-indigo-600" : "text-gray-500"}`}>
            {feature.rice}
          </span>
        </div>
        <div>
          {feature.trend === "up" ? <ArrowUp size={16} className="text-emerald-500" /> : <ArrowDown size={16} className="text-gray-400" />}
        </div>
      </div>
    </div>
  );
}

function InsightCard({ icon: Icon, title, body, color }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `#${color}12` }}>
          <Icon size={16} style={{ color: `#${color}` }} />
        </div>
        <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function RoadmapAssistant() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("rice");

  const sortedFeatures = [...MOCK_FEATURES]
    .filter((f) => selectedCategory === "all" || f.category === selectedCategory)
    .filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "rice") return b.rice - a.rice;
      if (sortBy === "impact") return b.impact - a.impact;
      if (sortBy === "effort") return a.effort - b.effort;
      if (sortBy === "mentions") return b.mentions - a.mentions;
      return 0;
    });

  const filteredTouchpoints = MOCK_TOUCHPOINTS.filter((tp) =>
    tp.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tp.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart2 },
    { id: "touchpoints", label: "Touchpoints", icon: MessageSquare },
    { id: "analysis", label: "AI Analysis", icon: Brain },
    { id: "backlog", label: "Prioritized Backlog", icon: Layers },
    { id: "insights", label: "Insights", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
              <Target size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Roadmap Intelligence</h1>
              <p className="text-xs text-gray-400">AI-Powered Feature Prioritization · Frappe Technologies</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search features, touchpoints..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
              />
            </div>
            <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
              <Settings size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === id
                    ? "text-indigo-600 border-indigo-600"
                    : "text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* ── DASHBOARD ────────────────────────────────────────────────── */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Platform Overview</h2>
              <p className="text-sm text-gray-500">Real-time analysis of 50,247 customer touchpoints across all channels</p>
            </div>

            <div className="grid grid-cols-4 gap-4">
              <StatCard icon={MessageSquare} label="Total Touchpoints" value="50,247" change={12} color="6366F1" />
              <StatCard icon={Zap} label="Features Extracted" value="12" change={8} color="8B5CF6" />
              <StatCard icon={TrendingUp} label="Extraction Accuracy" value="92%" change={3} color="10B981" />
              <StatCard icon={Users} label="Unique Customers" value="8,432" change={15} color="F59E0B" />
            </div>

            <div className="grid grid-cols-3 gap-6">
              {/* Sentiment Distribution */}
              <div className="bg-white rounded-xl p-5 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Sentiment Distribution</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={SENTIMENT_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                      {SENTIMENT_DATA.map((entry, i) => (
                        <Cell key={i} fill={`#${entry.color}`} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-2">
                  {SENTIMENT_DATA.map((s) => (
                    <div key={s.name} className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `#${s.color}` }} />
                      {s.name} ({s.value}%)
                    </div>
                  ))}
                </div>
              </div>

              {/* Request Trends */}
              <div className="bg-white rounded-xl p-5 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Request Trends (6 Weeks)</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={TREND_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#94A3B8" }} />
                    <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="features" stroke="#6366F1" strokeWidth={2} dot={{ r: 3 }} name="Features" />
                    <Line type="monotone" dataKey="bugs" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} name="Bugs" />
                    <Line type="monotone" dataKey="ux" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} name="UX" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Category Breakdown */}
              <div className="bg-white rounded-xl p-5 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Category Breakdown</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={CATEGORY_DISTRIBUTION} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12, fill: "#94A3B8" }} />
                    <YAxis type="category" dataKey="category" tick={{ fontSize: 12, fill: "#64748B" }} width={60} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366F1" radius={[0, 6, 6, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Priorities Quick View */}
            <div className="bg-white rounded-xl p-5 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Top Priorities (by RICE Score)</h3>
                <button onClick={() => setActiveTab("backlog")} className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                  View Full Backlog <ChevronRight size={14} />
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_FEATURES.sort((a, b) => b.rice - a.rice).slice(0, 5).map((f, i) => (
                  <FeatureRow key={f.id} feature={f} rank={i + 1} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TOUCHPOINTS ──────────────────────────────────────────────── */}
        {activeTab === "touchpoints" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">Customer Touchpoints</h2>
                <p className="text-sm text-gray-500">Multimodal data from support tickets, interviews, surveys, and bug reports</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                <Upload size={16} /> Import Data
              </button>
            </div>

            <div className="flex gap-2">
              {["all", "text", "video", "image"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedCategory(type === "all" ? "all" : type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedCategory === type ? "bg-indigo-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {type === "all" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {filteredTouchpoints.map((tp) => (
                <TouchpointCard key={tp.id} tp={tp} />
              ))}
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-violet-50 rounded-xl p-6 border border-indigo-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Activity size={20} className="text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Ingestion Pipeline Active</h4>
                  <p className="text-xs text-gray-500">Processing 247 new touchpoints from the last 24 hours across 3 channels</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs font-medium text-emerald-600">Live</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── AI ANALYSIS ──────────────────────────────────────────────── */}
        {activeTab === "analysis" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">AI Analysis Engine</h2>
              <p className="text-sm text-gray-500">GPT-4 for text analysis, Gemini Vision API for visual artifact processing</p>
            </div>

            {!showAnalysis ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Brain size={32} className="text-indigo-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Analyze</h3>
                <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
                  Run the multimodal AI pipeline to extract features, detect patterns, and generate prioritization scores from all 50,247 touchpoints.
                </p>
                <button
                  onClick={() => setShowAnalysis(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-violet-700 transition-all shadow-lg shadow-indigo-200"
                >
                  <Play size={18} /> Run Analysis Pipeline
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <AIProcessingPanel onComplete={() => setAnalysisComplete(true)} />

                {analysisComplete && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="grid grid-cols-3 gap-4">
                      <StatCard icon={CheckCircle} label="Features Extracted" value="12" color="10B981" />
                      <StatCard icon={Target} label="Accuracy Score" value="92%" color="6366F1" />
                      <StatCard icon={Zap} label="Processing Time" value="4.2s" color="F59E0B" />
                    </div>

                    <div className="bg-white rounded-xl p-6 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Confidence Radar</h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={CONFIDENCE_RADAR}>
                          <PolarGrid stroke="#E2E8F0" />
                          <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "#64748B" }} />
                          <PolarRadiusAxis tick={{ fontSize: 10, fill: "#94A3B8" }} />
                          <Radar name="Score" dataKey="A" stroke="#6366F1" fill="#6366F1" fillOpacity={0.15} strokeWidth={2} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="bg-white rounded-xl p-6 border border-gray-100" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">Extraction Log (Sample)</h3>
                      <div className="font-mono text-xs bg-gray-950 text-green-400 rounded-lg p-4 space-y-1 max-h-64 overflow-y-auto">
                        <p>[GPT-4] Cluster analysis: 847 tickets → "Multi-Currency PDF" (confidence: 0.97)</p>
                        <p>[GPT-4] Cluster analysis: 623 requests → "Print Format Builder" (confidence: 0.82)</p>
                        <p>[Gemini Vision] Video analysis: 3 usability tests → "Navigation Redesign" (confidence: 0.75)</p>
                        <p>[GPT-4] Cluster analysis: 412 reports → "Stock Valuation Fix" (confidence: 0.99)</p>
                        <p>[Gemini Vision] Screenshot analysis: 289 images → "Amend Button UX" (confidence: 0.91)</p>
                        <p>[GPT-4] NPS correlation: mobile approval requests ↔ churn risk (r=0.73)</p>
                        <p>[GPT-4] Competitive analysis: 4/5 competitors have real-time collab</p>
                        <p>[RICE Engine] Computing prioritization scores across 6 dimensions...</p>
                        <p>[RICE Engine] Weighing strategic alignment with Q1 2025 OKRs...</p>
                        <p className="text-yellow-400">[Pipeline] Analysis complete. 12 features extracted. 92% accuracy.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── PRIORITIZED BACKLOG ──────────────────────────────────────── */}
        {activeTab === "backlog" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">Prioritized Product Backlog</h2>
                <p className="text-sm text-gray-500">AI-ranked features using RICE framework with real-time customer signal weighting</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                {["all", "Bug Fix", "Feature", "UX Improvement", "Infrastructure", "Documentation"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      selectedCategory === cat ? "bg-indigo-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {cat === "all" ? "All" : cat}
                  </button>
                ))}
              </div>
              <div className="ml-auto flex items-center gap-2 text-xs text-gray-500">
                <span>Sort:</span>
                {["rice", "impact", "effort", "mentions"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSortBy(s)}
                    className={`px-2 py-1 rounded text-xs ${sortBy === s ? "bg-indigo-100 text-indigo-700 font-medium" : "text-gray-500 hover:text-gray-700"}`}
                  >
                    {s.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {sortedFeatures.map((f, i) => (
                <FeatureRow key={f.id} feature={f} rank={i + 1} />
              ))}
            </div>

            {sortedFeatures.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Layers size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No features match your filters</p>
              </div>
            )}
          </div>
        )}

        {/* ── INSIGHTS ─────────────────────────────────────────────────── */}
        {activeTab === "insights" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">AI-Generated Insights</h2>
              <p className="text-sm text-gray-500">Strategic recommendations derived from cross-channel pattern analysis</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InsightCard
                icon={AlertTriangle}
                title="Critical: Invoice PDF Pipeline"
                body="847 support tickets in 6 weeks about multi-currency PDF failures. This is the #1 churn risk signal, correlating with 23% of recent cancellations at Frappe Cloud. Recommend immediate hotfix in Sprint 24."
                color="EF4444"
              />
              <InsightCard
                icon={TrendingUp}
                title="Rising Demand: No-Code Customization"
                body="Print format builder requests grew 156% MoM. 62% of requesters are non-technical users. This aligns with the broader no-code trend and could reduce support load by ~30% if shipped."
                color="6366F1"
              />
              <InsightCard
                icon={Eye}
                title="UX Blind Spot: Document Amendments"
                body="Usability tests show 60% failure rate finding the Amend button. The current dropdown placement violates Fitts's Law. A persistent button in the document toolbar would resolve this."
                color="F59E0B"
              />
              <InsightCard
                icon={GitBranch}
                title="Strategic Bet: Real-Time Collaboration"
                body="Highest community demand (2,103 mentions) but also highest effort (34 days). 4 of 5 competitors have this. Consider a phased approach: start with presence indicators in Sprint 26, then editing in Q2."
                color="8B5CF6"
              />
              <InsightCard
                icon={Zap}
                title="Quick Win: API Rate Limits"
                body="Shopify and WooCommerce integration users are hitting rate limits during peak sales. A simple token bucket upgrade (8-day effort) would unblock 3,800 users and reduce support tickets by ~15%."
                color="10B981"
              />
              <InsightCard
                icon={Users}
                title="Segment Signal: Enterprise vs SMB"
                body="Enterprise customers prioritize collaboration and workflow features. SMBs prioritize mobile access and simpler UX. Consider a tiered roadmap that serves both segments without splitting resources."
                color="F97316"
              />
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles size={24} className="text-indigo-200" />
                <h3 className="text-lg font-semibold">AI Recommendation Summary</h3>
              </div>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-indigo-200 mb-2">Sprint 24 (Now)</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-300" /> Multi-Currency PDF Fix</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-300" /> Stock Valuation Dashboard</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-300" /> Amend Button Redesign</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-300" /> API Rate Optimization</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-indigo-200 mb-2">Sprint 25-26 (Next)</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2"><Clock size={14} className="text-amber-300" /> Workflow Docs Overhaul</li>
                    <li className="flex items-center gap-2"><Clock size={14} className="text-amber-300" /> Print Format Builder</li>
                    <li className="flex items-center gap-2"><Clock size={14} className="text-amber-300" /> Browser Print Consistency</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-indigo-200 mb-2">Q2 2025 (Later)</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2"><Target size={14} className="text-indigo-300" /> Navigation Redesign</li>
                    <li className="flex items-center gap-2"><Target size={14} className="text-indigo-300" /> Mobile Approval App</li>
                    <li className="flex items-center gap-2"><Target size={14} className="text-indigo-300" /> Real-Time Collaboration (Phase 1)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard, Calendar, Users, ClipboardList, FileText,
  FileSignature, BarChart3, Settings, Search, Bell, Plus,
  ChevronLeft, ChevronRight, Clock, Phone, Mail, MapPin,
  CheckCircle2, AlertCircle, XCircle, DollarSign,
  TrendingUp, TrendingDown, Filter, Download, Printer,
  Edit, Trash2, Eye, ChevronDown, User, LogOut, X, Check,
  Activity, CreditCard, Stethoscope, ArrowUpRight, MessageSquare,
  Package, Send, Paperclip, Image, Pill, Camera, FileImage,
  AlertTriangle, MoreVertical, Smile, Smartphone, AtSign,
  ShieldCheck, History, Boxes, TrendingUp as Trending, Zap
} from 'lucide-react';

export default function SmileyTooth() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showNewPatientForm, setShowNewPatientForm] = useState(false);
  const [showNewAppt, setShowNewAppt] = useState(false);

  // Sample patients for testing - 2 patients with complete data
  const patients = [
    {
      id: 1,
      name: 'Sofía Martínez Reyes',
      age: 32,
      phone: '+1 (713) 555-0142',
      email: 'sofia.martinez@gmail.com',
      lastVisit: '5 mayo 2026',
      status: 'active',
      balance: 0,
      nextAppt: '12 mayo 2026',
      insurance: 'Delta Dental PPO',
      dob: '14/03/1994',
      address: 'Houston, TX 77036',
      photo: null, // photos would be data URLs from camera capture
    },
    {
      id: 2,
      name: 'Carlos Eduardo Ramírez',
      age: 45,
      phone: '+1 (832) 555-0198',
      email: 'carlos.ramirez@hotmail.com',
      lastVisit: 'Sin visitas',
      status: 'new',
      balance: 250,
      nextAppt: '15 mayo 2026',
      insurance: 'Sin seguro',
      dob: '22/07/1980',
      address: 'Pasadena, TX 77504',
      photo: null,
    },
  ];
  const todayAppts = [];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-800">
      <div className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-stone-200 flex flex-col">
        <div className="px-5 py-5 border-b border-stone-200">
          <div className="flex items-center gap-2.5">
            {/* Smiley Tooth - modern minimalist logo with shine */}
            <svg width="40" height="40" viewBox="0 0 48 48" className="flex-shrink-0">
              <defs>
                <linearGradient id="toothShine" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5eead4" />
                  <stop offset="50%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#0f766e" />
                </linearGradient>
                <linearGradient id="toothHighlight" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                  <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="sparkleGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Main tooth shape - clean modern silhouette */}
              <path
                d="M 24 6
                   C 16 6, 11 11, 11 19
                   C 11 24, 12 28, 13.5 33
                   C 14 36.5, 15.5 41, 18 41
                   C 20.5 41, 20.8 38, 21.5 34
                   C 22 31, 22.8 29.5, 24 29.5
                   C 25.2 29.5, 26 31, 26.5 34
                   C 27.2 38, 27.5 41, 30 41
                   C 32.5 41, 34 36.5, 34.5 33
                   C 36 28, 37 24, 37 19
                   C 37 11, 32 6, 24 6 Z"
                fill="url(#toothShine)"
                stroke="none"
              />

              {/* Subtle highlight on left side */}
              <path
                d="M 18 10
                   C 14 12, 13 16, 13 20
                   C 13 24, 14 27, 15 30
                   L 17 30
                   C 16 27, 16 23, 16 20
                   C 16 16, 17 13, 19 11 Z"
                fill="url(#toothHighlight)"
                opacity="0.7"
              />

              {/* Big sparkle - top right */}
              <g transform="translate(35, 12)">
                <circle r="4" fill="url(#sparkleGrad)" />
                <path
                  d="M 0 -3.5 L 0.7 -0.7 L 3.5 0 L 0.7 0.7 L 0 3.5 L -0.7 0.7 L -3.5 0 L -0.7 -0.7 Z"
                  fill="#fef08a"
                />
                <circle r="0.8" fill="#ffffff" />
              </g>

              {/* Small sparkle - bottom left */}
              <g transform="translate(13, 36)">
                <path
                  d="M 0 -2 L 0.5 -0.5 L 2 0 L 0.5 0.5 L 0 2 L -0.5 0.5 L -2 0 L -0.5 -0.5 Z"
                  fill="#fef08a"
                  opacity="0.9"
                />
              </g>

              {/* Tiny sparkle - middle right */}
              <circle cx="38" cy="28" r="1" fill="#fef08a" opacity="0.85" />
            </svg>
            <div>
              <div className="font-bold text-[15px] tracking-tight text-stone-900">Smiley Tooth</div>
              <div className="text-[10px] text-stone-500">Sistema Dental</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold px-3 mb-1.5">Principal</div>
          <NavItem icon={LayoutDashboard} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
          <NavItem icon={Calendar} label="Agenda" active={activeView === 'schedule'} onClick={() => setActiveView('schedule')} />
          <NavItem icon={Users} label="Pacientes" active={activeView === 'patients'} onClick={() => setActiveView('patients')} />

          <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold px-3 mb-1.5 mt-4">Clínico</div>
          <NavItem icon={ClipboardList} label="Plan de Tratamiento" active={activeView === 'treatment'} onClick={() => setActiveView('treatment')} />
          <NavItem icon={Activity} label="Odontograma" active={activeView === 'odontogram'} onClick={() => setActiveView('odontogram')} />
          <NavItem icon={FileText} label="Expediente Clínico" active={activeView === 'records'} onClick={() => setActiveView('records')} />

          <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold px-3 mb-1.5 mt-4">Comunicación</div>
          <NavItem icon={MessageSquare} label="Mensajes" active={activeView === 'messages'} onClick={() => setActiveView('messages')} />
          <NavItem icon={Bell} label="Recordatorios" active={activeView === 'reminders'} onClick={() => setActiveView('reminders')} />

          <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold px-3 mb-1.5 mt-4">Administración</div>
          <NavItem icon={FileSignature} label="Consentimientos" active={activeView === 'consents'} onClick={() => setActiveView('consents')} />
          <NavItem icon={Package} label="Inventario" active={activeView === 'inventory'} onClick={() => setActiveView('inventory')} />
          <NavItem icon={CreditCard} label="Registro de Pagos" active={activeView === 'billing'} onClick={() => setActiveView('billing')} />
          <NavItem icon={BarChart3} label="Reportes" active={activeView === 'reports'} onClick={() => setActiveView('reports')} />

          <div className="pt-3 mt-3 border-t border-stone-200">
            <NavItem icon={Settings} label="Configuración" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />
          </div>
        </nav>

        <div className="p-3 border-t border-stone-200">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-stone-50 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-medium text-xs">DR</div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium truncate">Dr. Ramírez</div>
              <div className="text-[11px] text-stone-500 truncate">Administrador</div>
            </div>
            <LogOut className="w-3.5 h-3.5 text-stone-400" />
          </div>
        </div>
      </div>

      <div className="ml-60">
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-stone-200 px-8 py-3.5 flex items-center justify-between">
          <div>
            <h1 className="text-[15px] font-semibold tracking-tight">{getViewTitle(activeView)}</h1>
            <p className="text-[12px] text-stone-500">{getViewSubtitle(activeView)}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
              <input type="text" placeholder="Buscar paciente, cita, factura..." className="pl-9 pr-4 py-2 text-[13px] bg-stone-50 border border-stone-200 rounded-lg w-72 focus:outline-none focus:border-teal-500 focus:bg-white" />
            </div>
            <button className="relative p-2 hover:bg-stone-100 rounded-lg">
              <Bell className="w-4 h-4 text-stone-600" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
            </button>
          </div>
        </header>

        <main className="p-8">
          {activeView === 'dashboard' && <DashboardView todayAppts={todayAppts} setActiveView={setActiveView} />}
          {activeView === 'schedule' && <ScheduleView todayAppts={todayAppts} onNew={() => setShowNewAppt(true)} />}
          {activeView === 'patients' && <PatientsView patients={patients} onSelect={setSelectedPatient} onNew={() => setShowNewPatientForm(true)} />}
          {activeView === 'treatment' && <TreatmentView />}
          {activeView === 'odontogram' && <OdontogramView />}
          {activeView === 'records' && <RecordsView />}
          {activeView === 'messages' && <MessagesView />}
          {activeView === 'reminders' && <RemindersView />}
          {activeView === 'consents' && <ConsentsView />}
          {activeView === 'inventory' && <InventoryView />}
          {activeView === 'billing' && <BillingView />}
          {activeView === 'reports' && <ReportsView />}
          {activeView === 'settings' && <SettingsView />}
        </main>
      </div>

      {showNewPatientForm && <NewPatientModal onClose={() => setShowNewPatientForm(false)} />}
      {showNewAppt && <NewApptModal onClose={() => setShowNewAppt(false)} patients={patients} />}
      {selectedPatient && <PatientDetailModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />}
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick, badge, badgeColor = 'stone' }) {
  const badgeColors = {
    amber: 'bg-amber-100 text-amber-700',
    teal: 'bg-teal-100 text-teal-700',
    rose: 'bg-rose-100 text-rose-700',
    stone: 'bg-stone-100 text-stone-600',
  };
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition ${active ? 'bg-teal-50 text-teal-800 font-medium' : 'text-stone-600 hover:bg-stone-50'}`}>
      <Icon className="w-4 h-4" strokeWidth={active ? 2.25 : 2} />
      <span className="flex-1 text-left">{label}</span>
      {badge && <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${badgeColors[badgeColor]}`}>{badge}</span>}
    </button>
  );
}

function StatCard({ label, value, sub, icon: Icon, trend, accent }) {
  const accents = {
    teal: 'bg-teal-50 text-teal-700',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
    blue: 'bg-blue-50 text-blue-700',
  };
  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${accents[accent] || 'bg-stone-100 text-stone-600'}`}>
          <Icon className="w-4 h-4" strokeWidth={2.25} />
        </div>
        {trend && (
          <span className={`text-[11px] font-medium flex items-center gap-0.5 ${trend.dir === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
            {trend.dir === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend.value}
          </span>
        )}
      </div>
      <div className="text-[12px] text-stone-500 mb-0.5">{label}</div>
      <div className="text-[24px] font-semibold tracking-tight text-slate-900">{value}</div>
      {sub && <div className="text-[11px] text-stone-500 mt-1">{sub}</div>}
    </div>
  );
}

function StatusBadge({ status }) {
  const config = {
    confirmed: { label: 'Confirmada', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    'in-room': { label: 'En sala', cls: 'bg-teal-50 text-teal-700 border-teal-200' },
    arriving: { label: 'En camino', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
    pending: { label: 'Pendiente', cls: 'bg-stone-100 text-stone-600 border-stone-200' },
    completed: { label: 'Completado', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    'in-progress': { label: 'En proceso', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
    active: { label: 'Al corriente', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    overdue: { label: 'Saldo vencido', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
    new: { label: 'Nuevo', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  };
  const c = config[status] || config.pending;
  return <span className={`text-[11px] px-2 py-0.5 rounded border font-medium ${c.cls}`}>{c.label}</span>;
}

// ========== DASHBOARD ==========
function DashboardView({ todayAppts, setActiveView }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Citas hoy" value="0" sub="Sin citas programadas" icon={Calendar} accent="teal" />
        <StatCard label="Pacientes nuevos" value="0" sub="este mes" icon={Users} accent="teal" />
        <StatCard label="Producción del día" value="$0" sub="Sin transacciones" icon={DollarSign} accent="teal" />
        <StatCard label="Cobros pendientes" value="$0" sub="Sin saldos" icon={AlertCircle} accent="amber" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white border border-stone-200 rounded-xl">
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
            <div>
              <h3 className="font-semibold text-[14px]">Próximas citas</h3>
              <p className="text-[12px] text-stone-500">Sábado, 9 de mayo de 2026</p>
            </div>
            <button onClick={() => setActiveView('schedule')} className="text-[12px] text-teal-700 hover:text-teal-800 font-medium flex items-center gap-1">
              Ver agenda completa <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          {todayAppts.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <Calendar className="w-10 h-10 mx-auto mb-3 text-stone-300" />
              <p className="text-[13px] text-stone-500 mb-1">No hay citas programadas para hoy</p>
              <p className="text-[11px] text-stone-400">Agenda tu primera cita desde el módulo de Agenda</p>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {todayAppts.slice(0, 5).map((a, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3 hover:bg-stone-50">
                  <div className="text-center w-14">
                    <div className="text-[11px] text-stone-500">{a.time.split(' ')[1]}</div>
                    <div className="text-[14px] font-semibold tracking-tight">{a.time.split(' ')[0]}</div>
                  </div>
                  <div className="w-px h-9 bg-stone-200"></div>
                  <div className="flex-1">
                    <div className="text-[13px] font-medium">{a.patient}</div>
                    <div className="text-[11px] text-stone-500">{a.type} · {a.doctor}</div>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-stone-200 rounded-xl p-5">
            <h3 className="font-semibold text-[14px] mb-3">Alertas pendientes</h3>
            <div className="space-y-2.5">
              <AlertRow icon={FileSignature} label="Consentimientos sin firmar" count={0} color="stone" />
              <AlertRow icon={DollarSign} label="Pacientes con saldo vencido" count={0} color="stone" />
              <AlertRow icon={Package} label="Materiales con stock bajo" count={0} color="stone" />
              <AlertRow icon={Phone} label="Citas sin confirmar (mañana)" count={0} color="stone" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4" />
              <span className="text-[12px] font-medium opacity-90">Producción semanal</span>
            </div>
            <div className="text-[28px] font-semibold tracking-tight">$0</div>
            <div className="text-[12px] opacity-80 mb-4">Sin datos esta semana</div>
            <div className="flex items-end gap-1 h-12">
              {[5, 5, 5, 5, 5].map((h, i) => (
                <div key={i} className="flex-1 bg-white/20 rounded-sm" style={{height: `${h}%`}}></div>
              ))}
            </div>
            <div className="flex justify-between mt-1 text-[10px] opacity-70">
              <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlertRow({ icon: Icon, label, count, color }) {
  const colors = {
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
    blue: 'bg-blue-50 text-blue-700',
    stone: 'bg-stone-100 text-stone-600',
  };
  return (
    <div className="flex items-center gap-2.5">
      <div className={`w-7 h-7 rounded-md flex items-center justify-center ${colors[color]}`}>
        <Icon className="w-3.5 h-3.5" />
      </div>
      <span className="text-[12px] flex-1">{label}</span>
      <span className={`text-[11px] font-medium px-2 py-0.5 rounded ${colors[color]}`}>{count}</span>
    </div>
  );
}

// ========== SCHEDULE ==========
function ScheduleView({ todayAppts, onNew }) {
  const [view, setView] = useState('week'); // 'day' | 'week' | 'month'
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 9)); // mayo 9, 2026
  // Multiple "columns" (e.g. doctors or chairs) - clinic configurable
  const [columns, setColumns] = useState([
    { id: 'col1', name: 'Dr. Ramírez', color: 'teal' },
    { id: 'col2', name: 'Dra. Flores', color: 'blue' },
  ]);
  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');

  const events = []; // No appointments yet

  const colorMap = {
    teal: 'bg-teal-100 border-l-2 border-teal-600 text-teal-900',
    amber: 'bg-amber-100 border-l-2 border-amber-600 text-amber-900',
    blue: 'bg-blue-100 border-l-2 border-blue-600 text-blue-900',
    purple: 'bg-purple-100 border-l-2 border-purple-600 text-purple-900',
    rose: 'bg-rose-100 border-l-2 border-rose-600 text-rose-900',
    emerald: 'bg-emerald-100 border-l-2 border-emerald-600 text-emerald-900',
  };
  const headerColorMap = {
    teal: 'text-teal-700 bg-teal-50',
    blue: 'text-blue-700 bg-blue-50',
    purple: 'text-purple-700 bg-purple-50',
    rose: 'text-rose-700 bg-rose-50',
    emerald: 'text-emerald-700 bg-emerald-50',
    amber: 'text-amber-700 bg-amber-50',
  };

  const colorOptions = ['teal', 'blue', 'purple', 'rose', 'emerald', 'amber'];

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dayNamesShort = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dayNamesLong = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  function navigate(direction) {
    const d = new Date(currentDate);
    if (view === 'day') d.setDate(d.getDate() + direction);
    else if (view === 'week') d.setDate(d.getDate() + (direction * 7));
    else if (view === 'month') d.setMonth(d.getMonth() + direction);
    setCurrentDate(d);
  }

  function goToday() { setCurrentDate(new Date(2026, 4, 9)); }

  function addColumn() {
    if (!newColumnName.trim()) return;
    const usedColors = columns.map(c => c.color);
    const availableColor = colorOptions.find(c => !usedColors.includes(c)) || 'teal';
    setColumns([...columns, {
      id: `col${Date.now()}`,
      name: newColumnName.trim(),
      color: availableColor
    }]);
    setNewColumnName('');
    setShowAddColumn(false);
  }

  function removeColumn(id) {
    if (columns.length <= 1) return; // keep at least one
    setColumns(columns.filter(c => c.id !== id));
  }

  function getHeaderTitle() {
    if (view === 'day') {
      return `${dayNamesLong[currentDate.getDay()]}, ${currentDate.getDate()} de ${monthNames[currentDate.getMonth()].toLowerCase()} de ${currentDate.getFullYear()}`;
    }
    if (view === 'week') {
      const start = new Date(currentDate);
      // getDay(): 0=Sun, 1=Mon, ..., 6=Sat
      // We want Monday as start; if day=0 (Sun), Monday is 6 days back; else day-1 days back
      const dayOfWeek = start.getDay();
      const diff = dayOfWeek === 0 ? -6 : (1 - dayOfWeek);
      start.setDate(start.getDate() + diff);
      const end = new Date(start);
      end.setDate(end.getDate() + 6); // Sunday
      return `Semana del ${start.getDate()} – ${end.getDate()} de ${monthNames[end.getMonth()].toLowerCase()}, ${end.getFullYear()}`;
    }
    return `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
  }

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="bg-white border border-stone-200 rounded-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1.5 hover:bg-stone-100 rounded"><ChevronLeft className="w-4 h-4" /></button>
            <div>
              <h3 className="font-semibold text-[14px]">{getHeaderTitle()}</h3>
              <p className="text-[12px] text-stone-500">
                Vista {view === 'day' ? 'diaria' : view === 'week' ? 'semanal' : 'mensual'}
                {(view === 'day' || view === 'week') && ` · ${columns.length} ${columns.length === 1 ? 'columna' : 'columnas'}`}
              </p>
            </div>
            <button onClick={() => navigate(1)} className="p-1.5 hover:bg-stone-100 rounded"><ChevronRight className="w-4 h-4" /></button>
          </div>
          <div className="flex items-center gap-2">
            {/* View toggle */}
            <div className="flex items-center gap-0.5 bg-stone-100 rounded-lg p-0.5">
              {[
                { id: 'day', label: 'Día' },
                { id: 'week', label: 'Semana' },
                { id: 'month', label: 'Mes' },
              ].map(v => (
                <button
                  key={v.id}
                  onClick={() => setView(v.id)}
                  className={`text-[12px] px-3 py-1 rounded-md font-medium transition ${
                    view === v.id ? 'bg-white text-teal-700 shadow-sm' : 'text-stone-600 hover:text-stone-800'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <button onClick={goToday} className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50">Hoy</button>
            <button onClick={onNew} className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
              <Plus className="w-3.5 h-3.5" /> Nueva cita
            </button>
          </div>
        </div>

        {/* Column manager (only for day/week views) */}
        {(view === 'day' || view === 'week') && (
          <div className="px-5 py-3 border-b border-stone-100 bg-stone-50/50 flex items-center gap-2 flex-wrap">
            <span className="text-[11px] text-stone-500 font-medium">Columnas:</span>
            {columns.map(c => (
              <div key={c.id} className={`text-[11px] px-2 py-1 rounded-md font-medium flex items-center gap-1.5 border ${headerColorMap[c.color]} border-stone-200`}>
                <span className={`w-1.5 h-1.5 rounded-full bg-${c.color}-600`} style={{
                  background: { teal:'#0d9488', blue:'#2563eb', purple:'#7c3aed', rose:'#e11d48', emerald:'#059669', amber:'#d97706' }[c.color]
                }}></span>
                {c.name}
                {columns.length > 1 && (
                  <button onClick={() => removeColumn(c.id)} className="ml-1 hover:text-rose-600" title="Eliminar columna">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            {showAddColumn ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={newColumnName}
                  onChange={e => setNewColumnName(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') addColumn(); if (e.key === 'Escape') setShowAddColumn(false); }}
                  placeholder="Ej: Dr. Pérez, Sillón 3"
                  className="text-[11px] px-2 py-1 border border-stone-300 rounded-md focus:outline-none focus:border-teal-500 w-40"
                  autoFocus
                />
                <button onClick={addColumn} className="text-[11px] px-2 py-1 bg-teal-700 text-white rounded-md font-medium">Agregar</button>
                <button onClick={() => { setShowAddColumn(false); setNewColumnName(''); }} className="text-[11px] px-2 py-1 text-stone-500">Cancelar</button>
              </div>
            ) : (
              <button onClick={() => setShowAddColumn(true)} className="text-[11px] px-2 py-1 border border-dashed border-stone-300 rounded-md text-stone-500 hover:border-teal-500 hover:text-teal-700 flex items-center gap-1">
                <Plus className="w-3 h-3" /> Agregar columna
              </button>
            )}
            <span className="text-[10px] text-stone-400 ml-auto italic">Las columnas pueden ser doctores, sillones, especialidades, etc.</span>
          </div>
        )}

        {/* Calendar body */}
        {view === 'day' && <DayView columns={columns} events={events} colorMap={colorMap} headerColorMap={headerColorMap} currentDate={currentDate} dayNamesLong={dayNamesLong} monthNames={monthNames} />}
        {view === 'week' && <WeekView columns={columns} events={events} colorMap={colorMap} headerColorMap={headerColorMap} currentDate={currentDate} dayNamesShort={dayNamesShort} />}
        {view === 'month' && <MonthView columns={columns} events={events} colorMap={colorMap} currentDate={currentDate} dayNamesShort={dayNamesShort} monthNames={monthNames} />}
      </div>
    </div>
  );
}

function DayView({ columns, events, colorMap, headerColorMap, currentDate, dayNamesLong, monthNames }) {
  // 30-minute intervals from 8:00 AM to 6:00 PM
  const hours = [];
  for (let h = 8; h <= 18; h++) {
    hours.push(`${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`);
    if (h < 18) hours.push(`${h > 12 ? h - 12 : h}:30 ${h >= 12 ? 'PM' : 'AM'}`);
  }
  return (
    <div>
      {/* Column headers */}
      <div className="grid border-b border-stone-100" style={{gridTemplateColumns: `70px repeat(${columns.length}, 1fr)`}}>
        <div className="p-2"></div>
        {columns.map(c => (
          <div key={c.id} className={`p-3 text-center border-l border-stone-100 ${headerColorMap[c.color]}`}>
            <div className="text-[12px] font-semibold">{c.name}</div>
          </div>
        ))}
      </div>
      {/* 30-minute time slots */}
      {hours.map((h, hi) => {
        const isHalfHour = h.includes(':30');
        return (
          <div
            key={h}
            className={`grid min-h-[36px] ${isHalfHour ? 'border-b border-stone-100' : 'border-b border-stone-200'}`}
            style={{gridTemplateColumns: `70px repeat(${columns.length}, 1fr)`}}
          >
            <div className={`p-1.5 text-[10px] text-right pr-3 pt-0.5 ${isHalfHour ? 'text-stone-400' : 'text-stone-600 font-medium'}`}>
              {h}
            </div>
            {columns.map(c => {
              const evt = events.find(e => e.col === c.id && e.slot === hi);
              return (
                <div key={c.id} className="border-l border-stone-100 p-0.5 hover:bg-stone-50/50 cursor-pointer">
                  {evt && <div className={`${colorMap[c.color]} text-[11px] font-medium px-2 py-1 rounded`}>{evt.title}</div>}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function WeekView({ columns, events, colorMap, headerColorMap, currentDate, dayNamesShort }) {
  // 30-minute intervals
  const hours = [];
  for (let h = 8; h <= 18; h++) {
    hours.push(`${h > 12 ? h - 12 : h}:00`);
    if (h < 18) hours.push(`${h > 12 ? h - 12 : h}:30`);
  }
  // Build the 7 days (Mon-Sun) of the week containing currentDate
  const monday = new Date(currentDate);
  const dayOfWeek = monday.getDay();
  const diff = dayOfWeek === 0 ? -6 : (1 - dayOfWeek);
  monday.setDate(monday.getDate() + diff);
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d);
  }

  const totalColumns = days.length * columns.length;
  const useGroupedHeader = columns.length > 1;

  return (
    <div className="overflow-x-auto">
      <div className="min-w-fit">
        {/* Day header row */}
        <div className="grid border-b border-stone-100" style={{gridTemplateColumns: `60px repeat(${days.length}, ${columns.length > 1 ? `${columns.length * 100}px` : '1fr'})`}}>
          <div className="p-2"></div>
          {days.map((d, i) => {
            const isWeekend = d.getDay() === 0 || d.getDay() === 6;
            return (
              <div key={i} className={`p-3 text-center border-l border-stone-200 ${isWeekend ? 'bg-amber-50/40' : ''}`}>
                <div className={`text-[11px] ${isWeekend ? 'text-amber-700 font-medium' : 'text-stone-500'}`}>{dayNamesShort[d.getDay()]}</div>
                <div className="text-[16px] font-semibold tracking-tight">{d.getDate()}</div>
              </div>
            );
          })}
        </div>

        {/* Column headers (only if multi-column) */}
        {useGroupedHeader && (
          <div className="grid border-b border-stone-100 bg-stone-50/50" style={{gridTemplateColumns: `60px repeat(${totalColumns}, 100px)`}}>
            <div className="p-1"></div>
            {days.map((_, di) => (
              columns.map(c => (
                <div key={`${di}-${c.id}`} className={`p-1 text-center text-[10px] font-medium border-l border-stone-100 ${headerColorMap[c.color]}`}>
                  {c.name.length > 12 ? c.name.split(' ').map(w => w[0]).join('') : c.name}
                </div>
              ))
            ))}
          </div>
        )}

        {/* 30-minute time slots */}
        {hours.map((h, hi) => {
          const isHalfHour = h.includes(':30');
          return (
            <div
              key={h}
              className={`grid min-h-[34px] ${isHalfHour ? 'border-b border-stone-100' : 'border-b border-stone-200'}`}
              style={{gridTemplateColumns: `60px repeat(${useGroupedHeader ? totalColumns : days.length}, ${useGroupedHeader ? '100px' : '1fr'})`}}
            >
              <div className={`p-1 text-[10px] text-right pr-3 pt-0.5 ${isHalfHour ? 'text-stone-400' : 'text-stone-600 font-medium'}`}>{h}</div>
              {days.map((d, di) => (
                useGroupedHeader ? (
                  columns.map(c => {
                    const evt = events.find(e => e.day === di && e.col === c.id && e.slot === hi);
                    return (
                      <div key={`${di}-${c.id}`} className="border-l border-stone-100 p-0.5 hover:bg-stone-50/50 cursor-pointer">
                        {evt && <div className={`${colorMap[c.color]} text-[10px] font-medium px-1.5 py-0.5 rounded`}>{evt.title}</div>}
                      </div>
                    );
                  })
                ) : (
                  <div key={di} className="border-l border-stone-200 p-0.5 hover:bg-stone-50/50 cursor-pointer">
                    {events.filter(e => e.day === di && e.slot === hi).map((evt, ei) => (
                      <div key={ei} className={`${colorMap[columns.find(c=>c.id===evt.col)?.color || 'teal']} text-[10px] font-medium px-1.5 py-0.5 rounded mb-0.5`}>
                        {evt.title}
                      </div>
                    ))}
                  </div>
                )
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MonthView({ columns, events, colorMap, currentDate, dayNamesShort, monthNames }) {
  // Build the month grid
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startWeekday = firstDay.getDay(); // 0 = Sunday
  const daysInMonth = lastDay.getDate();
  const today = new Date(2026, 4, 9);

  // Build cells (6 rows × 7 cols = 42 cells)
  const cells = [];
  // Leading blanks
  for (let i = 0; i < startWeekday; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(year, month, day));
  }
  // Trailing blanks
  while (cells.length < 42) cells.push(null);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div>
      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 border-b border-stone-100">
        {dayNamesShort.map(d => (
          <div key={d} className="p-2 text-center text-[11px] font-semibold text-stone-500 uppercase tracking-wide border-l first:border-l-0 border-stone-100">
            {d}
          </div>
        ))}
      </div>
      {/* Cells */}
      <div className="grid grid-cols-7" style={{gridAutoRows: 'minmax(96px, 1fr)'}}>
        {cells.map((cell, i) => {
          const isToday = cell && cell.getDate() === today.getDate() && cell.getMonth() === today.getMonth() && cell.getFullYear() === today.getFullYear();
          const isWeekend = cell && (cell.getDay() === 0 || cell.getDay() === 6);
          const dayEvents = cell ? events.filter(e => e.date && new Date(e.date).toDateString() === cell.toDateString()) : [];
          return (
            <div
              key={i}
              className={`border-t border-l border-stone-100 first:border-l-0 p-1.5 ${
                !cell ? 'bg-stone-50/50' : isWeekend ? 'bg-stone-50/30' : 'hover:bg-stone-50/50'
              } cursor-pointer transition`}
            >
              {cell && (
                <>
                  <div className={`text-[12px] font-semibold mb-1 ${
                    isToday
                      ? 'inline-flex w-6 h-6 items-center justify-center bg-teal-600 text-white rounded-full'
                      : isWeekend ? 'text-stone-400' : 'text-stone-700'
                  }`}>
                    {cell.getDate()}
                  </div>
                  <div className="space-y-0.5">
                    {dayEvents.slice(0, 3).map((evt, ei) => (
                      <div key={ei} className={`${colorMap[columns.find(c=>c.id===evt.col)?.color || 'teal']} text-[10px] font-medium px-1.5 py-0.5 rounded truncate`}>
                        {evt.time && <span className="font-semibold mr-1">{evt.time}</span>}
                        {evt.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-[10px] text-stone-500 px-1">+{dayEvents.length - 3} más</div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ========== PATIENTS ==========
function PatientsView({ patients, onSelect, onNew }) {
  const [search, setSearch] = useState('');
  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-white border border-stone-200 rounded-xl">
      <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
        <div>
          <h3 className="font-semibold text-[14px]">Pacientes activos</h3>
          <p className="text-[12px] text-stone-500">{filtered.length} resultados</p>
        </div>
        <div className="flex items-center gap-2">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre..." className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg w-56 focus:outline-none focus:border-teal-500" />
          <button onClick={onNew} className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
            <Plus className="w-3.5 h-3.5" /> Nuevo paciente
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <Users className="w-12 h-12 mx-auto mb-4 text-stone-300" />
          <h4 className="text-[14px] font-semibold text-stone-700 mb-1">No hay pacientes registrados</h4>
          <p className="text-[12px] text-stone-500 mb-4">Comienza agregando tu primer paciente al sistema</p>
          <button onClick={onNew} className="text-[12px] px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 inline-flex items-center gap-1.5 font-medium">
            <Plus className="w-3.5 h-3.5" /> Agregar primer paciente
          </button>
        </div>
      ) : (
        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr className="text-[11px] text-stone-500 uppercase tracking-wide">
              <th className="text-left px-5 py-2 font-medium">Paciente</th>
              <th className="text-left px-5 py-2 font-medium">Edad</th>
              <th className="text-left px-5 py-2 font-medium">Última visita</th>
              <th className="text-left px-5 py-2 font-medium">Próxima cita</th>
              <th className="text-left px-5 py-2 font-medium">Seguro</th>
              <th className="text-left px-5 py-2 font-medium">Estado</th>
              <th className="text-right px-5 py-2 font-medium">Saldo</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-stone-50 cursor-pointer" onClick={() => onSelect(p)}>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 text-[11px] font-semibold flex items-center justify-center">
                      {p.name.split(' ').map(n => n[0]).slice(0,2).join('')}
                    </div>
                    <div>
                      <div className="text-[13px] font-medium">{p.name}</div>
                      <div className="text-[11px] text-stone-500">{p.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{p.age}</td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{p.lastVisit}</td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{p.nextAppt}</td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{p.insurance}</td>
                <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                <td className="px-5 py-3 text-[12px] text-right font-medium">
                  <span className={p.balance > 0 ? 'text-rose-600' : 'text-stone-400'}>${p.balance}</span>
                </td>
                <td className="px-3 py-3">
                  <button className="p-1 hover:bg-stone-100 rounded"><Eye className="w-3.5 h-3.5 text-stone-500" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ========== TREATMENT PLAN ==========
function TreatmentView() {
  const plan = []; // No treatments yet
  const total = plan.reduce((s, t) => s + t.price, 0);
  const completed = plan.filter(t => t.status === 'completed').reduce((s, t) => s + t.price, 0);
  const pending = total - completed;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Plan total" value={`$${total.toLocaleString()}`} sub={`${plan.length} procedimientos`} icon={ClipboardList} accent="teal" />
        <StatCard label="Completado" value={`$${completed.toLocaleString()}`} sub={`${plan.filter(t=>t.status==='completed').length} procedimientos`} icon={CheckCircle2} accent="teal" />
        <StatCard label="Pendiente" value={`$${pending.toLocaleString()}`} sub={`${plan.filter(t=>t.status!=='completed').length} procedimientos`} icon={Clock} accent="amber" />
      </div>

      <div className="bg-white border border-stone-200 rounded-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <div>
            <h3 className="font-semibold text-[14px]">Planes de tratamiento</h3>
            <p className="text-[12px] text-stone-500">Selecciona un paciente para ver o crear su plan</p>
          </div>
          <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
            <Plus className="w-3.5 h-3.5" /> Nuevo plan
          </button>
        </div>
        <div className="px-5 py-16 text-center">
          <ClipboardList className="w-12 h-12 mx-auto mb-4 text-stone-300" />
          <h4 className="text-[14px] font-semibold text-stone-700 mb-1">No hay planes de tratamiento</h4>
          <p className="text-[12px] text-stone-500">Los planes de tratamiento aparecerán aquí cuando agregues pacientes</p>
        </div>
      </div>
    </div>
  );
}

// ========== ODONTOGRAM ==========
// Notación FDI / ISO 3950 - estándar internacional para ortodoncia
// Permanentes:
//   Q1 (sup. der.): 18 17 16 15 14 13 12 11
//   Q2 (sup. izq.): 21 22 23 24 25 26 27 28
//   Q3 (inf. izq.): 31 32 33 34 35 36 37 38
//   Q4 (inf. der.): 41 42 43 44 45 46 47 48
// Primarios (dientes de leche):
//   Q5 (sup. der.): 55 54 53 52 51
//   Q6 (sup. izq.): 61 62 63 64 65
//   Q7 (inf. izq.): 71 72 73 74 75
//   Q8 (inf. der.): 85 84 83 82 81

function OdontogramView() {
  const [selectedTooth, setSelectedTooth] = useState(null);
  const [activeTool, setActiveTool] = useState(null);
  const [dentition, setDentition] = useState('permanent'); // 'permanent' | 'primary' | 'mixed'
  const [orthoMode, setOrthoMode] = useState(false); // toggles orthodontics panel
  const [toothData, setToothData] = useState({});
  // Per-tooth clinical notes: { [num]: [{ id, date, author, text, type }] }
  const [toothNotes, setToothNotes] = useState({});
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteType, setNoteType] = useState('clinical');
  // Orthodontic data per tooth: { [num]: { rotation, displacement, hasBracket, archwire } }
  const [orthoData, setOrthoData] = useState({});
  // General orthodontic plan data
  const [orthoPlan, setOrthoPlan] = useState({
    malocclusionClass: '',
    overjet: '',
    overbite: '',
    crowdingUpper: '',
    crowdingLower: '',
    midlineDeviation: '',
    plannedTreatment: '',
    estimatedDuration: '',
    bracketsType: '',
    notes: '',
  });

  const upperRight = [18, 17, 16, 15, 14, 13, 12, 11];
  const upperLeft  = [21, 22, 23, 24, 25, 26, 27, 28];
  const lowerRight = [48, 47, 46, 45, 44, 43, 42, 41];
  const lowerLeft  = [31, 32, 33, 34, 35, 36, 37, 38];

  const upperRightPrimary = [55, 54, 53, 52, 51];
  const upperLeftPrimary  = [61, 62, 63, 64, 65];
  const lowerRightPrimary = [85, 84, 83, 82, 81];
  const lowerLeftPrimary  = [71, 72, 73, 74, 75];

  const stateColors = {
    // Surface-based conditions
    'caries':      { fill: '#fee2e2', stroke: '#dc2626', label: 'Caries' },
    'filling':     { fill: '#dbeafe', stroke: '#2563eb', label: 'Restauración' },
    'sealant':     { fill: '#ecfeff', stroke: '#0891b2', label: 'Sellante' },
    'fracture':    { fill: '#fef2f2', stroke: '#991b1b', label: 'Fractura' },
    // Whole-tooth conditions
    'crown':       { fill: '#fef3c7', stroke: '#d97706', label: 'Corona' },
    'bridge':      { fill: '#fed7aa', stroke: '#c2410c', label: 'Puente / Prótesis fija' },
    'veneer':      { fill: '#fef9c3', stroke: '#a16207', label: 'Carilla' },
    'root-canal':  { fill: '#ede9fe', stroke: '#7c3aed', label: 'Endodoncia' },
    'extraction':  { fill: '#fce7f3', stroke: '#db2777', label: 'Extracción indicada' },
    'missing':     { fill: '#e7e5e4', stroke: '#78716c', label: 'Ausente' },
    'implant':     { fill: '#d1fae5', stroke: '#059669', label: 'Implante' },
    'mobility':    { fill: '#fef3c7', stroke: '#ca8a04', label: 'Movilidad' },
    'sensitivity': { fill: '#fff7ed', stroke: '#ea580c', label: 'Sensibilidad' },
  };

  const surfaceTools = [
    { id: 'caries',   label: 'Caries' },
    { id: 'filling',  label: 'Restauración' },
    { id: 'sealant',  label: 'Sellante' },
    { id: 'fracture', label: 'Fractura' },
  ];
  const wholeTools = [
    { id: 'crown',       label: 'Corona' },
    { id: 'bridge',      label: 'Puente' },
    { id: 'veneer',      label: 'Carilla' },
    { id: 'root-canal',  label: 'Endodoncia' },
    { id: 'extraction',  label: 'Extracción' },
    { id: 'missing',     label: 'Ausente' },
    { id: 'implant',     label: 'Implante' },
    { id: 'mobility',    label: 'Movilidad' },
    { id: 'sensitivity', label: 'Sensibilidad' },
    { id: 'erase',       label: 'Borrar' },
  ];
  // Orthodontic-specific tools
  const orthoTools = [
    { id: 'bracket',     label: 'Bracket' },
    { id: 'rotated',     label: 'Rotado' },
    { id: 'displaced',   label: 'Desplazado' },
    { id: 'impacted',    label: 'Impactado' },
    { id: 'erupting',    label: 'En erupción' },
    { id: 'erase-ortho', label: 'Borrar (orto)' },
  ];

  function isSurfaceTool(tool) { return surfaceTools.some(t => t.id === tool); }
  function isOrthoTool(tool) { return orthoTools.some(t => t.id === tool); }

  function handleToothClick(num) {
    setSelectedTooth(num);
    setShowNoteEditor(false);
    if (!activeTool) return;
    if (isOrthoTool(activeTool)) {
      setOrthoData(prev => {
        const next = { ...prev };
        if (activeTool === 'erase-ortho') { delete next[num]; }
        else {
          next[num] = { ...next[num], [activeTool]: !next[num]?.[activeTool] };
          if (!next[num][activeTool]) delete next[num][activeTool];
          if (Object.keys(next[num]).length === 0) delete next[num];
        }
        return next;
      });
    } else if (!isSurfaceTool(activeTool)) {
      // Whole-tooth state — supports MULTIPLE states per tooth (stack/toggle behavior)
      setToothData(prev => {
        const next = { ...prev };
        if (activeTool === 'erase') {
          delete next[num];
          return next;
        }
        const existing = next[num] || {};
        const wholeArr = Array.isArray(existing.whole) ? [...existing.whole] : (existing.whole ? [existing.whole] : []);
        const idx = wholeArr.indexOf(activeTool);
        if (idx >= 0) {
          wholeArr.splice(idx, 1); // toggle off
        } else {
          wholeArr.push(activeTool); // add new state
        }
        next[num] = { ...existing, whole: wholeArr };
        if (wholeArr.length === 0) delete next[num].whole;
        if (Object.keys(next[num]).length === 0) delete next[num];
        return next;
      });
    }
  }

  function handleSurfaceClick(num, surface, e) {
    e.stopPropagation();
    setSelectedTooth(num);
    if (activeTool && isSurfaceTool(activeTool)) {
      // Surface state — also supports MULTIPLE states per surface (array of treatments)
      setToothData(prev => {
        const next = { ...prev };
        const existing = next[num] || {};
        const surfaces = { ...(existing.surfaces || {}) };
        const surfArr = Array.isArray(surfaces[surface]) ? [...surfaces[surface]] : (surfaces[surface] ? [surfaces[surface]] : []);
        const idx = surfArr.indexOf(activeTool);
        if (idx >= 0) {
          surfArr.splice(idx, 1); // toggle off
        } else {
          surfArr.push(activeTool); // add new
        }
        if (surfArr.length === 0) {
          delete surfaces[surface];
        } else {
          surfaces[surface] = surfArr;
        }
        next[num] = { ...existing, surfaces };
        if (Object.keys(surfaces).length === 0) delete next[num].surfaces;
        if (Object.keys(next[num]).length === 0) delete next[num];
        return next;
      });
    }
  }

  function addNote() {
    if (!noteText.trim() || !selectedTooth) return;
    const newNote = {
      id: Date.now(),
      date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }),
      author: 'Dr. Ramírez',
      text: noteText.trim(),
      type: noteType,
    };
    setToothNotes(prev => ({
      ...prev,
      [selectedTooth]: [newNote, ...(prev[selectedTooth] || [])]
    }));
    setNoteText('');
    setShowNoteEditor(false);
  }

  function deleteNote(toothNum, noteId) {
    setToothNotes(prev => ({
      ...prev,
      [toothNum]: (prev[toothNum] || []).filter(n => n.id !== noteId)
    }));
  }

  // Determine tooth type from FDI number
  function getToothType(fdiNum) {
    const digit = fdiNum % 10;
    const q = Math.floor(fdiNum / 10);
    const isPrimary = q >= 5 && q <= 8;
    if (isPrimary) {
      if (digit === 1) return 'pCentral';
      if (digit === 2) return 'pLateral';
      if (digit === 3) return 'pCanine';
      if (digit === 4) return 'pMolar1';
      if (digit === 5) return 'pMolar2';
    }
    if (digit === 1) return 'central';
    if (digit === 2) return 'lateral';
    if (digit === 3) return 'canine';
    if (digit === 4 || digit === 5) return 'premolar';
    if (digit === 6 || digit === 7) return 'molar';
    if (digit === 8) return 'molar3';
    return 'molar';
  }

  function isUpper(fdiNum) {
    const q = Math.floor(fdiNum / 10);
    return q === 1 || q === 2 || q === 5 || q === 6;
  }

  function isRightSide(fdiNum) {
    const q = Math.floor(fdiNum / 10);
    return q === 1 || q === 4 || q === 5 || q === 8;
  }

  function isPrimary(fdiNum) {
    const q = Math.floor(fdiNum / 10);
    return q >= 5 && q <= 8;
  }

  // Professional anatomical tooth shapes — buccal/labial view with realistic proportions
  // Features: defined enamel/dentin boundary, cusp tips, root anatomy by tooth class
  // viewBox: 60x110
  function renderToothAnatomy(type, upper, fill, stroke, strokeWidth) {
    const flip = upper ? '' : 'matrix(1 0 0 -1 0 110)';

    // Generate gradient IDs unique to each instance so they don't conflict
    const gradId = `tg-${type}-${upper ? 'u' : 'l'}-${Math.random().toString(36).slice(2, 7)}`;

    // Subtle shading: lighter at center (enamel highlight), slightly darker on edges
    const isWhiteFill = fill === '#fef9e7' || fill === 'white';
    const enamelHighlight = isWhiteFill ? '#fffef7' : fill;
    const enamelBase = fill;
    const enamelShadow = isWhiteFill ? '#f5f0dc' : fill;

    const shapes = {
      // ═══════ INCISIVO CENTRAL ═══════
      // Crown: rectangular, wide, flat incisal edge with mamelons
      // Root: single, conical, slightly curved
      central: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Single root - long, tapered, slightly curved distally */}
          <path d="M 24 6
                   C 22 9, 21 14, 20.5 22
                   C 20 32, 20.5 42, 22 50
                   L 38 50
                   C 39.5 42, 40 32, 39.5 22
                   C 39 14, 38 9, 36 6
                   C 32 4, 28 4, 24 6 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Cervical line (CEJ) - slight curve where root meets crown */}
          <path d="M 19 51 Q 30 55, 41 51" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.6" />
          {/* Crown - rectangular with rounded corners, wider mesio-distally */}
          <path d="M 19 51
                   L 41 51
                   C 43 60, 44 72, 44 84
                   C 44 94, 42 100, 38 103
                   C 32 105, 28 105, 22 103
                   C 18 100, 16 94, 16 84
                   C 16 72, 17 60, 19 51 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Mamelons on incisal edge (3 small bumps) - subtle */}
          <path d="M 22 101 Q 24 103, 26 101 M 28 102 Q 30 104, 32 102 M 34 101 Q 36 103, 38 101"
            fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
          {/* Vertical developmental grooves on crown */}
          <line x1="25" y1="58" x2="25" y2="95" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="35" y1="58" x2="35" y2="95" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          {/* Enamel highlight (vertical shine on left side of crown) */}
          <path d="M 22 60 Q 21 78, 23 95" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />
        </g>
      ),

      // ═══════ INCISIVO LATERAL ═══════
      // Similar to central but smaller, narrower, more rounded distal corner
      lateral: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Single conical root - slightly thinner than central */}
          <path d="M 25 8
                   C 23 12, 22 17, 21.5 25
                   C 21 34, 21.5 43, 23 51
                   L 37 51
                   C 38.5 43, 39 34, 38.5 25
                   C 38 17, 37 12, 35 8
                   C 32 6, 28 6, 25 8 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 21 52 Q 30 56, 39 52" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.6" />
          {/* Crown - narrower, more rounded */}
          <path d="M 21 52
                   L 39 52
                   C 41 62, 42 74, 42 84
                   C 42 93, 40 99, 37 101
                   C 32 103, 28 103, 23 101
                   C 20 99, 18 93, 18 84
                   C 18 74, 19 62, 21 52 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <line x1="26" y1="60" x2="26" y2="95" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="34" y1="60" x2="34" y2="95" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 23 62 Q 22 78, 24 93" fill="none" stroke="#ffffff" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
        </g>
      ),

      // ═══════ CANINO ═══════
      // Pointed crown with prominent cusp tip, longest root in mouth
      canine: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="25%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Longest single root - prominent root eminence */}
          <path d="M 24 3
                   C 21 7, 20 13, 19.5 23
                   C 19 33, 19.5 42, 21 50
                   L 39 50
                   C 40.5 42, 41 33, 40.5 23
                   C 40 13, 39 7, 36 3
                   C 32 1, 28 1, 24 3 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 19 51 Q 30 55, 41 51" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.6" />
          {/* Crown - pointed cusp, diamond-like shape */}
          <path d="M 19 51
                   L 41 51
                   C 43 60, 44 70, 43 80
                   C 42 90, 37 99, 33 103
                   Q 30 106, 27 103
                   C 23 99, 18 90, 17 80
                   C 16 70, 17 60, 19 51 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Prominent cusp tip line */}
          <path d="M 22 95 Q 30 100, 38 95" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
          {/* Vertical labial ridge - very characteristic of canines */}
          <line x1="30" y1="58" x2="30" y2="102" stroke={stroke} strokeWidth="0.6" opacity="0.4" />
          {/* Lateral grooves either side of central ridge */}
          <line x1="24" y1="62" x2="24" y2="93" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="36" y1="62" x2="36" y2="93" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 22 62 Q 21 80, 24 95" fill="none" stroke="#ffffff" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
        </g>
      ),

      // ═══════ PREMOLAR ═══════
      // Two cusps (buccal + lingual), often two roots in upper, usually one in lower
      premolar: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Two roots - buccal and palatal (shown side by side) */}
          {/* Buccal root */}
          <path d="M 20 8
                   C 17 12, 16 18, 16 28
                   C 16 38, 17 46, 19 52
                   L 28 52
                   C 28 46, 28 38, 27 28
                   C 27 18, 26 12, 24 8
                   C 22 7, 22 7, 20 8 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Palatal root */}
          <path d="M 40 8
                   C 43 12, 44 18, 44 28
                   C 44 38, 43 46, 41 52
                   L 32 52
                   C 32 46, 32 38, 33 28
                   C 33 18, 34 12, 36 8
                   C 38 7, 38 7, 40 8 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Connection between roots (furcation) */}
          <path d="M 19 52 L 41 52 L 41 58 L 19 58 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 17 58 Q 30 60, 43 58" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.6" />
          {/* Crown - characteristic shape with 2 cusps visible from buccal */}
          <path d="M 17 58
                   L 43 58
                   C 45 67, 46 80, 45 90
                   C 44 98, 41 102, 38 103
                   C 32 105, 28 105, 22 103
                   C 19 102, 16 98, 15 90
                   C 14 80, 15 67, 17 58 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Two cusp tips visible on occlusal edge */}
          <path d="M 19 101 Q 22 104, 25 101 M 35 101 Q 38 104, 41 101"
            fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
          {/* Central groove between cusps */}
          <line x1="30" y1="62" x2="30" y2="100" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
          {/* Buccal ridge */}
          <line x1="22" y1="65" x2="22" y2="98" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="38" y1="65" x2="38" y2="98" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 20 65 Q 19 82, 22 98" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />
        </g>
      ),

      // ═══════ MOLAR ═══════
      // 4-5 cusps, three roots (mesiobuccal, distobuccal, palatal)
      molar: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Mesiobuccal root */}
          <path d="M 14 6
                   C 11 10, 10 16, 10 28
                   C 10 38, 11 46, 14 52
                   L 22 52
                   C 22 46, 21 38, 20 28
                   C 20 16, 19 10, 17 6
                   C 16 5, 15 5, 14 6 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Distobuccal root */}
          <path d="M 46 6
                   C 49 10, 50 16, 50 28
                   C 50 38, 49 46, 46 52
                   L 38 52
                   C 38 46, 39 38, 40 28
                   C 40 16, 41 10, 43 6
                   C 44 5, 45 5, 46 6 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Palatal/lingual root (middle, slightly behind, drawn smaller) */}
          <path d="M 30 4
                   C 28 8, 27 14, 27 26
                   C 27 38, 28 46, 30 52
                   L 32 52
                   C 32 46, 33 38, 33 26
                   C 33 14, 32 8, 30 4 Z"
            fill={enamelShadow} stroke={stroke} strokeWidth={strokeWidth * 0.8} strokeLinejoin="round" opacity="0.95" />
          {/* Furcation area connecting roots */}
          <path d="M 14 52 L 46 52 L 46 60 L 14 60 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 12 60 Q 30 62, 48 60" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.6" />
          {/* Wide molar crown */}
          <path d="M 12 60
                   L 48 60
                   C 50 70, 51 84, 50 94
                   C 49 100, 45 103, 42 104
                   C 35 106, 25 106, 18 104
                   C 15 103, 11 100, 10 94
                   C 9 84, 10 70, 12 60 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* 4 cusp tips on occlusal edge */}
          <path d="M 14 102 Q 17 105, 20 102 M 24 103 Q 27 106, 30 103 M 30 103 Q 33 106, 36 103 M 40 102 Q 43 105, 46 102"
            fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
          {/* Buccal groove (very characteristic of molars) */}
          <path d="M 30 64 L 30 102" stroke={stroke} strokeWidth="0.7" opacity="0.45" />
          {/* Horizontal cervical groove suggesting separated cusps */}
          <path d="M 16 78 Q 30 80, 44 78" fill="none" stroke={stroke} strokeWidth="0.4" opacity="0.3" />
          {/* Mesial and distal buccal ridges */}
          <line x1="20" y1="65" x2="20" y2="100" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="40" y1="65" x2="40" y2="100" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 17 65 Q 16 84, 19 100" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.35" strokeLinecap="round" />
        </g>
      ),

      // ═══════ TERCER MOLAR (CORDAL) ═══════
      // Smaller and more rounded than other molars, often fused/shorter roots
      molar3: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Short, fused roots */}
          <path d="M 16 14
                   C 13 18, 12 24, 13 34
                   C 13 44, 15 50, 18 54
                   L 24 54
                   C 23 50, 22 44, 22 34
                   C 22 24, 21 18, 19 14
                   C 18 13, 17 13, 16 14 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 44 14
                   C 47 18, 48 24, 47 34
                   C 47 44, 45 50, 42 54
                   L 36 54
                   C 37 50, 38 44, 38 34
                   C 38 24, 39 18, 41 14
                   C 42 13, 43 13, 44 14 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 18 54 L 42 54 L 42 60 L 18 60 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 14 60 Q 30 62, 46 60" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.6" />
          {/* Rounder, smaller crown */}
          <path d="M 14 60
                   L 46 60
                   C 48 70, 49 82, 47 92
                   C 45 99, 41 102, 37 103
                   C 32 104, 28 104, 23 103
                   C 19 102, 15 99, 13 92
                   C 11 82, 12 70, 14 60 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 18 100 Q 22 103, 26 100 M 34 100 Q 38 103, 42 100"
            fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
          <line x1="30" y1="64" x2="30" y2="100" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
          <path d="M 17 80 Q 30 82, 43 80" fill="none" stroke={stroke} strokeWidth="0.4" opacity="0.3" />
          <path d="M 18 65 Q 17 83, 20 99" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />
        </g>
      ),

      // ═══════ PRIMARY (DECIDUOUS) TEETH ═══════
      // Smaller, more bulbous crowns, divergent thin roots ("hugging" successor)

      pCentral: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="70%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          <path d="M 25 14
                   C 23 18, 22 26, 22 36
                   C 22 46, 23 53, 25 58
                   L 35 58
                   C 37 53, 38 46, 38 36
                   C 38 26, 37 18, 35 14
                   C 32 13, 28 13, 25 14 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 22 58 Q 30 61, 38 58" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
          {/* Bulbous, smaller crown */}
          <path d="M 22 58
                   L 38 58
                   C 40 66, 41 76, 40 86
                   C 39 92, 36 96, 33 97
                   C 30 98, 30 98, 27 97
                   C 24 96, 21 92, 20 86
                   C 19 76, 20 66, 22 58 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <line x1="26" y1="65" x2="26" y2="92" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="34" y1="65" x2="34" y2="92" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 24 66 Q 23 80, 25 92" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.4" strokeLinecap="round" />
        </g>
      ),

      pLateral: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="70%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          <path d="M 26 16
                   C 24 20, 23 28, 23 36
                   C 23 45, 24 52, 26 57
                   L 34 57
                   C 36 52, 37 45, 37 36
                   C 37 28, 36 20, 34 16
                   C 32 15, 28 15, 26 16 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 23 57 Q 30 60, 37 57" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
          <path d="M 23 57
                   L 37 57
                   C 39 65, 40 75, 39 84
                   C 38 90, 35 94, 32 95
                   C 30 96, 30 96, 28 95
                   C 25 94, 22 90, 21 84
                   C 20 75, 21 65, 23 57 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <line x1="26" y1="64" x2="26" y2="91" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="34" y1="64" x2="34" y2="91" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 25 65 Q 24 80, 26 91" fill="none" stroke="#ffffff" strokeWidth="1.1" opacity="0.4" strokeLinecap="round" />
        </g>
      ),

      pCanine: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="25%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Slightly longer root than primary incisors */}
          <path d="M 25 10
                   C 22 14, 21 22, 21 36
                   C 21 48, 22 55, 24 60
                   L 36 60
                   C 38 55, 39 48, 39 36
                   C 39 22, 38 14, 35 10
                   C 32 8, 28 8, 25 10 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 21 60 Q 30 63, 39 60" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
          {/* Pointed crown */}
          <path d="M 21 60
                   L 39 60
                   C 41 70, 41 80, 39 88
                   C 37 94, 34 98, 31 99
                   Q 30 100, 29 99
                   C 26 98, 23 94, 21 88
                   C 19 80, 19 70, 21 60 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Central labial ridge */}
          <line x1="30" y1="65" x2="30" y2="97" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
          <line x1="25" y1="68" x2="25" y2="93" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <line x1="35" y1="68" x2="35" y2="93" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
          <path d="M 24 68 Q 23 82, 25 93" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.4" strokeLinecap="round" />
        </g>
      ),

      // Primary first molar - thin divergent roots (to hug developing successor)
      pMolar1: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          {/* Three thin divergent roots */}
          <path d="M 12 14
                   C 8 20, 8 32, 12 46
                   C 14 52, 17 56, 20 58
                   L 23 58
                   C 21 56, 19 52, 17 46
                   C 14 32, 14 20, 16 14
                   C 14 13, 14 13, 12 14 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth * 0.9} strokeLinejoin="round" />
          <path d="M 30 12
                   C 28 18, 27 30, 28 44
                   C 29 52, 30 56, 31 58
                   L 29 58
                   C 28 56, 27 52, 26 44
                   C 25 30, 26 18, 28 12 Z"
            fill={enamelShadow} stroke={stroke} strokeWidth={strokeWidth * 0.8} strokeLinejoin="round" opacity="0.95" />
          <path d="M 48 14
                   C 52 20, 52 32, 48 46
                   C 46 52, 43 56, 40 58
                   L 37 58
                   C 39 56, 41 52, 43 46
                   C 46 32, 46 20, 44 14
                   C 46 13, 46 13, 48 14 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth * 0.9} strokeLinejoin="round" />
          <path d="M 18 58 L 42 58 L 42 64 L 18 64 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 16 64 Q 30 66, 44 64" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
          {/* Crown */}
          <path d="M 16 64
                   L 44 64
                   C 46 73, 47 84, 45 92
                   C 43 97, 40 99, 36 100
                   C 31 101, 29 101, 24 100
                   C 20 99, 17 97, 15 92
                   C 13 84, 14 73, 16 64 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <line x1="30" y1="68" x2="30" y2="98" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
          <path d="M 18 80 Q 30 82, 42 80" fill="none" stroke={stroke} strokeWidth="0.4" opacity="0.3" />
          <path d="M 19 68 Q 18 83, 21 97" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.4" strokeLinecap="round" />
        </g>
      ),

      // Primary second molar - similar to permanent first molar but smaller
      pMolar2: (
        <g transform={flip}>
          <defs>
            <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor={enamelShadow} />
              <stop offset="30%" stopColor={enamelBase} />
              <stop offset="65%" stopColor={enamelHighlight} />
              <stop offset="100%" stopColor={enamelBase} />
            </linearGradient>
          </defs>
          <path d="M 10 12
                   C 6 18, 6 30, 10 46
                   C 12 54, 16 58, 19 60
                   L 22 60
                   C 20 58, 18 54, 16 46
                   C 13 30, 13 18, 15 12
                   C 13 11, 12 11, 10 12 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth * 0.9} strokeLinejoin="round" />
          <path d="M 30 10
                   C 28 16, 27 30, 28 44
                   C 29 54, 30 58, 31 60
                   L 29 60
                   C 28 58, 27 54, 26 44
                   C 25 30, 26 16, 28 10 Z"
            fill={enamelShadow} stroke={stroke} strokeWidth={strokeWidth * 0.8} strokeLinejoin="round" opacity="0.95" />
          <path d="M 50 12
                   C 54 18, 54 30, 50 46
                   C 48 54, 44 58, 41 60
                   L 38 60
                   C 40 58, 42 54, 44 46
                   C 47 30, 47 18, 45 12
                   C 47 11, 48 11, 50 12 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth * 0.9} strokeLinejoin="round" />
          <path d="M 16 60 L 44 60 L 44 66 L 16 66 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          <path d="M 14 66 Q 30 68, 46 66" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
          <path d="M 14 66
                   L 46 66
                   C 48 75, 49 86, 47 94
                   C 45 99, 41 101, 37 102
                   C 31 103, 29 103, 23 102
                   C 19 101, 15 99, 13 94
                   C 11 86, 12 75, 14 66 Z"
            fill={`url(#${gradId})`} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
          {/* Cusp tips on occlusal edge */}
          <path d="M 17 100 Q 20 103, 23 100 M 37 100 Q 40 103, 43 100"
            fill="none" stroke={stroke} strokeWidth="0.4" opacity="0.5" />
          <line x1="30" y1="70" x2="30" y2="100" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
          <path d="M 18 82 Q 30 84, 42 82" fill="none" stroke={stroke} strokeWidth="0.4" opacity="0.3" />
          <path d="M 18 70 Q 17 85, 20 99" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" strokeLinecap="round" />
        </g>
      ),
    };
    return shapes[type] || shapes.molar;
  }

  // Surface circle - circular pie chart with 5 surfaces
  // Top: V (vestibular), Bottom: L (lingual), Left/Right: M/D (depending on side)
  // Center: O (occlusal) for posteriors or I (incisal) for anteriors
  function SurfaceCircle({ num, surfaces, type }) {
    const isAnterior = ['central', 'lateral', 'canine', 'pCentral', 'pLateral', 'pCanine'].includes(type);
    const center = isAnterior ? 'I' : 'O';
    const right = isRightSide(num);
    const leftSurface = right ? 'D' : 'M';
    const rightSurface = right ? 'M' : 'D';

    // Normalize surface value to array
    function getStates(surf) {
      const v = surfaces?.[surf];
      if (!v) return [];
      return Array.isArray(v) ? v : [v];
    }

    function Slice({ surf, d, label, lx, ly }) {
      const states = getStates(surf);
      const isActive = states.length > 0;

      // If multiple states, we need to render multiple overlapping shapes with patterns
      // For simplicity: first state is base fill, subsequent states drawn as smaller overlays with dots/stripes
      const baseFill = states.length === 0 ? 'white' : stateColors[states[0]].fill;
      const baseStroke = states.length === 0 ? '#a8a29e' : stateColors[states[0]].stroke;
      // The first state determines the dominant border color
      const labelColor = isActive ? baseStroke : '#a8a29e';

      const sliceId = `slice-${num}-${surf}`;

      return (
        <g
          onClick={(e) => handleSurfaceClick(num, surf, e)}
          style={{ cursor: activeTool && isSurfaceTool(activeTool) ? 'crosshair' : 'pointer' }}
        >
          {/* Define clip path so additional state markers stay inside the slice */}
          <defs>
            <clipPath id={sliceId}>
              <path d={d} />
            </clipPath>
          </defs>
          {/* Base fill with first state color */}
          <path d={d} fill={baseFill} stroke={baseStroke} strokeWidth={isActive ? 1.4 : 0.8} className="hover:stroke-teal-600 transition" />

          {/* Additional states rendered as small colored dots inside the slice */}
          {states.length > 1 && (
            <g clipPath={`url(#${sliceId})`} pointerEvents="none">
              {states.slice(1).map((s, idx) => (
                <circle
                  key={`${s}-${idx}`}
                  cx={lx + (idx - (states.length - 2) / 2) * 4}
                  cy={ly + 4}
                  r="2.2"
                  fill={stateColors[s].stroke}
                  stroke="white"
                  strokeWidth="0.5"
                  opacity="0.95"
                />
              ))}
            </g>
          )}

          <text x={lx} y={ly} textAnchor="middle" fontSize="6" fontWeight="600" fill={labelColor} pointerEvents="none">{label}</text>
        </g>
      );
    }

    return (
      <svg width="40" height="40" viewBox="0 0 40 40">
        {/* Top quarter (V) */}
        <Slice surf="V"
          d="M 20 20 L 7.27 7.27 A 18 18 0 0 1 32.73 7.27 Z"
          label="V" lx={20} ly={11} />
        {/* Right quarter */}
        <Slice surf={rightSurface}
          d="M 20 20 L 32.73 7.27 A 18 18 0 0 1 32.73 32.73 Z"
          label={rightSurface} lx={29} ly={22} />
        {/* Bottom quarter (L) */}
        <Slice surf="L"
          d="M 20 20 L 32.73 32.73 A 18 18 0 0 1 7.27 32.73 Z"
          label="L" lx={20} ly={31} />
        {/* Left quarter */}
        <Slice surf={leftSurface}
          d="M 20 20 L 7.27 32.73 A 18 18 0 0 1 7.27 7.27 Z"
          label={leftSurface} lx={11} ly={22} />
        {/* Inner circle (O or I) - drawn last so it overlays */}
        <Slice surf={center}
          d={`M 20 20 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0`}
          label={center} lx={20} ly={22} />
      </svg>
    );
  }

  function Tooth({ num }) {
    const data = toothData[num] || {};
    const ortho = orthoData[num] || {};
    const notes = toothNotes[num] || [];
    // wholeStates is always an array now (could be empty, one, or many)
    const wholeStates = Array.isArray(data.whole) ? data.whole : (data.whole ? [data.whole] : []);
    // Determine "blocking" states that prevent showing other things (missing/extraction)
    const isMissing = wholeStates.includes('missing');
    const isExtraction = wholeStates.includes('extraction');
    // Primary fill color: use the first non-marker state, or default
    const primaryState = wholeStates.find(s => ['crown', 'bridge', 'veneer', 'implant'].includes(s)) || wholeStates[0];
    const colors = primaryState ? stateColors[primaryState] : { fill: '#fef9e7', stroke: '#92400e' };
    const isSelected = selectedTooth === num;
    const type = getToothType(num);
    const upper = isUpper(num);
    const primary = isPrimary(num);
    const strokeColor = isSelected ? '#0d9488' : colors.stroke;
    const strokeW = isSelected ? 1.6 : 1.0;

    const w = primary ? 38 : 50;
    const h = primary ? 68 : 88;

    // Count of total conditions on this tooth (for the badge)
    const conditionsCount = wholeStates.length +
      Object.values(data.surfaces || {}).reduce((acc, v) => acc + (Array.isArray(v) ? v.length : 1), 0);

    return (
      <div className="flex flex-col items-center gap-1 relative">
        {/* Notes indicator */}
        {notes.length > 0 && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center z-10 shadow-sm" title={`${notes.length} nota${notes.length > 1 ? 's' : ''} clínica${notes.length > 1 ? 's' : ''}`}>
            {notes.length}
          </div>
        )}
        {/* Multiple conditions indicator */}
        {conditionsCount > 1 && (
          <div className="absolute -top-1 -left-1 w-4 h-4 bg-teal-600 rounded-full text-white text-[9px] font-bold flex items-center justify-center z-10 shadow-sm" title={`${conditionsCount} tratamientos`}>
            {conditionsCount}
          </div>
        )}

        {/* Anatomical view */}
        <button onClick={() => handleToothClick(num)} className="block" aria-label={`Diente ${num}`}>
          <svg width={w} height={h} viewBox="0 0 60 110" className={`transition ${isSelected ? 'drop-shadow-md' : 'hover:opacity-80'} cursor-pointer`}>
            {isMissing ? (
              <g>
                <rect x="10" y="20" width="40" height="70" rx="4" fill="#f5f5f4" stroke="#a8a29e" strokeWidth="1" strokeDasharray="3 2" />
                <line x1="14" y1="24" x2="46" y2="86" stroke="#78716c" strokeWidth="2" />
                <line x1="46" y1="24" x2="14" y2="86" stroke="#78716c" strokeWidth="2" />
              </g>
            ) : (
              <>
                {renderToothAnatomy(type, upper, colors.fill, strokeColor, strokeW)}

                {/* Render markers for EACH whole state (stacked) */}
                {wholeStates.includes('crown') && (
                  <text x="30" y={upper ? 80 : 30} textAnchor="middle" fontSize="14" fontWeight="bold" fill={stateColors.crown.stroke}>C</text>
                )}
                {wholeStates.includes('bridge') && (
                  <g>
                    <text x="30" y={upper ? 80 : 30} textAnchor="middle" fontSize="11" fontWeight="bold" fill={stateColors.bridge.stroke}>PF</text>
                    <line x1="2" y1={upper ? 70 : 40} x2="58" y2={upper ? 70 : 40} stroke={stateColors.bridge.stroke} strokeWidth="1.5" />
                  </g>
                )}
                {wholeStates.includes('veneer') && (
                  <path d={upper ? "M 14 60 L 46 60 L 44 100 L 16 100 Z" : "M 14 10 L 46 10 L 44 50 L 16 50 Z"}
                    fill="none" stroke={stateColors.veneer.stroke} strokeWidth="1.5" strokeDasharray="2 2" />
                )}
                {wholeStates.includes('root-canal') && (
                  <line x1="30" y1={upper ? 14 : 96} x2="30" y2={upper ? 50 : 60} stroke={stateColors['root-canal'].stroke} strokeWidth="2.5" />
                )}
                {isExtraction && (
                  <path d={upper ? "M 30 16 L 22 28 L 38 28 Z" : "M 30 94 L 22 82 L 38 82 Z"} fill={stateColors.extraction.stroke} opacity="0.7" />
                )}
                {wholeStates.includes('implant') && (
                  <g stroke={stateColors.implant.stroke} strokeWidth="1" fill="none">
                    <line x1="22" y1={upper ? 16 : 94} x2="38" y2={upper ? 16 : 94} />
                    <line x1="22" y1={upper ? 22 : 88} x2="38" y2={upper ? 22 : 88} />
                    <line x1="22" y1={upper ? 28 : 82} x2="38" y2={upper ? 28 : 82} />
                  </g>
                )}
                {wholeStates.includes('mobility') && (
                  <text x="12" y={upper ? 80 : 30} textAnchor="middle" fontSize="10" fontWeight="bold" fill={stateColors.mobility.stroke}>M</text>
                )}
                {wholeStates.includes('sensitivity') && (
                  <text x="48" y={upper ? 80 : 30} textAnchor="middle" fontSize="14" fontWeight="bold" fill={stateColors.sensitivity.stroke}>!</text>
                )}

                {/* Orthodontic markers */}
                {orthoMode && (
                  <>
                    {ortho.bracket && (
                      <rect
                        x="22" y={upper ? (primary ? 70 : 76) : (primary ? 26 : 18)}
                        width="16" height="8" rx="1.5"
                        fill="#f1f5f9" stroke="#0f172a" strokeWidth="1"
                      />
                    )}
                    {ortho.rotated && (
                      <g transform={`translate(30, ${upper ? 95 : 15})`}>
                        <circle r="5" fill="none" stroke="#7c3aed" strokeWidth="1.2" strokeDasharray="2 1.5" />
                        <path d="M 3 -3 L 5 -1 L 3 1" fill="none" stroke="#7c3aed" strokeWidth="1.2" />
                      </g>
                    )}
                    {ortho.displaced && (
                      <g stroke="#db2777" strokeWidth="1.5" fill="none">
                        <path d={upper ? "M 4 100 L 12 100 L 10 97 M 12 100 L 10 103" : "M 4 10 L 12 10 L 10 7 M 12 10 L 10 13"} />
                      </g>
                    )}
                    {ortho.impacted && (
                      <text x="48" y={upper ? 14 : 102} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0891b2">I</text>
                    )}
                    {ortho.erupting && (
                      <path d={upper ? "M 50 80 L 50 70 M 47 73 L 50 70 L 53 73" : "M 50 30 L 50 40 M 47 37 L 50 40 L 53 37"}
                        stroke="#059669" strokeWidth="1.5" fill="none" />
                    )}
                  </>
                )}
              </>
            )}
            {isSelected && (
              <rect x="2" y="2" width="56" height="106" rx="4" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="3 2" />
            )}
          </svg>
        </button>

        {/* Surface circle */}
        {!isMissing && !isExtraction && (
          <SurfaceCircle num={num} surfaces={data.surfaces} type={type} />
        )}
        {(isMissing || isExtraction) && (
          <div style={{width: 40, height: 40}} />
        )}

        {/* Number */}
        <div className={`text-[11px] font-mono font-semibold tabular-nums ${primary ? 'text-purple-600' : 'text-teal-700'}`}>
          {num}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-stone-200 rounded-xl p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold text-[14px]">Odontograma</h3>
            <p className="text-[12px] text-stone-500">Notación FDI / ISO 3950 · Selecciona un paciente para comenzar</p>
          </div>
          <div className="flex gap-2">
            <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50 flex items-center gap-1.5">
              <History className="w-3 h-3" /> Historial
            </button>
            <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50 flex items-center gap-1.5">
              <Printer className="w-3 h-3" /> Exportar PDF
            </button>
          </div>
        </div>

        {/* Mode selector: Dentition + Orthodontics toggle */}
        <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-2 p-2 bg-stone-100 rounded-lg">
            {[
              { id: 'permanent', label: 'Permanente', sub: 'Adultos (32 dientes)' },
              { id: 'mixed', label: 'Mixta', sub: 'Transición (6-12 años)' },
              { id: 'primary', label: 'Primaria', sub: 'Niños (20 dientes)' },
            ].map(d => (
              <button
                key={d.id}
                onClick={() => setDentition(d.id)}
                className={`text-[12px] px-3 py-1.5 rounded-md font-medium transition ${
                  dentition === d.id ? 'bg-white text-teal-700 shadow-sm' : 'text-stone-600 hover:bg-white/50'
                }`}
                title={d.sub}
              >
                {d.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setOrthoMode(!orthoMode)}
            className={`text-[12px] px-3 py-1.5 rounded-lg font-medium border-2 transition flex items-center gap-2 ${
              orthoMode
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-white text-purple-700 border-purple-300 hover:border-purple-500'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            {orthoMode ? '✓ Modo Ortodoncia activado' : 'Activar Modo Ortodoncia'}
          </button>
        </div>

        {/* Toolbar */}
        <div className="space-y-2 mb-5 p-3 bg-stone-50 rounded-lg">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-stone-500 font-medium w-28">Por superficie:</span>
            {surfaceTools.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTool(activeTool === t.id ? null : t.id)}
                className={`text-[11px] px-2.5 py-1 rounded-md border font-medium transition ${
                  activeTool === t.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-stone-700 border-stone-200 hover:border-teal-500'
                }`}
              >
                <span className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle" style={{background: stateColors[t.id].stroke}}></span>
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-stone-500 font-medium w-28">Diente completo:</span>
            {wholeTools.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTool(activeTool === t.id ? null : t.id)}
                className={`text-[11px] px-2.5 py-1 rounded-md border font-medium transition ${
                  activeTool === t.id
                    ? (t.id === 'erase' ? 'bg-rose-600 text-white border-rose-600' : 'bg-teal-700 text-white border-teal-700')
                    : 'bg-white text-stone-700 border-stone-200 hover:border-teal-500'
                }`}
              >
                {t.id !== 'erase' && stateColors[t.id] && <span className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle" style={{background: stateColors[t.id].stroke}}></span>}
                {t.label}
              </button>
            ))}
          </div>

          {/* Ortho tools - only shown when ortho mode is active */}
          {orthoMode && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200">
              <span className="text-[11px] text-purple-700 font-semibold w-28 flex items-center gap-1">
                <Activity className="w-3 h-3" /> Ortodoncia:
              </span>
              {orthoTools.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTool(activeTool === t.id ? null : t.id)}
                  className={`text-[11px] px-2.5 py-1 rounded-md border font-medium transition ${
                    activeTool === t.id
                      ? (t.id === 'erase-ortho' ? 'bg-rose-600 text-white border-rose-600' : 'bg-purple-600 text-white border-purple-600')
                      : 'bg-white text-purple-700 border-purple-200 hover:border-purple-500'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {activeTool && (
            <div className="flex items-center justify-end pt-1">
              <button onClick={() => setActiveTool(null)} className="text-[11px] px-2 py-1 text-stone-500 hover:text-rose-600">
                ✕ Cancelar herramienta
              </button>
            </div>
          )}
          {activeTool && isSurfaceTool(activeTool) && (
            <div className="text-[11px] text-teal-700 bg-teal-50 px-3 py-1.5 rounded-md border border-teal-200">
              💡 Click en una <strong>superficie específica</strong> del círculo (V, M, O/I, D, L) para marcarla.
            </div>
          )}
          {activeTool && isOrthoTool(activeTool) && activeTool !== 'erase-ortho' && (
            <div className="text-[11px] text-purple-700 bg-purple-50 px-3 py-1.5 rounded-md border border-purple-200">
              🦷 Click en cualquier diente para marcar: <strong>{orthoTools.find(t => t.id === activeTool)?.label}</strong>
            </div>
          )}
        </div>

        {/* Teeth diagram */}
        <div className="overflow-x-auto py-6 bg-gradient-to-b from-stone-50 to-white rounded-lg">
          <div className="min-w-fit mx-auto inline-block px-4">

            {/* Maxilar Superior */}
            <div className="text-center text-[10px] text-stone-500 uppercase tracking-wider font-medium mb-2">Maxilar Superior</div>

            {/* Permanent upper */}
            {(dentition === 'permanent' || dentition === 'mixed') && (
              <div className="flex justify-center gap-4 items-end mb-2">
                <div className="flex gap-0.5 items-end">
                  {upperRight.map(n => <Tooth key={n} num={n} />)}
                </div>
                <div className="w-px h-32 bg-stone-300 mb-12"></div>
                <div className="flex gap-0.5 items-end">
                  {upperLeft.map(n => <Tooth key={n} num={n} />)}
                </div>
              </div>
            )}

            {/* Primary upper */}
            {(dentition === 'primary' || dentition === 'mixed') && (
              <div className={`flex justify-center gap-4 items-end ${dentition === 'mixed' ? 'mt-2' : ''} mb-2`}>
                <div className="flex gap-0.5 items-end">
                  {upperRightPrimary.map(n => <Tooth key={n} num={n} />)}
                </div>
                <div className="w-px h-24 bg-stone-300 mb-12"></div>
                <div className="flex gap-0.5 items-end">
                  {upperLeftPrimary.map(n => <Tooth key={n} num={n} />)}
                </div>
              </div>
            )}

            {/* Midline divider */}
            <div className="flex items-center gap-4 my-4 max-w-3xl mx-auto">
              <div className="flex-1 h-px bg-stone-200"></div>
              <span className="text-[9px] text-stone-400 uppercase tracking-wider">Línea media</span>
              <div className="flex-1 h-px bg-stone-200"></div>
            </div>

            {/* Primary lower */}
            {(dentition === 'primary' || dentition === 'mixed') && (
              <div className="flex justify-center gap-4 items-start mb-2">
                <div className="flex gap-0.5 items-start">
                  {lowerRightPrimary.map(n => <Tooth key={n} num={n} />)}
                </div>
                <div className="w-px h-24 bg-stone-300 mt-12"></div>
                <div className="flex gap-0.5 items-start">
                  {lowerLeftPrimary.map(n => <Tooth key={n} num={n} />)}
                </div>
              </div>
            )}

            {/* Permanent lower */}
            {(dentition === 'permanent' || dentition === 'mixed') && (
              <div className={`flex justify-center gap-4 items-start ${dentition === 'mixed' ? 'mt-2' : ''}`}>
                <div className="flex gap-0.5 items-start">
                  {lowerRight.map(n => <Tooth key={n} num={n} />)}
                </div>
                <div className="w-px h-32 bg-stone-300 mt-12"></div>
                <div className="flex gap-0.5 items-start">
                  {lowerLeft.map(n => <Tooth key={n} num={n} />)}
                </div>
              </div>
            )}

            <div className="text-center text-[10px] text-stone-500 uppercase tracking-wider font-medium mt-2">Mandíbula Inferior</div>
          </div>
        </div>

        {/* Selected tooth panel */}
        {selectedTooth && (
          <div className="border border-teal-200 bg-teal-50/50 rounded-lg p-4 mt-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-white border-2 border-teal-600 flex items-center justify-center font-bold text-teal-700 text-[14px] font-mono">{selectedTooth}</div>
                <div>
                  <div className="text-[13px] font-semibold">Diente {selectedTooth} — {getToothTypeLabel(getToothType(selectedTooth))}</div>
                  <div className="text-[11px] text-stone-500">
                    {isPrimary(selectedTooth) ? 'Dentición primaria · ' : ''}
                    Cuadrante {Math.floor(selectedTooth / 10)} · {isUpper(selectedTooth) ? 'Maxilar superior' : 'Mandíbula inferior'}
                  </div>
                </div>
              </div>
              <button onClick={() => { setSelectedTooth(null); setShowNoteEditor(false); }} className="p-1 hover:bg-white rounded">
                <X className="w-4 h-4 text-stone-400" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="bg-white rounded-md p-2.5 border border-stone-200">
                <div className="text-[10px] text-stone-500 uppercase tracking-wide mb-1">Estados del diente</div>
                {(() => {
                  const wholeStates = Array.isArray(toothData[selectedTooth]?.whole)
                    ? toothData[selectedTooth].whole
                    : (toothData[selectedTooth]?.whole ? [toothData[selectedTooth].whole] : []);
                  if (wholeStates.length === 0) {
                    return <div className="text-[12px] text-stone-400">Sin afecciones generales</div>;
                  }
                  return (
                    <div className="flex flex-wrap gap-1">
                      {wholeStates.map((s, i) => (
                        <span key={i} className="text-[11px] px-1.5 py-0.5 rounded font-medium flex items-center gap-1" style={{background: stateColors[s].fill, color: stateColors[s].stroke}}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{background: stateColors[s].stroke}}></span>
                          {stateColors[s].label}
                        </span>
                      ))}
                    </div>
                  );
                })()}
              </div>
              <div className="bg-white rounded-md p-2.5 border border-stone-200">
                <div className="text-[10px] text-stone-500 uppercase tracking-wide mb-1">Superficies afectadas</div>
                {toothData[selectedTooth]?.surfaces && Object.keys(toothData[selectedTooth].surfaces).length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(toothData[selectedTooth].surfaces).flatMap(([surf, val]) => {
                      const states = Array.isArray(val) ? val : [val];
                      return states.map((state, i) => (
                        <span key={`${surf}-${i}`} className="text-[11px] px-1.5 py-0.5 rounded font-medium" style={{background: stateColors[state].fill, color: stateColors[state].stroke}}>
                          {surf}: {stateColors[state].label}
                        </span>
                      ));
                    })}
                  </div>
                ) : (
                  <div className="text-[12px] text-stone-400">Sin superficies marcadas</div>
                )}
              </div>
            </div>

            {/* Orthodontic info for this tooth (if ortho mode and data exists) */}
            {orthoMode && orthoData[selectedTooth] && Object.keys(orthoData[selectedTooth]).length > 0 && (
              <div className="bg-purple-50 border border-purple-200 rounded-md p-2.5 mb-3">
                <div className="text-[10px] text-purple-700 uppercase tracking-wide mb-1.5 font-semibold flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Estado ortodóntico
                </div>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(orthoData[selectedTooth]).filter(([_, v]) => v).map(([key]) => (
                    <span key={key} className="text-[11px] px-1.5 py-0.5 rounded font-medium bg-purple-100 text-purple-700">
                      {orthoTools.find(t => t.id === key)?.label || key}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Notes section */}
            <div className="bg-white rounded-md border border-stone-200 mb-3">
              <div className="flex items-center justify-between px-3 py-2 border-b border-stone-100">
                <div className="text-[11px] text-stone-700 uppercase tracking-wide font-semibold flex items-center gap-1.5">
                  <FileText className="w-3 h-3" /> Notas clínicas ({(toothNotes[selectedTooth] || []).length})
                </div>
                {!showNoteEditor && (
                  <button
                    onClick={() => setShowNoteEditor(true)}
                    className="text-[11px] px-2 py-0.5 text-teal-700 hover:bg-teal-50 rounded font-medium flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Agregar nota
                  </button>
                )}
              </div>

              {showNoteEditor && (
                <div className="p-3 border-b border-stone-100 bg-amber-50/30">
                  <div className="flex gap-2 mb-2">
                    {[
                      { id: 'clinical', label: 'Clínica', color: 'teal' },
                      { id: 'ortho', label: 'Ortodoncia', color: 'purple' },
                      { id: 'observation', label: 'Observación', color: 'blue' },
                      { id: 'warning', label: 'Alerta', color: 'rose' },
                    ].map(t => (
                      <button
                        key={t.id}
                        onClick={() => setNoteType(t.id)}
                        className={`text-[10px] px-2 py-0.5 rounded font-medium border ${
                          noteType === t.id
                            ? `bg-${t.color}-100 text-${t.color}-700 border-${t.color}-300`
                            : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                        }`}
                        style={noteType === t.id ? {
                          background: { teal:'#ccfbf1', purple:'#ede9fe', blue:'#dbeafe', rose:'#fee2e2' }[t.color],
                          color: { teal:'#0f766e', purple:'#6d28d9', blue:'#1d4ed8', rose:'#be123c' }[t.color],
                          borderColor: { teal:'#5eead4', purple:'#c4b5fd', blue:'#93c5fd', rose:'#fda4af' }[t.color]
                        } : {}}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    placeholder="Escribe tu observación, plan de tratamiento, indicaciones ortodónticas, etc..."
                    rows={3}
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-teal-500 resize-none"
                    autoFocus
                  />
                  <div className="flex justify-end gap-2 mt-2">
                    <button onClick={() => { setShowNoteEditor(false); setNoteText(''); }} className="text-[11px] px-2 py-1 text-stone-500 hover:bg-stone-100 rounded">
                      Cancelar
                    </button>
                    <button
                      onClick={addNote}
                      disabled={!noteText.trim()}
                      className="text-[11px] px-2.5 py-1 bg-teal-700 text-white rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Guardar nota
                    </button>
                  </div>
                </div>
              )}

              {(toothNotes[selectedTooth] || []).length === 0 && !showNoteEditor && (
                <div className="px-3 py-4 text-center">
                  <p className="text-[11px] text-stone-400">Sin notas para este diente</p>
                </div>
              )}

              {(toothNotes[selectedTooth] || []).length > 0 && (
                <div className="max-h-48 overflow-y-auto divide-y divide-stone-100">
                  {(toothNotes[selectedTooth] || []).map(note => {
                    const typeStyles = {
                      clinical: { bg: 'bg-teal-50', text: 'text-teal-700', label: 'Clínica' },
                      ortho: { bg: 'bg-purple-50', text: 'text-purple-700', label: 'Ortodoncia' },
                      observation: { bg: 'bg-blue-50', text: 'text-blue-700', label: 'Observación' },
                      warning: { bg: 'bg-rose-50', text: 'text-rose-700', label: 'Alerta' },
                    };
                    const ts = typeStyles[note.type] || typeStyles.clinical;
                    return (
                      <div key={note.id} className="px-3 py-2 hover:bg-stone-50">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${ts.bg} ${ts.text}`}>
                            {ts.label}
                          </span>
                          <span className="text-[10px] text-stone-500">{note.date} · {note.author}</span>
                          <button
                            onClick={() => deleteNote(selectedTooth, note.id)}
                            className="ml-auto text-stone-300 hover:text-rose-600"
                            title="Eliminar nota"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-[12px] text-stone-700 whitespace-pre-wrap">{note.text}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button className="text-[11px] px-2 py-1.5 bg-white border border-stone-200 rounded hover:border-teal-500">+ Plan de tratamiento</button>
              <button className="text-[11px] px-2 py-1.5 bg-white border border-stone-200 rounded hover:border-teal-500">Ver historial</button>
              <button className="text-[11px] px-2 py-1.5 bg-white border border-stone-200 rounded hover:border-teal-500">+ Procedimiento</button>
            </div>
          </div>
        )}
      </div>

      {/* Orthodontic plan panel - only shown when ortho mode is active */}
      {orthoMode && (
        <div className="bg-white border-2 border-purple-200 rounded-xl">
          <div className="px-5 py-3 border-b border-purple-100 bg-purple-50/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold text-[14px] text-purple-900">Plan Ortodóntico</h3>
                <p className="text-[11px] text-purple-600">Diagnóstico y plan de tratamiento ortodóntico</p>
              </div>
            </div>
            <button className="text-[12px] px-3 py-1.5 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 font-medium">
              <Printer className="w-3 h-3 inline mr-1" /> Exportar plan
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Diagnosis */}
            <div>
              <h4 className="text-[12px] font-semibold text-stone-700 mb-2 uppercase tracking-wide">Diagnóstico</h4>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Clase de maloclusión</label>
                  <select
                    value={orthoPlan.malocclusionClass}
                    onChange={e => setOrthoPlan({...orthoPlan, malocclusionClass: e.target.value})}
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="I">Clase I (Angle)</option>
                    <option value="II-1">Clase II División 1</option>
                    <option value="II-2">Clase II División 2</option>
                    <option value="III">Clase III</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Overjet (mm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={orthoPlan.overjet}
                    onChange={e => setOrthoPlan({...orthoPlan, overjet: e.target.value})}
                    placeholder="ej: 3.5"
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Overbite (mm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={orthoPlan.overbite}
                    onChange={e => setOrthoPlan({...orthoPlan, overbite: e.target.value})}
                    placeholder="ej: 2.0"
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Apiñamiento superior (mm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={orthoPlan.crowdingUpper}
                    onChange={e => setOrthoPlan({...orthoPlan, crowdingUpper: e.target.value})}
                    placeholder="ej: 4.0"
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Apiñamiento inferior (mm)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={orthoPlan.crowdingLower}
                    onChange={e => setOrthoPlan({...orthoPlan, crowdingLower: e.target.value})}
                    placeholder="ej: 2.5"
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Desviación línea media (mm)</label>
                  <input
                    type="text"
                    value={orthoPlan.midlineDeviation}
                    onChange={e => setOrthoPlan({...orthoPlan, midlineDeviation: e.target.value})}
                    placeholder="ej: 1.5 a la derecha"
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Treatment plan */}
            <div>
              <h4 className="text-[12px] font-semibold text-stone-700 mb-2 uppercase tracking-wide">Plan de tratamiento</h4>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Tipo de aparatología</label>
                  <select
                    value={orthoPlan.bracketsType}
                    onChange={e => setOrthoPlan({...orthoPlan, bracketsType: e.target.value})}
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  >
                    <option value="">Seleccionar...</option>
                    <option>Brackets metálicos convencionales</option>
                    <option>Brackets autoligado (Damon)</option>
                    <option>Brackets cerámicos / estéticos</option>
                    <option>Brackets de zafiro</option>
                    <option>Lingual</option>
                    <option>Alineadores transparentes (Invisalign / similar)</option>
                    <option>Aparatología funcional</option>
                    <option>Aparatología ortopédica</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-medium text-stone-600 block mb-1">Duración estimada</label>
                  <select
                    value={orthoPlan.estimatedDuration}
                    onChange={e => setOrthoPlan({...orthoPlan, estimatedDuration: e.target.value})}
                    className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500"
                  >
                    <option value="">Seleccionar...</option>
                    <option>6 - 12 meses</option>
                    <option>12 - 18 meses</option>
                    <option>18 - 24 meses</option>
                    <option>24 - 36 meses</option>
                    <option>+36 meses</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-medium text-stone-600 block mb-1">Tratamiento planificado</label>
                <textarea
                  value={orthoPlan.plannedTreatment}
                  onChange={e => setOrthoPlan({...orthoPlan, plannedTreatment: e.target.value})}
                  placeholder="Ej: Extracción de premolares 14 y 24, alineación con brackets metálicos, fase de finalización con elásticos clase II..."
                  rows={3}
                  className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500 resize-none"
                />
              </div>
            </div>

            {/* General notes */}
            <div>
              <h4 className="text-[12px] font-semibold text-stone-700 mb-2 uppercase tracking-wide">Notas y observaciones generales</h4>
              <textarea
                value={orthoPlan.notes}
                onChange={e => setOrthoPlan({...orthoPlan, notes: e.target.value})}
                placeholder="Hábitos parafuncionales, antecedentes ortodónticos, consideraciones especiales, contraindicaciones..."
                rows={3}
                className="w-full text-[12px] px-2 py-1.5 border border-stone-200 rounded focus:outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
              <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50">
                Limpiar
              </button>
              <button className="text-[12px] px-3 py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Guardar plan ortodóntico
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legend & surface guide */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <h4 className="font-semibold text-[13px] mb-3">Leyenda de estados</h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(stateColors).map(([key, c]) => (
              <div key={key} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded border-2" style={{background: c.fill, borderColor: c.stroke}}></div>
                <span className="text-[12px]">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <h4 className="font-semibold text-[13px] mb-3">Superficies dentales</h4>
          <div className="grid grid-cols-[80px_1fr] gap-x-3 gap-y-1.5 text-[12px]">
            <span className="font-mono font-semibold text-stone-700">V</span><span className="text-stone-600">Vestibular (mejilla / labio)</span>
            <span className="font-mono font-semibold text-stone-700">L / P</span><span className="text-stone-600">Lingual / Palatino</span>
            <span className="font-mono font-semibold text-stone-700">M</span><span className="text-stone-600">Mesial (hacia línea media)</span>
            <span className="font-mono font-semibold text-stone-700">D</span><span className="text-stone-600">Distal (alejado de línea media)</span>
            <span className="font-mono font-semibold text-stone-700">O</span><span className="text-stone-600">Oclusal (posteriores)</span>
            <span className="font-mono font-semibold text-stone-700">I</span><span className="text-stone-600">Incisal (anteriores)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper for displaying tooth type in Spanish
function getToothTypeLabel(type) {
  const labels = {
    central: 'Incisivo central',
    lateral: 'Incisivo lateral',
    canine: 'Canino',
    premolar: 'Premolar',
    molar: 'Molar',
    molar3: 'Tercer molar (cordal)',
    pCentral: 'Incisivo central temporal',
    pLateral: 'Incisivo lateral temporal',
    pCanine: 'Canino temporal',
    pMolar1: 'Primer molar temporal',
    pMolar2: 'Segundo molar temporal',
  };
  return labels[type] || type;
}


// ========== CLINICAL RECORDS ==========
function RecordsView() {
  const [tab, setTab] = useState('soap');

  return (
    <div className="space-y-4">
      <div className="bg-white border border-stone-200 rounded-xl">
        <div className="px-5 py-4 border-b border-stone-100">
          <div className="mb-4">
            <h3 className="font-semibold text-[14px]">Expediente Clínico</h3>
            <p className="text-[12px] text-stone-500">Selecciona un paciente para ver su expediente completo</p>
          </div>
          <div className="flex gap-1 border-b border-stone-100 -mb-4">
            {[
              { id: 'soap', label: 'Notas SOAP', icon: FileText },
              { id: 'xrays', label: 'Rayos X', icon: FileImage },
              { id: 'photos', label: 'Fotos clínicas', icon: Camera },
              { id: 'perio', label: 'Periodontograma', icon: Activity },
              { id: 'meds', label: 'Medicamentos', icon: Pill },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-2 text-[13px] flex items-center gap-1.5 border-b-2 transition ${
                  tab === t.id ? 'border-teal-600 text-teal-700 font-medium' : 'border-transparent text-stone-500 hover:text-stone-700'
                }`}
              >
                <t.icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5">
          {tab === 'soap' && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto mb-3 text-stone-300" />
              <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin notas clínicas</h4>
              <p className="text-[12px] text-stone-500 mb-4">Las notas SOAP aparecerán aquí cuando agregues pacientes</p>
              <button className="text-[12px] px-4 py-2 bg-teal-700 text-white rounded-lg flex items-center gap-1.5 font-medium mx-auto">
                <Plus className="w-3.5 h-3.5" /> Agregar nota SOAP
              </button>
            </div>
          )}

          {tab === 'xrays' && (
            <div className="text-center py-12">
              <FileImage className="w-12 h-12 mx-auto mb-3 text-stone-300" />
              <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin radiografías</h4>
              <p className="text-[12px] text-stone-500 mb-4">Sube radiografías panorámicas, periapicales, bite-wings y más</p>
              <button className="text-[12px] px-4 py-2 bg-teal-700 text-white rounded-lg flex items-center gap-1.5 font-medium mx-auto">
                <Plus className="w-3.5 h-3.5" /> Subir radiografía
              </button>
            </div>
          )}

          {tab === 'photos' && (
            <div className="text-center py-12">
              <Camera className="w-12 h-12 mx-auto mb-3 text-stone-300" />
              <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin fotografías clínicas</h4>
              <p className="text-[12px] text-stone-500 mb-4">Sube fotos intraorales, extraorales, antes/después</p>
              <button className="text-[12px] px-4 py-2 bg-teal-700 text-white rounded-lg flex items-center gap-1.5 font-medium mx-auto">
                <Camera className="w-3.5 h-3.5" /> Subir foto
              </button>
            </div>
          )}

          {tab === 'perio' && (
            <div className="text-center py-12">
              <Activity className="w-12 h-12 mx-auto mb-3 text-stone-300" />
              <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Periodontograma</h4>
              <p className="text-[12px] text-stone-500">Mediciones de bolsas, sangrado, recesión y movilidad por diente</p>
            </div>
          )}

          {tab === 'meds' && (
            <div className="text-center py-12">
              <Pill className="w-12 h-12 mx-auto mb-3 text-stone-300" />
              <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin información de medicamentos</h4>
              <p className="text-[12px] text-stone-500">Las alergias, condiciones médicas y medicamentos del paciente aparecerán aquí</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SoapField({ letter, label, content, color }) {
  const colors = {
    teal: 'bg-teal-100 text-teal-700',
    blue: 'bg-blue-100 text-blue-700',
    amber: 'bg-amber-100 text-amber-700',
    emerald: 'bg-emerald-100 text-emerald-700',
  };
  return (
    <div className="flex gap-3">
      <div className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-[11px] flex-shrink-0 ${colors[color]}`}>{letter}</div>
      <div className="flex-1">
        <div className="text-[11px] font-semibold text-stone-500 mb-0.5">{label}</div>
        <div className="text-[12px] text-stone-700 leading-relaxed">{content}</div>
      </div>
    </div>
  );
}

// ========== MESSAGES ==========
function MessagesView() {
  const [activeChat, setActiveChat] = useState(null);
  const [message, setMessage] = useState('');

  const conversations = [];
  const messages = {};

  const templates = [
    'Confirmación de cita',
    'Recordatorio post-operatorio',
    'Solicitud de revisión Google',
    'Recordatorio de saldo pendiente',
    'Felicitación de cumpleaños',
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden" style={{height: 'calc(100vh - 160px)'}}>
      <div className="flex h-full">
        {/* Conversation list */}
        <div className="w-80 border-r border-stone-200 flex flex-col">
          <div className="px-4 py-3 border-b border-stone-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
              <input type="text" placeholder="Buscar conversación..." className="w-full pl-9 pr-3 py-1.5 text-[12px] bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-teal-500" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="px-4 py-12 text-center">
                <MessageSquare className="w-10 h-10 mx-auto mb-3 text-stone-300" />
                <p className="text-[12px] text-stone-500 mb-1">Sin conversaciones</p>
                <p className="text-[11px] text-stone-400">Agrega pacientes para comenzar a enviar mensajes</p>
              </div>
            ) : (
              conversations.map(c => (
                <button
                  key={c.id}
                  onClick={() => setActiveChat(c.id)}
                  className={`w-full flex items-start gap-3 px-4 py-3 border-b border-stone-100 hover:bg-stone-50 text-left transition ${
                    activeChat === c.id ? 'bg-teal-50/50' : ''
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-700 text-[11px] font-semibold flex items-center justify-center flex-shrink-0">{c.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="text-[13px] font-medium truncate">{c.name}</div>
                      <div className="text-[10px] text-stone-400 flex-shrink-0 ml-2">{c.time}</div>
                    </div>
                    <div className="text-[11px] text-stone-500 truncate">{c.last}</div>
                  </div>
                  {c.unread > 0 && (
                    <span className="w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] font-medium flex items-center justify-center flex-shrink-0">{c.unread}</span>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col items-center justify-center bg-stone-50/30">
          <MessageSquare className="w-16 h-16 mb-4 text-stone-300" />
          <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Centro de mensajes</h4>
          <p className="text-[12px] text-stone-500 max-w-md text-center px-4">Selecciona una conversación de la lista o agrega pacientes para comenzar a comunicarte vía SMS y email.</p>
        </div>
      </div>
    </div>
  );
}

// ========== REMINDERS ==========
function RemindersView() {
  const [activeTab, setActiveTab] = useState('automated');

  // Default reminder rules (templates ready to activate, but no sent history yet)
  const automated = [
    { name: 'Confirmación de cita', when: '48 horas antes', channels: ['SMS', 'Email'], active: true, sent: 0, opened: 0 },
    { name: 'Recordatorio del día', when: '2 horas antes', channels: ['SMS'], active: true, sent: 0, opened: 0 },
    { name: 'Limpieza semestral', when: '6 meses después', channels: ['Email', 'SMS'], active: true, sent: 0, opened: 0 },
    { name: 'Cumpleaños', when: 'En el día', channels: ['Email'], active: false, sent: 0, opened: 0 },
    { name: 'Saldo pendiente', when: '7 días vencido', channels: ['Email', 'SMS'], active: false, sent: 0, opened: 0 },
    { name: 'Recordatorio de tratamiento incompleto', when: '30 días sin completar', channels: ['SMS'], active: false, sent: 0, opened: 0 },
  ];

  const upcoming = [];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Recordatorios este mes" value="0" sub="Sin envíos aún" icon={Bell} accent="teal" />
        <StatCard label="Tasa de apertura" value="—" sub="Sin datos" icon={Eye} accent="teal" />
        <StatCard label="Confirmaciones automáticas" value="—" sub="Sin datos" icon={CheckCircle2} accent="teal" />
        <StatCard label="Reducción de no-shows" value="—" sub="Sin datos comparativos" icon={Zap} accent="teal" />
      </div>

      <div className="bg-white border border-stone-200 rounded-xl">
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex gap-1">
            <button onClick={() => setActiveTab('automated')} className={`text-[13px] px-3 py-1.5 rounded-lg font-medium ${activeTab === 'automated' ? 'bg-teal-50 text-teal-700' : 'text-stone-500 hover:bg-stone-50'}`}>Automatizaciones</button>
            <button onClick={() => setActiveTab('upcoming')} className={`text-[13px] px-3 py-1.5 rounded-lg font-medium ${activeTab === 'upcoming' ? 'bg-teal-50 text-teal-700' : 'text-stone-500 hover:bg-stone-50'}`}>Cola de envío ({upcoming.length})</button>
          </div>
          <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
            <Plus className="w-3.5 h-3.5" /> Nueva regla
          </button>
        </div>

        {activeTab === 'automated' && (
          <div className="divide-y divide-stone-100">
            {automated.map((a, i) => (
              <div key={i} className="px-5 py-4 hover:bg-stone-50 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${a.active ? 'bg-teal-50 text-teal-700' : 'bg-stone-100 text-stone-400'}`}>
                  <Bell className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[13px] font-medium">{a.name}</span>
                    {a.active ? (
                      <span className="text-[10px] px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded font-medium">Activo</span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.5 bg-stone-100 text-stone-500 rounded font-medium">Pausado</span>
                    )}
                  </div>
                  <div className="text-[11px] text-stone-500 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {a.when}</span>
                    <span className="flex items-center gap-1">
                      {a.channels.map((c, ci) => (
                        <span key={ci} className="px-1.5 py-0.5 bg-stone-100 rounded text-[10px] font-medium">{c}</span>
                      ))}
                    </span>
                  </div>
                </div>
                <button className="text-[11px] text-teal-700 font-medium px-3 py-1.5 hover:bg-teal-50 rounded-lg">Editar</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'upcoming' && (
          <div className="px-5 py-12 text-center">
            <Bell className="w-12 h-12 mx-auto mb-3 text-stone-300" />
            <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin recordatorios programados</h4>
            <p className="text-[12px] text-stone-500">Los recordatorios programados aparecerán aquí cuando agendes citas</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ========== CONSENTS ==========
function ConsentsView() {
  const consents = [
    { name: 'Consentimiento General de Tratamiento', signed: 0, pending: 0 },
    { name: 'Consentimiento de Anestesia Local', signed: 0, pending: 0 },
    { name: 'Consentimiento de Extracción', signed: 0, pending: 0 },
    { name: 'Consentimiento de Endodoncia', signed: 0, pending: 0 },
    { name: 'Consentimiento de Cirugía Oral', signed: 0, pending: 0 },
    { name: 'Consentimiento de Ortodoncia', signed: 0, pending: 0 },
    { name: 'Consentimiento de Blanqueamiento', signed: 0, pending: 0 },
    { name: 'Aviso de Privacidad HIPAA', signed: 0, pending: 0 },
  ];
  return (
    <div className="bg-white border border-stone-200 rounded-xl">
      <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-[14px]">Plantillas de consentimiento</h3>
          <p className="text-[12px] text-stone-500">Firma electrónica habilitada · cumple HIPAA</p>
        </div>
        <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
          <Plus className="w-3.5 h-3.5" /> Nueva plantilla
        </button>
      </div>
      <div className="divide-y divide-stone-100">
        {consents.map((c, i) => (
          <div key={i} className="px-5 py-3 hover:bg-stone-50 flex items-center gap-4">
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <FileSignature className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="text-[13px] font-medium">{c.name}</div>
              <div className="text-[11px] text-stone-500">{c.signed} firmados · {c.pending} pendientes</div>
            </div>
            {c.pending > 0 && <span className="text-[11px] px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 font-medium">{c.pending} pendiente(s)</span>}
            <button className="text-[12px] text-teal-700 font-medium">Enviar a paciente</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== INVENTORY ==========
function InventoryView() {
  const items = []; // No inventory items yet

  const categories = ['Todos', 'Anestésicos', 'Restauradores', 'Protección', 'Endodoncia', 'Ortodoncia', 'Cementos'];
  const [activeCategory, setActiveCategory] = useState('Todos');
  const filtered = activeCategory === 'Todos' ? items : items.filter(i => i.category === activeCategory);
  const lowStock = items.filter(i => i.alert).length;
  const totalValue = items.reduce((s, i) => s + i.stock * i.cost, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Productos en inventario" value={items.length} sub={`${categories.length - 1} categorías`} icon={Boxes} accent="teal" />
        <StatCard label="Stock bajo" value={lowStock} sub="requieren reorden" icon={AlertTriangle} accent="rose" />
        <StatCard label="Valor del inventario" value={`$${totalValue.toLocaleString()}`} sub="al costo" icon={DollarSign} accent="teal" />
        <StatCard label="Órdenes pendientes" value="2" sub="$1,240 en pedidos" icon={Package} accent="amber" />
      </div>

      <div className="bg-white border border-stone-200 rounded-xl">
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex gap-1.5 overflow-x-auto">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`text-[12px] px-3 py-1.5 rounded-lg font-medium whitespace-nowrap ${
                  activeCategory === c ? 'bg-teal-50 text-teal-700' : 'text-stone-500 hover:bg-stone-50'
                }`}
              >{c}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50 flex items-center gap-1.5">
              <Download className="w-3 h-3" /> Exportar
            </button>
            <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
              <Plus className="w-3.5 h-3.5" /> Agregar
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Package className="w-12 h-12 mx-auto mb-4 text-stone-300" />
            <h4 className="text-[14px] font-semibold text-stone-700 mb-1">No hay productos en inventario</h4>
            <p className="text-[12px] text-stone-500 mb-4">Agrega tus materiales y suministros para comenzar a controlar el stock</p>
            <button className="text-[12px] px-4 py-2 bg-teal-700 text-white rounded-lg flex items-center gap-1.5 font-medium mx-auto">
              <Plus className="w-3.5 h-3.5" /> Agregar primer producto
            </button>
          </div>
        ) : (
        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr className="text-[11px] text-stone-500 uppercase tracking-wide">
              <th className="text-left px-5 py-2 font-medium">Producto</th>
              <th className="text-left px-5 py-2 font-medium">Categoría</th>
              <th className="text-left px-5 py-2 font-medium">Stock</th>
              <th className="text-left px-5 py-2 font-medium">Mínimo</th>
              <th className="text-left px-5 py-2 font-medium">Proveedor</th>
              <th className="text-right px-5 py-2 font-medium">Costo</th>
              <th className="text-left px-5 py-2 font-medium">Estado</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.map((item, i) => (
              <tr key={i} className="hover:bg-stone-50">
                <td className="px-5 py-3">
                  <div className="text-[13px] font-medium">{item.name}</div>
                </td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{item.category}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-[13px] font-semibold ${item.alert ? 'text-rose-600' : ''}`}>{item.stock}</span>
                    <span className="text-[11px] text-stone-500">{item.unit}</span>
                  </div>
                  <div className="w-20 h-1 bg-stone-100 rounded-full mt-1 overflow-hidden">
                    <div className={`h-full rounded-full ${item.alert ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{width: `${Math.min(100, (item.stock / item.min) * 50)}%`}}></div>
                  </div>
                </td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{item.min}</td>
                <td className="px-5 py-3 text-[12px] text-stone-600">{item.supplier}</td>
                <td className="px-5 py-3 text-[12px] text-right font-medium">${item.cost}</td>
                <td className="px-5 py-3">
                  {item.alert ? (
                    <span className="text-[11px] px-2 py-0.5 rounded border bg-rose-50 text-rose-700 border-rose-200 font-medium flex items-center gap-1 w-fit">
                      <AlertTriangle className="w-2.5 h-2.5" /> Reordenar
                    </span>
                  ) : (
                    <span className="text-[11px] px-2 py-0.5 rounded border bg-emerald-50 text-emerald-700 border-emerald-200 font-medium">Disponible</span>
                  )}
                </td>
                <td className="px-3 py-3">
                  <button className="text-[11px] text-teal-700 font-medium hover:underline">Pedir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
}

// ========== BILLING (Registro de pagos - NO procesamiento) ==========
function BillingView() {
  const [payments, setPayments] = useState([]);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [filterMethod, setFilterMethod] = useState('all');
  const [filterDate, setFilterDate] = useState('thisMonth');

  // New payment form state
  const [newPayment, setNewPayment] = useState({
    patient: '',
    date: new Date().toISOString().slice(0,10),
    amount: '',
    method: 'cash',
    concept: '',
    notes: '',
  });

  const paymentMethods = [
    { id: 'cash',     label: 'Efectivo',          icon: '💵', color: 'emerald' },
    { id: 'card',     label: 'Tarjeta',           icon: '💳', color: 'blue' },
    { id: 'transfer', label: 'Transferencia',     icon: '🏦', color: 'teal' },
    { id: 'check',    label: 'Cheque',            icon: '📝', color: 'amber' },
    { id: 'zelle',    label: 'Zelle / Venmo',     icon: '📱', color: 'purple' },
    { id: 'insurance',label: 'Pago de seguro',    icon: '🛡️', color: 'rose' },
    { id: 'other',    label: 'Otro',              icon: '📋', color: 'stone' },
  ];

  function methodInfo(id) {
    return paymentMethods.find(m => m.id === id) || paymentMethods[0];
  }

  function addPayment() {
    if (!newPayment.patient || !newPayment.amount || !newPayment.concept) {
      alert('Por favor completa paciente, monto y concepto.');
      return;
    }
    const payment = {
      id: Date.now(),
      ...newPayment,
      amount: parseFloat(newPayment.amount),
      registeredAt: new Date().toISOString(),
      registeredBy: 'Dr. Ramírez',
    };
    setPayments([payment, ...payments]);
    setNewPayment({
      patient: '',
      date: new Date().toISOString().slice(0,10),
      amount: '',
      method: 'cash',
      concept: '',
      notes: '',
    });
    setShowAddPayment(false);
  }

  function deletePayment(id) {
    if (confirm('¿Eliminar este registro de pago?')) {
      setPayments(payments.filter(p => p.id !== id));
    }
  }

  // Filter payments
  const filteredPayments = payments.filter(p => {
    if (filterMethod !== 'all' && p.method !== filterMethod) return false;
    // Date filter logic (simple version)
    if (filterDate === 'today') {
      return p.date === new Date().toISOString().slice(0,10);
    }
    return true; // 'thisMonth' or 'all' show all for now
  });

  // Calculate totals by method
  const totalsByMethod = paymentMethods.reduce((acc, m) => {
    acc[m.id] = payments.filter(p => p.method === m.id).reduce((s, p) => s + p.amount, 0);
    return acc;
  }, {});
  const grandTotal = payments.reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-4">
      {/* Info banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-[12px] text-blue-900">
          <strong>Registro de pagos:</strong> Este módulo es solo para llevar control de los pagos recibidos. No procesa cobros ni transacciones — solo registra lo que ya se cobró por separado (efectivo, transferencia, terminal externa, etc.).
        </div>
      </div>

      {/* Totals by payment method */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-[14px]">Resumen de ingresos por forma de pago</h3>
          <select
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
            className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg focus:outline-none focus:border-teal-500"
          >
            <option value="today">Hoy</option>
            <option value="thisMonth">Este mes</option>
            <option value="all">Histórico</option>
          </select>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-gradient-to-br from-teal-600 to-teal-800 text-white rounded-xl p-4">
            <div className="text-[11px] opacity-80 mb-1">Total general</div>
            <div className="text-[24px] font-bold tracking-tight">${grandTotal.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
            <div className="text-[11px] opacity-80 mt-1">{payments.length} pagos registrados</div>
          </div>
          {paymentMethods.slice(0, 3).map(m => (
            <div key={m.id} className="bg-white border border-stone-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className={`w-8 h-8 rounded-lg bg-${m.color}-50 flex items-center justify-center text-[16px]`} style={{
                  background: { emerald:'#d1fae5', blue:'#dbeafe', teal:'#ccfbf1', amber:'#fef3c7', purple:'#ede9fe', rose:'#fee2e2', stone:'#f5f5f4' }[m.color]
                }}>
                  {m.icon}
                </div>
                <span className="text-[10px] text-stone-500">{payments.filter(p => p.method === m.id).length} pagos</span>
              </div>
              <div className="text-[11px] text-stone-500 mb-0.5">{m.label}</div>
              <div className="text-[18px] font-semibold tracking-tight">${(totalsByMethod[m.id] || 0).toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
            </div>
          ))}
        </div>
        {/* Additional payment methods (4-7) in a smaller grid */}
        <div className="grid grid-cols-4 gap-3 mt-3">
          {paymentMethods.slice(3).map(m => (
            <div key={m.id} className="bg-white border border-stone-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[14px]">{m.icon}</span>
                <span className="text-[11px] text-stone-500">{m.label}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] font-semibold">${(totalsByMethod[m.id] || 0).toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
                <span className="text-[10px] text-stone-400">{payments.filter(p => p.method === m.id).length}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payments table */}
      <div className="bg-white border border-stone-200 rounded-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <div>
            <h3 className="font-semibold text-[14px]">Historial de pagos</h3>
            <p className="text-[12px] text-stone-500">{filteredPayments.length} pagos registrados</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={filterMethod}
              onChange={e => setFilterMethod(e.target.value)}
              className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg focus:outline-none focus:border-teal-500"
            >
              <option value="all">Todas las formas</option>
              {paymentMethods.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
            <button
              onClick={() => setShowAddPayment(true)}
              className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium"
            >
              <Plus className="w-3.5 h-3.5" /> Registrar pago
            </button>
          </div>
        </div>

        {/* Add payment form (inline expandable) */}
        {showAddPayment && (
          <div className="px-5 py-4 bg-teal-50/30 border-b border-stone-100">
            <h4 className="font-medium text-[13px] mb-3">Nuevo registro de pago</h4>
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <label className="text-[11px] font-medium text-stone-600 block mb-1">Paciente *</label>
                <input
                  type="text"
                  value={newPayment.patient}
                  onChange={e => setNewPayment({...newPayment, patient: e.target.value})}
                  placeholder="Nombre del paciente"
                  className="w-full text-[12px] px-2.5 py-1.5 border border-stone-200 rounded-md focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-stone-600 block mb-1">Fecha *</label>
                <input
                  type="date"
                  value={newPayment.date}
                  onChange={e => setNewPayment({...newPayment, date: e.target.value})}
                  className="w-full text-[12px] px-2.5 py-1.5 border border-stone-200 rounded-md focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-stone-600 block mb-1">Monto (USD) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={newPayment.amount}
                  onChange={e => setNewPayment({...newPayment, amount: e.target.value})}
                  placeholder="0.00"
                  className="w-full text-[12px] px-2.5 py-1.5 border border-stone-200 rounded-md focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="text-[11px] font-medium text-stone-600 block mb-1.5">Forma de pago *</label>
              <div className="grid grid-cols-7 gap-2">
                {paymentMethods.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setNewPayment({...newPayment, method: m.id})}
                    className={`text-[11px] px-2 py-2 rounded-md border font-medium transition flex flex-col items-center gap-0.5 ${
                      newPayment.method === m.id
                        ? 'bg-teal-50 border-teal-500 text-teal-700'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    <span className="text-[16px]">{m.icon}</span>
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-[11px] font-medium text-stone-600 block mb-1">Concepto *</label>
                <input
                  type="text"
                  value={newPayment.concept}
                  onChange={e => setNewPayment({...newPayment, concept: e.target.value})}
                  placeholder="Ej: Limpieza dental, Corona pieza #16"
                  className="w-full text-[12px] px-2.5 py-1.5 border border-stone-200 rounded-md focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-medium text-stone-600 block mb-1">Notas (opcional)</label>
                <input
                  type="text"
                  value={newPayment.notes}
                  onChange={e => setNewPayment({...newPayment, notes: e.target.value})}
                  placeholder="Folio, referencia, etc."
                  className="w-full text-[12px] px-2.5 py-1.5 border border-stone-200 rounded-md focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowAddPayment(false)} className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50">
                Cancelar
              </button>
              <button onClick={addPayment} className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 font-medium">
                Guardar pago
              </button>
            </div>
          </div>
        )}

        {/* Payments list */}
        {filteredPayments.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <CreditCard className="w-12 h-12 mx-auto mb-4 text-stone-300" />
            <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin pagos registrados</h4>
            <p className="text-[12px] text-stone-500 mb-4">Comienza registrando los pagos recibidos de tus pacientes para llevar el control</p>
            {!showAddPayment && (
              <button onClick={() => setShowAddPayment(true)} className="text-[12px] px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 inline-flex items-center gap-1.5 font-medium">
                <Plus className="w-3.5 h-3.5" /> Registrar primer pago
              </button>
            )}
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr className="text-[11px] text-stone-500 uppercase tracking-wide">
                <th className="text-left px-5 py-2 font-medium">Fecha</th>
                <th className="text-left px-5 py-2 font-medium">Paciente</th>
                <th className="text-left px-5 py-2 font-medium">Concepto</th>
                <th className="text-left px-5 py-2 font-medium">Forma de pago</th>
                <th className="text-left px-5 py-2 font-medium">Notas</th>
                <th className="text-right px-5 py-2 font-medium">Monto</th>
                <th className="px-3 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredPayments.map(p => {
                const m = methodInfo(p.method);
                return (
                  <tr key={p.id} className="hover:bg-stone-50">
                    <td className="px-5 py-3 text-[12px] text-stone-600">{p.date}</td>
                    <td className="px-5 py-3 text-[13px] font-medium">{p.patient}</td>
                    <td className="px-5 py-3 text-[12px] text-stone-700">{p.concept}</td>
                    <td className="px-5 py-3">
                      <span className="text-[11px] px-2 py-0.5 rounded font-medium inline-flex items-center gap-1" style={{
                        background: { emerald:'#d1fae5', blue:'#dbeafe', teal:'#ccfbf1', amber:'#fef3c7', purple:'#ede9fe', rose:'#fee2e2', stone:'#f5f5f4' }[m.color],
                        color: { emerald:'#047857', blue:'#1d4ed8', teal:'#0f766e', amber:'#b45309', purple:'#7e22ce', rose:'#be123c', stone:'#57534e' }[m.color]
                      }}>
                        <span>{m.icon}</span> {m.label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-[12px] text-stone-500 italic">{p.notes || '—'}</td>
                    <td className="px-5 py-3 text-[14px] text-right font-semibold">${p.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
                    <td className="px-3 py-3">
                      <button onClick={() => deletePayment(p.id)} className="p-1 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-stone-50 border-t border-stone-200">
              <tr>
                <td colSpan="5" className="px-5 py-3 text-[13px] font-medium text-right">Total registrado</td>
                <td className="px-5 py-3 text-[16px] font-semibold text-right">${filteredPayments.reduce((s, p) => s + p.amount, 0).toLocaleString('en-US', {minimumFractionDigits: 2})}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  );
}

function ReportsView() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Ingresos del mes" value="$0" sub="Sin datos" icon={DollarSign} accent="teal" />
        <StatCard label="Citas completadas" value="0" sub="Sin datos" icon={CheckCircle2} accent="teal" />
        <StatCard label="Pacientes nuevos" value="0" sub="Sin datos" icon={Users} accent="teal" />
        <StatCard label="Tasa de cancelación" value="—" sub="Sin datos" icon={XCircle} accent="amber" />
      </div>
      <div className="bg-white border border-stone-200 rounded-xl p-12 text-center">
        <BarChart3 className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Sin datos para reportar</h4>
        <p className="text-[12px] text-stone-500">Los reportes y métricas aparecerán cuando comiences a registrar pacientes y procedimientos</p>
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="bg-white border border-stone-200 rounded-xl p-8">
      <h3 className="font-semibold text-[15px] mb-1">Configuración de la clínica</h3>
      <p className="text-[12px] text-stone-500 mb-6">Personaliza la información, doctores, horarios e integraciones</p>
      <div className="grid grid-cols-2 gap-4">
        {[
          {icon: User, label:'Información de la clínica', desc:'Nombre, dirección, contacto'},
          {icon: Stethoscope, label:'Doctores y personal', desc:'Gestionar usuarios y roles'},
          {icon: Clock, label:'Horarios de atención', desc:'Días y horas disponibles'},
          {icon: CreditCard, label:'Pagos e integraciones', desc:'Stripe, Square, seguros'},
          {icon: Bell, label:'Notificaciones', desc:'SMS, email, recordatorios'},
          {icon: ShieldCheck, label:'Seguridad y HIPAA', desc:'2FA, logs de auditoría'},
        ].map((s, i) => (
          <div key={i} className="flex items-start gap-3 p-4 border border-stone-200 rounded-lg hover:border-teal-500 cursor-pointer">
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <s.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[13px] font-medium">{s.label}</div>
              <div className="text-[11px] text-stone-500">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== MODALS ==========
function NewPatientModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [hasInsurance, setHasInsurance] = useState(null);
  const [photo, setPhoto] = useState(null); // base64 string
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const streamRef = React.useRef(null);
  const fileInputRef = React.useRef(null);

  // Start camera
  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (err) {
      alert('No se pudo acceder a la cámara. Verifica los permisos del navegador o usa la opción "Subir desde dispositivo".');
    }
  }

  // Stop camera
  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }

  // Capture photo from video stream
  function capturePhoto() {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const size = Math.min(video.videoWidth, video.videoHeight);
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    // Center-crop to square
    const sx = (video.videoWidth - size) / 2;
    const sy = (video.videoHeight - size) / 2;
    // Mirror the image so it looks natural (selfie)
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, size, size, 0, 0, size, size);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setPhoto(dataUrl);
    stopCamera();
  }

  // Handle file upload
  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target.result);
    reader.readAsDataURL(file);
  }

  function retakePhoto() {
    setPhoto(null);
  }

  function handleClose() {
    stopCamera();
    onClose();
  }

  // Stop camera on unmount
  React.useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 sticky top-0 bg-white z-10">
          <div>
            <h3 className="font-semibold text-[15px]">Registro de paciente nuevo</h3>
            <p className="text-[12px] text-stone-500">Paso {step} de 4</p>
          </div>
          <button onClick={handleClose} className="p-1 hover:bg-stone-100 rounded"><X className="w-4 h-4" /></button>
        </div>
        <div className="px-6 pt-4">
          <div className="flex gap-1 mb-6">
            {[1,2,3,4].map(s => (
              <div key={s} className={`flex-1 h-1 rounded-full ${s <= step ? 'bg-teal-600' : 'bg-stone-200'}`}></div>
            ))}
          </div>
        </div>
        <div className="px-6 pb-6">
          {/* STEP 1 — PHOTO */}
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="font-medium text-[14px]">Foto del paciente</h4>
              <p className="text-[12px] text-stone-500">Toma una foto del paciente — se mostrará como su foto de perfil en el sistema.</p>

              <div className="flex justify-center">
                {!photo && !cameraActive && (
                  <div className="w-full max-w-sm">
                    <div className="aspect-square bg-stone-100 rounded-2xl border-2 border-dashed border-stone-300 flex flex-col items-center justify-center mb-4">
                      <User className="w-16 h-16 text-stone-300 mb-2" />
                      <p className="text-[12px] text-stone-500">Sin foto aún</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={startCamera}
                        className="text-[13px] px-4 py-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 font-medium flex items-center justify-center gap-1.5"
                      >
                        <Camera className="w-4 h-4" /> Tomar foto
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-[13px] px-4 py-2.5 border border-stone-200 rounded-lg hover:bg-stone-50 font-medium flex items-center justify-center gap-1.5"
                      >
                        <Image className="w-4 h-4" /> Subir foto
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full text-[12px] text-stone-500 hover:text-stone-700 mt-3 underline"
                    >
                      Omitir por ahora (agregar foto después)
                    </button>
                  </div>
                )}

                {cameraActive && (
                  <div className="w-full max-w-sm">
                    <div className="aspect-square bg-black rounded-2xl overflow-hidden mb-4 relative">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                        style={{ transform: 'scaleX(-1)' }}
                      />
                      {/* Face frame guide */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-2/3 h-2/3 border-2 border-white/40 rounded-full"></div>
                      </div>
                    </div>
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="text-[13px] px-4 py-2.5 border border-stone-200 rounded-lg hover:bg-stone-50 font-medium"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={capturePhoto}
                        className="text-[13px] px-4 py-2.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 font-medium flex items-center justify-center gap-1.5"
                      >
                        <Camera className="w-4 h-4" /> Capturar
                      </button>
                    </div>
                  </div>
                )}

                {photo && !cameraActive && (
                  <div className="w-full max-w-sm">
                    <div className="aspect-square rounded-2xl overflow-hidden mb-4 border-4 border-teal-500 shadow-lg">
                      <img src={photo} alt="Foto del paciente" className="w-full h-full object-cover" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={retakePhoto}
                        className="text-[13px] px-4 py-2.5 border border-stone-200 rounded-lg hover:bg-stone-50 font-medium flex items-center justify-center gap-1.5"
                      >
                        <Camera className="w-4 h-4" /> Tomar otra
                      </button>
                      <div className="flex items-center justify-center gap-1.5 text-[13px] px-4 py-2.5 bg-emerald-50 text-emerald-700 rounded-lg font-medium">
                        <CheckCircle2 className="w-4 h-4" /> Foto guardada
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 2 — PERSONAL INFO */}
          {step === 2 && (
            <div className="space-y-4">
              <h4 className="font-medium text-[14px]">Información personal</h4>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Nombres" placeholder="Juan Carlos" />
                <Field label="Apellidos" placeholder="García López" />
                <Field label="Fecha de nacimiento" type="date" />
                <Field label="Género" type="select" options={['Masculino', 'Femenino', 'Otro', 'Prefiere no decir']} />
                <Field label="Teléfono" placeholder="+1 (713) 555-0000" />
                <Field label="Email" placeholder="paciente@email.com" />
                <Field label="Dirección" placeholder="Calle, ciudad, estado, ZIP" colSpan={2} />
              </div>
            </div>
          )}

          {/* STEP 3 — MEDICAL HISTORY */}
          {step === 3 && (
            <div className="space-y-4">
              <h4 className="font-medium text-[14px]">Historial médico</h4>
              <Field label="Alergias" type="textarea" placeholder="Liste medicamentos, alimentos u otras alergias" />
              <Field label="Medicamentos actuales" type="textarea" placeholder="Liste todos los medicamentos que toma actualmente" />
              <div className="grid grid-cols-2 gap-3">
                {['Diabetes', 'Hipertensión', 'Problemas cardíacos', 'Asma', 'Embarazo', 'Cáncer'].map(c => (
                  <label key={c} className="flex items-center gap-2 text-[13px]">
                    <input type="checkbox" className="rounded text-teal-600" /> {c}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4 — INSURANCE & CONSENTS */}
          {step === 4 && (
            <div className="space-y-4">
              <h4 className="font-medium text-[14px]">Seguro y consentimientos</h4>

              <div className="border border-stone-200 rounded-lg p-3 bg-stone-50/50">
                <label className="text-[12px] font-medium text-stone-700 block mb-2">¿El paciente tiene seguro dental?</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setHasInsurance(true)}
                    className={`flex-1 text-[13px] px-3 py-2 rounded-lg border font-medium transition ${
                      hasInsurance === true
                        ? 'bg-teal-50 border-teal-500 text-teal-700'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    ✓ Sí, tiene seguro
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasInsurance(false)}
                    className={`flex-1 text-[13px] px-3 py-2 rounded-lg border font-medium transition ${
                      hasInsurance === false
                        ? 'bg-teal-50 border-teal-500 text-teal-700'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                    }`}
                  >
                    Particular (sin seguro)
                  </button>
                </div>
                {hasInsurance === false && (
                  <p className="text-[11px] text-stone-500 mt-2 italic">El paciente pagará directamente por sus tratamientos.</p>
                )}
              </div>

              {hasInsurance === true && (
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Compañía de seguro" placeholder="Delta Dental, MetLife, etc." />
                  <Field label="Número de póliza" placeholder="000-00-0000" />
                  <Field label="Titular de la póliza" placeholder="Nombre completo" />
                  <Field label="Relación con titular" type="select" options={['Mismo', 'Cónyuge', 'Hijo/a', 'Otro']} />
                </div>
              )}

              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="flex items-start gap-2 text-[13px]">
                  <input type="checkbox" className="mt-0.5 rounded text-teal-600" />
                  <span>Acepto el <span className="text-teal-700 font-medium">Aviso de Privacidad HIPAA</span></span>
                </label>
                <label className="flex items-start gap-2 text-[13px]">
                  <input type="checkbox" className="mt-0.5 rounded text-teal-600" />
                  <span>Autorizo el <span className="text-teal-700 font-medium">Tratamiento Dental General</span></span>
                </label>
                <label className="flex items-start gap-2 text-[13px]">
                  <input type="checkbox" className="mt-0.5 rounded text-teal-600" />
                  <span>Acepto recibir <span className="text-teal-700 font-medium">recordatorios por SMS y email</span></span>
                </label>
              </div>
            </div>
          )}
        </div>
        <div className="px-6 py-4 border-t border-stone-100 flex justify-between sticky bottom-0 bg-white">
          <button onClick={() => step > 1 ? setStep(step - 1) : handleClose()} className="text-[13px] px-4 py-2 border border-stone-200 rounded-lg hover:bg-stone-50">
            {step === 1 ? 'Cancelar' : 'Anterior'}
          </button>
          <button onClick={() => step < 4 ? setStep(step + 1) : handleClose()} className="text-[13px] px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 font-medium">
            {step === 4 ? 'Crear paciente' : 'Siguiente'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, type = 'text', placeholder, options, colSpan = 1 }) {
  return (
    <div style={{gridColumn: `span ${colSpan}`}}>
      <label className="text-[12px] font-medium text-stone-700 block mb-1">{label}</label>
      {type === 'textarea' ? (
        <textarea placeholder={placeholder} rows={3} className="w-full text-[13px] px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-teal-500" />
      ) : type === 'select' ? (
        <select className="w-full text-[13px] px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-teal-500">
          <option value="">Seleccionar...</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} className="w-full text-[13px] px-3 py-2 border border-stone-200 rounded-lg focus:outline-none focus:border-teal-500" />
      )}
    </div>
  );
}

function NewApptModal({ onClose, patients }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h3 className="font-semibold text-[15px]">Nueva cita</h3>
          <button onClick={onClose} className="p-1 hover:bg-stone-100 rounded"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-6 space-y-3">
          <Field label="Paciente" type="select" options={patients.map(p => p.name)} />
          <Field label="Doctor" type="select" options={['Dr. Ramírez', 'Dra. Flores']} />
          <Field label="Tipo de procedimiento" type="select" options={['Limpieza', 'Examen + Rayos X', 'Corona', 'Extracción', 'Endodoncia', 'Otro']} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Fecha" type="date" />
            <Field label="Hora" type="time" />
          </div>
          <Field label="Notas" type="textarea" placeholder="Observaciones adicionales..." />
        </div>
        <div className="px-6 py-4 border-t border-stone-100 flex justify-end gap-2">
          <button onClick={onClose} className="text-[13px] px-4 py-2 border border-stone-200 rounded-lg hover:bg-stone-50">Cancelar</button>
          <button onClick={onClose} className="text-[13px] px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 font-medium">Agendar cita</button>
        </div>
      </div>
    </div>
  );
}

function PatientDetailModal({ patient, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview',   label: 'Resumen',           icon: User },
    { id: 'odontogram', label: 'Odontograma',       icon: Activity },
    { id: 'treatments', label: 'Tratamientos',      icon: ClipboardList },
    { id: 'history',    label: 'Historial clínico', icon: FileText },
    { id: 'xrays',      label: 'Rayos X y fotos',   icon: FileImage },
    { id: 'documents',  label: 'Documentos',        icon: FileSignature },
    { id: 'payments',   label: 'Pagos',             icon: CreditCard },
    { id: 'messages',   label: 'Mensajes',          icon: MessageSquare },
  ];

  // Patient photo: if patient has a photo data URL use it; otherwise show initials avatar
  const hasPhoto = patient.photo && patient.photo.startsWith('data:');

  return (
    <div className="fixed inset-0 bg-stone-50 z-50 overflow-y-auto">
      {/* Top bar */}
      <div className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <button onClick={onClose} className="flex items-center gap-1.5 text-[13px] text-stone-600 hover:text-stone-900">
            <ChevronLeft className="w-4 h-4" /> Volver a pacientes
          </button>
          <div className="flex items-center gap-2">
            <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50 flex items-center gap-1.5">
              <Printer className="w-3 h-3" /> Imprimir chart
            </button>
            <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50 flex items-center gap-1.5">
              <Edit className="w-3 h-3" /> Editar
            </button>
            <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
              <Plus className="w-3.5 h-3.5" /> Nueva cita
            </button>
          </div>
        </div>
      </div>

      {/* Patient header card */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="bg-white border border-stone-200 rounded-xl p-5 flex items-center gap-5">
          {/* Avatar / Photo */}
          {hasPhoto ? (
            <img src={patient.photo} alt={patient.name} className="w-24 h-24 rounded-full object-cover border-4 border-teal-100 shadow-sm" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 text-white font-bold flex items-center justify-center text-[28px] border-4 border-teal-100 shadow-sm">
              {patient.name.split(' ').map(n => n[0]).slice(0,2).join('')}
            </div>
          )}

          {/* Main info */}
          <div className="flex-1">
            <div className="flex items-baseline gap-3 mb-1">
              <h2 className="text-[20px] font-bold tracking-tight">{patient.name}</h2>
              <span className="text-[12px] text-stone-500">ID #{patient.id.toString().padStart(5,'0')}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-stone-600">
              <span><strong>{patient.age}</strong> años</span>
              {patient.dob && <span>· Nacido: {patient.dob}</span>}
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {patient.phone}</span>
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {patient.email}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {patient.address}</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <StatusBadge status={patient.status} />
              {patient.insurance && patient.insurance !== 'Sin seguro' && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                  🛡️ {patient.insurance}
                </span>
              )}
              {patient.balance > 0 && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-medium">
                  Saldo: ${patient.balance}
                </span>
              )}
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="border border-stone-200 rounded-lg px-4 py-2">
              <div className="text-[10px] text-stone-500 uppercase tracking-wide">Última visita</div>
              <div className="text-[13px] font-semibold mt-0.5">{patient.lastVisit}</div>
            </div>
            <div className="border border-stone-200 rounded-lg px-4 py-2">
              <div className="text-[10px] text-stone-500 uppercase tracking-wide">Próxima cita</div>
              <div className="text-[13px] font-semibold mt-0.5">{patient.nextAppt}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-4 border-b border-stone-200 bg-white rounded-t-xl px-2 pt-2">
          <div className="flex gap-0.5 overflow-x-auto">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`text-[12px] px-3 py-2 rounded-t-lg font-medium flex items-center gap-1.5 whitespace-nowrap border-b-2 transition ${
                  activeTab === t.id
                    ? 'border-teal-600 text-teal-700 bg-stone-50'
                    : 'border-transparent text-stone-500 hover:text-stone-700 hover:bg-stone-50/50'
                }`}
              >
                <t.icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="bg-white border-x border-b border-stone-200 rounded-b-xl p-6 mb-6">
          {activeTab === 'overview' && <ChartOverview patient={patient} />}
          {activeTab === 'odontogram' && <ChartOdontogram patient={patient} />}
          {activeTab === 'treatments' && <ChartTreatments patient={patient} />}
          {activeTab === 'history' && <ChartHistory patient={patient} />}
          {activeTab === 'xrays' && <ChartXrays patient={patient} />}
          {activeTab === 'documents' && <ChartDocuments patient={patient} />}
          {activeTab === 'payments' && <ChartPayments patient={patient} />}
          {activeTab === 'messages' && <ChartMessages patient={patient} />}
        </div>
      </div>
    </div>
  );
}

// ===== PATIENT CHART TABS =====

function ChartOverview({ patient }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="border border-stone-200 rounded-lg p-4">
        <h4 className="text-[11px] uppercase tracking-wide text-stone-500 mb-3 font-semibold">Datos personales</h4>
        <div className="space-y-2 text-[12px]">
          <div><div className="text-stone-500 text-[10px]">Nombre completo</div><div className="font-medium">{patient.name}</div></div>
          <div><div className="text-stone-500 text-[10px]">Edad</div><div>{patient.age} años</div></div>
          {patient.dob && <div><div className="text-stone-500 text-[10px]">Fecha de nacimiento</div><div>{patient.dob}</div></div>}
          <div><div className="text-stone-500 text-[10px]">Teléfono</div><div>{patient.phone}</div></div>
          <div><div className="text-stone-500 text-[10px]">Email</div><div className="break-all">{patient.email}</div></div>
          <div><div className="text-stone-500 text-[10px]">Dirección</div><div>{patient.address}</div></div>
        </div>
      </div>

      <div className="border border-stone-200 rounded-lg p-4">
        <h4 className="text-[11px] uppercase tracking-wide text-stone-500 mb-3 font-semibold">Historial médico</h4>
        <div className="text-center py-8">
          <FileText className="w-8 h-8 mx-auto mb-2 text-stone-300" />
          <p className="text-[12px] text-stone-500">Agregar información médica del paciente</p>
          <button className="text-[11px] text-teal-700 font-medium mt-2 hover:underline">+ Agregar historial</button>
        </div>
      </div>

      <div className="border border-stone-200 rounded-lg p-4">
        <h4 className="text-[11px] uppercase tracking-wide text-stone-500 mb-3 font-semibold">Información administrativa</h4>
        <div className="space-y-2 text-[12px]">
          <div className="flex justify-between"><span className="text-stone-500">Estado</span><StatusBadge status={patient.status} /></div>
          <div className="flex justify-between"><span className="text-stone-500">Última visita</span><span>{patient.lastVisit}</span></div>
          <div className="flex justify-between"><span className="text-stone-500">Próxima cita</span><span>{patient.nextAppt}</span></div>
          <div className="flex justify-between"><span className="text-stone-500">Seguro</span><span>{patient.insurance}</span></div>
          <div className="flex justify-between"><span className="text-stone-500">Saldo</span><span className={patient.balance > 0 ? 'text-rose-600 font-semibold' : ''}>${patient.balance}</span></div>
        </div>
      </div>
    </div>
  );
}

function ChartOdontogram({ patient }) {
  return (
    <div className="text-center py-12">
      <Activity className="w-12 h-12 mx-auto mb-3 text-stone-300" />
      <h4 className="text-[14px] font-semibold text-stone-700 mb-1">Odontograma de {patient.name.split(' ')[0]}</h4>
      <p className="text-[12px] text-stone-500 mb-4">El odontograma completo del paciente se mostrará aquí</p>
      <p className="text-[11px] text-stone-400 italic">Click en "Odontograma" en el menú principal para acceder al editor completo</p>
    </div>
  );
}

function ChartTreatments({ patient }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[13px] font-semibold">Planes de tratamiento</h4>
        <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
          <Plus className="w-3.5 h-3.5" /> Nuevo plan
        </button>
      </div>
      <div className="text-center py-12 border border-dashed border-stone-200 rounded-lg">
        <ClipboardList className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <p className="text-[13px] font-semibold text-stone-700 mb-1">Sin planes de tratamiento</p>
        <p className="text-[12px] text-stone-500">Crea un plan de tratamiento para {patient.name.split(' ')[0]}</p>
      </div>
    </div>
  );
}

function ChartHistory({ patient }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[13px] font-semibold">Historial clínico — Notas SOAP</h4>
        <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
          <Plus className="w-3.5 h-3.5" /> Nueva nota
        </button>
      </div>
      <div className="text-center py-12 border border-dashed border-stone-200 rounded-lg">
        <FileText className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <p className="text-[13px] font-semibold text-stone-700 mb-1">Sin notas clínicas</p>
        <p className="text-[12px] text-stone-500">Las notas SOAP de cada visita aparecerán aquí</p>
      </div>
    </div>
  );
}

function ChartXrays({ patient }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[13px] font-semibold">Estudios y fotografías</h4>
        <div className="flex gap-2">
          <button className="text-[12px] px-3 py-1.5 border border-stone-200 rounded-lg hover:bg-stone-50 flex items-center gap-1.5">
            <Plus className="w-3 h-3" /> Subir radiografía
          </button>
          <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
            <Camera className="w-3.5 h-3.5" /> Subir foto
          </button>
        </div>
      </div>
      <div className="text-center py-12 border border-dashed border-stone-200 rounded-lg">
        <FileImage className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <p className="text-[13px] font-semibold text-stone-700 mb-1">Sin estudios radiográficos ni fotos</p>
        <p className="text-[12px] text-stone-500">Sube radiografías panorámicas, periapicales, bite-wings y fotografías clínicas</p>
      </div>
    </div>
  );
}

function ChartDocuments({ patient }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[13px] font-semibold">Consentimientos y documentos firmados</h4>
        <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
          <Plus className="w-3.5 h-3.5" /> Enviar consentimiento
        </button>
      </div>
      <div className="text-center py-12 border border-dashed border-stone-200 rounded-lg">
        <FileSignature className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <p className="text-[13px] font-semibold text-stone-700 mb-1">Sin documentos firmados</p>
        <p className="text-[12px] text-stone-500">Consentimientos, autorizaciones y documentos legales aparecerán aquí</p>
      </div>
    </div>
  );
}

function ChartPayments({ patient }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="border border-stone-200 rounded-lg p-3 text-center">
          <div className="text-[10px] text-stone-500 uppercase tracking-wide">Pagado este mes</div>
          <div className="text-[18px] font-semibold text-emerald-700">$0.00</div>
        </div>
        <div className="border border-stone-200 rounded-lg p-3 text-center">
          <div className="text-[10px] text-stone-500 uppercase tracking-wide">Pagado histórico</div>
          <div className="text-[18px] font-semibold">$0.00</div>
        </div>
        <div className="border border-stone-200 rounded-lg p-3 text-center">
          <div className="text-[10px] text-stone-500 uppercase tracking-wide">Saldo pendiente</div>
          <div className={`text-[18px] font-semibold ${patient.balance > 0 ? 'text-rose-600' : ''}`}>${patient.balance}</div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[13px] font-semibold">Historial de pagos</h4>
        <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
          <Plus className="w-3.5 h-3.5" /> Registrar pago
        </button>
      </div>
      <div className="text-center py-12 border border-dashed border-stone-200 rounded-lg">
        <CreditCard className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <p className="text-[13px] font-semibold text-stone-700 mb-1">Sin pagos registrados</p>
        <p className="text-[12px] text-stone-500">Los pagos que registres aparecerán aquí</p>
      </div>
    </div>
  );
}

function ChartMessages({ patient }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[13px] font-semibold">Comunicación con el paciente</h4>
        <button className="text-[12px] px-3 py-1.5 bg-teal-700 text-white rounded-lg hover:bg-teal-800 flex items-center gap-1.5 font-medium">
          <Send className="w-3.5 h-3.5" /> Enviar mensaje
        </button>
      </div>
      <div className="text-center py-12 border border-dashed border-stone-200 rounded-lg">
        <MessageSquare className="w-12 h-12 mx-auto mb-3 text-stone-300" />
        <p className="text-[13px] font-semibold text-stone-700 mb-1">Sin mensajes</p>
        <p className="text-[12px] text-stone-500">SMS, emails y mensajes con {patient.name.split(' ')[0]} aparecerán aquí</p>
      </div>
    </div>
  );
}

function getViewTitle(view) {
  const titles = {
    dashboard: 'Dashboard', schedule: 'Agenda', patients: 'Pacientes',
    treatment: 'Plan de Tratamiento', odontogram: 'Odontograma', records: 'Expediente Clínico',
    messages: 'Mensajes', reminders: 'Recordatorios Automáticos', consents: 'Consentimientos',
    inventory: 'Inventario', billing: 'Registro de Pagos', reports: 'Reportes', settings: 'Configuración',
  };
  return titles[view] || 'DentalPro';
}

function getViewSubtitle(view) {
  const subs = {
    dashboard: 'Resumen del día',
    schedule: 'Gestiona citas y horarios',
    patients: 'Gestión de pacientes',
    treatment: 'Planes de tratamiento por paciente',
    odontogram: 'Diagrama dental interactivo',
    records: 'Expedientes clínicos completos',
    messages: 'Comunicación segura con pacientes',
    reminders: 'Automatizaciones de SMS y email',
    consents: 'Consentimientos firmables digitalmente · cumple HIPAA',
    inventory: 'Control de materiales y suministros',
    billing: 'Control de pagos recibidos por forma de pago',
    reports: 'Métricas y análisis de la clínica',
    settings: 'Configuración del sistema',
  };
  return subs[view] || '';
}

import { useState, useCallback, useRef, useEffect } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const SPORTS = {
  Basketball: {
    icon: "🏀",
    stats: [
      { key: "pts", label: "PTS", color: "#F5A623" },
      { key: "reb", label: "REB", color: "#4A90D9" },
      { key: "ast", label: "AST", color: "#7ED321" },
      { key: "stl", label: "STL", color: "#E056AB" },
      { key: "blk", label: "BLK", color: "#E8553E" },
      { key: "to",  label: "TO",  color: "#9B59B6" },
      { key: "fg",  label: "FGM", color: "#1ABC9C" },
      { key: "ft",  label: "FTM", color: "#F39C12" },
    ],
    positions: ["PG","SG","SF","PF","C"],
  },
  Baseball: {
    icon: "⚾",
    stats: [
      { key: "h",   label: "H",   color: "#F5A623" },
      { key: "r",   label: "R",   color: "#4A90D9" },
      { key: "rbi", label: "RBI", color: "#7ED321" },
      { key: "bb",  label: "BB",  color: "#E056AB" },
      { key: "k",   label: "K",   color: "#E8553E" },
      { key: "hr",  label: "HR",  color: "#9B59B6" },
      { key: "sb",  label: "SB",  color: "#1ABC9C" },
      { key: "e",   label: "E",   color: "#F39C12" },
    ],
    positions: ["P","C","1B","2B","3B","SS","LF","CF","RF","DH"],
  },
  Soccer: {
    icon: "⚽",
    stats: [
      { key: "g",   label: "G",   color: "#F5A623" },
      { key: "a",   label: "A",   color: "#4A90D9" },
      { key: "sh",  label: "SH",  color: "#7ED321" },
      { key: "sog", label: "SOG", color: "#E056AB" },
      { key: "sv",  label: "SV",  color: "#E8553E" },
      { key: "cs",  label: "CS",  color: "#9B59B6" },
      { key: "fc",  label: "FC",  color: "#1ABC9C" },
      { key: "yc",  label: "YC",  color: "#F39C12" },
    ],
    positions: ["GK","CB","LB","RB","CDM","CM","CAM","LW","RW","ST"],
  },
  Volleyball: {
    icon: "🏐",
    stats: [
      { key: "k",   label: "K",   color: "#F5A623" },
      { key: "ace", label: "ACE", color: "#4A90D9" },
      { key: "dig", label: "DIG", color: "#7ED321" },
      { key: "ba",  label: "BA",  color: "#E056AB" },
      { key: "bs",  label: "BS",  color: "#E8553E" },
      { key: "ast", label: "AST", color: "#9B59B6" },
      { key: "se",  label: "SE",  color: "#1ABC9C" },
      { key: "re",  label: "RE",  color: "#F39C12" },
    ],
    positions: ["S","OH","MB","RS","L","DS"],
  },
  Lacrosse: {
    icon: "🥍",
    stats: [
      { key: "g",   label: "G",   color: "#F5A623" },
      { key: "a",   label: "A",   color: "#4A90D9" },
      { key: "sh",  label: "SH",  color: "#7ED321" },
      { key: "gb",  label: "GB",  color: "#E056AB" },
      { key: "to",  label: "TO",  color: "#E8553E" },
      { key: "ct",  label: "CT",  color: "#9B59B6" },
      { key: "sv",  label: "SV",  color: "#1ABC9C" },
      { key: "dc",  label: "DC",  color: "#F39C12" },
    ],
    positions: ["A","M","D","G","LSM","FOGO"],
  },
};

const SAMPLE_ROSTERS = {
  Basketball: [
    { id:"b1", name:"Marcus Johnson",  number:"1",  position:"PG" },
    { id:"b2", name:"Devon Williams",  number:"3",  position:"SG" },
    { id:"b3", name:"Elijah Torres",   number:"5",  position:"SF" },
    { id:"b4", name:"Jaylen Brown",    number:"10", position:"PF" },
    { id:"b5", name:"Amari Davis",     number:"21", position:"C"  },
    { id:"b6", name:"Tyler Reed",      number:"14", position:"SG" },
    { id:"b7", name:"Caleb Martinez",  number:"22", position:"PG" },
    { id:"b8", name:"Zion Harris",     number:"34", position:"SF" },
    { id:"b9", name:"Malik Thompson",  number:"0",  position:"C"  },
    { id:"b10",name:"Isaiah Clark",    number:"11", position:"PF" },
  ],
  Baseball: [
    { id:"bb1", name:"Logan Rivera",    number:"7",  position:"P"  },
    { id:"bb2", name:"Noah Adams",      number:"2",  position:"C"  },
    { id:"bb3", name:"Ethan Walker",    number:"12", position:"1B" },
    { id:"bb4", name:"Carter White",    number:"9",  position:"2B" },
    { id:"bb5", name:"Hunter Green",    number:"18", position:"SS" },
    { id:"bb6", name:"Mason Lee",       number:"24", position:"3B" },
    { id:"bb7", name:"Jackson Scott",   number:"6",  position:"LF" },
    { id:"bb8", name:"Aiden King",      number:"15", position:"CF" },
    { id:"bb9", name:"Ryan Baker",      number:"30", position:"RF" },
    { id:"bb10",name:"Dylan Nelson",    number:"4",  position:"DH" },
  ],
  Soccer: [
    { id:"s1", name:"Carlos Mendez",    number:"1",  position:"GK" },
    { id:"s2", name:"Jordan Price",     number:"5",  position:"CB" },
    { id:"s3", name:"Luca Romano",      number:"3",  position:"LB" },
    { id:"s4", name:"Kai Sullivan",     number:"4",  position:"RB" },
    { id:"s5", name:"Finn Murphy",      number:"8",  position:"CM" },
    { id:"s6", name:"Oscar Flores",     number:"10", position:"CAM"},
    { id:"s7", name:"Diego Castro",     number:"9",  position:"ST" },
    { id:"s8", name:"Mateo Reyes",      number:"7",  position:"LW" },
    { id:"s9", name:"Alex Park",        number:"11", position:"RW" },
    { id:"s10",name:"Renzo Garcia",     number:"6",  position:"CDM"},
  ],
  Volleyball: [
    { id:"v1", name:"Andre Coleman",    number:"2",  position:"S"  },
    { id:"v2", name:"Bryce Mitchell",   number:"7",  position:"OH" },
    { id:"v3", name:"Corey James",      number:"12", position:"MB" },
    { id:"v4", name:"Drew Santos",      number:"18", position:"RS" },
    { id:"v5", name:"Evan Powell",      number:"5",  position:"L"  },
    { id:"v6", name:"Felix Young",      number:"9",  position:"DS" },
    { id:"v7", name:"Gavin Ross",       number:"14", position:"OH" },
    { id:"v8", name:"Hector Cruz",      number:"1",  position:"MB" },
  ],
  Lacrosse: [
    { id:"l1", name:"Blake Turner",     number:"4",  position:"A"  },
    { id:"l2", name:"Cole Bennett",     number:"8",  position:"M"  },
    { id:"l3", name:"Derek Hayes",      number:"13", position:"D"  },
    { id:"l4", name:"Evan Morris",      number:"22", position:"G"  },
    { id:"l5", name:"Finn Carter",      number:"3",  position:"A"  },
    { id:"l6", name:"Grant Wilson",     number:"17", position:"M"  },
    { id:"l7", name:"Henry Brooks",     number:"6",  position:"LSM"},
    { id:"l8", name:"Ivan Reed",        number:"10", position:"FOGO"},
  ],
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const genId = () => Math.random().toString(36).slice(2, 9);

const emptyStats = (sport) =>
  Object.fromEntries(SPORTS[sport].stats.map((s) => [s.key, 0]));

const getPlayerTotals = (playerId, games) => {
  const sport = games[0]?.sport;
  if (!sport) return {};
  const totals = emptyStats(sport);
  games.forEach((g) => {
    const entry = g.homeStats?.[playerId] || g.awayStats?.[playerId];
    if (entry) SPORTS[sport].stats.forEach((s) => { totals[s.key] += (entry[s.key] || 0); });
  });
  return totals;
};

const getPlayerGamesPlayed = (playerId, games) =>
  games.filter((g) => g.homeStats?.[playerId] || g.awayStats?.[playerId]).length;

const exportCSV = (sport, roster, games) => {
  const stats = SPORTS[sport].stats;
  const headers = ["Name","#","Pos","GP", ...stats.map((s) => s.key), ...stats.map((s) => `${s.key}/g`)];
  const rows = roster.map((p) => {
    const gp = getPlayerGamesPlayed(p.id, games.filter(g=>g.sport===sport));
    const tot = getPlayerTotals(p.id, games.filter(g=>g.sport===sport));
    const avgs = stats.map((s) => gp ? (tot[s.key]/gp).toFixed(1) : "0.0");
    return [p.name, p.number, p.position, gp, ...stats.map((s)=>tot[s.key]), ...avgs];
  });
  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = `LBHS_${sport}_Stats.csv`;
  a.click();
};

const exportGameCSV = (sport, game, homeRoster) => {
  const stats = SPORTS[sport].stats;
  const headers = ["Team","Name","#","Pos", ...stats.map((s) => s.key)];
  const homeRows = homeRoster.map((p) => {
    const st = game.homeStats[p.id] || emptyStats(sport);
    return ["Long Beach", p.name, p.number, p.position, ...stats.map((s) => st[s.key])];
  });
  const awayRows = (game.awayRoster || []).map((p) => {
    const st = game.awayStats[p.id] || emptyStats(sport);
    return [game.opponent, p.name, p.number, p.position, ...stats.map((s) => st[s.key])];
  });
  const csv = [headers, ...homeRows, ...awayRows].map((r) => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = `LBHS_${sport}_vs_${game.opponent.replace(/\s+/g,"_")}.csv`;
  a.click();
};

// ─── TOAST ────────────────────────────────────────────────────────────────────

function useToast() {
  const [toasts, setToasts] = useState([]);
  const show = useCallback((msg, type = "success") => {
    const id = genId();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);
  return { toasts, show };
}

function ToastContainer({ toasts }) {
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:10 }}>
      {toasts.map((t) => (
        <div key={t.id} style={{
          background: t.type==="error" ? "#E8553E" : t.type==="warning" ? "#F5A623" : "#1ABC9C",
          color:"#fff", padding:"10px 18px", borderRadius:8, fontFamily:"'Barlow Condensed',sans-serif",
          fontSize:15, fontWeight:700, letterSpacing:"0.5px", boxShadow:"0 4px 20px rgba(0,0,0,0.4)",
          animation:"slideIn 0.2s ease",
        }}>{t.msg}</div>
      ))}
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

function Modal({ title, onClose, children, wide }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.75)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{
        background:"#0D1B2E", border:"1px solid #1E3A5F", borderRadius:12,
        width: wide ? "min(900px,95vw)" : "min(520px,95vw)", maxHeight:"90vh",
        overflow:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.7)",
      }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"18px 24px", borderBottom:"1px solid #1E3A5F" }}>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:800, color:"#F5A623", letterSpacing:1 }}>{title}</span>
          <button onClick={onClose} style={{ background:"none", border:"none", color:"#8BA7C4", cursor:"pointer", fontSize:22, lineHeight:1 }}>✕</button>
        </div>
        <div style={{ padding:24 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── CONFIRM DIALOG ───────────────────────────────────────────────────────────

function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.75)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#0D1B2E", border:"1px solid #E8553E", borderRadius:12, padding:32, maxWidth:400, textAlign:"center" }}>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:18, color:"#CBD5E1", marginBottom:24 }}>{message}</div>
        <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
          <button onClick={onConfirm} style={{ ...btnStyle, background:"#E8553E" }}>Delete</button>
          <button onClick={onCancel}  style={{ ...btnStyle, background:"#1E3A5F" }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

const btnStyle = { fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:14, letterSpacing:1, color:"#fff", border:"none", borderRadius:6, padding:"8px 18px", cursor:"pointer" };

// ─── INPUT ────────────────────────────────────────────────────────────────────

function Input({ value, onChange, placeholder, style }) {
  return (
    <input value={value} onChange={onChange} placeholder={placeholder}
      style={{ background:"#071428", border:"1px solid #1E3A5F", borderRadius:6, color:"#E2EAF4", padding:"9px 13px",
        fontFamily:"'Barlow',sans-serif", fontSize:14, outline:"none", width:"100%", boxSizing:"border-box", ...style }} />
  );
}

function Select({ value, onChange, children, style }) {
  return (
    <select value={value} onChange={onChange}
      style={{ background:"#071428", border:"1px solid #1E3A5F", borderRadius:6, color:"#E2EAF4", padding:"9px 13px",
        fontFamily:"'Barlow',sans-serif", fontSize:14, outline:"none", width:"100%", boxSizing:"border-box", ...style }}>
      {children}
    </select>
  );
}

// ─── SCORE DISPLAY ────────────────────────────────────────────────────────────

function ScoreBoard({ homeScore, awayScore, opponent, onChangeHome, onChangeAway }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:16, background:"#071428", border:"1px solid #1E3A5F", borderRadius:10, padding:"12px 20px" }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, fontWeight:700, color:"#F5A623", letterSpacing:2 }}>LB MARINES</div>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
          <button onClick={() => onChangeHome(-1)} style={{ ...btnStyle, background:"#1E3A5F", padding:"2px 8px", fontSize:18 }}>−</button>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:48, fontWeight:900, color:"#fff", minWidth:60, textAlign:"center" }}>{homeScore}</span>
          <button onClick={() => onChangeHome(1)}  style={{ ...btnStyle, background:"#F5A623",  padding:"2px 8px", fontSize:18 }}>+</button>
        </div>
      </div>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:900, color:"#3B5998" }}>VS</div>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, fontWeight:700, color:"#8BA7C4", letterSpacing:2 }}>{opponent.toUpperCase()}</div>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
          <button onClick={() => onChangeAway(-1)} style={{ ...btnStyle, background:"#1E3A5F", padding:"2px 8px", fontSize:18 }}>−</button>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:48, fontWeight:900, color:"#fff", minWidth:60, textAlign:"center" }}>{awayScore}</span>
          <button onClick={() => onChangeAway(1)}  style={{ ...btnStyle, background:"#4A90D9",  padding:"2px 8px", fontSize:18 }}>+</button>
        </div>
      </div>
    </div>
  );
}

// ─── HOME SCREEN ─────────────────────────────────────────────────────────────

function HomeScreen({ sport, roster, games, onStartGame, onExportSeason, onGoRoster, setPage }) {
  const sportGames = games.filter((g) => g.sport === sport);
  const stats = SPORTS[sport].stats;
  const firstStat = stats[0];

  const leaderboard = roster.map((p) => {
    const gp = getPlayerGamesPlayed(p.id, sportGames);
    const tot = getPlayerTotals(p.id, sportGames);
    return { ...p, gp, val: tot[firstStat.key] || 0 };
  }).sort((a, b) => b.val - a.val).slice(0, 5);

  const leading = leaderboard[0];

  return (
    <div>
      {/* Summary Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:32 }}>
        {[
          { label:"PLAYERS ON ROSTER", value: roster.length, icon:"👤", color:"#4A90D9" },
          { label:"GAMES RECORDED",    value: sportGames.length, icon:"📋", color:"#F5A623" },
          { label:`LEADING ${firstStat.label}`, value: leading ? `${leading.name.split(" ")[1]} — ${leading.val}` : "—", icon:"⭐", color:"#1ABC9C" },
        ].map((c) => (
          <div key={c.label} style={{ background:"#0D1B2E", border:`1px solid ${c.color}33`, borderRadius:12, padding:"20px 24px", borderLeft:`4px solid ${c.color}` }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:11, fontWeight:700, color:"#8BA7C4", letterSpacing:2, marginBottom:8 }}>{c.label}</div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:800, color:"#fff" }}>{c.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        {/* Leaderboard */}
        <div style={{ background:"#0D1B2E", border:"1px solid #1E3A5F", borderRadius:12, padding:24 }}>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:800, color:"#F5A623", letterSpacing:2, marginBottom:16 }}>TOP 5 — {firstStat.label}</div>
          {leaderboard.length === 0 ? (
            <div style={{ color:"#8BA7C4", fontFamily:"'Barlow',sans-serif", fontSize:14 }}>No stats yet. Start a game!</div>
          ) : leaderboard.map((p, i) => (
            <div key={p.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom: i < leaderboard.length-1 ? "1px solid #1E3A5F" : "none" }}>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:22, color: i===0 ? "#F5A623" : "#3B5998", minWidth:28 }}>#{i+1}</span>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, color:"#E2EAF4", flex:1 }}>{p.name}</span>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:800, color: firstStat.color }}>{p.val}</span>
            </div>
          ))}
        </div>

        {/* Actions + Recent Games */}
        <div>
          <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:24 }}>
            <button onClick={onStartGame} style={{ ...btnStyle, background:"#F5A623", color:"#0A1628", fontSize:16, padding:"14px 20px", borderRadius:8, letterSpacing:1.5 }}>▶ START NEW GAME</button>
            <button onClick={onExportSeason} style={{ ...btnStyle, background:"#1E3A5F", fontSize:14, padding:"12px 20px", borderRadius:8 }}>⬇ EXPORT SEASON CSV</button>
            <button onClick={onGoRoster} style={{ ...btnStyle, background:"#0D1B2E", border:"1px solid #1E3A5F", fontSize:14, padding:"12px 20px", borderRadius:8 }}>👤 MANAGE ROSTER</button>
          </div>

          {sportGames.length > 0 && (
            <div style={{ background:"#0D1B2E", border:"1px solid #1E3A5F", borderRadius:12, padding:20 }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, fontWeight:800, color:"#F5A623", letterSpacing:2, marginBottom:12 }}>RECENT GAMES</div>
              {sportGames.slice(-4).reverse().map((g) => (
                <div key={g.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"1px solid #1E3A5F" }}>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", color:"#E2EAF4", fontSize:15 }}>vs {g.opponent}</span>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:800, color: g.homeScore > g.awayScore ? "#1ABC9C" : g.homeScore < g.awayScore ? "#E8553E" : "#F5A623" }}>
                    {g.homeScore}–{g.awayScore}
                  </span>
                  <span style={{ fontFamily:"'Barlow',sans-serif", fontSize:11, color:"#8BA7C4" }}>{g.date}</span>
                </div>
              ))}
              <button onClick={() => setPage("stats")} style={{ ...btnStyle, background:"none", color:"#4A90D9", fontSize:13, padding:"8px 0", marginTop:8 }}>View all →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ROSTER ───────────────────────────────────────────────────────────────────

function RosterScreen({ sport, roster, setRoster, games, toast }) {
  const [search, setSearch] = useState("");
  const [editPlayer, setEditPlayer] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [sortKey, setSortKey] = useState("number");
  const [form, setForm] = useState({ name:"", number:"", position: SPORTS[sport].positions[0] });

  const sportGames = games.filter((g) => g.sport === sport);
  const stats = SPORTS[sport].stats.slice(0, 3);

  const filtered = roster
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.number.includes(search))
    .sort((a, b) => {
      if (sortKey === "number") return parseInt(a.number) - parseInt(b.number);
      return a.name.localeCompare(b.name);
    });

  const addPlayer = () => {
    if (!form.name.trim()) return;
    setRoster((r) => [...r, { id: genId(), ...form }]);
    setForm({ name:"", number:"", position: SPORTS[sport].positions[0] });
    setShowAdd(false);
    toast("Player added!");
  };

  const saveEdit = () => {
    setRoster((r) => r.map((p) => p.id === editPlayer.id ? editPlayer : p));
    setEditPlayer(null);
    toast("Player updated!");
  };

  const deletePlayer = (id) => {
    setRoster((r) => r.filter((p) => p.id !== id));
    setConfirmDelete(null);
    toast("Player removed.", "warning");
  };

  return (
    <div>
      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search players..." style={{ maxWidth:260 }} />
        <Select value={sortKey} onChange={(e) => setSortKey(e.target.value)} style={{ maxWidth:160 }}>
          <option value="number">Sort by Number</option>
          <option value="name">Sort by Name</option>
        </Select>
        <button onClick={() => setShowAdd(true)} style={{ ...btnStyle, background:"#F5A623", color:"#0A1628", marginLeft:"auto" }}>+ ADD PLAYER</button>
      </div>

      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontFamily:"'Barlow',sans-serif" }}>
          <thead>
            <tr style={{ background:"#071428" }}>
              {["#","Name","Pos","GP",...stats.map(s=>s.label+" Avg"),""].map((h,i) => (
                <th key={i} style={{ padding:"10px 12px", textAlign: i===1 ? "left" : "center", fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, fontWeight:700, color:"#F5A623", letterSpacing:2, borderBottom:"2px solid #1E3A5F" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => {
              const gp = getPlayerGamesPlayed(p.id, sportGames);
              const tot = getPlayerTotals(p.id, sportGames);
              return (
                <tr key={p.id} style={{ background: i%2===0 ? "#0D1B2E" : "#071428", transition:"background 0.15s" }}>
                  <td style={{ padding:"10px 12px", textAlign:"center", fontFamily:"'Barlow Condensed',sans-serif", fontSize:18, fontWeight:700, color:"#F5A623" }}>{p.number}</td>
                  <td style={{ padding:"10px 12px", color:"#E2EAF4", fontWeight:500 }}>{p.name}</td>
                  <td style={{ padding:"10px 12px", textAlign:"center", color:"#8BA7C4", fontSize:13 }}>{p.position}</td>
                  <td style={{ padding:"10px 12px", textAlign:"center", color:"#E2EAF4" }}>{gp}</td>
                  {stats.map((s) => (
                    <td key={s.key} style={{ padding:"10px 12px", textAlign:"center", color: s.color, fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:700 }}>
                      {gp ? (tot[s.key]/gp).toFixed(1) : "–"}
                    </td>
                  ))}
                  <td style={{ padding:"10px 12px", textAlign:"center" }}>
                    <button onClick={() => setEditPlayer({...p})} style={{ ...btnStyle, background:"#1E3A5F", padding:"5px 12px", marginRight:6, fontSize:12 }}>Edit</button>
                    <button onClick={() => setConfirmDelete(p.id)} style={{ ...btnStyle, background:"#E8553E22", color:"#E8553E", border:"1px solid #E8553E", padding:"5px 12px", fontSize:12 }}>Del</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <Modal title="ADD PLAYER" onClose={() => setShowAdd(false)}>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Input value={form.name} onChange={(e) => setForm({...form, name:e.target.value})} placeholder="Full Name" />
            <Input value={form.number} onChange={(e) => setForm({...form, number:e.target.value})} placeholder="Jersey Number" />
            <Select value={form.position} onChange={(e) => setForm({...form, position:e.target.value})}>
              {SPORTS[sport].positions.map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
            <button onClick={addPlayer} style={{ ...btnStyle, background:"#F5A623", color:"#0A1628", padding:"12px", fontSize:16, marginTop:8 }}>ADD PLAYER</button>
          </div>
        </Modal>
      )}

      {editPlayer && (
        <Modal title="EDIT PLAYER" onClose={() => setEditPlayer(null)}>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Input value={editPlayer.name} onChange={(e) => setEditPlayer({...editPlayer, name:e.target.value})} placeholder="Full Name" />
            <Input value={editPlayer.number} onChange={(e) => setEditPlayer({...editPlayer, number:e.target.value})} placeholder="Jersey #" />
            <Select value={editPlayer.position} onChange={(e) => setEditPlayer({...editPlayer, position:e.target.value})}>
              {SPORTS[sport].positions.map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
            <button onClick={saveEdit} style={{ ...btnStyle, background:"#F5A623", color:"#0A1628", padding:"12px", fontSize:16, marginTop:8 }}>SAVE CHANGES</button>
          </div>
        </Modal>
      )}

      {confirmDelete && (
        <ConfirmDialog
          message="Delete this player from the roster?"
          onConfirm={() => deletePlayer(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
        />
      )}
    </div>
  );
}

// ─── NEW GAME MODAL ───────────────────────────────────────────────────────────

function NewGameModal({ sport, roster, onStart, onClose }) {
  const [opponent, setOpponent] = useState("");
  const [awayRoster, setAwayRoster] = useState([{ id:genId(), name:"", number:"", position: SPORTS[sport].positions[0] }]);

  const addAwayPlayer = () => setAwayRoster((r) => [...r, { id:genId(), name:"", number:"", position: SPORTS[sport].positions[0] }]);
  const removeAwayPlayer = (id) => setAwayRoster((r) => r.filter((p) => p.id !== id));
  const updateAway = (id, field, val) => setAwayRoster((r) => r.map((p) => p.id===id ? {...p,[field]:val} : p));

  const start = () => {
    if (!opponent.trim()) return;
    const homeStats = Object.fromEntries(roster.map((p) => [p.id, emptyStats(sport)]));
    const awayStats = Object.fromEntries(awayRoster.filter(p=>p.name.trim()).map((p) => [p.id, emptyStats(sport)]));
    onStart({
      id: genId(), sport, opponent: opponent.trim(),
      date: new Date().toLocaleDateString(),
      homeScore: 0, awayScore: 0,
      homeStats, awayStats,
      awayRoster: awayRoster.filter(p=>p.name.trim()),
      log: [],
    });
  };

  return (
    <Modal title="NEW GAME" onClose={onClose} wide>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        <div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, color:"#F5A623", letterSpacing:2, marginBottom:12, fontSize:14 }}>GAME DETAILS</div>
          <Input value={opponent} onChange={(e) => setOpponent(e.target.value)} placeholder="Opponent School Name" />
          <div style={{ marginTop:20 }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, color:"#8BA7C4", fontSize:12, letterSpacing:2, marginBottom:8 }}>LB MARINES ROSTER PREVIEW</div>
            {roster.map((p) => (
              <div key={p.id} style={{ display:"flex", gap:10, padding:"6px 0", borderBottom:"1px solid #1E3A5F", fontFamily:"'Barlow',sans-serif", fontSize:13, color:"#CBD5E1" }}>
                <span style={{ color:"#F5A623", fontWeight:700, minWidth:28 }}>#{p.number}</span>
                <span style={{ flex:1 }}>{p.name}</span>
                <span style={{ color:"#8BA7C4" }}>{p.position}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, color:"#8BA7C4", letterSpacing:2, marginBottom:12, fontSize:14 }}>OPPONENT PLAYERS (OPTIONAL)</div>
          {awayRoster.map((p, i) => (
            <div key={p.id} style={{ display:"flex", gap:8, marginBottom:8, alignItems:"center" }}>
              <Input value={p.name}     onChange={(e)=>updateAway(p.id,"name",e.target.value)}     placeholder="Name"    style={{ flex:2 }} />
              <Input value={p.number}   onChange={(e)=>updateAway(p.id,"number",e.target.value)}   placeholder="#"       style={{ flex:"0 0 50px" }} />
              <Select value={p.position} onChange={(e)=>updateAway(p.id,"position",e.target.value)} style={{ flex:1 }}>
                {SPORTS[sport].positions.map((pos) => <option key={pos} value={pos}>{pos}</option>)}
              </Select>
              {awayRoster.length > 1 && (
                <button onClick={() => removeAwayPlayer(p.id)} style={{ ...btnStyle, background:"#E8553E22", color:"#E8553E", padding:"6px 10px" }}>✕</button>
              )}
            </div>
          ))}
          <button onClick={addAwayPlayer} style={{ ...btnStyle, background:"#1E3A5F", marginTop:4, fontSize:13 }}>+ Add Player</button>
        </div>
      </div>
      <div style={{ marginTop:24, display:"flex", justifyContent:"flex-end" }}>
        <button onClick={start} style={{ ...btnStyle, background:"#F5A623", color:"#0A1628", fontSize:18, padding:"14px 40px", letterSpacing:2 }}>▶ START GAME</button>
      </div>
    </Modal>
  );
}

// ─── LIVE GAME ────────────────────────────────────────────────────────────────

function LiveGameScreen({ game, setGame, sport, homeRoster, onEndGame, toast }) {
  const [activeTeam, setActiveTeam] = useState("home");
  const logRef = useRef(null);
  const stats = SPORTS[sport].stats;

  const players = activeTeam === "home" ? homeRoster : (game.awayRoster || []);

  const addStat = useCallback((playerId, statKey, playerName, isHome) => {
    setGame((g) => {
      const side = isHome ? "homeStats" : "awayStats";
      const newStats = { ...g[side], [playerId]: { ...g[side][playerId], [statKey]: (g[side][playerId]?.[statKey] || 0) + 1 } };
      const statLabel = stats.find(s=>s.key===statKey)?.label || statKey;
      const logEntry = { id:genId(), player:playerName, stat:statLabel, team: isHome ? "LB Marines" : g.opponent, time: new Date().toLocaleTimeString() };
      return { ...g, [side]: newStats, log: [...(g.log||[]), logEntry] };
    });
  }, [stats, setGame]);

  const removeStat = useCallback((playerId, statKey, isHome) => {
    setGame((g) => {
      const side = isHome ? "homeStats" : "awayStats";
      const cur = g[side][playerId]?.[statKey] || 0;
      if (cur <= 0) return g;
      const newStats = { ...g[side], [playerId]: { ...g[side][playerId], [statKey]: cur - 1 } };
      return { ...g, [side]: newStats };
    });
  }, [setGame]);

  const undo = useCallback(() => {
    setGame((g) => {
      const log = g.log || [];
      if (log.length === 0) return g;
      const last = log[log.length - 1];
      const statKey = stats.find(s=>s.label===last.stat)?.key;
      const isHome = last.team === "LB Marines";
      if (!statKey) return { ...g, log: log.slice(0,-1) };
      const side = isHome ? "homeStats" : "awayStats";
      const playerId = Object.keys(g[side]).find(id => {
        const p = homeRoster.find(x=>x.id===id) || (g.awayRoster||[]).find(x=>x.id===id);
        return p?.name === last.player;
      });
      if (!playerId) return { ...g, log: log.slice(0,-1) };
      const cur = g[side][playerId]?.[statKey] || 0;
      const newStats = { ...g[side], [playerId]: { ...g[side][playerId], [statKey]: Math.max(0, cur-1) } };
      return { ...g, [side]: newStats, log: log.slice(0,-1) };
    });
    toast("Undo successful!", "warning");
  }, [stats, homeRoster, setGame, toast]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [game.log]);

  const isHome = activeTeam === "home";

  return (
    <div>
      {/* Header bar */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:16, alignItems:"center", marginBottom:20 }}>
        <ScoreBoard
          homeScore={game.homeScore} awayScore={game.awayScore} opponent={game.opponent}
          onChangeHome={(d) => setGame((g) => ({ ...g, homeScore: Math.max(0, g.homeScore+d) }))}
          onChangeAway={(d) => setGame((g) => ({ ...g, awayScore: Math.max(0, g.awayScore+d) }))}
        />
        <div style={{ display:"flex", gap:10, marginLeft:"auto" }}>
          <button onClick={undo} style={{ ...btnStyle, background:"#1E3A5F", fontSize:14, padding:"10px 18px" }}>↩ UNDO</button>
          <button onClick={onEndGame} style={{ ...btnStyle, background:"#E8553E", fontSize:14, padding:"10px 18px" }}>⏹ END GAME</button>
        </div>
      </div>

      {/* Team Tabs */}
      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        {[["home","⚡ LB MARINES"],["away",`🎯 ${game.opponent.toUpperCase()}`]].map(([t,label]) => (
          <button key={t} onClick={() => setActiveTeam(t)} style={{
            ...btnStyle, padding:"10px 24px", fontSize:14, letterSpacing:1.5,
            background: activeTeam===t ? (t==="home" ? "#F5A623" : "#4A90D9") : "#1E3A5F",
            color: activeTeam===t && t==="home" ? "#0A1628" : "#fff",
            borderBottom: activeTeam===t ? "3px solid #fff" : "3px solid transparent",
          }}>{label}</button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20 }}>
        {/* Player cards */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {players.map((p) => {
            const st = isHome ? game.homeStats[p.id] : game.awayStats[p.id];
            if (!st) return null;
            return (
              <div key={p.id} style={{ background:"#0D1B2E", border:`1px solid ${isHome ? "#F5A62333" : "#4A90D933"}`, borderRadius:12, padding:16 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:900, color: isHome ? "#F5A623" : "#4A90D9", minWidth:48 }}>#{p.number}</span>
                  <div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:18, fontWeight:800, color:"#E2EAF4" }}>{p.name}</div>
                    <div style={{ fontFamily:"'Barlow',sans-serif", fontSize:12, color:"#8BA7C4" }}>{p.position}</div>
                  </div>
                  <div style={{ display:"flex", gap:16, marginLeft:"auto" }}>
                    {stats.slice(0,3).map((s) => (
                      <div key={s.key} style={{ textAlign:"center" }}>
                        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:9, color:s.color, letterSpacing:1 }}>{s.label}</div>
                        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:900, color:"#fff" }}>{st[s.key]||0}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {stats.map((s) => (
                    <div key={s.key} style={{ display:"flex", alignItems:"center", gap:0 }}>
                      <button
                        onClick={() => removeStat(p.id, s.key, isHome)}
                        style={{ background:"#071428", border:`1px solid ${s.color}66`, color:"#8BA7C4", borderRadius:"6px 0 0 6px", padding:"7px 9px", cursor:"pointer", fontSize:12, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700 }}>−</button>
                      <button
                        onClick={() => addStat(p.id, s.key, p.name, isHome)}
                        style={{ background:`${s.color}22`, border:`1px solid ${s.color}`, borderLeft:"none", color:"#fff", borderRadius:"0 6px 6px 0", padding:"7px 14px", cursor:"pointer", fontSize:13, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, letterSpacing:0.5 }}>{s.label}</button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Play log */}
        <div style={{ background:"#0D1B2E", border:"1px solid #1E3A5F", borderRadius:12, padding:16 }}>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, color:"#F5A623", letterSpacing:2, fontSize:14, marginBottom:12 }}>PLAY LOG</div>
          <div ref={logRef} style={{ height:500, overflowY:"auto", display:"flex", flexDirection:"column", gap:6 }}>
            {(game.log||[]).length === 0 ? (
              <div style={{ color:"#8BA7C4", fontFamily:"'Barlow',sans-serif", fontSize:13, padding:8 }}>No plays yet…</div>
            ) : [...(game.log||[])].reverse().map((entry, i) => (
              <div key={entry.id} style={{ padding:"8px 10px", background: i===0 ? "#F5A62311" : "#071428", borderRadius:6, border:"1px solid #1E3A5F" }}>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:15, fontWeight:700, color:"#E2EAF4" }}>{entry.player}</div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:2 }}>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:13, color:"#F5A623", fontWeight:800 }}>+1 {entry.stat}</span>
                  <span style={{ fontFamily:"'Barlow',sans-serif", fontSize:11, color:"#8BA7C4" }}>{entry.time}</span>
                </div>
                <div style={{ fontFamily:"'Barlow',sans-serif", fontSize:11, color:"#8BA7C4" }}>{entry.team}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STATS PAGE ───────────────────────────────────────────────────────────────

function StatsScreen({ sport, roster, games, onExportSeason }) {
  const sportGames = games.filter((g) => g.sport === sport);
  const stats = SPORTS[sport].stats;
  const [sortStat, setSortStat] = useState(stats[0].key);
  const [sortDir, setSortDir] = useState("desc");

  const rows = roster.map((p) => {
    const gp = getPlayerGamesPlayed(p.id, sportGames);
    const tot = getPlayerTotals(p.id, sportGames);
    return { ...p, gp, tot };
  }).sort((a, b) => {
    const av = a.tot[sortStat]||0, bv = b.tot[sortStat]||0;
    return sortDir==="desc" ? bv-av : av-bv;
  });

  const toggleSort = (key) => {
    if (sortStat===key) setSortDir(d => d==="desc"?"asc":"desc");
    else { setSortStat(key); setSortDir("desc"); }
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, color:"#F5A623", letterSpacing:2, fontSize:16 }}>SEASON TOTALS & AVERAGES</div>
        <button onClick={onExportSeason} style={{ ...btnStyle, background:"#1E3A5F", fontSize:13 }}>⬇ EXPORT CSV</button>
      </div>

      <div style={{ overflowX:"auto", marginBottom:40 }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontFamily:"'Barlow',sans-serif" }}>
          <thead>
            <tr style={{ background:"#071428" }}>
              <th style={{ ...thStyle, textAlign:"left" }}>Player</th>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Pos</th>
              <th style={thStyle}>GP</th>
              {stats.map((s) => (
                <th key={s.key+"t"} onClick={() => toggleSort(s.key)}
                  style={{ ...thStyle, color: sortStat===s.key ? s.color : "#F5A623", cursor:"pointer" }}>
                  {s.label} {sortStat===s.key ? (sortDir==="desc"?"↓":"↑") : ""}
                </th>
              ))}
              {stats.map((s) => (
                <th key={s.key+"a"} style={{ ...thStyle, color:"#8BA7C4" }}>{s.label}/G</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={p.id} style={{ background: i%2===0 ? "#0D1B2E" : "#071428" }}>
                <td style={{ padding:"10px 12px", color:"#E2EAF4", fontWeight:500 }}>{p.name}</td>
                <td style={{ padding:"10px 12px", textAlign:"center", fontFamily:"'Barlow Condensed',sans-serif", fontSize:17, fontWeight:700, color:"#F5A623" }}>{p.number}</td>
                <td style={{ padding:"10px 12px", textAlign:"center", color:"#8BA7C4", fontSize:13 }}>{p.position}</td>
                <td style={{ padding:"10px 12px", textAlign:"center", color:"#E2EAF4" }}>{p.gp}</td>
                {stats.map((s) => (
                  <td key={s.key+"t"} style={{ padding:"10px 12px", textAlign:"center", fontFamily:"'Barlow Condensed',sans-serif", fontSize:17, fontWeight:700, color: s.color }}>{p.tot[s.key]||0}</td>
                ))}
                {stats.map((s) => (
                  <td key={s.key+"a"} style={{ padding:"10px 12px", textAlign:"center", fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, color:"#8BA7C4" }}>
                    {p.gp ? (p.tot[s.key]/p.gp).toFixed(1) : "–"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Game History */}
      {sportGames.length > 0 && (
        <div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, color:"#F5A623", letterSpacing:2, fontSize:16, marginBottom:16 }}>GAME HISTORY</div>
          {sportGames.slice().reverse().map((g) => (
            <div key={g.id} style={{ background:"#0D1B2E", border:"1px solid #1E3A5F", borderRadius:12, padding:20, marginBottom:20 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:800, color:"#E2EAF4" }}>vs {g.opponent}</span>
                  <span style={{ fontFamily:"'Barlow',sans-serif", fontSize:12, color:"#8BA7C4", marginLeft:12 }}>{g.date}</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:900, color: g.homeScore > g.awayScore ? "#1ABC9C" : g.homeScore < g.awayScore ? "#E8553E" : "#F5A623" }}>
                    {g.homeScore}–{g.awayScore}
                  </span>
                  <button onClick={() => exportGameCSV(sport, g, roster)} style={{ ...btnStyle, background:"#1E3A5F", fontSize:12 }}>⬇ CSV</button>
                </div>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontFamily:"'Barlow',sans-serif", fontSize:13 }}>
                  <thead>
                    <tr style={{ background:"#071428" }}>
                      <th style={{ ...thStyle, textAlign:"left", fontSize:11 }}>Player</th>
                      {stats.map((s) => <th key={s.key} style={{ ...thStyle, color: s.color, fontSize:11 }}>{s.label}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {roster.map((p) => {
                      const st = g.homeStats?.[p.id];
                      if (!st) return null;
                      return (
                        <tr key={p.id}>
                          <td style={{ padding:"6px 10px", color:"#CBD5E1" }}>{p.name}</td>
                          {stats.map((s) => <td key={s.key} style={{ padding:"6px 10px", textAlign:"center", color: s.color, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700 }}>{st[s.key]||0}</td>)}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const thStyle = { padding:"10px 12px", textAlign:"center", fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, fontWeight:700, color:"#F5A623", letterSpacing:2, borderBottom:"2px solid #1E3A5F" };

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [sport, setSport] = useState("Basketball");
  const [rosters, setRosters] = useState(SAMPLE_ROSTERS);
  const [games, setGames] = useState(() => {
    try { return JSON.parse(localStorage.getItem("lb_games") || "[]"); } catch { return []; }
  });
  const [liveGame, setLiveGame] = useState(() => {
    try { return JSON.parse(localStorage.getItem("lb_live") || "null"); } catch { return null; }
  });
  const [page, setPage] = useState("home");
  const [showNewGame, setShowNewGame] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const { toasts, show: toast } = useToast();

  const roster = rosters[sport];
  const setRoster = (fn) => setRosters((r) => ({ ...r, [sport]: typeof fn === "function" ? fn(r[sport]) : fn }));

  useEffect(() => {
    try { localStorage.setItem("lb_games", JSON.stringify(games)); } catch {}
  }, [games]);

  useEffect(() => {
    try { localStorage.setItem("lb_live", JSON.stringify(liveGame)); } catch {}
  }, [liveGame]);

  const startGame = (game) => {
    setLiveGame(game);
    setShowNewGame(false);
    setPage("live");
    toast("Game started! Good luck Marines! 🏆");
  };

  const endGame = () => {
    if (!liveGame) return;
    setGames((g) => [...g, liveGame]);
    setLiveGame(null);
    setPage("stats");
    toast("Game saved to season history!");
  };

  const handleSportChange = (s) => {
    setSport(s);
    if (page === "live") setPage("home");
  };

  const navItems = [
    { key:"home",   label:"HOME"   },
    { key:"roster", label:"ROSTER" },
    { key:"stats",  label:"STATS"  },
    ...(liveGame ? [{ key:"live", label:"LIVE ●", live:true }] : []),
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin:0; padding:0; }
        body { background:#071428; color:#E2EAF4; }
        ::-webkit-scrollbar { width:6px; height:6px; }
        ::-webkit-scrollbar-track { background:#071428; }
        ::-webkit-scrollbar-thumb { background:#1E3A5F; border-radius:3px; }
        @keyframes slideIn { from { transform:translateX(100%); opacity:0; } to { transform:translateX(0); opacity:1; } }
        button:hover { filter: brightness(1.12); }
        tr:hover td { background: #0F2440 !important; }
      `}</style>

      <div style={{ minHeight:"100vh", background:"#071428", display:"flex", flexDirection:"column" }}>
        {/* Header */}
        <header style={{
          background:"#0D1B2E", borderBottom:"2px solid #F5A623",
          padding:"0 24px", display:"flex", alignItems:"center", gap:0, height:64, flexShrink:0,
        }}>
          {/* Logo */}
          <div style={{ display:"flex", alignItems:"center", gap:12, marginRight:32 }}>
            <div style={{ width:44, height:44, background:"#F5A623", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:18, color:"#0A1628" }}>LB</div>
            <div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:18, color:"#fff", letterSpacing:2, lineHeight:1 }}>LONG BEACH</div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:12, color:"#F5A623", letterSpacing:4, lineHeight:1 }}>MARINES</div>
            </div>
          </div>

          {/* Sport Selector */}
          <div style={{ display:"flex", gap:4, marginRight:32 }}>
            {Object.keys(SPORTS).map((s) => (
              <button key={s} onClick={() => handleSportChange(s)}
                style={{ ...btnStyle, background: sport===s ? "#F5A62322" : "none", color: sport===s ? "#F5A623" : "#8BA7C4", border: sport===s ? "1px solid #F5A62366" : "1px solid transparent", fontSize:13, padding:"6px 12px", letterSpacing:0.5 }}>
                {SPORTS[s].icon} {s}
              </button>
            ))}
          </div>

          {/* Nav */}
          <nav style={{ display:"flex", gap:0, marginLeft:"auto" }}>
            {navItems.map((n) => (
              <button key={n.key} onClick={() => setPage(n.key)}
                style={{ ...btnStyle, background:"none", color: page===n.key ? (n.live ? "#E8553E" : "#F5A623") : "#8BA7C4",
                  borderBottom: page===n.key ? `2px solid ${n.live ? "#E8553E" : "#F5A623"}` : "2px solid transparent",
                  borderRadius:0, padding:"0 18px", height:64, fontSize:14, letterSpacing:1.5,
                  animation: n.live ? "pulse 1.5s infinite" : "none" }}>
                {n.label}
              </button>
            ))}
          </nav>

          <button onClick={() => setFullscreen((f) => !f)} style={{ ...btnStyle, background:"none", color:"#8BA7C4", marginLeft:12, fontSize:18 }}>{fullscreen ? "⊠" : "⊞"}</button>
        </header>

        {/* Page Title */}
        <div style={{ background:"#0A1628", borderBottom:"1px solid #1E3A5F", padding:"12px 24px", display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:24, color:"#fff", letterSpacing:2 }}>
            {SPORTS[sport].icon} {sport.toUpperCase()}
          </span>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:14, color:"#F5A623", letterSpacing:3 }}>
            / {page === "home" ? "HOME" : page === "roster" ? "ROSTER" : page === "stats" ? "STATS" : "LIVE GAME"}
          </span>
          {liveGame && page !== "live" && (
            <button onClick={() => setPage("live")} style={{ ...btnStyle, background:"#E8553E", fontSize:12, padding:"5px 14px", marginLeft:"auto", animation:"none" }}>
              ● LIVE: vs {liveGame.opponent}
            </button>
          )}
        </div>

        {/* Main Content */}
        <main style={{ flex:1, padding:24, maxWidth:1400, width:"100%", margin:"0 auto" }}>
          {page === "home" && (
            <HomeScreen
              sport={sport} roster={roster} games={games}
              onStartGame={() => setShowNewGame(true)}
              onExportSeason={() => { exportCSV(sport, roster, games); toast("CSV exported!"); }}
              onGoRoster={() => setPage("roster")}
              setPage={setPage}
            />
          )}
          {page === "roster" && (
            <RosterScreen sport={sport} roster={roster} setRoster={setRoster} games={games} toast={toast} />
          )}
          {page === "stats" && (
            <StatsScreen
              sport={sport} roster={roster} games={games}
              onExportSeason={() => { exportCSV(sport, roster, games); toast("CSV exported!"); }}
            />
          )}
          {page === "live" && liveGame && (
            <LiveGameScreen
              game={liveGame} setGame={setLiveGame} sport={sport}
              homeRoster={roster} onEndGame={endGame} toast={toast}
            />
          )}
          {page === "live" && !liveGame && (
            <div style={{ textAlign:"center", paddingTop:80 }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:24, color:"#8BA7C4" }}>No live game in progress.</div>
              <button onClick={() => setShowNewGame(true)} style={{ ...btnStyle, background:"#F5A623", color:"#0A1628", fontSize:18, padding:"14px 40px", marginTop:24, letterSpacing:2 }}>▶ START NEW GAME</button>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer style={{ background:"#0D1B2E", borderTop:"1px solid #1E3A5F", padding:"12px 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, color:"#3B5998", letterSpacing:2 }}>LONG BEACH MARINES ATHLETICS</span>
          <span style={{ fontFamily:"'Barlow',sans-serif", fontSize:11, color:"#3B5998" }}>All data stored locally. No connection required.</span>
        </footer>
      </div>

      {showNewGame && (
        <NewGameModal sport={sport} roster={roster} onStart={startGame} onClose={() => setShowNewGame(false)} />
      )}

      <ToastContainer toasts={toasts} />
    </>
  );
}

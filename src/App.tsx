import { useMemo, useState } from 'react';
import { customers, loginCreds, matchPool, type Customer, type MatchProfile, type YesNoMaybe } from './data';

type Session = {
  username: string;
};

type ToastState = {
  title: string;
  message: string;
  kind: 'success' | 'info';
};

function yearsFromDOB(dob: string) {
  const birth = new Date(dob);
  const diff = Date.now() - birth.getTime();
  return Math.max(18, Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25)));
}

function labelForScore(score: number) {
  if (score >= 82) return 'High Potential Match';
  if (score >= 68) return 'Strong Match';
  if (score >= 52) return 'Good Match';
  return 'Low Match';
}

function scoreBadgeClass(score: number) {
  if (score >= 82) return 'badge badge--success';
  if (score >= 68) return 'badge badge--warm';
  if (score >= 52) return 'badge badge--neutral';
  return 'badge badge--muted';
}

function comparePreference(a: YesNoMaybe, b: YesNoMaybe) {
  if (a === b) return 1;
  if (a === 'Maybe' || b === 'Maybe') return 0.5;
  return 0;
}

function scoreMaleCustomer(customer: Customer, profile: MatchProfile) {
  let score = 0;
  const reasons: string[] = [];

  if (profile.age < customer.age) {
    score += 18;
    reasons.push('Younger age fit');
  }
  if (profile.incomeLpa <= customer.incomeLpa) {
    score += 12;
    reasons.push('Income range aligns');
  }
  if (profile.heightCm <= customer.heightCm) {
    score += 10;
    reasons.push('Height preference aligns');
  }
  if (profile.wantKids === customer.wantKids) {
    score += 18;
    reasons.push('Children preference matches');
  } else if (profile.wantKids === 'Maybe' || customer.wantKids === 'Maybe') {
    score += 8;
    reasons.push('Flexible children preference');
  }
  if (profile.openToRelocate === customer.openToRelocate) {
    score += 6;
  }
  if (profile.openToPets === customer.openToPets) {
    score += 6;
  }
  if (customer.city === profile.city) {
    score += 8;
    reasons.push('Same city');
  }
  if (customer.religion === profile.religion) score += 6;
  if (customer.community === profile.community) score += 6;

  const langOverlap = profile.languagesKnown.filter((lang) => customer.languagesKnown.includes(lang)).length;
  score += Math.min(10, langOverlap * 4);

  return { score: Math.min(100, score), reasons };
}

function scoreFemaleCustomer(customer: Customer, profile: MatchProfile) {
  let score = 0;
  const reasons: string[] = [];

  const ageGap = Math.abs(profile.age - customer.age);
  score += Math.max(0, 16 - ageGap * 2);
  if (ageGap <= 4) reasons.push('Age range feels balanced');

  const incomeRatio = profile.incomeLpa / Math.max(1, customer.incomeLpa);
  if (incomeRatio >= 0.9) {
    score += 16;
    reasons.push('Income stability is strong');
  } else if (incomeRatio >= 0.7) {
    score += 10;
  } else {
    score += 4;
  }

  if (profile.professionPreference.toLowerCase().includes('compatibility')) score += 6;
  if (customer.openToRelocate === profile.openToRelocate) {
    score += 10;
    reasons.push('Relocation preference aligns');
  } else if (customer.openToRelocate === 'Maybe' || profile.openToRelocate === 'Maybe') {
    score += 5;
  }

  if (customer.wantKids === profile.wantKids) {
    score += 16;
    reasons.push('Future plans align');
  } else if (customer.wantKids === 'Maybe' || profile.wantKids === 'Maybe') {
    score += 8;
  }

  if (customer.openToPets === profile.openToPets) score += 6;
  if (customer.religion === profile.religion) score += 6;
  if (customer.community === profile.community) score += 6;

  const langOverlap = profile.languagesKnown.filter((lang) => customer.languagesKnown.includes(lang)).length;
  score += Math.min(8, langOverlap * 3);

  return { score: Math.min(100, score), reasons };
}

function scoreProfile(customer: Customer, profile: MatchProfile) {
  const result = customer.gender === 'Male'
    ? scoreMaleCustomer(customer, profile)
    : scoreFemaleCustomer(customer, profile);

  const label = labelForScore(result.score);
  const reasons = result.reasons.length
    ? result.reasons
    : ['Overall profile fit looks reasonable'];

  return {
    ...profile,
    matchScore: result.score,
    scoreLabel: label,
    scoreReasons: reasons,
  };
}

function generateIntro(customer: Customer, profile: MatchProfile) {
  const mutual = [];
  if (customer.city === profile.city) mutual.push(customer.city);
  if (customer.wantKids === profile.wantKids) mutual.push('shared future plans');
  if (customer.openToRelocate === profile.openToRelocate) mutual.push('relocation flexibility');
  if (customer.openToPets === profile.openToPets) mutual.push('pet preference');

  const sharedText = mutual.length ? `We noticed alignment on ${mutual.join(', ')}.` : 'Their profile shows practical compatibility points.';
  return `Hi ${profile.firstName},\n\nWe would love to introduce you to ${customer.firstName} ${customer.lastName}. ${sharedText} They are ${customer.age} and currently based in ${customer.city}, working as a ${customer.designation} at ${customer.currentCompany}.\n\nIf you are open, we can share more details and arrange a next step.\n\nWarmly,\nTeam The Date Crew`;
}

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [username, setUsername] = useState('matchmaker@tdc');
  const [password, setPassword] = useState('TDC@1234');
  const [activeCustomerId, setActiveCustomerId] = useState(customers[0].id);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [toast, setToast] = useState<ToastState | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);

  const activeCustomer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];

  const scoredMatches = useMemo(() => {
    const source = activeCustomer.gender === 'Male' ? matchPool.Female : matchPool.Male;
    return source
      .map((profile) => scoreProfile(activeCustomer, profile))
      .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0));
  }, [activeCustomer]);

  const filteredCustomers = useMemo(() => {
    const q = search.toLowerCase().trim();
    return customers.filter((customer) => {
      const matchesText =
        !q ||
        `${customer.firstName} ${customer.lastName} ${customer.city} ${customer.maritalStatus} ${customer.statusTag} ${customer.currentCompany}`
          .toLowerCase()
          .includes(q);

      const matchesStatus = status === 'All' || customer.statusTag === status;
      return matchesText && matchesStatus;
    });
  }, [search, status]);

  const selectedMatch = selectedMatchId
    ? scoredMatches.find((match) => match.id === selectedMatchId) ?? null
    : null;

  const showToast = (title: string, message: string, kind: ToastState['kind'] = 'success') => {
    setToast({ title, message, kind });
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (username === loginCreds.username && password === loginCreds.password) {
      setSession({ username });
      showToast('Login successful', 'Welcome back to the matchmaker dashboard.');
      return;
    }
    showToast('Login failed', 'Use the sample credentials shown in the login panel.', 'info');
  };

  const handleSendMatch = (match: MatchProfile) => {
    setSelectedMatchId(match.id);
    showToast('Match sent', `${match.firstName} ${match.lastName} has been queued for a mock intro email.`);
    setNotesDraft((prev) => prev || `Intro prepared for ${match.firstName} ${match.lastName}`);
    setTimeout(() => {
      const message = generateIntro(activeCustomer, match);
      console.log(message);
    }, 0);
  };

  const handleSaveNote = () => {
    if (!notesDraft.trim()) return;
    showToast('Note saved', 'The note was added to the customer timeline.');
    setNotesDraft('');
  };

  if (!session) {
    return (
      <div className="auth-shell">
        <div className="auth-card">
          <div>
            <p className="eyebrow">The Date Crew</p>
            <h1>Matchmaker Dashboard MVP</h1>
            <p className="muted">
              Internal tool for profile review, matchmaking, and quick intro generation.
            </p>
          </div>

          <form className="form" onSubmit={handleLogin}>
            <label>
              Username
              <input value={username} onChange={(e) => setUsername(e.target.value)} />
            </label>
            <label>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            <button className="primary-btn" type="submit">Login</button>
          </form>

          <div className="sample-box">
            <strong>Sample credentials</strong>
            <p>Username: {loginCreds.username}</p>
            <p>Password: {loginCreds.password}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">TDC Internal</p>
          <h2>Customers</h2>
        </div>

        <div className="stack">
          <input
            placeholder="Search name, city, status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>New</option>
            <option>Profile Ready</option>
            <option>Searching</option>
            <option>Shortlisted</option>
            <option>Intro Sent</option>
            <option>Call Scheduled</option>
          </select>
        </div>

        <div className="customer-list">
          {filteredCustomers.map((customer) => (
            <button
              key={customer.id}
              className={`customer-row ${activeCustomer.id === customer.id ? 'active' : ''}`}
              onClick={() => setActiveCustomerId(customer.id)}
            >
              <div>
                <strong>{customer.firstName} {customer.lastName}</strong>
                <p>{customer.age} • {customer.city} • {customer.maritalStatus}</p>
              </div>
              <span className="tag">{customer.statusTag}</span>
            </button>
          ))}
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Logged in as {session.username}</p>
            <h1>Matchmaker Dashboard</h1>
          </div>
          <div className="topbar-actions">
            <button className="secondary-btn" onClick={() => showToast('Research note', 'Added matchmaking fields like community, profession preference, and relocation to reflect Indian matrimony usage.', 'info')}>
              Research note
            </button>
            <button className="secondary-btn" onClick={() => setSession(null)}>Logout</button>
          </div>
        </header>

        <section className="grid">
          <div className="panel profile-panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Detailed Profile</p>
                <h2>{activeCustomer.firstName} {activeCustomer.lastName}</h2>
              </div>
              <span className={`tag tag--${activeCustomer.statusTag.toLowerCase().replace(/\s+/g, '-')}`}>{activeCustomer.statusTag}</span>
            </div>

            <div className="profile-grid">
              <ProfileField label="Gender" value={activeCustomer.gender} />
              <ProfileField label="DOB / Age" value={`${activeCustomer.dob} (${activeCustomer.age})`} />
              <ProfileField label="Location" value={`${activeCustomer.city}, ${activeCustomer.country}`} />
              <ProfileField label="Height" value={`${activeCustomer.heightCm} cm`} />
              <ProfileField label="Contact" value={`${activeCustomer.email} • ${activeCustomer.phone}`} />
              <ProfileField label="Education" value={`${activeCustomer.undergraduateCollege} • ${activeCustomer.degree}`} />
              <ProfileField label="Income" value={`₹${activeCustomer.incomeLpa} LPA`} />
              <ProfileField label="Work" value={`${activeCustomer.currentCompany} • ${activeCustomer.designation}`} />
              <ProfileField label="Marital Status" value={activeCustomer.maritalStatus} />
              <ProfileField label="Languages" value={activeCustomer.languagesKnown.join(', ')} />
              <ProfileField label="Siblings" value={String(activeCustomer.siblings)} />
              <ProfileField label="Religion / Caste" value={`${activeCustomer.religion} • ${activeCustomer.caste}`} />
              <ProfileField label="Community" value={activeCustomer.community} />
              <ProfileField label="Want Kids" value={activeCustomer.wantKids} />
              <ProfileField label="Open to Relocate" value={activeCustomer.openToRelocate} />
              <ProfileField label="Open to Pets" value={activeCustomer.openToPets} />
              <ProfileField label="Profession Preference" value={activeCustomer.professionPreference} />
              <ProfileField label="Family Type" value={activeCustomer.familyType} />
            </div>

            <div className="notes">
              <h3>Quick Notes</h3>
              <div className="notes-list">
                {activeCustomer.notes.map((note) => <div key={note} className="note-chip">{note}</div>)}
              </div>
              <div className="notes-input">
                <input
                  placeholder="Add a meeting or call note..."
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                />
                <button className="primary-btn" onClick={handleSaveNote}>Save Note</button>
              </div>
            </div>
          </div>

          <div className="panel matches-panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Suggested Matches</p>
                <h2>Ranked pool for {activeCustomer.firstName}</h2>
              </div>
              <span className="pill">{scoredMatches.length} profiles</span>
            </div>

            <div className="match-list">
              {scoredMatches.slice(0, 12).map((match) => (
                <div key={match.id} className="match-card">
                  <div className="match-card__top">
                    <div>
                      <strong>{match.firstName} {match.lastName}</strong>
                      <p>{match.age} • {match.city} • {match.designation}</p>
                    </div>
                    <span className={scoreBadgeClass(match.matchScore ?? 0)}>
                      {match.scoreLabel} • {match.matchScore}
                    </span>
                  </div>

                  <div className="match-meta">
                    <span>Income: ₹{match.incomeLpa} LPA</span>
                    <span>Kids: {match.wantKids}</span>
                    <span>Relocate: {match.openToRelocate}</span>
                    <span>Pets: {match.openToPets}</span>
                  </div>

                  <ul className="reason-list">
                    {(match.scoreReasons ?? []).slice(0, 3).map((reason) => <li key={reason}>{reason}</li>)}
                  </ul>

                  <div className="actions">
                    <button className="secondary-btn" onClick={() => setSelectedMatchId(match.id)}>View Intro</button>
                    <button className="primary-btn" onClick={() => handleSendMatch(match)}>Send Match</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {selectedMatch && (
        <div className="modal-backdrop" onClick={() => setSelectedMatchId(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="panel-head">
              <div>
                <p className="eyebrow">Mock Intro Email</p>
                <h2>{selectedMatch.firstName} {selectedMatch.lastName}</h2>
              </div>
              <button className="secondary-btn" onClick={() => setSelectedMatchId(null)}>Close</button>
            </div>
            <pre>{generateIntro(activeCustomer, selectedMatch)}</pre>
            <div className="actions">
              <button className="primary-btn" onClick={() => handleSendMatch(selectedMatch)}>Send Match</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast toast--${toast.kind}`}>
          <strong>{toast.title}</strong>
          <p>{toast.message}</p>
        </div>
      )}
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="field">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;

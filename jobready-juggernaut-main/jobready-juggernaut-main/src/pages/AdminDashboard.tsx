import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getUserActivity } from "@/data/userActivity";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface UserSummary {
  email: string;
  name: string;
  activity: {
    lastActivity?: string;
    totalSessions?: number;
    averageScore?: number;
    aptitudeScore?: number;
    codingScore?: number;
    interviewScore?: number;
    readinessScore?: number;
    aptitudeTests?: number;
    codingChallenges?: number;
    interviewsCompleted?: number;
  };
  loginTime: string;
}

const AdminDashboard = () => {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [shortlisted, setShortlisted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchUserData = () => {
      const items: UserSummary[] = [];
      const userKeys = new Set<string>();

      // Collect emails stored in localStorage either in user objects or per-user activity
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)!;
        try {
          if (key === 'user') {
            const userObj = JSON.parse(localStorage.getItem('user') || '{}');
            if (userObj?.email) userKeys.add(userObj.email);
          } else if (key.startsWith('userActivity:')) {
            userKeys.add(key.replace('userActivity:', ''));
          } else if (key.startsWith('user:')) {
            const val = JSON.parse(localStorage.getItem(key) || '{}');
            if (val?.email) userKeys.add(val.email);
          }
        } catch (e) {
          // ignore malformed entries
        }
      }

      userKeys.forEach(email => {
        try {
          // Get user data (global "user" object may be present for currently signed-in user)
          const userData = JSON.parse(localStorage.getItem('user') || '{}');
          // Per-user activity stored under userActivity:<email>
          const activityKey = `userActivity:${email}`;
          const activityData = JSON.parse(localStorage.getItem(activityKey) || '{}');

          const aptitudeScore = (activityData?.aptitudeAvg ?? activityData?.aptitudeTests ?? activityData?.averageScore) || 0;
          const codingScore = (activityData?.codingAvg ?? activityData?.codingChallenges ?? activityData?.averageScore) || 0;
          const interviewScore = (activityData?.interviewAvg ?? activityData?.interviewsCompleted ?? activityData?.averageScore) || 0;

          const readinessScore = Math.round(
            (Number(aptitudeScore) * 0.3) +
            (Number(codingScore) * 0.3) +
            (Number(interviewScore) * 0.4)
          );

          items.push({
            email: email,
            name: (userData?.email === email ? userData.name : email.split('@')[0]) || email.split('@')[0],
            loginTime: (userData?.email === email ? userData.loginTime : undefined) || 'Unknown',
            activity: {
              lastActivity: activityData?.lastActivity || 'No activity',
              totalSessions: activityData?.totalSessions || 0,
              averageScore: activityData?.averageScore || 0,
              aptitudeScore: Math.round(Number(aptitudeScore)) || 0,
              codingScore: Math.round(Number(codingScore)) || 0,
              interviewScore: Math.round(Number(interviewScore)) || 0,
              readinessScore: readinessScore,
              aptitudeTests: activityData?.aptitudeTests || 0,
              codingChallenges: activityData?.codingChallenges || 0,
              interviewsCompleted: activityData?.interviewsCompleted || 0
            }
          });
        } catch (e) {
          console.error('Error parsing user data for admin list:', e);
        }
      });

      setUsers(items);
      setLoading(false);
    };

    fetchUserData();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchUserData, 30000);

    // Listen for storage events so admin page updates when other tabs write to localStorage
    const onStorage = (e: StorageEvent) => {
      if (!e.key) return;
      if (e.key.startsWith('userActivity:') || e.key.startsWith('activitySessions') || e.key === 'shortlistedUsers' || e.key === 'user') {
        fetchUserData();
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('shortlistedUsers');
    if (stored) setShortlisted(JSON.parse(stored));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin');
    window.location.href = '/login';
  };

  const toggleShortlist = (email: string) => {
    const next = { ...shortlisted, [email]: !shortlisted[email] };
    setShortlisted(next);
    localStorage.setItem('shortlistedUsers', JSON.stringify(next));
  };

  const exportShortlistCSV = () => {
    const rows = users.filter(u => shortlisted[u.email]).map(u => ({ name: u.name, email: u.email, readiness: u.activity.readinessScore || 0 }));
    if (rows.length === 0) {
      toast.info('No shortlisted users to export');
      return;
    }
    const csv = ["Name,Email,Readiness"].concat(rows.map(r => `"${r.name}","${r.email}","${r.readiness}"`)).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shortlisted-users.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const suggestToCompanyPDF = async () => {
    const rows = users.filter(u => shortlisted[u.email]).map(u => u);
    if (rows.length === 0) {
      toast.info('No shortlisted users to suggest');
      return;
    }
    try {
      const { jsPDF } = (await import('jspdf')) as any;
      const doc = new jsPDF({ unit: 'pt', format: 'letter' });
      const left = 40;
      let top = 40;
      doc.setFontSize(14);
      doc.text('Shortlisted Candidates', left, top);
      top += 24;
      doc.setFontSize(11);
      rows.forEach((r, idx) => {
        const line = `${idx + 1}. ${r.name} <${r.email}> — Readiness: ${r.activity.readinessScore || 0}% — Sessions: ${r.activity.totalSessions || 0}`;
        const lines = doc.splitTextToSize(line, 520);
        doc.text(lines, left, top);
        top += (lines.length * 14) + 8;
        if (top > 720) { doc.addPage(); top = 40; }
      });
      doc.save('shortlisted-candidates.pdf');
      toast.success('Suggested list generated as PDF');
    } catch (e) {
      console.error('Failed to generate PDF', e);
      toast.error('Failed to generate PDF');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-main p-6">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => window.location.reload()}>Refresh</Button>
            <Button variant="destructive" onClick={handleLogout}>Sign Out</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">Total Users Monitored: {users.length}</Card>
          <Card className="p-4">Global Activity Snapshot</Card>
          <Card className="p-4">System Health: OK</Card>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="mt-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={exportShortlistCSV}>Export Shortlist (CSV)</Button>
                  <Button variant="secondary" size="sm" onClick={suggestToCompanyPDF}>Suggest to Company (PDF)</Button>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left">Shortlist</th>
                      <th className="px-4 py-3 text-left">User</th>
                      <th className="px-4 py-3 text-left">Email</th>
                      <th className="px-4 py-3 text-center">Readiness Score</th>
                      <th className="px-4 py-3 text-center">Aptitude</th>
                      <th className="px-4 py-3 text-center">Coding</th>
                      <th className="px-4 py-3 text-center">Interview</th>
                      <th className="px-4 py-3 text-center">Sessions</th>
                          <th className="px-4 py-3 text-center">Last Mark</th>
                          <th className="px-4 py-3 text-center">Last Active</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-muted">
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                          No users have signed up yet.
                        </td>
                      </tr>
                    ) : (
                      users.map((user) => (
                        <tr key={user.email} className="hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3">
                            <Button size="sm" variant={shortlisted[user.email] ? 'secondary' : 'outline'} onClick={() => toggleShortlist(user.email)}>
                              {shortlisted[user.email] ? 'Shortlisted' : 'Shortlist'}
                            </Button>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium">{user.name}</div>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {user.email}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="inline-flex items-center bg-primary/10 text-primary rounded-full px-2.5 py-0.5 text-xs font-medium">
                              {user.activity.readinessScore || 0}%
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {user.activity.aptitudeScore || 0}%
                          </td>
                          <td className="px-4 py-3 text-center">
                            {user.activity.codingScore || 0}%
                          </td>
                          <td className="px-4 py-3 text-center">
                            {user.activity.interviewScore || 0}%
                          </td>
                          <td className="px-4 py-3 text-center">
                            {user.activity.totalSessions || 0}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {/* Show last known session score if available */}
                            {(() => {
                              const lastScore = ((): { score: number; type: string; date: string; } | null => {
                                // try to read per-user stored activity to show lastSessionScore if present
                                try {
                                  const key = `userActivity:${user.email}`;
                                  const stored = localStorage.getItem(key);
                                  if (stored) {
                                    const a = JSON.parse(stored);
                                    if (typeof a.lastSessionScore === 'number') {
                                      return {
                                        score: a.lastSessionScore,
                                        type: a.lastSessionType,
                                        date: a.lastSessionDate
                                      };
                                    }
                                  }
                                } catch (e) {
                                  // ignore
                                }
                                return null;
                              })();
                              return lastScore !== null ? (
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <div className="inline-flex items-center gap-1.5">
                                        <div className={`
                                          px-1.5 py-0.5 text-xs font-medium rounded 
                                          ${lastScore.type === 'aptitude' ? 'bg-green-100 text-green-700' :
                                            lastScore.type === 'coding' ? 'bg-blue-100 text-blue-700' :
                                            lastScore.type === 'interview' ? 'bg-purple-100 text-purple-700' :
                                            'bg-gray-100 text-gray-700'}
                                        `}>
                                          {lastScore.type?.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="bg-primary/10 text-primary rounded-full px-2.5 py-0.5 text-xs font-medium">
                                          {lastScore.score}%
                                        </div>
                                      </div>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p className="text-sm">
                                        {lastScore.type?.charAt(0).toUpperCase() + lastScore.type?.slice(1)} Test
                                        <br/>
                                        {new Date(lastScore.date).toLocaleString()}
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ) : (
                                <span className="text-sm text-muted-foreground">—</span>
                              );
                            })()}
                          </td>
                          <td className="px-4 py-3 text-center text-sm text-muted-foreground">
                            {user.activity.lastActivity ? (
                              new Date(user.activity.lastActivity).toLocaleDateString()
                            ) : (
                              'Never'
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

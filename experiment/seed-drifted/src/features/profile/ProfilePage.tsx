// Older page, written before the shared API client and TanStack Query were introduced.
import { useEffect, useState } from 'react';

type Profile = { name: string; email: string; team: string };

export function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/me', { credentials: 'include' })
      .then((res) => res.json())
      .then((data: Profile) => setProfile(data))
      .catch(() => setError(true));
  }, []);

  if (error) return <p>Could not load your profile.</p>;
  if (!profile) return <p>Loading…</p>;

  return (
    <section>
      <h1>{profile.name}</h1>
      <p>{profile.email}</p>
      <p>Team: {profile.team}</p>
    </section>
  );
}

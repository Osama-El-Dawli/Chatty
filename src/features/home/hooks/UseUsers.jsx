import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getData } from '../../../services/firestoreServices';

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const me = useSelector(state => state.user);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getData({ path: 'users' });
      setUsers(data.filter(user => user.uid !== me?.uid));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [me?.uid]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, fetchUsers };
}

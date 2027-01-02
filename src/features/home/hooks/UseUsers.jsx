import { useEffect, useState } from 'react';
import { getData } from '../../../services/firestoreServices';
import { useSelector } from 'react-redux';

export default function UseUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const me = useSelector(state => state.user);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = (await getData({ path: 'users' })).filter(
          user => user.uid !== me.uid,
        );
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
}

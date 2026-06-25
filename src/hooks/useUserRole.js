import { useState, useEffect } from 'react';

export const useUserRole = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Failed to parse user from localStorage');
      }
    }
  }, []);

  return {
    user,
    userId: user?._id,
    userName: user?.name,
    userEmail: user?.email,
     userRole: user?.role,
      // Check if user is system admin
    isSystemAdmin: user?.role === 'admin',
    // Helper to check if user is admin of a team
    isTeamAdmin: (team) => {
      if (!user || !team) return false;
      return team.members?.some(
        (member) => {
          const memberId = typeof member.user_id === 'string'
            ? member.user_id
            : member.user_id._id;
          return memberId === user._id && member.role === 'admin';
        }
      );
    },
  };
};

export default useUserRole;
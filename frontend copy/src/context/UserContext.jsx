import { createContext, useState, useEffect } from 'react';

// 1. Create the context
const UserContext = createContext(null);

// 2. Create the provider component
const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load the initial user from session storage when the provider mounts
  useEffect(() => {
    const storedUser = sessionStorage.getItem('User');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Create a new function that updates both state and session storage
  const updateUser = (newUserData) => {
    setUser(newUserData);
    sessionStorage.setItem('User', JSON.stringify(newUserData));
  };

  // The value that will be supplied to any consuming components
  const value = { user, updateUser }; // Pass down the new function

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };

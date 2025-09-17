import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  const [doctor, setDoctor] = useState(null);
  const { user, isAuthenticated } = useAuth();

  const fetchDoctor = async () => {
    if (!isAuthenticated || !user) return;
    
    try {
      // Fetch doctor profile from API using user_id from login
      const res = await axios.get(`http://localhost:8000/api/user/${user.id}`);
      if (res.data.user && res.data.user.doctor) {
        setDoctor(res.data.user.doctor);
      } else {
        // If no doctor profile found, use user data as fallback
        setDoctor(user);
      }
    } catch (err) {
      console.error("Failed to fetch doctor info", err);
      // Fallback to user data if API fails
      setDoctor(user);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchDoctor();
    } else {
      setDoctor(null);
    }
  }, [isAuthenticated, user]);

  const updateDoctor = (updatedDoctor) => {
    setDoctor(updatedDoctor);
  };

  // Sync doctor data when user changes
  useEffect(() => {
    if (user && user.doctor_id) {
      setDoctor(user);
    }
  }, [user]);

  return (
    <DoctorContext.Provider value={{ doctor, setDoctor, fetchDoctor, updateDoctor }}>
      {children}
    </DoctorContext.Provider>
  );
};

export const useDoctor = () => useContext(DoctorContext);

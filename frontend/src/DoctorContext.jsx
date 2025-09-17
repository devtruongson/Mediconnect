import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  const [doctor, setDoctor] = useState(null);

  const fetchDoctor = async () => {
    // Get user from localStorage like recover/duyen does
    const storedUser = localStorage.getItem('MediUser');
    if (!storedUser) return;
    
    try {
      const userData = JSON.parse(storedUser);
      // Fetch doctor profile from API using user_id from login
      const res = await axios.get(`http://localhost:8000/api/user/${userData.id}`);
      if (res.data.user && res.data.user.doctor) {
        setDoctor(res.data.user.doctor);
      } else {
        // If no doctor profile found, use user data as fallback
        setDoctor(userData);
      }
    } catch (err) {
      console.error("Failed to fetch doctor info", err);
      // Fallback to user data if API fails
      const userData = JSON.parse(storedUser);
      setDoctor(userData);
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('MediUser');
    if (storedUser) {
      fetchDoctor();
    } else {
      setDoctor(null);
    }
  }, []);

  const updateDoctor = (updatedDoctor) => {
    setDoctor(updatedDoctor);
  };

  return (
    <DoctorContext.Provider value={{ doctor, setDoctor, fetchDoctor, updateDoctor }}>
      {children}
    </DoctorContext.Provider>
  );
};

export const useDoctor = () => useContext(DoctorContext);

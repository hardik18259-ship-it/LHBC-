import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const MOCK_INITIAL_DATA = {
  notices: [
    { id: 'n1', title: 'State Championship Trials', description: 'Mandatory weigh-in on Friday at 5 PM for Batch B.', date: '2026-08-25', priority: 'high' },
    { id: 'n2', title: 'Holiday Schedule Notice', description: 'Gym closed on Monday for maintenance.', date: '2026-08-20', priority: 'normal' }
  ],
  events: [
    { id: 'e1', name: 'Inter-College Amateur Cup', date: '2026-09-10', time: '10:00 AM', venue: 'Main University Arena', description: 'Open to all weight classes.', deadline: '2026-09-01' }
  ],
  achievers: [
    { id: 'a1', name: 'Vikram Singh', tournament: 'National Youth Games', achievement: 'Gold Medalist', medal: 'Gold', year: '2025', record: '12-2-0', photo: '' }
  ],
  boxers: [
    { id: 'b1', name: 'Aman Sharma', email: 'aman@lionheart.com', mobile: '9876543210', weight: 68, batch: 'Batch A', attendancePct: 85, feeStatus: 'Paid', entryFormCompleted: true },
    { id: 'b2', name: 'Rohan Gupta', email: 'rohan@lionheart.com', mobile: '9876543211', weight: 74, batch: 'Batch B', attendancePct: 52, feeStatus: 'Unpaid', entryFormCompleted: true }
  ],
  attendance: [
    { id: 'att1', boxerId: 'b1', date: '2026-08-21', batch: 'Batch A', checkIn: '16:30', checkOut: '18:00', status: 'Present', approved: true },
    { id: 'att2', boxerId: 'b2', date: '2026-08-21', batch: 'Batch B', checkIn: '18:00', checkOut: '19:30', status: 'Absent', approved: true }
  ],
  feeRecords: [
    { id: 'f1', boxerId: 'b1', boxerName: 'Aman Sharma', amount: 1000, type: 'Monthly', dueDate: '2026-09-05', paymentDate: '2026-08-02', status: 'Paid' },
    { id: 'f2', boxerId: 'b2', boxerName: 'Rohan Gupta', amount: 1000, type: 'Monthly', dueDate: '2026-08-05', paymentDate: '-', status: 'Unpaid' }
  ],
  matches: [
    { id: 'm1', boxerId: 'b1', opponent: 'Dev K.', tournament: 'State Qualifiers', date: '2026-07-15', result: 'Win', score: '3-0 Unanimous' }
  ]
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('lionheart_club_data');
    return saved ? JSON.parse(saved) : MOCK_INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('lionheart_club_data', JSON.stringify(data));
  }, [data]);

  // CRUD Helper Methods
  const addNotice = (item) => setData(p => ({ ...p, notices: [ ...p.notices, { id: Date.now().toString(), ...item }] }));
  const deleteNotice = (id) => setData(p => ({ ...p, notices: p.notices.filter(n => n.id !== id) }));
  
  const addEvent = (item) => setData(p => ({ ...p, events: [ ...p.events, { id: Date.now().toString(), ...item }] }));
  const deleteEvent = (id) => setData(p => ({ ...p, events: p.events.filter(e => e.id !== id) }));

  const addAchiever = (item) => setData(p => ({ ...p, achievers: [ ...p.achievers, { id: Date.now().toString(), ...item }] }));
  const deleteAchiever = (id) => setData(p => ({ ...p, achievers: p.achievers.filter(a => a.id !== id) }));

  const markAttendance = (entry) => setData(p => ({ ...p, attendance: [ ...p.attendance, { id: Date.now().toString(), ...entry }] }));
  const addMatchRecord = (record) => setData(p => ({ ...p, matches: [ ...p.matches, { id: Date.now().toString(), ...record }] }));

  return (
    <DataContext.Provider value={{
      ...data,
      addNotice, deleteNotice,
      addEvent, deleteEvent,
      addAchiever, deleteAchiever,
      markAttendance, addMatchRecord
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App';
import FileList from './FileList';
import FileView from './FileView';
import User from './User';
import UserDetail from './UserDetail';
import Login from './Login';
import MapRecords from './MapRecords'; // เพิ่มการ import

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} /> {/* เพิ่ม Route สำหรับหน้า Login */}
      <Route path="/" element={<App />} />
      <Route path="/files" element={<FileList />} />
      <Route path="/files/:filename" element={<FileView />} />
      <Route path="/user" element={<User />} />
      <Route path="/user/:fileName" element={<UserDetail />} />
      <Route path="/map-records" element={<MapRecords />} /> {/* เพิ่ม Route สำหรับหน้า MapRecords */}
    </Routes>
  </BrowserRouter>
);

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FileList() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filesData, setFilesData] = useState({});
  const [isLoading, setIsLoading] = useState(true); // เพิ่ม loading state
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null); // สำหรับตรวจจับการคลิกนอกเมนู

  // ปิดเมนูเมื่อคลิกนอก
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // โหลดข้อมูลจาก localStorage
  useEffect(() => {
    const storedFiles = JSON.parse(localStorage.getItem('files') || '{}');
    setFilesData(storedFiles);
    setIsLoading(false); // หยุด loading เมื่อโหลดข้อมูลเสร็จ
  }, []);

  const fileNames = Object.keys(filesData);
  const filteredFileNames = fileNames.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (fileName) => {
    if (window.confirm(`ต้องการลบไฟล์ "${fileName}" หรือไม่?`)) {
      const updatedFiles = { ...filesData };
      delete updatedFiles[fileName];
      localStorage.setItem('files', JSON.stringify(updatedFiles));
      setFilesData(updatedFiles);
    }
  };

  const loginUser = localStorage.getItem('loginUser') || 'ผู้ใช้ไม่ระบุ';
  const userType = localStorage.getItem('userType') || '';

  const handleGuestLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('loginUser', 'guest');
    localStorage.setItem('userType', 'guest');
    navigate('/files');
    setMenuOpen(false);
    console.log('Guest login successful, navigating to /files');
  };

  const handleLoginOrLogout = () => {
    console.log('handleLoginOrLogout called.');
    console.log('Current path:', location.pathname);

    if (location.pathname === '/user') {
      console.log('Logging out from /user page.');
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('loginUser');
      localStorage.removeItem('userType');
      navigate('/login');
    } else {
      console.log('Navigating to /login page.');
      navigate('/login');
    }
    setMenuOpen(false);
  };

  return (
    <div
      style={{
        padding: '24px 16px',
        maxWidth: '1200px',
        margin: '0 auto',
        fontFamily: '"Roboto", "Segoe UI", sans-serif', // ใช้ฟอนต์ที่สอดคล้องกับ FileView
        background: 'linear-gradient(135deg, #e3f0fc 0%, #f8fafc 100%)', // ใช้ background เดียวกับ FileView
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Menu Button */}
      <div style={{ position: 'fixed', top: '16px', right: '16px', zIndex: 1000 }} ref={menuRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={buttonStyle}
          aria-label="เปิด/ปิดเมนู"
        >
          ☰
        </button>
        {menuOpen && (
          <div
            style={{
              position: 'absolute',
              top: '48px',
              right: 0,
              background: '#fff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              borderRadius: '8px',
              padding: '16px',
              minWidth: '240px',
              zIndex: 1000,
              animation: 'fadeIn 0.3s ease-in',
            }}
          >
            <div style={{ marginBottom: '12px', fontWeight: 600, fontSize: '16px', color: '#1976d2' }}>
              👤 {loginUser} {userType === 'guest' && '(ผู้เข้าใช้ทั่วไป)'}
            </div>
            {userType !== 'guest' && (
              <button onClick={handleGuestLogin} style={menuButtonStyle}>
                <span style={{ marginRight: '8px' }}>👤</span> เข้าสู่ระบบผู้เข้าใช้ทั่วไป
              </button>
            )}
            <button onClick={handleLoginOrLogout} style={menuButtonStyle}>
              <span style={{ marginRight: '8px' }}>{location.pathname === '/user' ? '🚪' : '🔑'}</span>
              {location.pathname === '/user' ? 'ออกจากระบบ' : 'เข้าสู่ระบบ'}
            </button>
            <button onClick={() => setMenuOpen(false)} style={{ ...menuButtonStyle, background: '#e0e0e0', color: '#333', ':hover': { background: '#d5d5d5' } }}>
              <span style={{ marginRight: '8px' }}>✖</span> ปิดเมนู
            </button>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '24px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <button onClick={() => navigate('/user')} style={buttonStyle}>
          รายชื่อผู้ดำเนินโครงการ
        </button>
        <button onClick={() => navigate('/map-records')} style={{ ...buttonStyle, background: '#ff9800', ':hover': { background: '#f57c00' } }}>
          พื้นที่ดำเนินโครงการ
        </button>
      </div>

      {/* Title and Search Bar */}
      <h1
        style={{
          fontSize: 'clamp(24px, 5vw, 28px)', // responsive font size
          fontWeight: 600,
          color: '#1976d2',
          marginBottom: '24px',
          textAlign: 'center',
        }}
      >
        รายชื่อไฟล์ที่บันทึก
      </h1>
      <input
        type="text"
        placeholder="ค้นหาชื่อไฟล์..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '10px 16px',
          fontSize: '16px',
          borderRadius: '8px',
          border: '1px solid #ccc',
          marginBottom: '24px',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
          outline: 'none',
          transition: 'border-color 0.2s',
          ':focus': { borderColor: '#1976d2', boxShadow: '0 0 5px rgba(25,118,210,0.3)' },
        }}
        aria-label="ค้นหาชื่อไฟล์"
      />

      {/* File Table */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '24px', color: '#1976d2', fontSize: '18px' }}>
          กำลังโหลดข้อมูล...
        </div>
      ) : filteredFileNames.length === 0 ? (
        <p style={{ color: '#555', fontSize: '16px', textAlign: 'center', padding: '24px' }}>
          ไม่พบไฟล์ที่ตรงกับคำค้นหา
        </p>
      ) : (
        <div
          style={{
            overflowX: 'auto',
            background: '#fff',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            animation: 'fadeIn 0.5s ease-in',
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '15px',
              color: '#333',
            }}
          >
            <thead>
              <tr style={{ background: '#1976d2', color: '#fff' }}>
                <th style={thStyle}>ลำดับ</th>
                <th style={{ ...thStyle, textAlign: 'left' }}>ชื่อไฟล์</th>
                <th style={{ ...thStyle, textAlign: 'left' }}>เนื้อหา</th>
                {userType === 'admin' && <th style={thStyle}>การดำเนินการ</th>}
              </tr>
            </thead>
            <tbody>
              {filteredFileNames.map((fileName, idx) => {
                let content = filesData[fileName];
                try {
                  const obj = JSON.parse(content);
                  content = obj.projectName || JSON.stringify(obj);
                } catch {
                  content = content.slice(0, 100);
                }
                return (
                  <tr
                    key={fileName}
                    style={{
                      borderBottom: '1px solid #eee',
                      transition: 'background 0.2s',
                      ':hover': { background: '#f0f4f8' },
                    }}
                  >
                    <td style={{ ...tdStyle, textAlign: 'center' }}>{idx + 1}</td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          color: '#1976d2',
                          cursor: 'pointer',
                          textDecoration: 'underline',
                        }}
                        onClick={() => navigate(`/files/${encodeURIComponent(fileName)}`)}
                        aria-label={`ดูไฟล์ ${fileName}`}
                      >
                        {fileName}
                      </span>
                    </td>
                    <td style={{ ...tdStyle, color: '#555' }}>{content}</td>
                    {userType === 'admin' && (
                      <td style={{ ...tdStyle, display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => navigate(`/?filename=${encodeURIComponent(fileName)}`)}
                          style={actionButtonStyle}
                          aria-label={`แก้ไขไฟล์ ${fileName}`}
                        >
                          ✏️ แก้ไข
                        </button>
                        <button
                          onClick={() => handleDelete(fileName)}
                          style={{ ...actionButtonStyle, background: '#e53935', ':hover': { background: '#d32f2f' } }}
                          aria-label={`ลบไฟล์ ${fileName}`}
                        >
                          🗑️ ลบ
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Project Button (Admin Only) */}
      {userType === 'admin' && (
        <button
          onClick={() => navigate('/')}
          style={{
            ...buttonStyle,
            position: 'fixed',
            left: '16px',
            bottom: '16px',
            background: '#4caf50',
            ':hover': { background: '#43a047' },
          }}
          aria-label="เพิ่มข้อมูลโครงการ"
        >
          + เพิ่มข้อมูลโครงการ
        </button>
      )}

      {/* เพิ่ม keyframes สำหรับ animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

// สไตล์สำหรับปุ่ม
const buttonStyle = {
  background: '#1976d2',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  transition: 'background 0.2s, transform 0.2s',
  ':hover': { background: '#1565c0', transform: 'scale(1.05)' },
};

// สไตล์สำหรับปุ่มในเมนู
const menuButtonStyle = {
  width: '100%',
  padding: '10px',
  fontSize: '15px',
  background: '#1976d2',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  marginBottom: '8px',
  transition: 'background 0.2s, transform 0.2s',
  display: 'flex',
  alignItems: 'center',
  ':hover': { background: '#1565c0', transform: 'scale(1.02)' },
};

// สไตล์สำหรับปุ่มในตาราง
const actionButtonStyle = {
  background: '#ffb300',
  color: '#000',
  border: 'none',
  borderRadius: '6px',
  padding: '6px 12px',
  cursor: 'pointer',
  fontSize: '14px',
  transition: 'background 0.2s, transform 0.2s',
  ':hover': { background: '#ffa000', transform: 'scale(1.05)' },
};

// สไตล์สำหรับหัวตาราง
const thStyle = {
  padding: '12px 16px',
  textAlign: 'center',
  fontWeight: 600,
};

// สไตล์สำหรับเนื้อหาในตาราง
const tdStyle = {
  padding: '12px 16px',
  border: '1px solid #eee',
};
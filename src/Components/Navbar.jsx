import React, { useState } from "react";
import { sidebarItems, actions, profile, handleAction } from "../utilities/NavbarData";
import { useNotesStore } from "../Store/Zustand";
import Notes from "./Notes";
import { signOut } from "firebase/auth";
import { auth } from "../Firebase";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { searchTerm, setSearchTerm, currentUser } = useNotesStore();
  const navigate = useNavigate();

  return (
    <div className="flex">
      <div
        onMouseEnter={() => setSidebarOpen(true)}
        onMouseLeave={() => setSidebarOpen(false)}
        className={`fixed top-0 left-0 h-screen bg-white border-r transition-all duration-300 z-20 ${sidebarOpen ? "w-64" : "w-16"}`}
      >
        <div className="flex flex-col h-full pt-4">
          <div className="flex items-center gap-4 px-4 py-3 mb-2">
            <img
              src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png"
              alt="Keep"
              className="w-8 h-8"
            />
            {sidebarOpen && <span className="text-xl font-medium text-gray-700">Google Keep</span>}
          </div>

          {sidebarItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-6 px-4 py-3 cursor-pointer hover:bg-gray-100 rounded-r-full mx-2"
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.text}</span>}
            </div>
          ))}

          <div className="mt-4">
            <div
              onClick={() => useNotesStore.getState().toggleViewMode()}
              className="flex items-center gap-6 px-4 py-3 cursor-pointer hover:bg-gray-100 rounded-r-full mx-2"
            >
              <span className="text-xl">👁️</span>
              {sidebarOpen && <span className="text-sm font-medium">Toggle View</span>}
            </div>

            {actions.map((item, index) => (
              <div
                key={index}
                onClick={() => handleAction(item.action)}
                className="flex items-center gap-6 px-4 py-3 cursor-pointer hover:bg-gray-100 rounded-r-full mx-2"
              >
                <span className="text-xl">{item.icon}</span>
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </div>
            ))}

            <div
              onClick={() => setSettingsOpen(!settingsOpen)}
              className="relative flex items-center gap-6 px-4 py-3 cursor-pointer hover:bg-gray-100 rounded-r-full mx-2"
            >
              <span className="text-xl">⚙️</span>
              {sidebarOpen && <span className="text-sm font-medium">Settings</span>}
              {settingsOpen && (
                <div className="absolute left-16 top-0 mt-10 w-32 bg-white border rounded shadow-lg z-50">
                  {currentUser ? (
                    <div className="flex flex-col">
                      <button
                        onClick={() => useNotesStore.getState().migrateLegacyNotes()}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-blue-600"
                      >
                        Claim Old Notes
                      </button>
                      <button
                        onClick={async () => {
                          await signOut(auth);
                          useNotesStore.getState().setCurrentUser(null);
                          navigate("/login", { replace: true });
                        }}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      <button
                        onClick={() => navigate("/login")}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => navigate("/register")}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                      >
                        Register
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-auto mb-4">
            {currentUser && (
              <div className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-gray-100 rounded-r-full mx-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white text-sm">
                  {currentUser.email ? currentUser.email[0].toUpperCase() : "U"}
                </div>
                {sidebarOpen && <span className="text-sm truncate">{currentUser.email}</span>}
              </div>
            )}
            {!currentUser &&
              profile.map((user, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-gray-100 rounded-r-full mx-2"
                >
                  <div className={`w-8 h-8 rounded-full ${user.bg} flex items-center justify-center font-bold text-sm`}>
                    {user.name}
                  </div>
                  {sidebarOpen && <span className="text-sm">Profile</span>}
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="flex-1 ml-16 bg-gray-100 min-h-screen p-6">
        <div className="max-w-3xl mx-auto mb-6">
          <input
            type="text"
            placeholder="Search your notes"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 rounded-lg border shadow-sm outline-none bg-white"
          />
        </div>

        <Notes />
      </div>
    </div>
  );
}

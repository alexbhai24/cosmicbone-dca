import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { SearchModal } from './components/SearchModal';
import { VideoModal } from './components/modals/VideoModal';
import { DocModal } from './components/modals/DocModal';
import { BookModal } from './components/modals/BookModal';
import { TestModal } from './components/modals/TestModal';
import { AuthPage } from './pages/AuthPage';
import { VerificationPage } from './pages/VerificationPage';
import { ProfileSetupModal } from './components/modals/ProfileSetupModal';
import { ProfileSettingsModal } from './components/modals/ProfileSettingsModal';
import { PublicProfileModal } from './components/modals/PublicProfileModal';
import { CommentsModal } from './components/modals/CommentsModal';
import { StreakDrawer } from './components/drawers/StreakDrawer';
import { AppleShopDrawer } from './components/drawers/AppleShopDrawer';
import { QrModal } from './components/modals/QrModal';
import { AdminConsoleModal } from './components/modals/AdminConsoleModal';
import { SavedItemsModal } from './components/modals/SavedItemsModal';
import { Bell, Loader2 } from 'lucide-react';

import { BoneAIFAB } from './components/bone-ai/BoneAIFAB';
import { BoneAIPopup } from './components/bone-ai/BoneAIPopup';

// Pages
import { HomePage } from './pages/HomePage';
import { VideosPage } from './pages/VideosPage';
import { PostsPage } from './pages/PostsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { BooksPage } from './pages/BooksPage';
import { TestsPage } from './pages/TestsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { GamesPage } from './pages/GamesPage';
import { StudyRoomsPage } from './pages/StudyRoomsPage';
import { FirestoreDashboardPage } from './pages/FirestoreDashboardPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { AccessDeniedPage } from './pages/AccessDeniedPage';

const AppContent: React.FC = () => {
  const { currentRoute, sidebarCollapsed, notificationMessage, user, isProfileSettingsOpen, isBoneAIOpen, setIsBoneAIOpen, isBoneAIEnabled, isSavedItemsOpen, setIsSavedItemsOpen } = useApp();
  const { currentUser, authLoading, pendingVerificationEmail, userRole } = useAuth();

  // 1. Firebase is resolving auth state — show spinner
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#040812]">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="w-10 h-10 text-[#00F0FF] animate-spin" />
          <span className="text-sm text-gray-500 tracking-widest uppercase">Loading…</span>
        </div>
      </div>
    );
  }

  // 2. Waiting for email verification (after signup or blocked unverified login)
  if (pendingVerificationEmail) {
    return <VerificationPage />;
  }

  // 3. Not signed in → auth screen
  if (!currentUser) {
    return <AuthPage />;
  }

  // 4. Signed in but profile setup not completed
  if (user && user.setupComplete === false) {
    return <ProfileSetupModal />;
  }

  // 5. Signed in + verified + setup complete → dashboard

  const renderRoute = () => {
    switch (currentRoute) {
      case 'home':           return <HomePage />;
      case 'videos':         return <VideosPage />;
      case 'posts':          return <PostsPage />;
      case 'study-rooms':    return <StudyRoomsPage />;
      case 'documents':      return <DocumentsPage />;
      case 'books':          return <BooksPage />;
      case 'games':          return <GamesPage />;
      case 'tests':          return <TestsPage />;
      case 'portfolio':      return <PortfolioPage />;
      case 'ai-core':        return <PortfolioPage />;
      case 'test-series':    return <TestsPage />;
      case 'admin-dashboard':
        return userRole === 'admin' ? <FirestoreDashboardPage /> : <AccessDeniedPage />;
      case 'admin-users':
        return userRole === 'admin' ? <AdminUsersPage /> : <AccessDeniedPage />;
      default:               return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-white select-none overflow-x-hidden">
      {/* Background Canvas */}
      <BackgroundCanvas />

      {/* Toast Notification */}
      {notificationMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-[#0D213A] border border-[var(--color-cyan)] text-white text-xs font-semibold rounded-2xl shadow-2xl flex items-center space-x-2.5 animate-in slide-in-from-bottom-5 duration-200">
          <Bell className="w-4 h-4 text-[var(--color-cyan)] animate-bounce" />
          <span>{notificationMessage}</span>
        </div>
      )}

      {/* Top Bar */}
      <TopBar />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main
        className={`relative z-10 pt-20 pb-12 px-4 sm:px-8 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <div className="max-w-[1366px] mx-auto">
          {renderRoute()}
        </div>
      </main>

      {/* Modals */}
      <SearchModal />
      <VideoModal />
      <DocModal />
      <BookModal />
      <TestModal />
      <PublicProfileModal />
      <CommentsModal />
      <SavedItemsModal isOpen={isSavedItemsOpen} onClose={() => setIsSavedItemsOpen(false)} />
      {isProfileSettingsOpen && <ProfileSettingsModal />}
      <StreakDrawer />
      <AppleShopDrawer />
      <QrModal />
      <AdminConsoleModal />

      {/* Bone AI */}
      {isBoneAIEnabled && (
        <>
          <BoneAIFAB isOpen={isBoneAIOpen} onClick={() => setIsBoneAIOpen(!isBoneAIOpen)} />
          <BoneAIPopup isOpen={isBoneAIOpen} onClose={() => setIsBoneAIOpen(false)} />
        </>
      )}
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;

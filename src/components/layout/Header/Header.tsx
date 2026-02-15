import DesktopNavbar from './DesktopNavbar';
import MobileTopBar from './MobileTopBar';
import MobileBottomNav from './MobileBottomNav';
import Navbar from './DesktopNavbar';

export default function Header() {
  return (
    <>
      <Navbar />
      <MobileTopBar />
      <MobileBottomNav />
    </>
  );
}

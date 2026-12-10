'use client';
import { usePathname } from 'next/navigation';

// The Option Energy page gets the Option Energy footer; every other page keeps the
// site footer. Footer.js is a server component and cannot read the path, so the
// layout renders both footers and this picks one. The path test is the same one
// Navbar.js uses to swap the header logo.
export default function FooterSwitch({ siteFooter, energyFooter }) {
  const pathname = usePathname() || '';
  const isOptionEnergy = pathname === '/option-energy' || pathname.startsWith('/option-energy/');
  return isOptionEnergy ? energyFooter : siteFooter;
}

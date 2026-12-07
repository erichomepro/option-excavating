import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon } from '@/components/icons';
import './home-energy-link.css';

// Homepage link to /option-energy. Sits on the right-hand side of the hero on
// desktop and stacks under the hero text on smaller screens. Uses the site's
// svc-card look (white card, image zoom and lift on hover) and the Reveal
// component's .reveal / .visible classes with the hero's own entrance timing.
export default function HomeEnergyLink() {
  return (
    <Link href="/option-energy" className="home-energy-link hero-fade" aria-label="Option Energy">
      <span className="svc-card home-energy-card">
        <span className="home-energy-logo">
          <Image
            src="/media/option-energy/option-energy-logo-transparent.png"
            alt="Option Energy"
            width={806}
            height={257}
            sizes="(max-width: 1100px) 220px, 280px"
          />
        </span>
        <span className="svc-card-body home-energy-body">
          <span className="home-energy-title">Energy Projects for Tomorrow.</span>
          <span className="btn btn-uppercase home-energy-cta">
            Option Energy <ArrowIcon />
          </span>
        </span>
      </span>
    </Link>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { ArrowIcon } from '@/components/icons';
import EnergyStats from './EnergyStats';
import './option-energy.css';

export const metadata = {
  title: 'Option Energy | Pipeline, Facility and Civil Services',
  description:
    'Option Energy delivers pipeline, facility and civil services with Western Canadian experience and Canada-wide capability. Based in Spruce Grove, Alberta.',
  alternates: { canonical: '/option-energy' },
};

const IMG = '/media/option-energy';

const PIPELINE_CONSTRUCTION = [
  'HDPE transmission mains, sewer force mains and steel pipelines',
  'Pipe fusion services, including HDPE/PVC and electrofusion',
  'Pipeline integrity digs',
  'Pipeline repairs, cut-outs and installations',
  'Site and right-of-way reclamation and clean-up',
  'Launcher and receiver installations',
  'Slope remediation and reclamation',
  'Small-inch pipeline construction',
  'Meter stations',
  'Battery facilities',
  'Compressor facilities',
  'Heavy civil work',
  'Sandblasting and coating',
  'Clearing and preparation of rights-of-way',
  'Greenfield and brownfield services',
  'Hydrovac',
];
const TRENCHLESS = [
  'Directional drilling, case bores, pipe-jacking, micro-tunnelling and direct pipe installation',
];
const PIPELINE_MAINTENANCE = [
  'Pipeline suspensions and abandonments',
  'In-line inspection coordination and support',
  'Inspection services, project management and field support',
  'Right-of-way maintenance: clearing, mulching and restoration',
  'Facility maintenance',
  'Batching pig runs',
];
const CIVIL = [
  'Pad preparations and new builds',
  'Lease builds',
  'Road builds and maintenance',
  'Berm builds and maintenance',
  'Stormwater ponds',
];
const FACILITIES = [
  'Lift stations, wet wells and mechanical/electrical scopes',
  'Large-diameter sanitary, storm and water systems, outfalls and oil/grit separation',
  'Storage facilities',
];

function ServiceCard({ title, items, delay }) {
  return (
    <Reveal as="article" className="value-card" delay={delay}>
      <h3>{title}</h3>
      <ul className="proj-scope">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function OptionEnergyPage() {
  return (
    <>
      {/* Page hero: same structure as PageHero, with the Option Energy logo tile and intro */}
      <header className="page-hero" style={{ minHeight: 560 }}>
        <div className="page-hero-media">
          <Image src={`${IMG}/hero-pipeline.jpg`} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '50% 60%' }} />
        </div>
        <div className="page-hero-overlay" />
        <div className="container page-hero-inner">
          <div className="oe-logo-tile">
            <Image src={`${IMG}/option-energy-logo.png`} alt="Option Energy" width={208} height={64} priority />
          </div>
          <br />
          <span className="eyebrow">Option Energy</span>
          <h1>Energy Projects for Tomorrow.</h1>
          <p className="oe-hero-sub">Big enough to deliver. Focused enough to care.</p>
          <p className="oe-hero-tag" style={{ marginTop: -14, marginBottom: 30 }}>
            Western Canadian experience. Canada-wide capability.
          </p>
          <div className="oe-hero-actions">
            <a className="btn" href="#contacts">
              Contact Option Energy <ArrowIcon width={18} height={18} />
            </a>
            <a className="btn oe-btn-outline" href="#services">Our Services</a>
          </div>
        </div>
      </header>

      <EnergyStats />

      {/* Our Story */}
      <section className="section" id="story">
        <div className="container about-split">
          <Reveal className="about-body">
            <span className="eyebrow">Our Story</span>
            <h2 className="heading">Capability Built <span className="accent">to Evolve.</span></h2>
            <h3 style={{ marginTop: 26, fontSize: 22, color: 'var(--navy)' }}>Our People</h3>
            <p style={{ marginTop: 10 }}>
              We believe great companies are built by great people. At Option Energy, we treat our
              employees, partners, clients, and communities with dignity, respect, and integrity. We
              value hard work, provide fair opportunities for growth, spare no expense to keep our
              team coming home to their families, and recognize the people who help build our success
              every day. We strive to create a culture where people are proud to work, contribute, and
              succeed together.
            </p>
          </Reveal>

          <Reveal className="about-collage">
            <div className="collage-img">
              <Image src={`${IMG}/services-night-site.jpg`} alt="Night site with pipeline equipment" width={520} height={390} />
            </div>
            <div className="collage-img">
              <Image src={`${IMG}/services-aerial.jpg`} alt="Aerial view of a pipeline facility site in winter" width={520} height={390} />
            </div>
            <div className="collage-img">
              <Image src={`${IMG}/services-pipeline.jpg`} alt="Coated pipeline in a trench" width={520} height={390} />
            </div>
            <div className="collage-img">
              <Image src={`${IMG}/contact-hay-bales.jpg`} alt="Hay bales in a field below mountains" width={520} height={390} />
            </div>
            <div className="est-badge">
              <div className="est-year">2011</div>
              <div className="est-label">Established</div>
            </div>
          </Reveal>
        </div>

        <div className="container" style={{ maxWidth: 980, marginTop: 56 }}>
          <Reveal className="wts-feature" style={{ marginTop: 0 }}>
            <span className="eyebrow">Project-Ready Experience</span>
            <h3>Delivering quality projects to our clients and First Nation communities.</h3>
            <p>
              Supporting underground construction, directional drilling, earthworks, general
              contracting and construction management across Canada.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Safety and well-run work */}
      <section className="section section-light" id="safety">
        <div className="container">
          <Reveal className="text-center" style={{ marginBottom: 36 }}>
            <span className="eyebrow center-block">Safety, Environment and Execution</span>
            <h2 className="heading">Well-Run Work Protects <span className="accent">Everything Around It.</span></h2>
            <p className="lede center-block" style={{ marginTop: 14 }}>
              The planning that keeps a job on schedule is the same planning that keeps people safe
              and the land protected. We treat safety, the environment and execution as one
              discipline.
            </p>
          </Reveal>
          <Reveal className="wts-note" style={{ margin: '0 auto 36px', maxWidth: 980 }}>
            <div className="note-label">Our Commitment</div>
            <p style={{ fontSize: 20, fontWeight: 600, color: '#fff' }}>Safety: Everyone Home, Every Day</p>
          </Reveal>
          <Reveal className="gallery-grid" style={{ marginTop: 0, gap: 0 }}>
            <div className="gallery-img">
              <Image src={`${IMG}/safety-night-excavator.jpg`} alt="Excavator working at night beside a pipeline" fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className="gallery-img">
              <Image src={`${IMG}/safety-snow-excavator.jpg`} alt="Excavator laying pipe in a snowy trench" fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: '50% 40%' }} />
            </div>
            <div className="gallery-img">
              <Image src={`${IMG}/safety-site-dawn.jpg`} alt="Equipment on a right-of-way at dawn" fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
            </div>
          </Reveal>
          <Reveal className="oe-pillars">
            <div className="oe-pillar">Safety Without Compromise</div>
            <div className="oe-pillar">Quality That Performs</div>
            <div className="oe-pillar">Accountable Delivery</div>
            <div className="oe-pillar">Built for Complex Work</div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <div className="container">
          <Reveal className="text-center" style={{ marginBottom: 48 }}>
            <span className="eyebrow center-block">Our Services</span>
            <h2 className="heading">Pipeline, Facility and Civil <span className="accent">Services</span></h2>
            <p className="lede center-block" style={{ marginTop: 14 }}>
              Comprehensive solutions. Proven field execution.
            </p>
          </Reveal>
          <div className="oe-svc-grid">
            <div className="oe-svc-col">
              <ServiceCard title="Pipeline Construction Services" items={PIPELINE_CONSTRUCTION} />
              <ServiceCard title="Trenchless Services" items={TRENCHLESS} delay={70} />
            </div>
            <div className="oe-svc-col">
              <ServiceCard title="Pipeline Maintenance Services" items={PIPELINE_MAINTENANCE} delay={70} />
              <ServiceCard title="Civil and Heavy Civil Services" items={CIVIL} delay={140} />
              <ServiceCard title="Facilities and Trunk Infrastructure" items={FACILITIES} delay={210} />
            </div>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section className="cta-band" id="contacts">
        <div className="cta-band-media">
          <Image src={`${IMG}/contact-hay-bales.jpg`} alt="" fill sizes="100vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className="cta-band-overlay" />
        <Reveal className="cta-band-inner container">
          <span className="eyebrow" style={{ color: '#fff' }}>Contacts</span>
          <br />
          <h2>One Contractor. Complete Project Delivery.</h2>
          <p className="oe-land" style={{ fontSize: 16 }}>
            Our land sustains farms, communities, First Nation and Métis communities and habitats
            long after construction is complete. We plan every pipeline and excavation project to
            protect the environment and leave each site ready for future generations.
          </p>
        </Reveal>
      </section>
      <div className="oe-banner">Built for complex work. Trusted to deliver.</div>

      <section className="section section-light" id="people">
        <div className="container">
          <div className="oe-contacts">
            <Reveal variant="left" className="contact-info-card">
              <h3 style={{ color: '#fff', fontSize: 24, letterSpacing: 1, textTransform: 'uppercase' }}>Jackie Gessner</h3>
              <p className="ci-role">Business Development Manager | Calgary, AB</p>
              <p className="oe-line"><b>Cell:</b> <a href="tel:+14036514244">403.651.4244</a></p>
              <p className="oe-line"><a href="mailto:jackiegcps@outlook.com">jackiegcps@outlook.com</a></p>
            </Reveal>
            <Reveal variant="right" className="contact-info-card">
              <h3 style={{ color: '#fff', fontSize: 24, letterSpacing: 1, textTransform: 'uppercase' }}>Ron Murphy</h3>
              <p className="ci-role">VP | Operations and Corporate Development</p>
              <p className="oe-line">
                <b>Office:</b> <a href="tel:+17808091700">780.809.1700</a> &nbsp;|&nbsp; <b>Cell:</b>{' '}
                <a href="tel:+17802215072">780.221.5072</a>
              </p>
              <p className="oe-line">P.O. Box 5208 | Spruce Grove, AB | T7X 3A3</p>
              <p className="oe-line"><a href="https://www.optionenergy.ca">www.optionenergy.ca</a></p>
              <p className="oe-line"><a href="mailto:ron.m@optionenergy.ca">ron.m@optionenergy.ca</a></p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

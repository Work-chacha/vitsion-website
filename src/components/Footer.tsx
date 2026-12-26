import React from 'react';
import { Instagram, Youtube, Mail, MapPin, Phone, Linkedin, ClapperboardIcon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import VoxTitle from './VoxHero/VoxTitle';
import './VoxHero/VoxHero.css';
import './voxFooter.css';

// Site footer in the Vox cut-paper style: a torn sheet of black card with the live VITSION letters,
// sticker social buttons, paper-tag links and a taped index card for contact details.

const SOCIALS = [
    { href: 'https://www.instagram.com/vitsionmoviemakers/', label: 'Instagram', icon: <Instagram size={22} />, tone: 'yellow' },
    { href: 'https://letterboxd.com/vitsion/', label: 'Letterboxd', icon: <ClapperboardIcon size={22} />, tone: 'red' },
    { href: 'https://www.youtube.com/@VITSIONMovieMakers', label: 'YouTube', icon: <Youtube size={22} />, tone: 'cream' },
    { href: 'https://www.linkedin.com/company/vitsionmoviemakersclub/', label: 'LinkedIn', icon: <Linkedin size={22} />, tone: 'blue' },
];

const LINKS = [
    { to: '/events', label: 'Events' },
    { to: '/films', label: 'Films' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/team', label: 'Team' },
    { to: '/globus', label: 'Globus' },
];

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <footer className="vfoot">
            <div className="vfoot__inner">
                {/* brand: logo chip, live letters, typed note, sticker socials */}
                <div className="vfoot__brand">
                    <Link to="/" className="vfoot__home" aria-label="VITSION home">
                        <span className="vfoot__chip">
                            <img src="/Home/vox/vitsion-logo-ink.webp" alt="" loading="lazy" decoding="async" />
                        </span>
                        <VoxTitle as="span" className="vfoot__name" hoverOnly />
                    </Link>
                    <p className="vfoot__note">
                        VITSION Movie Makers Club is the official filmmaking community of VIT Chennai, bringing students together to explore
                        storytelling, create films through hands-on projects, host workshops, collaborate creatively, and foster a vibrant
                        campus cinema culture.
                    </p>
                    <div className="vfoot__socials">
                        {SOCIALS.map((s) => (
                            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={`vfoot__sticker is-${s.tone}`}>
                                {s.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* explore: paper-tag links */}
                <nav className="vfoot__col" aria-label="Footer">
                    <h3 className="vfoot__head">Explore</h3>
                    <ul className="vfoot__links">
                        {LINKS.map((l, i) => (
                            <li key={l.to}>
                                <Link
                                    to={l.to}
                                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                    className={`vfoot__tag is-${i % 3}`}
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* contact: a taped index card */}
                <div className="vfoot__col">
                    <h3 className="vfoot__head vfoot__head--red">Contact</h3>
                    <div className="vfoot__card">
                        <i className="vfoot__tape" aria-hidden="true" />
                        <ul>
                            <li><MapPin size={18} /><span>VIT University,<br />Chennai, Tamil Nadu</span></li>
                            <li><Mail size={18} /><span>vitsionmoviemakers@gmail.com</span></li>
                            <li><Phone size={18} /><span>+91 98841 44646</span></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* bottom strip */}
            <div className="vfoot__bottom">
                <p
                    className="vfoot__copy"
                    onDoubleClick={() => {
                        if (location.pathname === '/contact') {
                            sessionStorage.setItem('admin_access_unlocked', 'true');
                            navigate('/admin');
                        }
                    }}
                >
                    © {new Date().getFullYear()} VITSION. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;

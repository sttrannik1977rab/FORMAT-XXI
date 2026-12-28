import styles from './Logo.module.css';

export const Logo = () => {
    return (
        <div className={styles.logo}>
            <svg 
                className={styles.logoIcon}
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 200 128" 
                width="200" 
                height="128"
            >
                <defs>
                    <linearGradient id="neonGrad" gradientUnits="userSpaceOnUse" x1="45" y1="33" x2="95" y2="96">
                    <stop offset="0%" stop-color="#00F0FF"/>
                    <stop offset="50%" stop-color="#3CFFB0"/>
                    <stop offset="100%" stop-color="#A8FF00"/>
                    </linearGradient>
                    <radialGradient id="innerBg" cx="50%" cy="50%" r="70%">
                    <stop offset="0%" stop-color="#1E1E3A"/>
                    <stop offset="100%" stop-color="#0D0D1A"/>
                    </radialGradient>
                    <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.5" result="blur1"/>
                    <feGaussianBlur stdDeviation="5.5" result="blur2"/>
                    <feMerge><feMergeNode in="blur2"/><feMergeNode in="blur1"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="0.5" result="blur"/>
                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>

                {/* Треугольник (масштаб 1/4)*/}
                <g filter="url(#glow)">
                    <path d="M 45 33
                            Q 33 64 45 96
                            Q 70 87 95 64
                            Q 70 41 45 33
                            Z"
                        fill="url(#innerBg)" stroke="url(#neonGrad)" stroke-width="3"
                        stroke-linejoin="round" stroke-linecap="round"/>
                </g>

                {/* XXI по центру (масштаб 1/4) */}
                <g filter="url(#softGlow)" stroke="url(#neonGrad)" stroke-width="2" stroke-linecap="round" fill="none">
                    <line x1="52" y1="56" x2="56" y2="73"/>
                    <line x1="56" y1="56" x2="52" y2="73"/>
                    <line x1="61" y1="56" x2="65" y2="73"/>
                    <line x1="65" y1="56" x2="61" y2="73"/>
                    <line x1="72" y1="56" x2="72" y2="73"/>
                </g>

                {/* F (масштаб 1/4) */}
                <text x="16" y="73" font-family="'Segoe UI', 'Arial', sans-serif" font-size="25" font-weight="700"
                        fill="url(#neonGrad)" filter="url(#softGlow)">F</text>
                {/*RMAT (масштаб 1/4) */}
                <text x="101" y="73" font-family="'Segoe UI', 'Arial', sans-serif" font-size="25" font-weight="700"
                        fill="url(#neonGrad)" filter="url(#softGlow)">RMAT</text>
            </svg>
        </div>
    );
};
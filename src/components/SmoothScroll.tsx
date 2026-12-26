import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';

const SmoothScroll = () => {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const lenis = new Lenis({
            duration: 1.0,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 1.5,
        });

        function update(time: number) {
            lenis.raf(time * 1000);
        }

        // keep the scroll on real time: GSAP otherwise stretches time after a slow frame
        gsap.ticker.lagSmoothing(0);
        gsap.ticker.add(update);

        return () => {
            gsap.ticker.remove(update);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
        };
    }, []);

    return null;
};

export default SmoothScroll;

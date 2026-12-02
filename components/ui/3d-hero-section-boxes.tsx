"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Spline from '@splinetool/react-spline';
import { useAuth } from '@/contexts/AuthContext';

function HeroSplineBackground() {
  const [splineLoaded, setSplineLoaded] = useState(false);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      pointerEvents: 'auto',
      overflow: 'hidden',
      background: 'radial-gradient(circle at 50% 35%, rgba(59, 130, 246, 0.16), rgba(12, 15, 23, 0.98) 65%)',
    }}>
      {!splineLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.08)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
      )}
      <Spline
        style={{
          width: '100%',
          height: '100vh',
          pointerEvents: 'auto',
        }}
        scene="https://prod.spline.design/dJqTIQ-tE3ULUPMi/scene.splinecode"
        onLoad={() => setSplineLoaded(true)}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: `
            linear-gradient(to right, rgba(0, 0, 0, 0.8), transparent 30%, transparent 70%, rgba(0, 0, 0, 0.8)),
            linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.9))
          `,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

function HeroContent() {
  const router = useRouter();
  const { user, demoSignIn } = useAuth();
  const [launchingDemo, setLaunchingDemo] = useState(false);

  const handleLaunchDemo = async () => {
    if (user) {
      router.push('/dashboard');
      return;
    }
    setLaunchingDemo(true);
    await demoSignIn('user');
    router.push('/dashboard');
  };

  return (
    <div className="text-white px-4 max-w-screen-xl mx-auto w-full flex flex-col lg:flex-row justify-between items-start lg:items-center py-16">

      <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight tracking-wide">
          Secure <br />
          <span className="text-blue-500">Proxy Network</span> for Minecraft
        </h1>
        <div className="text-sm text-gray-300 opacity-90 mt-4">
          DDoS PROTECTION \ PROXY MANAGEMENT \ REAL-TIME MONITORING \ LOW LATENCY
        </div>
      </div>

      <div className="w-full lg:w-1/2 pl-0 lg:pl-8 flex flex-col items-start">
        <p className="text-base sm:text-lg opacity-80 mb-6 max-w-md">
          Protect your Minecraft servers with our secure proxy network. Create, manage, and monitor your proxies with enterprise-grade DDoS protection and real-time analytics.
        </p>
        <div className="flex pointer-events-auto flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-3">
          <Link
            href="#features"
            className="border border-white text-white font-semibold py-2.5 sm:py-3.5 px-6 sm:px-8 rounded-2xl transition duration-300 w-full sm:w-auto hover:bg-white hover:text-black text-center"
          >
            Learn More
          </Link>
          <button
            type="button"
            onClick={handleLaunchDemo}
            disabled={launchingDemo}
            className="pointer-events-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 sm:py-3.5 px-6 sm:px-8 rounded-2xl transition duration-300 hover:scale-105 flex items-center justify-center w-full sm:w-auto disabled:opacity-60"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4C11.4477 4 11 4.44772 11 5V11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H11V19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19V13H19C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11H13V5C13 4.44772 12.5523 4 12 4Z" fill="currentColor" />
            </svg>
            {user ? 'Open Dashboard' : launchingDemo ? 'Launching Demo...' : 'Launch Live Demo'}
          </button>
        </div>
      </div>

    </div>
  );
}

const HeroSection = () => {
  const heroContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroContentRef.current) {
        requestAnimationFrame(() => {
          const scrollPosition = window.pageYOffset;
          const maxScroll = 400;
          const opacity = 1 - Math.min(scrollPosition / maxScroll, 1);
          if (heroContentRef.current) {
            heroContentRef.current.style.opacity = opacity.toString();
          }
        });
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      <div className="relative min-h-screen">
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <HeroSplineBackground />
        </div>

        <div ref={heroContentRef} style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10, pointerEvents: 'none'
        }}>
          <HeroContent />
        </div>
      </div>

      <div className="bg-black relative z-10">
        <div className="container mx-auto px-4 py-16 text-white">
          <h2 className="text-4xl font-bold text-center mb-8">Enterprise-Grade Protection</h2>
          <p className="text-center max-w-xl mx-auto opacity-80">Built on the same infrastructure that protects Fortune 500 companies, MCShield provides unmatched reliability and performance for your Minecraft server.</p>
        </div>
      </div>
    </div>
  );
};

export { HeroSection };

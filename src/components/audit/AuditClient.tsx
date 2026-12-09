'use client';

import { AuditToolbar } from './AuditToolbar';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { useState, useCallback, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import type { UploadedImage } from '@/components/audit/CenterUpload';
import { ScreenshotUpload } from '@/components/audit/ScreenshotUpload';
import { HomeSections } from '@/components/home/HomeSections';
import type { NewsHeadline } from '@/lib/newsletter/headlines';
import { SkillPackGate } from '@/components/home/SkillPackGate';
import { Dialog } from '@/components/ui/Dialog';
import Footer from '@/components/layout/Footer';
import { DEMO_ANALYSIS_RESULTS, DEMO_SCREENSHOT_FALLBACK } from '@/data/demo-audit';
import { RemainingAuditsBanner } from '@/components/audit/RemainingAuditsBanner';
import { useAuditCount } from '@/hooks/useAuditCount';
import type { AnalysisResults, AuditStep, ProductType } from '@/types/audit';
import { trackAuditEvent, setAuditSessionId } from '@/lib/audit/analytics';
import type { NewsletterSource } from '@/types/newsletter';

// Lazy load heavy components that aren't needed on initial paint

// FullPageResults SSRs — it owns the H1 + dashboard mockup (LCP element) on the demo landing.
// Per CLAUDE.md Perf Issue #9 + #12: ssr:false on above-fold content empties the hero.
const FullPageResults = dynamic(
  () => import('@/components/audit/FullPageResults').then(mod => ({ default: mod.FullPageResults }))
);

const UsageLimitModal = dynamic(
  () => import('@/components/audit/UsageLimitModal').then(mod => ({ default: mod.UsageLimitModal })),
  { ssr: false }
);

const PaywallModal = dynamic(
  () => import('@/components/audit/PaywallModal').then(mod => ({ default: mod.PaywallModal })),
  { ssr: false }
);

interface AuditClientProps {
  /**
   * Where the flow starts. Default 'demo' (audit page landing). Pass
   * 'screenshot' to skip the demo and drop straight into upload — used by
   * the homepage hero tool-mode.
   */
  initialStep?: AuditStep;
  /** Render the homepage sections (HomeSections) under the demo. Default true. */
  showSocialProof?: boolean;
  /**
   * 'page' (default): the homepage look, sections on a dotted ground.
   * 'console': inside the console shell on /audit, with a tool bar and no
   * dotted ground (2026-10-28).
   */
  layout?: 'page' | 'console';
  /** Latest newsletter story headlines for the homepage news ticker. */
  headlines?: NewsHeadline[];
}

export default function AuditClient({
  initialStep = 'demo',
  showSocialProof = true,
  layout = 'page',
  headlines = [],
}: AuditClientProps = {}) {
  const inConsole = layout === 'console';
  // Multi-step flow state — landing on the demo result, then upload, then real results
  const [step, setStep] = useState<AuditStep>(initialStep);
  const [productType, setProductType] = useState<ProductType | null>(null);
  const [productTypeSource, setProductTypeSource] = useState<string | null>(null);

  const router = useRouter();
  const startsOnDemo = initialStep === 'demo';

  // Existing state — preload demo so the landing paints a real result
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(
    startsOnDemo
      ? [{
          base64: DEMO_SCREENSHOT_FALLBACK,
          fileName: 'demo-chat-interface.png',
          deviceType: 'desktop',
        }]
      : []
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResults | null>(
    startsOnDemo ? DEMO_ANALYSIS_RESULTS : null
  );
  const [rateLimitError, setRateLimitError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(startsOnDemo);

  // Paywall state
  const {
    auditCount,
    incrementAuditCount,
    isPaywalled,
    auditsRemaining,
    isUnlocked,
    markUnlocked,
    needsUnlock,
    atFinalCap,
  } = useAuditCount();
  const [showPaywall, setShowPaywall] = useState(false);
  const hasAutoOpenedPaywallRef = useRef(false);
  const paywallMode: 'unlock' | 'final' = atFinalCap ? 'final' : 'unlock';

  // User clicked "Get your skills" on the homepage. Navigates to /audit
  // rather than switching step in place, so the tool has one canonical URL that
  // every entry point (homepage CTA, both pattern-page CTAs) shares and that can
  // be measured by pathname. Costs a page navigation the in-place switch didn't.
  //
  // The paywall check stays here: if they're capped, show the modal on the page
  // they're already on instead of navigating them somewhere to be blocked.
  // The hero CTA is the highest-intent click on the site, so the skill-pack ask
  // rides on it rather than sitting somewhere quieter. It is skippable: see the
  // note on the 'interstitial' variant for why a hard gate would be the wrong
  // trade against ~4 completed audits a week.
  const [showSkillsGate, setShowSkillsGate] = useState(false);
  // Newsletter arrivals open the dialog on landing rather than waiting for the
  // hero CTA. Those readers already said yes by clicking a link about the pack,
  // so making them find the ask again loses the intent they arrived with.
  const [gateSource, setGateSource] = useState<NewsletterSource>('homepage-skills-pack');

  // Read from window rather than useSearchParams on purpose: this page is
  // statically rendered, and useSearchParams would force it dynamic (or demand a
  // Suspense boundary) for what is a client-only trigger.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('skills') !== '1') return;
    setGateSource('newsletter-skills-pack');
    setShowSkillsGate(true);
    trackAuditEvent('skills_gate_autoopened', { source: 'newsletter-skills-pack' });
  }, []);

  const handleStartRealAudit = useCallback(() => {
    if (isPaywalled) {
      setShowPaywall(true);
      return;
    }
    setShowSkillsGate(true);
  }, [isPaywalled]);

  // Two ways out of the skills dialog, and they are NOT the same thing.
  //
  // `leaveForAudit` is the deliberate one: the person gave an email, or clicked
  // "Skip, just start my audit". They asked to go on, so we go on.
  //
  // `dismissSkillsGate` is backdrop-click, Escape and the close button. Those
  // mean "I did not want this dialog", not "take me somewhere else" — and they
  // were wired to the same handler, so clicking outside the modal silently
  // navigated people to /audit. Dismissing now just closes it and leaves them on
  // the page they were reading, which is what dismissing means everywhere else.
  const leaveForAudit = useCallback(() => {
    setShowSkillsGate(false);
    router.push('/audit');
  }, [router]);

  const dismissSkillsGate = useCallback(() => {
    trackAuditEvent('skills_gate_dismissed');
    setShowSkillsGate(false);
  }, []);

  // Run analysis against the API
  const runAnalysis = useCallback(async (images: UploadedImage[]) => {
    // Sample-screenshot runs are preview-only — they let the user experience
    // the flow without burning a free-audit credit. Detected via the isSample
    // flag set by ScreenshotUpload.loadSample().
    const isSampleRun = images.some((img) => img.isSample);
    setIsAnalyzing(true);
    setRateLimitError(null);

    try {
      const primaryDeviceType = images[0].deviceType;

      const context = {
        interfaceType: 'other' as const,
        mainConcern: 'usability' as const,
        userGoal: 'exploring-options' as const,
        deviceType: primaryDeviceType,
      };

      const imagesPayload = images.map(img => ({
        base64: img.base64.split(',')[1],
        deviceType: img.deviceType,
      }));

      const role = typeof window !== 'undefined' ? window.localStorage.getItem('aiux:role') : null;

      const response = await fetch('/api/patterns/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          context,
          imageBase64: imagesPayload[0].base64,
          images: imagesPayload,
          deviceType: primaryDeviceType,
          productType,
          productTypeSource,
          isSample: isSampleRun,
          ...(role ? { role } : {}),
        }),
      });

      const data = await response.json();

      if (response.status === 429) {
        setRateLimitError(data.message || "You've used all your free analyses for today. Come back tomorrow!");
        setUploadedImages([]);
        setStep('screenshot');
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      setAnalysisResults(data as AnalysisResults);
      // Stamp every subsequent results-page event (CTAs, chat, gap links) with
      // this audit's id so the funnel is session-attributable. Must be set before
      // the audit_session_completed / audit_gap_found events fire below.
      setAuditSessionId((data as AnalysisResults).id ?? null);
      // Only burn a free-audit credit when the run actually surfaced findings.
      // Empty runs (the audit returned no applicable gaps — usually because the
      // screenshot isn't an AI product surface) shouldn't count against the
      // user's free quota; the empty-state UX in FullPageResults nudges them
      // to try a different screenshot, which would otherwise hit the paywall.
      const gapsFound = data.topGaps?.length || 0;
      if (gapsFound > 0 && !isSampleRun) {
        incrementAuditCount();
        // Don't auto-fire the unlock modal here — let the user explore their
        // results first. The paywall will surface naturally when they attempt
        // a re-audit (handleClear / handleScreenshotUpload / handleStartRealAudit
        // all gate on isPaywalled), or on next homepage mount via the
        // returning-exhausted-user effect below.
      }
      trackAuditEvent('audit_session_completed', {
        score: data.score,
        productType,
        gapsFound,
      });

      // Track individual gaps found
      if (data.topGaps) {
        for (const gap of data.topGaps) {
          trackAuditEvent('audit_gap_found', {
            pattern: gap.pattern,
            status: gap.status,
            productType,
          });
        }
      }
    } catch (error) {
      console.error('Analysis error:', error);
      setStep('screenshot');
    } finally {
      setIsAnalyzing(false);
    }
  }, [productType, productTypeSource, incrementAuditCount]);

  // Handle analyze from ScreenshotUpload — user clicked "Analyze"
  const handleScreenshotUpload = useCallback(async (images: UploadedImage[]) => {
    // Sample-screenshot runs bypass the paywall — they're preview-only and
    // don't burn a credit (handled in runAnalysis).
    const isSampleRun = images.some((img) => img.isSample);
    if (isPaywalled && !isSampleRun) {
      setShowPaywall(true);
      return;
    }

    setUploadedImages(images);
    setStep('results');
    await runAnalysis(images);
  }, [isPaywalled, runAnalysis]);

  // Handle clear/reset — "Run Another Audit" returns to upload (not the demo)
  const handleClear = useCallback(() => {
    if (isPaywalled) {
      setShowPaywall(true);
      return;
    }
    setUploadedImages([]);
    setAnalysisResults(null);
    setAuditSessionId(null);
    setIsAnalyzing(false);
    setIsDemoMode(false);
    setStep('screenshot');
    setProductType(null);
    setProductTypeSource(null);
  }, [isPaywalled]);

  // Determine if we're in the upload-intake step (only the upload screen renders the intake chrome)
  const isIntakeFlow = step === 'screenshot';
  const isResultsView = step === 'demo' || step === 'results';

  // Auto-open the paywall modal once per mount for returning exhausted users
  useEffect(() => {
    if (
      !hasAutoOpenedPaywallRef.current &&
      isPaywalled &&
      step === 'screenshot' &&
      !isDemoMode
    ) {
      hasAutoOpenedPaywallRef.current = true;
      setShowPaywall(true);
    }
  }, [isPaywalled, step, isDemoMode]);

  // Fire demo-viewed analytics once on mount when landing on demo
  useEffect(() => {
    if (step === 'demo') {
      // Fresh demo view — ensure no stale real-audit session id leaks onto
      // demo events if this mounts after a prior audit in the same SPA session.
      setAuditSessionId(null);
      trackAuditEvent('audit_demo_viewed', {
        source:
          typeof window !== 'undefined' && window.location.pathname === '/'
            ? 'homepage'
            : 'audit-page',
      });
    }
    // Landing straight on the upload screen (i.e. /audit). This is the real
    // "reached the tool" signal now: a pattern reader can arrive here without
    // ever loading the homepage, so counting homepage views as the funnel entry
    // would miss them entirely and let later steps exceed 100% of step one.
    if (step === 'screenshot') {
      setAuditSessionId(null);
      trackAuditEvent('audit_upload_viewed', {
        referrerHost:
          typeof document !== 'undefined' && document.referrer
            ? (() => {
                try {
                  return new URL(document.referrer).host;
                } catch {
                  return 'unknown';
                }
              })()
            : 'direct',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show nudge/banner conditions
  const oneRemaining = auditsRemaining === 1 && (isUnlocked ? auditCount >= 1 : false);
  const showIntakeBanner = oneRemaining && isIntakeFlow;

  return (
    <div className={step === 'demo' ? 'min-h-screen' : ''}>
      {/* Rate Limit Modal */}
      {rateLimitError && (
        <UsageLimitModal
          message={rateLimitError}
          onClose={() => setRateLimitError(null)}
        />
      )}

      {/* Skill-pack ask on the way into the audit. Skippable by design. */}
      <Dialog
        open={showSkillsGate}
        onClose={dismissSkillsGate}
        ariaLabel="Help your AI tool design better AI products"
        size="xl"
        bare
      >
        <SkillPackGate
          variant="interstitial"
          source={gateSource}
          onDone={leaveForAudit}
          onDismiss={dismissSkillsGate}
        />
      </Dialog>

      {/* Paywall Modal */}
      {showPaywall && (
        <PaywallModal
          mode={paywallMode}
          auditCountAtTrigger={auditCount}
          onClose={() => setShowPaywall(false)}
          onUnlocked={markUnlocked}
        />
      )}

      {isIntakeFlow && (
        <section
          className={
            inConsole
              ? 'pt-loose pb-roomy'
              : 'pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 md:pb-16 bg-background-console bg-dot-pattern'
          }
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {inConsole && <AuditToolbar phase="upload" />}
            {/* Back. Two different meanings depending on how the user got here,
                and conflating them was a live bug: the demo-state reset below
                was rendered unconditionally, so on /audit (where nobody passed
                through the demo step) Back would drop the user into the
                homepage's sample audit of a product they'd never seen, while
                the URL still read /audit.

                On /audit, Back means "return where you came from" — the pattern
                page, the homepage, wherever — which the browser already knows.
                router.back() handles every entry point without threading a
                ?from= param around; the fallback covers direct links and
                bookmarks, where there is no same-origin history to return to. */}
            {!inConsole && <div className="mb-4 sm:mb-6">
              <button
                type="button"
                onClick={() => {
                  if (!startsOnDemo) {
                    const cameFromThisSite =
                      typeof document !== 'undefined' &&
                      document.referrer &&
                      new URL(document.referrer).origin === window.location.origin;
                    if (cameFromThisSite) router.back();
                    else router.push('/');
                    return;
                  }
                  setStep('demo');
                  setUploadedImages([{
                    base64: DEMO_SCREENSHOT_FALLBACK,
                    fileName: 'demo-chat-interface.png',
                    deviceType: 'desktop',
                  }]);
                  setAnalysisResults(DEMO_ANALYSIS_RESULTS);
                  setAuditSessionId(null);
                  setIsDemoMode(true);
                  setProductType(null);
                  setProductTypeSource(null);
                }}
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
                Back
              </button>
            </div>}

            {showIntakeBanner && (
              <div className="mb-6 max-w-lg mx-auto">
                <RemainingAuditsBanner auditsRemaining={auditsRemaining} />
              </div>
            )}

            <ScreenshotUpload
              productType={productType}
              onProductTypeChange={(type, source) => {
                setProductType(type);
                setProductTypeSource(source);
                // Not a funnel "step" — it is the product type being resolved,
                // by a manual pick, auto-classification, or a sample load. The
                // auto case is the log's best proxy for a real upload, since
                // classification only runs once an image is in hand.
                trackAuditEvent('audit_product_type_detected', { productType: type, source });
              }}
              onAnalyze={handleScreenshotUpload}
            />
          </div>
        </section>
      )}

      {isResultsView && (
        <section className={inConsole ? 'pt-loose' : 'bg-background-primary'}>
          {/* The homepage hero is plain white (2026-12-08); the dotted ground
              starts below the fold in HomeSections. */}
          {inConsole && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <AuditToolbar
                phase={isAnalyzing ? 'analyse' : 'results'}
                actions={
                  !isAnalyzing && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="inline-flex items-center gap-1.5 px-default py-tight rounded-pill border border-border-primary bg-background-primary text-sm font-medium text-text-primary hover:bg-background-secondary transition-colors"
                    >
                      <ArrowPathIcon className="w-4 h-4" aria-hidden />
                      Run another audit
                    </button>
                  )
                }
              />
            </div>
          )}
          <FullPageResults
            inConsole={inConsole}
            results={analysisResults}
            onNewAudit={handleClear}
            isAnalyzing={isAnalyzing}
            isDemoMode={isDemoMode}
            screenshotUrl={uploadedImages[0]?.base64}
            screenshotDeviceType={uploadedImages[0]?.deviceType}
            screenshots={uploadedImages.map((img) => ({ url: img.base64, deviceType: img.deviceType }))}
            onStartRealAudit={step === 'demo' ? handleStartRealAudit : undefined}
            auditsRemaining={auditsRemaining}
            isPaywalled={isPaywalled}
            auditCount={auditCount}
            isUnlocked={isUnlocked}
          />
        </section>
      )}

      {/* Homepage sections below the showcase. The closing button shares the
          hero's handler, so both go through one paywall check and dialog. */}
      {step === 'demo' && showSocialProof && <HomeSections onStart={handleStartRealAudit} headlines={headlines} />}

      {/* Footer — only on the demo landing, not the audit/results view */}
      {step === 'demo' && <Footer />}
    </div>
  );
}

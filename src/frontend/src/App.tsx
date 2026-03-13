import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Eye,
  Play,
  Shield,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import type React from "react";

// ─── NAV ────────────────────────────────────────────────────────────────────
function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 backdrop-blur-md bg-background/80">
      <div className="container max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
        <a href="/" className="flex items-center gap-2" data-ocid="nav.link">
          <img
            src="/assets/uploads/BrokerOne-1.jpg"
            alt="BrokerOne"
            className="h-9 w-auto object-contain"
          />
        </a>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-sm font-semibold"
          data-ocid="nav.primary_button"
        >
          Start Free Trial
        </Button>
      </div>
    </header>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient grid-pattern overflow-hidden pt-16">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/8 blur-3xl pointer-events-none" />

      <div className="container max-w-5xl mx-auto px-6 text-center relative z-10">
        <Badge
          variant="outline"
          className="mb-6 border-primary/40 text-primary bg-primary/10 px-4 py-1.5 text-sm font-medium tracking-wide animate-fade-in"
        >
          <Zap className="w-3.5 h-3.5 mr-1.5" />
          AI-Powered Freight Brokerage
        </Badge>

        <h1 className="font-display text-5xl md:text-7xl font-800 leading-[1.05] tracking-tight mb-4 animate-fade-up">
          Your Brokerage.
          <br />
          <span className="text-gradient">Powered by AI.</span>
        </h1>

        <h2
          className="font-display text-xl md:text-2xl font-600 tracking-wide mb-6 accent-text animate-fade-up"
          style={{ animationDelay: "0.05s", opacity: 0 }}
        >
          The Command Center for AI Logistics
        </h2>

        <p
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          Streamline Your Freight Brokerage with AI-Powered Solutions for
          Quoting, Dispatching, and Shipment Tracking
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow text-base font-semibold px-8 h-12"
            data-ocid="hero.primary_button"
          >
            <ArrowRight className="w-4 h-4 mr-2" />
            Claim Your AI Team
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border/60 text-foreground hover:bg-muted/40 text-base font-semibold px-8 h-12"
            data-ocid="hero.secondary_button"
          >
            Schedule a Demo
          </Button>
        </div>

        <div
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> No credit card
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> 14-day free trial
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> Live in minutes
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── EXPLAINER VIDEO ─────────────────────────────────────────────────────────
function ExplainerVideo() {
  return (
    <section
      className="py-24 bg-muted/20 relative overflow-hidden"
      id="demo-video"
      data-ocid="video.section"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="container max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <Badge
            variant="outline"
            className="mb-4 border-primary/40 text-primary bg-primary/10 px-4 py-1.5 text-sm font-medium"
          >
            <Play className="w-3.5 h-3.5 mr-1.5" />
            Product Demo
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-4">
            See Broker One <span className="accent-text">in Action</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch how AI employees handle an entire freight cycle — from quote
            request to POD — in under 90 seconds.
          </p>
        </div>

        {/* Video container */}
        <div className="relative rounded-2xl overflow-hidden border border-primary/30 shadow-glow bg-card">
          {/* Glow border overlay */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-primary/20 pointer-events-none z-10" />

          {/* 16:9 aspect ratio wrapper */}
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
              title="Broker One Demo Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
            {/* Decorative play overlay — visual only, iframe handles clicks */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center backdrop-blur-sm shadow-glow opacity-0 group-hover:opacity-100 transition-opacity">
                <Play
                  className="w-8 h-8 text-primary ml-1"
                  fill="currentColor"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CTAs below video */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow font-semibold px-8 h-12"
            data-ocid="video.primary_button"
          >
            Watch Full Demo <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <button
            type="button"
            className="text-sm accent-text font-semibold hover:underline underline-offset-4 transition-all"
            data-ocid="video.secondary_button"
          >
            Or schedule a live walkthrough →
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── TWO PORTALS ─────────────────────────────────────────────────────────────
const brokerBullets = [
  "Loads appear. AI quotes. You approve.",
  "Shipments move. AI tracks. You handle exceptions.",
  "Carriers deliver. AI collects docs. You get paid.",
];
const shipperBullets = [
  "Request quotes without email",
  "Track loads without calling",
  "Get PODs without waiting",
];

function TwoPortals() {
  return (
    <section className="py-24 bg-background" id="portals">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-4">
            Two Portals.{" "}
            <span className="accent-text">One Connected Experience.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Broker Portal */}
          <Card
            className="card-shine border-primary/30 bg-card shadow-card group hover:border-primary/60 transition-all duration-300"
            data-ocid="portals.item.1"
          >
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <Badge
                  variant="outline"
                  className="border-primary/30 text-primary text-xs"
                >
                  Command Center
                </Badge>
              </div>
              <h3 className="font-display text-2xl font-700 mb-1">
                The Broker Portal
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Your command center
              </p>

              <ul className="space-y-4 mb-8">
                {brokerBullets.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-foreground/90 leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant="outline"
                className="border-primary/40 text-primary hover:bg-primary/10 font-semibold group-hover:border-primary/70 transition-colors"
                data-ocid="portals.broker.button"
              >
                Preview Broker Portal <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Shipper Portal */}
          <Card
            className="card-shine border-border/60 bg-card shadow-card group hover:border-primary/40 transition-all duration-300"
            data-ocid="portals.item.2"
          >
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Users className="w-5 h-5 text-muted-foreground" />
                </div>
                <Badge
                  variant="outline"
                  className="border-border/60 text-muted-foreground text-xs"
                >
                  Customer Window
                </Badge>
              </div>
              <h3 className="font-display text-2xl font-700 mb-1">
                The Shipper Portal
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Your customers&apos; window
              </p>

              <ul className="space-y-4 mb-8">
                {shipperBullets.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-3 h-3 text-muted-foreground" />
                    </div>
                    <span className="text-foreground/90 leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant="outline"
                className="border-border/60 text-foreground hover:bg-muted/40 font-semibold transition-colors"
                data-ocid="portals.shipper.button"
              >
                Preview Shipper Portal <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCT SCREENSHOTS ─────────────────────────────────────────────────────
const screenshotTabs = [
  {
    id: "broker-dashboard",
    label: "Broker Dashboard",
    image: "/assets/generated/screenshot-broker-dashboard.dim_1200x750.png",
    caption: "All active loads, AI status updates, and revenue in one view.",
    ocid: "screenshots.tab.1",
  },
  {
    id: "load-tracking",
    label: "Load Tracking",
    image: "/assets/generated/screenshot-load-tracking.dim_1200x750.png",
    caption: "Real-time milestone tracking with automated customer updates.",
    ocid: "screenshots.tab.2",
  },
  {
    id: "ai-quoting",
    label: "AI Quoting",
    image: "/assets/generated/screenshot-ai-quoting.dim_1200x750.png",
    caption:
      "AI-matched carrier options with rates, transit times, and reliability scores.",
    ocid: "screenshots.tab.3",
  },
  {
    id: "shipper-portal",
    label: "Shipper Portal",
    image: "/assets/generated/screenshot-shipper-portal.dim_1200x750.png",
    caption:
      "Your customers self-serve quotes, track loads, and access documents.",
    ocid: "screenshots.tab.4",
  },
];

function ProductScreenshots() {
  return (
    <section className="py-24 bg-background" id="screenshots">
      <div className="container max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-4">
            Every Tool Your Team Needs.{" "}
            <span className="accent-text">Zero New Hires.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A peek inside the platform your AI employees run on.
          </p>
        </div>

        <Tabs defaultValue="broker-dashboard" className="w-full">
          {/* Tab List */}
          <TabsList className="flex flex-wrap h-auto gap-1 p-1 mb-8 bg-muted/30 border border-border/60 rounded-xl mx-auto w-fit">
            {screenshotTabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="px-4 py-2 text-sm font-medium rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow-sm transition-all"
                data-ocid={tab.ocid}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Tab Panels */}
          {screenshotTabs.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
              className="mt-0"
              data-ocid="screenshots.panel"
            >
              {/* Browser Frame */}
              <div className="rounded-xl border border-primary/30 shadow-glow overflow-hidden bg-card">
                {/* Mock browser top bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-muted/40 border-b border-border/60">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="h-5 rounded-md bg-muted/60 border border-border/40 flex items-center px-3">
                      <span className="text-xs text-muted-foreground font-mono truncate">
                        app.brokerone.ai / {tab.id}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Screenshot image */}
                <div className="relative overflow-hidden">
                  <img
                    src={tab.image}
                    alt={tab.label}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                  {/* Subtle bottom fade */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-card/40 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Caption */}
              <p className="mt-4 text-center text-muted-foreground text-sm">
                <span className="font-semibold text-foreground/80">
                  {tab.label}:
                </span>{" "}
                {tab.caption}
              </p>
            </TabsContent>
          ))}
        </Tabs>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow font-semibold px-8 h-12"
            data-ocid="screenshots.primary_button"
          >
            Start Free Trial <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── PROBLEM ─────────────────────────────────────────────────────────────────
function Problem() {
  return (
    <section className="py-24 bg-muted/20" id="problem">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-8">
          The Problem You Know Too Well
        </h2>

        <div className="rounded-2xl border border-border/60 bg-card shadow-card p-8 md:p-12 mb-10">
          <p className="font-display text-2xl md:text-3xl font-700 leading-tight text-foreground mb-2">
            A single load = <span className="accent-text">47 emails</span>,{" "}
            <span className="accent-text">12 phone calls</span>,{" "}
            <span className="accent-text">6 logins</span>, and{" "}
            <span className="accent-text">3 spreadsheets</span>.
          </p>
        </div>

        <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-3xl mx-auto">
          Your team spends more time chasing updates than moving freight. Sales
          quotes blind. Ops checks loads manually. Customers call for status.
          Carriers get chased for documents. By Friday, your team is
          exhausted—but only 40% of their time actually moved freight.
        </p>

        <p className="font-display text-2xl font-700 text-foreground">
          This isn&apos;t a people problem.{" "}
          <span className="accent-text">It&apos;s a workflow problem.</span>
        </p>
      </div>
    </section>
  );
}

// ─── AI EMPLOYEES ─────────────────────────────────────────────────────────────
type Employee = {
  initial: string;
  name: string;
  role: string;
  hired: string;
  icon: React.ReactNode;
  description: string;
  quote: string;
  cta: string;
  ocid: string;
};

const employees: Employee[] = [
  {
    initial: "A",
    name: "Alex",
    role: "AI Sales Employee",
    hired: "Lead Capture & Quoting",
    icon: <Zap className="w-4 h-4" />,
    description:
      "Watch Alex pull shipment requests from emails, portals, and CRM—then prepare quotes before your sales team finishes coffee.",
    quote: "Alex quoted 3 loads while I was in my first meeting.",
    cta: "See Alex in action →",
    ocid: "employees.alex",
  },
  {
    initial: "J",
    name: "Jordan",
    role: "AI Operations Employee",
    hired: "Dispatch to Delivery",
    icon: <Truck className="w-4 h-4" />,
    description:
      "Jordan tracks every load from carrier dispatch to POD. Monitors milestones. Flags delays. Updates customers automatically.",
    quote: "Jordan handled 47 check calls yesterday. I handled 0.",
    cta: "See Jordan's dashboard →",
    ocid: "employees.jordan",
  },
  {
    initial: "C",
    name: "Casey",
    role: "AI Monitoring Employee",
    hired: "Shipment Visibility",
    icon: <Eye className="w-4 h-4" />,
    description:
      "Casey watches every in-transit load across ELD data, MacroPoint, FourKites, and carrier pings. Spots exceptions before they become emergencies.",
    quote: "Casey caught a detention risk at 6 AM. I fixed it by 6:15.",
    cta: "See exception alert →",
    ocid: "employees.casey",
  },
  {
    initial: "T",
    name: "Taylor",
    role: "AI Intelligence Employee",
    hired: "Operational Insights",
    icon: <BarChart3 className="w-4 h-4" />,
    description:
      "Taylor analyzes your shipment history, carrier performance, and bottlenecks. Surfaces trends your team can act on.",
    quote:
      "Taylor showed me which carriers actually deliver on time. We saved 12% on accessorials.",
    cta: "View sample insights →",
    ocid: "employees.taylor",
  },
];

function AIEmployees() {
  return (
    <section className="py-24 bg-background" id="ai-employees">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-3">
            Meet Your <span className="accent-text">AI Employees</span>
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            Hired. Trained. Working. Today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {employees.map((emp, idx) => (
            <Card
              key={emp.name}
              className="card-shine border-border/60 bg-card shadow-card hover:border-primary/40 transition-all duration-300 group"
              data-ocid={`employees.item.${idx + 1}`}
            >
              <CardContent className="p-7">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-lg font-700 accent-text">
                      {emp.initial}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display text-xl font-700">
                        {emp.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="border-primary/30 text-primary text-xs px-2"
                      >
                        {emp.icon}
                        <span className="ml-1">
                          {emp.role.replace("AI ", "").replace(" Employee", "")}
                        </span>
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground/60">
                        Hired for:
                      </span>{" "}
                      {emp.hired}
                    </p>
                  </div>
                </div>

                <p className="text-foreground/80 text-sm leading-relaxed mb-5">
                  {emp.description}
                </p>

                <blockquote className="border-l-2 border-primary/50 pl-4 mb-5">
                  <p className="text-sm italic text-foreground/70">
                    &ldquo;{emp.quote}&rdquo;
                  </p>
                </blockquote>

                <button
                  type="button"
                  className="text-sm accent-text font-semibold hover:underline underline-offset-4 flex items-center gap-1 transition-all"
                  data-ocid={`${emp.ocid}.button`}
                >
                  {emp.cta}
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
const steps = [
  {
    num: "01",
    title: "Capture",
    detail: "Shipper emails request → AI captures details → AI prepares quote",
  },
  {
    num: "02",
    title: "Dispatch",
    detail: "You approve → AI finds carrier → AI schedules pickup",
  },
  {
    num: "03",
    title: "Track",
    detail: "Load moves → AI tracks → AI updates customer",
  },
  {
    num: "04",
    title: "Close",
    detail: "Delivered → AI collects POD → AI closes load",
  },
];

function HowItWorks() {
  return (
    <section className="py-24 bg-muted/20" id="how-it-works">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-4">
            Run 3 Loads <span className="accent-text">While You Read This</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how Broker One handles a real shipment cycle—without your team
            touching it.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px step-connector" />

          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="flex flex-col items-center text-center"
                data-ocid={`steps.item.${i + 1}`}
              >
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-primary/15 border-2 border-primary/40 flex items-center justify-center mb-4 shadow-glow-sm">
                  <span className="font-display text-xl font-700 accent-text">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-display text-lg font-700 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block rounded-2xl border border-primary/30 bg-primary/5 px-8 py-5 mb-8">
            <p className="font-display text-2xl font-700">
              Total manual work:{" "}
              <span className="accent-text">Under 2 minutes.</span>
            </p>
          </div>
          <div>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow font-semibold px-8 h-12"
              data-ocid="howit.primary_button"
            >
              Try it with your load <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    quote:
      "We added 30% more volume without adding headcount. The AI employees just... work.",
    name: "Sarah",
    title: "Operations Director",
    company: "Apex Logistics",
    initial: "S",
  },
  {
    quote:
      "Our customers stopped calling for status. They just check the portal. It's weirdly quiet now.",
    name: "Mike",
    title: "Founder",
    company: "Midwest Freight",
    initial: "M",
  },
  {
    quote:
      "Taylor flagged a carrier trend that was costing us $4k/month. Fixed in one week.",
    name: "Jenna",
    title: "VP Operations",
    company: "Coastline Transport",
    initial: "J",
  },
];

function Testimonials() {
  return (
    <section className="py-24 bg-background" id="testimonials">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-700 tracking-tight mb-4">
            Built for the Brokerages{" "}
            <span className="accent-text">Defining the Next Decade</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Trusted by teams moving 50–5,000 loads per month
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {testimonials.map((t, i) => (
            <Card
              key={t.name}
              className="border-border/60 bg-card shadow-card hover:border-primary/30 transition-all duration-300"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <CardContent className="p-7">
                <div className="mb-5">
                  <div className="text-primary text-3xl font-serif leading-none mb-3">
                    &ldquo;
                  </div>
                  <p className="text-foreground/85 leading-relaxed italic text-sm">
                    {t.quote}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                  <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-sm font-700 accent-text">
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.title} · {t.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <button
            type="button"
            className="text-sm accent-text font-semibold hover:underline underline-offset-4"
            data-ocid="testimonials.secondary_button"
          >
            Read customer stories →
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ────────────────────────────────────────────────────────────────
const trustBadges = [
  { icon: <Shield className="w-4 h-4" />, text: "No credit card" },
  { icon: <Users className="w-4 h-4" />, text: "No implementation team" },
  { icon: <Zap className="w-4 h-4" />, text: "No training required" },
];

function FinalCTA() {
  return (
    <section className="py-24 cta-gradient relative overflow-hidden" id="cta">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="container max-w-3xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-display text-4xl md:text-6xl font-800 tracking-tight mb-4">
          Stop Coordinating.{" "}
          <span className="accent-text">Start Operating.</span>
        </h2>
        <p className="text-xl text-muted-foreground mb-10">
          Join 200+ brokerages running freight with AI employees.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          {trustBadges.map((b) => (
            <div
              key={b.text}
              className="flex items-center gap-2 bg-card/40 border border-border/60 rounded-full px-5 py-2.5 text-sm text-foreground/80 backdrop-blur-sm"
            >
              <span className="text-primary">{b.icon}</span>
              {b.text}
            </div>
          ))}
        </div>

        <Button
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow text-lg font-700 font-display px-10 h-14 mb-6"
          data-ocid="cta.primary_button"
        >
          <ArrowRight className="w-5 h-5 mr-2" />
          Claim Your AI Team
        </Button>

        <div>
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="cta.secondary_button"
          >
            See it in action first?{" "}
            <span className="accent-text font-semibold hover:underline underline-offset-4">
              Schedule a personalized demo →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="border-t border-border/60 bg-background py-10">
      <div className="container max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img
            src="/assets/uploads/BrokerOne-1.jpg"
            alt="BrokerOne"
            className="h-7 w-auto object-contain"
          />
        </div>
        <p className="text-sm text-muted-foreground text-center">
          &copy; {year}. Built with <span className="text-red-400">♥</span>{" "}
          using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-text hover:underline underline-offset-4"
          >
            caffeine.ai
          </a>
        </p>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <a
            href="/privacy"
            className="hover:text-foreground transition-colors"
            data-ocid="footer.link"
          >
            Privacy
          </a>
          <a
            href="/terms"
            className="hover:text-foreground transition-colors"
            data-ocid="footer.link"
          >
            Terms
          </a>
          <a
            href="/contact"
            className="hover:text-foreground transition-colors"
            data-ocid="footer.link"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <ExplainerVideo />
        <TwoPortals />
        <ProductScreenshots />
        <Problem />
        <AIEmployees />
        <HowItWorks />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

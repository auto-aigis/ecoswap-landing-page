"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Leaf,
  Search,
  Zap,
  ShieldCheck,
  ArrowRight,
  Check,
  Globe,
  Recycle,
  TreePine,
  Star,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features: Feature[] = [
    {
      icon: <Search className="h-6 w-6 text-emerald-600" />,
      title: "Instant Product Analysis",
      description:
        "Paste any product name, receipt, or shopping cart link and get a full sustainability breakdown in seconds.",
    },
    {
      icon: <Zap className="h-6 w-6 text-emerald-600" />,
      title: "AI-Powered Eco Scores",
      description:
        "Our NLP engine analyzes materials, supply chain ethics, and carbon impact explained in plain English.",
    },
    {
      icon: <Recycle className="h-6 w-6 text-emerald-600" />,
      title: "3 Greener Alternatives",
      description:
        "Instantly get three verified sustainable alternatives ranked by eco-score and price compatibility.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />,
      title: "Verified & Transparent",
      description:
        "Every recommendation is backed by verified sustainability data from trusted certification bodies.",
    },
    {
      icon: <Globe className="h-6 w-6 text-emerald-600" />,
      title: "Any Product, Any Category",
      description:
        "From fashion to electronics to groceries — EcoSwap works across every shopping category imaginable.",
    },
    {
      icon: <TreePine className="h-6 w-6 text-emerald-600" />,
      title: "Track Your Impact",
      description:
        "See your cumulative environmental savings over time with a personal sustainability dashboard.",
    },
  ];

  const steps: Step[] = [
    {
      number: "01",
      title: "Paste Any Product",
      description:
        "Drop a product name, URL, receipt photo, or shopping cart link into EcoSwap.",
    },
    {
      number: "02",
      title: "Get Your Breakdown",
      description:
        "AI analyzes materials, ethics, and carbon footprint — summarized in 10 seconds flat.",
    },
    {
      number: "03",
      title: "Swap Smarter",
      description:
        "Choose from 3 greener alternatives that match your budget and style preferences.",
    },
  ];

  const pricing: PricingTier[] = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with sustainable shopping.",
      features: [
        "5 product lookups per month",
        "Basic eco-score breakdown",
        "1 alternative per product",
        "Web app access",
      ],
      highlighted: false,
      cta: "Get Started Free",
    },
    {
      name: "Pro",
      price: "$9",
      period: "per month",
      description: "For dedicated eco-conscious shoppers who want the full picture.",
      features: [
        "Unlimited product lookups",
        "Full sustainability breakdown",
        "3 alternatives per product",
        "Impact tracking dashboard",
        "Browser extension",
        "Receipt & cart scanning",
      ],
      highlighted: true,
      cta: "Start Pro Trial",
    },
    {
      name: "Family",
      price: "$19",
      period: "per month",
      description: "Share sustainability insights with your whole household.",
      features: [
        "Everything in Pro",
        "Up to 5 family members",
        "Shared impact dashboard",
        "Priority support",
        "Early access to features",
        "API access",
      ],
      highlighted: false,
      cta: "Start Family Trial",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Leaf className="h-7 w-7 text-emerald-600" />
            <span className="text-xl font-bold text-gray-900">EcoSwap</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              How It Works
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              Pricing
            </a>
            <a href="#faq" className="text-sm font-medium text-gray-600 transition hover:text-emerald-600">
              FAQ
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a href="/login">
              <Button variant="ghost" className="text-sm font-medium">
                Sign In
              </Button>
            </a>
            <a href="/register">
              <Button className="bg-emerald-600 text-sm font-medium text-white hover:bg-emerald-700">
                Get Started
              </Button>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <a href="#features" className="text-sm font-medium text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                How It Works
              </a>
              <a href="#pricing" className="text-sm font-medium text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#faq" className="text-sm font-medium text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <Separator />
              <a href="/login">
                <Button variant="ghost" className="w-full justify-start text-sm font-medium">
                  Sign In
                </Button>
              </a>
              <a href="/register">
                <Button className="w-full bg-emerald-600 text-sm font-medium text-white hover:bg-emerald-700">
                  Get Started
                </Button>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 to-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-7xl text-center">
          <Badge className="mb-6 border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            <Star className="mr-1 h-3 w-3" />
            AI-Powered Sustainability
          </Badge>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Your AI guide to{" "}
            <span className="text-emerald-600">guilt-free shopping</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
            Find sustainable alternatives to anything you buy. Paste a product, get an instant eco-breakdown, and discover 3 greener swaps — all in 10 seconds.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/register">
              <Button size="lg" className="bg-emerald-600 px-8 text-base font-semibold text-white hover:bg-emerald-700">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="border-gray-300 px-8 text-base font-semibold">
                See How It Works
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            No credit card required. 5 free lookups every month.
          </p>

          {/* Hero Visual */}
          <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="rounded-xl bg-gray-50 p-4 sm:p-6">
              <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3">
                <Search className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-500 sm:text-base">Paste product name, URL, or receipt...</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-left">
                  <div className="text-xs font-semibold text-emerald-700">Eco Score</div>
                  <div className="mt-1 text-2xl font-bold text-emerald-600">B+</div>
                  <div className="text-xs text-gray-500">Materials: Good</div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-left">
                  <div className="text-xs font-semibold text-amber-700">Carbon Impact</div>
                  <div className="mt-1 text-2xl font-bold text-amber-600">4.2kg</div>
                  <div className="text-xs text-gray-500">CO₂ equivalent</div>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-left">
                  <div className="text-xs font-semibold text-blue-700">Ethics</div>
                  <div className="mt-1 text-2xl font-bold text-blue-600">Fair</div>
                  <div className="text-xs text-gray-500">Supply chain</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Badge className="mb-4 border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              Features
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to shop sustainably
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              EcoSwap turns the overwhelming task of sustainable shopping into a 10-second decision, explained in plain English.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-gray-200 transition hover:border-emerald-200 hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-gray-50 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Badge className="mb-4 border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              How It Works
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Three steps to greener choices
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              No research required. No greenwashing guesswork. Just paste and swap.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-3 text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="/register">
              <Button size="lg" className="bg-emerald-600 px-8 text-base font-semibold text-white hover:bg-emerald-700">
                Try It Now — Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The community has been asking for this
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            With 500K+ members on r/SustainableFashion alone asking {"\"why is there no app for this?\""} — we built it.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <p className="text-4xl font-bold text-emerald-600">14M+</p>
                <p className="mt-2 text-sm text-gray-600">Eco-conscious shoppers in the US</p>
              </CardContent>
            </Card>
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <p className="text-4xl font-bold text-emerald-600">10s</p>
                <p className="mt-2 text-sm text-gray-600">Average time to find a greener swap</p>
              </CardContent>
            </Card>
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <p className="text-4xl font-bold text-emerald-600">500K+</p>
                <p className="mt-2 text-sm text-gray-600">Reddit community members wanting this</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-50 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Badge className="mb-4 border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              Pricing
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Start free and upgrade as your sustainable shopping habits grow.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {pricing.map((tier) => (
              <Card
                key={tier.name}
                className={`relative flex flex-col ${
                  tier.highlighted
                    ? "border-emerald-600 shadow-lg ring-1 ring-emerald-600"
                    : "border-gray-200"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-500">/{tier.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a href="/register" className="w-full">
                    <Button
                      className={`w-full ${
                        tier.highlighted
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "border-gray-300"
                      }`}
                      variant={tier.highlighted ? "default" : "outline"}
                    >
                      {tier.cta}
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Badge className="mb-4 border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              FAQ
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How does EcoSwap determine sustainability scores?</AccordionTrigger>
                <AccordionContent>
                  Our AI analyzes multiple factors including raw materials sourcing, manufacturing processes, supply chain transparency, labor practices, carbon footprint, packaging, and end-of-life recyclability. We cross-reference data from trusted certification bodies and sustainability databases to provide accurate, unbiased scores.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>What types of products can I look up?</AccordionTrigger>
                <AccordionContent>
                  EcoSwap works across virtually every consumer product category — fashion, electronics, home goods, beauty, groceries, furniture, and more. Simply paste a product name, URL from any retailer, or even scan a receipt.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Are the alternative suggestions actually comparable in price?</AccordionTrigger>
                <AccordionContent>
                  Yes! We rank alternatives by both eco-score and price compatibility. You can set your budget preferences, and our AI will prioritize alternatives within your price range while maximizing sustainability improvements.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>How is this different from other sustainability apps?</AccordionTrigger>
                <AccordionContent>
                  Unlike apps that only cover specific categories like fashion or food, EcoSwap works with ANY product from ANY category. Our NLP-powered summaries explain complex sustainability data in plain English, and we provide instant, verified alternatives rather than just a score.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>Can I use EcoSwap while shopping online?</AccordionTrigger>
                <AccordionContent>
                  Absolutely! Pro subscribers get access to our browser extension that works on any e-commerce site. It automatically shows eco-scores and greener alternatives right on the product pages you browse.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-emerald-600 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to make every purchase count?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">
            Join thousands of shoppers who are making smarter, greener choices — one swap at a time. Start free, upgrade anytime.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/register">
              <Button size="lg" className="bg-white px-8 text-base font-semibold text-emerald-700 hover:bg-emerald-50">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="/login">
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-300 bg-transparent px-8 text-base font-semibold text-white hover:bg-emerald-700"
              >
                Sign In
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-emerald-600" />
              <span className="text-lg font-bold text-gray-900">EcoSwap</span>
            </div>
            <div className="flex gap-6">
              <a href="#features" className="text-sm text-gray-600 transition hover:text-emerald-600">
                Features
              </a>
              <a href="#pricing" className="text-sm text-gray-600 transition hover:text-emerald-600">
                Pricing
              </a>
              <a href="#faq" className="text-sm text-gray-600 transition hover:text-emerald-600">
                FAQ
              </a>
              <a href="/login" className="text-sm text-gray-600 transition hover:text-emerald-600">
                Sign In
              </a>
            </div>
            <p className="text-sm text-gray-500">
              © 2024 EcoSwap. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
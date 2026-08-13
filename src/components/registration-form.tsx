"use client";
import Link from "next/link";

import Image from "next/image";
import QRCode from "qrcode";
import { Check, CircleAlert, CreditCard, FileImage, Landmark, LoaderCircle, Upload } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { buildUpiUri } from "@/lib/upi";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

type Props = { event: { name: string; slug: string; priceInRupees: number; upiVpa: string | null; payeeName: string | null } };
type Stage = "details" | "payment" | "upload" | "review";

const steps: { key: Stage; label: string; icon: string }[] = [
  { key: "details", label: "Details", icon: "person" },
  { key: "payment", label: "Payment", icon: "payments" },
  { key: "upload", label: "Verify", icon: "upload_file" },
  { key: "review", label: "Done", icon: "check_circle" }
];

export function RegistrationForm({ event }: Props) {
  const [stage, setStage] = useState<Stage>("details");
  const [reference, setReference] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  
  const stageIndex = steps.findIndex((step) => step.key === stage);
  
  const upiUri = useMemo(() => reference && event.upiVpa ? buildUpiUri({ vpa: event.upiVpa, payeeName: event.payeeName || "", amountInRupees: event.priceInRupees, referenceCode: reference }) : null, [event, reference]);
  
  useEffect(() => { 
    if (upiUri) void QRCode.toDataURL(upiUri, { margin: 2, width: 260, color: { dark: "#5b0617", light: "#ffffff" } }).then(setQr); 
  }, [upiUri]);

  function beginPayment(formEvent: FormEvent<HTMLFormElement>) { 
    formEvent.preventDefault(); 
    if (event.priceInRupees === 0) {
       // Free event logic can go straight to ticket, but for now we'll simulate review
       const suffix = crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase(); 
       setReference(`EVT-${event.slug.slice(0, 6).toUpperCase()}-${suffix}`); 
       setStage("review");
       return;
    }
    const suffix = crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase(); 
    setReference(`EVT-${event.slug.slice(0, 6).toUpperCase()}-${suffix}`); 
    setStage("payment"); 
  }
  
  function submitScreenshot() { if (imageName) setStage("review"); }

  return (
    <div>
      {/* Progress Indicator */}
      <div className="flex justify-between items-center mb-stack-md px-2">
        {steps.map((step, index) => (
          <div key={step.key} className="flex flex-col items-center gap-2 relative z-10 w-1/4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${index < stageIndex ? 'bg-secondary-container border-secondary-container text-on-secondary-container' : index === stageIndex ? 'bg-primary border-primary text-white' : 'bg-surface-container-lowest border-outline-variant text-outline'}`}>
              <span className="material-symbols-outlined text-[20px]">{step.icon}</span>
            </div>
            <span className={`font-label-caps text-label-caps tracking-wider text-center hidden sm:block ${index <= stageIndex ? 'text-primary' : 'text-outline'}`}>
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div className={`absolute top-5 left-1/2 w-full h-[2px] -z-10 ${index < stageIndex ? 'bg-secondary-container' : 'bg-outline-variant/30'}`}></div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8">
        {stage === "details" && (
          <form onSubmit={beginPayment} className="space-y-stack-md">
            <div className="space-y-stack-sm">
              <label className="block font-title-md text-title-md text-on-surface text-sm">Full Name</label>
              <Input name="fullName" icon="person" placeholder="Sri Krishna Das" required />
            </div>
            <div className="space-y-stack-sm">
              <label className="block font-title-md text-title-md text-on-surface text-sm">Phone Number</label>
              <Input name="phone" icon="call" type="tel" placeholder="+91 98765 43210" required />
            </div>
            <div className="space-y-stack-sm">
              <label className="block font-title-md text-title-md text-on-surface text-sm">Email Address</label>
              <Input name="email" icon="mail" type="email" placeholder="devotee@example.com" required />
            </div>
            <div className="space-y-stack-sm">
              <label className="block font-title-md text-title-md text-on-surface text-sm">Number of Attendees</label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline">group</span>
                </div>
                <select name="attendees" className="block w-full pl-10 pr-10 py-3 border border-[#333333]/20 rounded-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none appearance-none bg-surface-container-lowest transition-all">
                  <option value="1">1 (Just me)</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <span className="material-symbols-outlined text-outline">expand_more</span>
                </div>
              </div>
            </div>
            <div className="space-y-stack-sm">
              <label className="block font-title-md text-title-md text-on-surface text-sm">Special Seva Requests (Optional)</label>
              <div className="relative w-full">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <span className="material-symbols-outlined text-outline">volunteer_activism</span>
                </div>
                <textarea name="request" rows={3} placeholder="E.g., I would like to help with flower decorations..." className="block w-full pl-10 pr-3 py-3 border border-[#333333]/20 rounded-lg text-on-surface placeholder:text-outline-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all resize-none bg-surface-container-lowest" />
              </div>
            </div>
            <div className="pt-stack-sm">
              <Button type="submit" className="w-full">
                {event.priceInRupees > 0 ? "Continue to Payment" : "Confirm Registration"}
                <span className="material-symbols-outlined text-sm">{event.priceInRupees > 0 ? 'arrow_forward' : 'check_circle'}</span>
              </Button>
            </div>
          </form>
        )}
        
        {stage === "payment" && (
          <div className="text-center space-y-6">
            <div>
              <p className="font-body-sm text-body-sm text-on-surface-variant uppercase tracking-wider mb-2">Total Contribution</p>
              <p className="font-display-lg text-display-lg text-primary font-bold">₹{event.priceInRupees}</p>
            </div>
            
            <div className="mx-auto w-fit p-4 bg-white rounded-2xl shadow-sm border border-secondary/20 inline-block">
              {qr && <Image className="w-full h-auto max-w-[200px]" src={qr} width={260} height={260} unoptimized alt="UPI payment QR" />}
            </div>
            
            <div className="inline-flex items-center gap-2 bg-secondary-container/20 text-on-surface px-4 py-2 rounded-full font-body-sm text-body-sm border border-secondary/30">
              <span className="material-symbols-outlined text-secondary text-[18px]">account_balance_wallet</span>
              <span className="font-medium">{event.upiVpa || "demo-temple@upi"}</span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              <a href={upiUri ?? "#"} className="w-full">
                <Button variant="outline" className="w-full">Open UPI App</Button>
              </a>
              <Button variant="primary" onClick={() => setStage("upload")} className="w-full">
                I've Paid
                <span className="material-symbols-outlined text-[18px]">upload_file</span>
              </Button>
            </div>
            
            <p className="text-sm text-outline-variant pt-4">Reference: <span className="font-mono text-on-surface">{reference}</span></p>
          </div>
        )}

        {stage === "upload" && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Upload Proof</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 max-w-md mx-auto">Please upload a screenshot of your successful transaction showing the UTR or reference number.</p>
            </div>
            
            <label className="block w-full border-2 border-dashed border-secondary/40 rounded-xl p-10 text-center cursor-pointer hover:bg-surface-variant/30 transition-colors">
              <input type="file" className="sr-only" accept="image/png,image/jpeg" onChange={(e) => setImageName(e.target.files?.[0]?.name ?? null)} />
              <div className="w-16 h-16 bg-primary-container text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-3xl">cloud_upload</span>
              </div>
              <p className="font-title-md text-title-md text-on-surface mb-1">
                {imageName ?? "Tap to browse files"}
              </p>
              <p className="font-body-sm text-body-sm text-outline">JPG or PNG up to 5MB</p>
            </label>
            
            {imageName && (
              <div className="flex items-center gap-3 bg-secondary-container/20 p-4 rounded-lg text-on-surface border border-secondary/30">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-medium text-sm truncate">{imageName}</span>
              </div>
            )}
            
            <Button disabled={!imageName} onClick={submitScreenshot} className="w-full mt-4">
              Submit Verification
              <span className="material-symbols-outlined text-[18px]">send</span>
            </Button>
          </div>
        )}

        {stage === "review" && (
          <div className="text-center py-10 space-y-6">
            <div className="w-20 h-20 bg-secondary-container rounded-full flex items-center justify-center mx-auto animate-pulse">
              <span className="material-symbols-outlined text-on-secondary-container text-4xl animate-spin">sync</span>
            </div>
            
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Verifying...</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 max-w-sm mx-auto">
                {event.priceInRupees > 0 
                  ? "We are verifying your payment screenshot. You will receive an SMS and email with your digital ticket once confirmed."
                  : "We are processing your registration. You will receive your digital ticket shortly."}
              </p>
            </div>
            
            <div className="bg-surface-variant p-4 rounded-lg inline-block text-left mt-4 border border-outline-variant/30">
              <p className="text-xs font-label-caps text-outline uppercase tracking-wider mb-1">Registration Reference</p>
              <p className="font-mono font-bold text-primary">{reference}</p>
            </div>
            
            <div className="pt-6">
              <Link href="/">
                <Button variant="outline">Return to Home</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

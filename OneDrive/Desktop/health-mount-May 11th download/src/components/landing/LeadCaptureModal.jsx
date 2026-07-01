import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { base44 } from "@/api/base44Client";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

export default function LeadCaptureModal({ open, onClose, source }) {
  const [form, setForm] = useState({ name: "", hospital_name: "", email: "", number_of_beds: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await base44.entities.Lead.create({
        ...form,
        number_of_beds: form.number_of_beds ? Number(form.number_of_beds) : null,
        source,
      });
      await base44.functions.invoke("sendLeadEmail", {
        ...form,
        number_of_beds: form.number_of_beds ? Number(form.number_of_beds) : null,
        source,
      });
    } catch (err) {
      console.error("Lead submission error:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", hospital_name: "", email: "", number_of_beds: "" });
    }, 300);
  };

  const title = source === "strategy_call" ? "Book a Strategy Call" : "Get Your ROI Model";
  const description = source === "strategy_call"
    ? "Schedule a 30-minute call to review your hospital's ROI potential."
    : "We'll build a custom ROI model for your facility — free.";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground">
              Your ROI estimate is ready
            </h3>
            <p className="text-sm text-muted-foreground">
              Book a call to review your custom analysis with our team.
            </p>
            <Button
              className="bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold px-6 rounded-xl"
              onClick={handleClose}
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-xl">{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Dr. Jane Smith"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hospital">Hospital Name</Label>
                <Input
                  id="hospital"
                  required
                  value={form.hospital_name}
                  onChange={(e) => setForm({ ...form, hospital_name: e.target.value })}
                  placeholder="Regional Medical Center"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@hospital.org"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="beds">Number of Beds</Label>
                <Input
                  id="beds"
                  type="number"
                  value={form.number_of_beds}
                  onChange={(e) => setForm({ ...form, number_of_beds: e.target.value })}
                  placeholder="100"
                  className="rounded-xl"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#10B981] hover:bg-[#0ea472] text-white font-semibold h-11 rounded-xl"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Submit
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
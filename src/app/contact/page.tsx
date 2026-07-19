"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt, faPhone, faEnvelope, faClock, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { contactInfo, services } from "@/lib/data";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Get in Touch</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight mb-3">Contact Us</h1>
            <div className="gradient-divider w-24 mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">Ready to book? Have a question? We&apos;d love to hear from you.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-4">
              <Card className="glass-card">
                <CardContent className="p-5 flex items-start gap-3">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="size-4 text-primary mt-1" />
                  <div><p className="font-medium text-sm">Address</p><p className="text-xs text-muted-foreground">{contactInfo.address}</p></div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-5 flex items-start gap-3">
                  <FontAwesomeIcon icon={faPhone} className="size-4 text-primary mt-1" />
                  <div><p className="font-medium text-sm">Phone</p><p className="text-xs text-muted-foreground">{contactInfo.phone}</p></div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-5 flex items-start gap-3">
                  <FontAwesomeIcon icon={faEnvelope} className="size-4 text-primary mt-1" />
                  <div><p className="font-medium text-sm">Email</p><p className="text-xs text-muted-foreground">{contactInfo.email}</p></div>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <FontAwesomeIcon icon={faClock} className="size-4 text-primary mt-1" />
                    <p className="font-medium text-sm">Hours</p>
                  </div>
                  {contactInfo.hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{h.day}</span><span>{h.time}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Form */}
            <Card className="glass-card lg:col-span-2">
              <CardHeader>
                <CardTitle>Request a Quote</CardTitle>
                <CardDescription>Fill out the form and we&apos;ll get back to you within 24 hours.</CardDescription>
              </CardHeader>
              <CardContent>
                {status === "sent" ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-4">🎉</div>
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground">Thanks for reaching out. We&apos;ll get back to you within 24 hours.</p>
                    <Button variant="outline" className="mt-4" onClick={() => setStatus("idle")}>Send Another</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Name *</label>
                        <Input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Email *</label>
                        <Input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@example.com" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Phone</label>
                        <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="(555) 123-4567" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Service Interest</label>
                        <Select value={formData.service} onValueChange={(v: string | null) => setFormData({ ...formData, service: v || "" })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service..." />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((s) => (
                              <SelectItem key={s.slug} value={s.slug}>{s.title}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Message *</label>
                      <Textarea required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Tell us about your event..." rows={4} />
                    </div>
                    <Button type="submit" disabled={status === "sending"} className="gap-2 w-full sm:w-auto">
                      <FontAwesomeIcon icon={faPaperPlane} className="size-4" />
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </Button>
                    {status === "error" && (
                      <p className="text-sm text-destructive">Something went wrong. Please try again or email us directly.</p>
                    )}
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}

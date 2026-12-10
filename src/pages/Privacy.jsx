import ScrollReveal from "../components/ScrollReveal";
import { SITE } from "../data/siteData";

export default function Privacy() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-max max-w-3xl prose-custom">
        <ScrollReveal>
          <h1 className="heading-lg text-forest">Privacy & Terms</h1>
          <p className="text-charcoal/60 mt-2 text-sm">Last updated: {new Date().toLocaleDateString("en-IN")}</p>

          <div className="mt-8 space-y-6 text-sm text-charcoal/75 leading-relaxed">
            <div>
              <h2 className="font-playfair text-xl font-bold text-forest mb-2">1. Who we are</h2>
              <p>{SITE.gstName} ("we", "us") operates this website for the brand {SITE.brand}, located at {SITE.address}. FSSAI Registration: {SITE.fssai}.</p>
            </div>
            <div>
              <h2 className="font-playfair text-xl font-bold text-forest mb-2">2. Information we collect</h2>
              <p>We only collect information you share with us via WhatsApp or email — your name, contact details, delivery address and order preferences. We do not run analytics trackers or sell any data.</p>
            </div>
            <div>
              <h2 className="font-playfair text-xl font-bold text-forest mb-2">3. How we use information</h2>
              <p>To process your order, coordinate delivery, and respond to your questions. We do not share your information with any third party except a delivery partner if required.</p>
            </div>
            <div>
              <h2 className="font-playfair text-xl font-bold text-forest mb-2">4. Ordering & delivery</h2>
              <p>Orders are placed through WhatsApp. Delivery timelines and charges are confirmed individually. We do not guarantee delivery to any city outside Odisha at present.</p>
            </div>
            <div>
              <h2 className="font-playfair text-xl font-bold text-forest mb-2">5. Product claims</h2>
              <p>We publish only claims that are supported by our batch-specific lab reports. We do not claim organic certification, medicinal benefits, or curcumin percentages beyond what is tested.</p>
            </div>
            <div>
              <h2 className="font-playfair text-xl font-bold text-forest mb-2">6. Contact</h2>
              <p>For any privacy-related questions, reach us via WhatsApp or email at {SITE.email}.</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
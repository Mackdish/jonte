import { Phone } from "lucide-react";

const DonationCard = () => {
  return (
    <div className="bg-card rounded-2xl border border-border p-8 shadow-lg max-w-md mx-auto">
      <div className="text-center">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Phone className="w-7 h-7 text-primary" />
        </div>
        <h3 className="font-display text-xl font-bold text-foreground mb-2">M-Pesa Donation</h3>
        <p className="text-muted-foreground text-sm mb-6">Send your donation via M-Pesa Paybill</p>
        <div className="bg-muted rounded-xl p-4 mb-3">
          <p className="text-sm text-muted-foreground font-medium">Paybill Number</p>
          <p className="text-3xl font-bold text-primary mt-1">247247</p>
        </div>
        <div className="bg-muted rounded-xl p-4">
          <p className="text-sm text-muted-foreground font-medium">Account Number</p>
          <p className="text-3xl font-bold text-primary mt-1">286516</p>
        </div>
      </div>
    </div>
  );
};

export default DonationCard;

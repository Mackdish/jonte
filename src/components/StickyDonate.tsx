import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const StickyDonate = () => {
  return (
    <Link
      to="/get-involved"
      className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2 font-semibold text-sm lg:hidden"
    >
      <Heart className="w-4 h-4" fill="currentColor" />
      Donate
    </Link>
  );
};

export default StickyDonate;
